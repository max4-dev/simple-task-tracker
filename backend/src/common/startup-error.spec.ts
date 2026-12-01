import {
  describeStartupFailure,
  StartupConnectionError,
} from './startup-error.js';

describe('bootstrap diagnostics', () => {
  it.each(['PostgreSQL', 'Redis'] as const)(
    'identifies unavailable %s',
    (service) => {
      expect(
        describeStartupFailure(new StartupConnectionError(service)),
      ).toContain(service);
    },
  );

  it('reports the occupied port without forwarding arbitrary error details', () => {
    const error = Object.assign(new Error('private connection details'), {
      code: 'EADDRINUSE',
      port: 3001,
    });
    expect(describeStartupFailure(error)).toMatch(
      /^HTTP port 3001 is already in use/,
    );
    expect(describeStartupFailure(error)).not.toContain('private');
  });

  it('does not expose unknown driver errors', () => {
    expect(describeStartupFailure(new Error('private connection string'))).toBe(
      'Application startup failed',
    );
  });
});
