const CONNECTION_ERRORS = {
  PostgreSQL:
    'PostgreSQL connection failed. Check DATABASE_URL and that PostgreSQL is reachable.',
  Redis:
    'Redis connection failed. Check Redis connectivity and REDIS_HOST, REDIS_PORT, REDIS_PASSWORD and REDIS_TLS.',
} as const;

export class StartupConnectionError extends Error {
  constructor(service: keyof typeof CONNECTION_ERRORS) {
    super(CONNECTION_ERRORS[service]);
  }
}

export function describeStartupFailure(error: unknown): string {
  if (error instanceof StartupConnectionError) return error.message;
  if (
    error instanceof Error &&
    'code' in error &&
    error.code === 'EADDRINUSE'
  ) {
    const port =
      'port' in error && typeof error.port === 'number' ? ` ${error.port}` : '';
    return `HTTP port${port} is already in use. Check PORT and whether another API instance is running.`;
  }
  // Unknown driver errors may contain connection strings or credentials.
  return 'Application startup failed';
}
