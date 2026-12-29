export interface ThreadsMcpConfig {
  readonly baseUrl: string;
  readonly token: string;
  readonly agentId: string;
  readonly agentName: string;
}

const REQUIRED_ENV = [
  'THREADS_URL',
  'THREADS_AGENT_TOKEN',
  'THREADS_AGENT_ID',
  'THREADS_AGENT_NAME',
] as const;

/** Reads the config from environment variables. Throws one error naming every missing or invalid variable. */
export function loadConfig(env: Readonly<Record<string, string | undefined>>): ThreadsMcpConfig {
  const missing = REQUIRED_ENV.filter((key) => !env[key]?.trim());
  if (missing.length > 0) {
    throw new Error(
      `threads-comments-mcp: missing environment variable${missing.length > 1 ? 's' : ''}: ${missing.join(', ')}. ` +
        'Set THREADS_URL (base URL of your threads server), THREADS_AGENT_TOKEN, THREADS_AGENT_ID and THREADS_AGENT_NAME.',
    );
  }
  const baseUrl = (env['THREADS_URL'] ?? '').trim();
  if (!/^https?:\/\//i.test(baseUrl)) {
    throw new Error(
      `threads-comments-mcp: THREADS_URL must start with http:// or https:// (got "${baseUrl}").`,
    );
  }
  return {
    baseUrl: baseUrl.replace(/\/+$/, ''),
    token: (env['THREADS_AGENT_TOKEN'] ?? '').trim(),
    agentId: (env['THREADS_AGENT_ID'] ?? '').trim(),
    agentName: (env['THREADS_AGENT_NAME'] ?? '').trim(),
  };
}
