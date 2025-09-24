import { vi, afterEach } from 'vitest';

// Mock environment variables for testing
process.env.KIWI_TEQUILA_API_KEY = 'test-api-key-123';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/testdb';
process.env.NEXTAUTH_URL = 'http://localhost:3000';
process.env.NEXTAUTH_SECRET = 'test-secret-key';
process.env.AUTH_SECRET = 'test-auth-secret-key';
process.env.AUTH_DISCORD_ID = 'test-discord-id';
process.env.AUTH_DISCORD_SECRET = 'test-discord-secret';
process.env.UNSPLASH_ACCESS_KEY = 'test-unsplash-key';
// NODE_ENV will be set by the test environment
process.env.SKIP_ENV_VALIDATION = 'true';

// Global test mocks
global.fetch = vi.fn();

// Clean up after each test
afterEach(() => {
  vi.resetAllMocks();
});