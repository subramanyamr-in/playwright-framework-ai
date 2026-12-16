import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { ENVIRONMENTS } from './schema';

/**
 * Reads .env files into process.env.
 * Priority (highest first):  real environment (CI)  >  .env.local  >  env/.env.<TEST_ENV>
 * dotenv never overwrites a variable that is already set, so loading in this order is enough.
 */
export function loadEnvFiles(): void {
  const testEnv = process.env.TEST_ENV ?? 'qa';

  if (!(ENVIRONMENTS as readonly string[]).includes(testEnv)) {
    throw new Error(`Invalid TEST_ENV "${testEnv}". Use one of: ${ENVIRONMENTS.join(', ')}`);
  }

  const envFile = path.join(process.cwd(), 'env', `.env.${testEnv}`);
  if (!fs.existsSync(envFile)) {
    throw new Error(`Missing file: env/.env.${testEnv}`);
  }

  dotenv.config({ path: envFile, quiet: true });
  dotenv.config({ path: path.join(process.cwd(), '.env.local'), quiet: true }); // optional; overrides environment defaults
}
