import 'dotenv/config';
import { createApp, ensureInitialized } from '../src/app.js';

const app = createApp();

export default async function handler(req, res) {
  await ensureInitialized();
  return app(req, res);
}

