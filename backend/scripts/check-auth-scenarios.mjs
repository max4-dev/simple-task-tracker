import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { verify } from 'argon2';
import { JwtService } from '@nestjs/jwt';
import request from 'supertest';
import { AuthInterceptor } from '../../frontend/src/shared/api/transport/auth.interceptor.ts';
import { BrowserSession } from '../../frontend/src/shared/api/session/browser-session.ts';

export async function checkAuthScenarios({ app, prisma, redis }) {
  const server = app.getHttpServer();
  const client = redis.getClient();
  const origin = 'http://localhost:3000';
  const password = 'auth-integration-password';
  const email = 'auth-security@example.test';
  const send = (method, path, cookies = []) =>
    request(server)[method](path).set('Origin', origin).set('Cookie', cookies);
  const cookiesOf = (response) =>
    (response.headers['set-cookie'] ?? []).map((value) => value.split(';')[0]);
  // This helper runs only against check-domain's disposable Redis container.
  const resetLimits = async () => {
    const keys = await client.keys('rate:*');
    if (keys.length) await client.del(...keys);
  };
  const check = async (name, action) => {
    await resetLimits();
    await action();
    console.log('PASS auth: ' + name);
  };
  let account;
  let current;
  const registerPayload = { email, name: 'Auth integration', password };
  try {
    await check(
      'registration, normalization, Argon2, safe response, production cookies and Redis digests',
      async () => {
        const response = await send('post', '/auth/register')
          .send({ ...registerPayload, email: '  AUTH-SECURITY@EXAMPLE.TEST  ' })
          .expect(201);
        assert.equal(response.body.authenticated, true);
        assert.deepEqual(Object.keys(response.body.user).sort(), [
          'email',
          'id',
          'name',
        ]);
        assert.equal(response.body.user.email, email);
        assert.equal(response.headers['cache-control'], 'no-store');
        assert.equal(response.headers['access-control-allow-origin'], origin);
        assert.equal(
          response.headers['access-control-allow-credentials'],
          'true',
        );
        assert.equal(response.headers['set-cookie'].length, 2);
        for (const cookie of response.headers['set-cookie']) {
          for (const flag of ['HttpOnly', 'Secure', 'SameSite=Lax', 'Path=/'])
            assert.ok(cookie.includes(flag));
        }
        account = await prisma.user.findUniqueOrThrow({ where: { email } });
        assert.match(account.password, /^\$argon2id\$/);
        assert.equal(await verify(account.password, password), true);
        current = cookiesOf(response);
        for (const type of ['access', 'refresh']) {
          const key = `session:v2:{${account.id}}:${account.tokenVersion}:${type}`;
          const cookie = current
            .find((value) => value.startsWith(type + 'Token='))
            .split('=')[1];
          assert.equal(
            await client.get(key),
            createHash('sha256').update(cookie).digest('hex'),
          );
          assert.ok((await client.ttl(key)) > 0);
        }
      },
    );
    await check(
      'duplicate registration and strict request validation',
      async () => {
        await send('post', '/auth/register').send(registerPayload).expect(409);
        for (const payload of [
          { ...registerPayload, email: 'broken' },
          { ...registerPayload, password: 'short' },
          { ...registerPayload, name: ' ' },
          { ...registerPayload, role: 'ADMIN' },
          { ...registerPayload, password: 'a'.repeat(129) },
          { ...registerPayload, email: { $ne: null } },
        ])
          await send('post', '/auth/register').send(payload).expect(400);
      },
    );
    await check(
      'missing, foreign, null and deceptive origins rejected, CORS does not trust attacker',
      async () => {
        for (const untrusted of [
          '',
          'null',
          'https://evil.test',
          origin + '.evil.test',
        ]) {
          const attempt = request(server)
            .post('/auth/login')
            .send({ email, password });
          if (untrusted) attempt.set('Origin', untrusted);
          const response = await attempt.expect(403);
          assert.equal(response.headers['set-cookie'], undefined);
        }
        const response = await request(server)
          .options('/auth/login')
          .set('Origin', 'https://evil.test')
          .set('Access-Control-Request-Method', 'POST');
        assert.equal(
          response.headers['access-control-allow-origin'],
          undefined,
        );
      },
    );
    await check(
      'wrong password and missing account have the same safe error',
      async () => {
        const wrong = await send('post', '/auth/login')
          .send({ email, password: 'wrong' })
          .expect(400);
        const missing = await send('post', '/auth/login')
          .send({ email: 'missing@example.test', password })
          .expect(400);
        assert.equal(wrong.body.message, missing.body.message);
        assert.equal(wrong.body.code, missing.body.code);
        assert.equal(wrong.headers['set-cookie'], undefined);
        await send('get', '/auth/me', current).expect(200);
      },
    );
    await check(
      'forged, expired, wrong-kind tokens and bearer auth rejected',
      async () => {
        const jwt = app.get(JwtService);
        const base = { id: account.id, tokenVersion: account.tokenVersion };
        const forged = jwt.sign(
          { ...base, kind: 'access' },
          { secret: 'untrusted-signing-key', expiresIn: 60 },
        );
        const expired = jwt.sign(
          { ...base, kind: 'access' },
          { expiresIn: -1 },
        );
        const refresh = current
          .find((cookie) => cookie.startsWith('refreshToken='))
          .split('=')[1];
        for (const token of ['broken', forged, expired, refresh]) {
          await send('get', '/auth/me', ['accessToken=' + token]).expect(401);
        }
        const access = current
          .find((cookie) => cookie.startsWith('accessToken='))
          .split('=')[1];
        await request(server)
          .get('/auth/me')
          .set('Authorization', 'Bearer ' + access)
          .expect(401);
        await send('post', '/auth/refresh-token', [
          'refreshToken=' + access,
        ]).expect(401);
        await send('post', '/auth/refresh-token', [
          'refreshToken=' +
            jwt.sign({ ...base, kind: 'refresh' }, { expiresIn: -1 }),
        ]).expect(401);
      },
    );
    await check(
      'rotation, replay rejection and concurrent refresh compare-and-swap',
      async () => {
        const previous = current;
        const responses = await Promise.all(
          Array.from({ length: 3 }, () =>
            send('post', '/auth/refresh-token', previous),
          ),
        );
        assert.deepEqual(
          responses.map((response) => response.status).sort(),
          [201, 401, 401],
        );
        current = cookiesOf(
          responses.find((response) => response.status === 201),
        );
        await send('post', '/auth/refresh-token', previous).expect(401);
        await send('get', '/auth/me', previous).expect(401);
        await send('get', '/auth/me', current).expect(200);
      },
    );
    await check(
      'frontend interceptor recovers expired access once for parallel requests using real backend',
      async () => {
        const jar = new Map(current.map((cookie) => cookie.split('=')));
        const session = new BrowserSession('http://api.example.test');
        let refreshCount = 0;
        const api = new AuthInterceptor(
          'http://api.example.test',
          session,
          async (req) => {
            const path = new URL(req.url).pathname;
            if (path === '/auth/refresh-token') refreshCount++;
            let attempt = send(
              req.method.toLowerCase(),
              path,
              [...jar].map(([key, value]) => key + '=' + value),
            );
            if (req.body) attempt = attempt.send(await req.json());
            const result = await attempt;
            for (const cookie of cookiesOf(result)) {
              const [key, value] = cookie.split('=');
              if (value) jar.set(key, value);
              else jar.delete(key);
            }
            return new Response(JSON.stringify(result.body), {
              status: result.status,
              headers: { 'Content-Type': 'application/json' },
            });
          },
        ).api;
        await client.del(
          `session:v2:{${account.id}}:${account.tokenVersion}:access`,
        );
        const results = await Promise.all(
          Array.from({ length: 4 }, () => api.get('auth/me').json()),
        );
        assert.ok(results.every((result) => result.user.id === account.id));
        assert.equal(refreshCount, 1);
        current = [...jar].map(([key, value]) => key + '=' + value);
      },
    );
    await check(
      'new login revokes prior session and logout revokes both cookie tokens',
      async () => {
        const previous = current;
        const loggedIn = await send('post', '/auth/login')
          .send({ email, password })
          .expect(201);
        current = cookiesOf(loggedIn);
        await send('get', '/auth/me', previous).expect(401);
        await send('post', '/auth/refresh-token', previous).expect(401);
        const loggedOut = await send('post', '/auth/logout', current).expect(
          201,
        );
        assert.ok(
          loggedOut.headers['set-cookie'].every(
            (value) =>
              value.includes('HttpOnly') &&
              value.includes('Secure') &&
              value.includes('Expires=Thu, 01 Jan 1970'),
          ),
        );
        await send('get', '/auth/me', current).expect(401);
        await send('post', '/auth/refresh-token', current).expect(401);
      },
    );
    await check(
      'password change immediately revokes access and refresh; only new password works',
      async () => {
        const loggedIn = await send('post', '/auth/login')
          .send({ email, password })
          .expect(201);
        current = cookiesOf(loggedIn);
        const newPassword = password + '-updated';
        await send('put', '/users/password', current)
          .send({ password: 'wrong', newPassword })
          .expect(400);
        await send('get', '/auth/me', current).expect(200);
        await send('put', '/users/password', current)
          .send({ password, newPassword })
          .expect(200);
        await send('get', '/auth/me', current).expect(401);
        await send('post', '/auth/refresh-token', current).expect(401);
        await send('post', '/auth/login').send({ email, password }).expect(400);
        await send('post', '/auth/login')
          .send({ email, password: newPassword })
          .expect(201);
      },
    );
    await check('rate limit ignores spoofed proxy headers', async () => {
      for (let index = 0; index < 10; index++) {
        await send('post', '/auth/login')
          .set('X-Forwarded-For', '192.0.2.' + index)
          .send({ email, password: 'wrong' })
          .expect(400);
      }
      const limited = await send('post', '/auth/login')
        .set('X-Forwarded-For', '198.51.100.1')
        .send({ email, password: 'wrong' })
        .expect(429);
      assert.equal(limited.body.code, 'RATE_LIMITED');
      assert.ok(limited.body.requestId);
    });
  } finally {
    await resetLimits();
  }
}
