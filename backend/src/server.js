import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import { configureCloudinary } from './config/cloudinary.js';
import { seedDatabaseIfEmpty } from './services/dataStore.js';
import { createApp } from './app.js';

const PORT = Number(process.env.PORT) || 5000;

async function start() {
  await connectDatabase();
  configureCloudinary();
  await seedDatabaseIfEmpty();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[Server] Gokarna Realty API running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('[Startup Error]', err);
  process.exit(1);
});

