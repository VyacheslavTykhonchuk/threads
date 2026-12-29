import { describe, expect, it } from 'vitest';
import { loadConfig } from '../src/config.js';

const valid = {
  THREADS_URL: 'http://localhost:4000/',
  THREADS_AGENT_TOKEN: 'tok',
  THREADS_AGENT_ID: 'bot',
  THREADS_AGENT_NAME: 'Bot',
};

describe('loadConfig', () => {
  it('reads and normalizes the env', () => {
    expect(loadConfig(valid)).toEqual({
      baseUrl: 'http://localhost:4000',
      token: 'tok',
      agentId: 'bot',
      agentName: 'Bot',
    });
  });

  it('names every missing variable', () => {
    expect(() => loadConfig({ THREADS_URL: 'http://x' })).toThrow(
      /THREADS_AGENT_TOKEN, THREADS_AGENT_ID, THREADS_AGENT_NAME/,
    );
  });

  it('treats blank values as missing', () => {
    expect(() => loadConfig({ ...valid, THREADS_AGENT_TOKEN: '  ' })).toThrow(
      /THREADS_AGENT_TOKEN/,
    );
  });

  it('rejects a URL without a scheme', () => {
    expect(() => loadConfig({ ...valid, THREADS_URL: 'localhost:4000' })).toThrow(/http/);
  });
});
