import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.js';
import propertyRoutes from './routes/properties.js';
import enquiryRoutes from './routes/enquiries.js';
import uploadRoutes, { LOCAL_UPLOADS_DIR } from './routes/upload.js';
import { connectDatabase, isMongoConnected } from './config/db.js';
import { configureCloudinary, isCloudinaryConfigured } from './config/cloudinary.js';
import { seedDatabaseIfEmpty } from './services/dataStore.js';

let initPromise = null;

export async function ensureInitialized() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDatabase();
      configureCloudinary();
      await seedDatabaseIfEmpty();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

export function createApp() {
  const app = express();

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );
  app.use(
    cors({
      origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',').map((s) => s.trim()) : true,
      credentials: true,
    })
  );
  app.use(express.json({ limit: '5mb' }));

  app.use(async (_req, _res, next) => {
    try {
      await ensureInitialized();
      next();
    } catch (err) {
      next(err);
    }
  });

  app.use('/uploads', express.static(LOCAL_UPLOADS_DIR));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'Gokarna Realty Pune API',
      database: isMongoConnected() ? 'mongodb' : 'local-json-store',
      mediaStorage: isCloudinaryConfigured() ? 'cloudinary' : 'local-uploads',
    });
  });

  app.use('/api/auth', authRoutes);
  app.use('/api/properties', propertyRoutes);
  app.use('/api/enquiries', enquiryRoutes);
  app.use('/api/upload', uploadRoutes);

  app.use((err, _req, res, _next) => {
    const status = err.statusCode || 500;
    res.status(status).json({
      error: err.message || 'Internal server error',
    });
  });

  return app;
}
