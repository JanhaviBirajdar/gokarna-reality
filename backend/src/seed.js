import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import { seedDatabaseIfEmpty } from './services/dataStore.js';

async function runSeed() {
  await connectDatabase();
  await seedDatabaseIfEmpty();
  console.log('[Seed] Completed.');
  process.exit(0);
}

runSeed().catch((err) => {
  console.error(err);
  process.exit(1);
});

