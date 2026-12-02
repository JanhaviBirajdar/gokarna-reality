import express from 'express';
import multer from 'multer';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cloudinary, isCloudinaryConfigured } from '../config/cloudinary.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const LOCAL_UPLOADS_DIR = process.env.VERCEL
  ? '/tmp/gokarna-uploads'
  : path.resolve(__dirname, '../../uploads');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/') || file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image and video files are supported.'));
    }
  },
});

router.post('/', requireAdmin, upload.single('file'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No media file uploaded.' });
    }

    const isVideo = req.file.mimetype.startsWith('video/');

    if (isCloudinaryConfigured()) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: 'gokarna-realty-pune',
            resource_type: isVideo ? 'video' : 'image',
          },
          (error, uploaded) => {
            if (error) reject(error);
            else resolve(uploaded);
          }
        );
        stream.end(req.file.buffer);
      });

      return res.status(201).json({
        storage: 'cloudinary',
        resourceType: isVideo ? 'video' : 'image',
        url: result.secure_url,
        publicId: result.public_id,
      });
    }

    await fs.mkdir(LOCAL_UPLOADS_DIR, { recursive: true });
    const safeName = `${Date.now()}-${req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
    const dest = path.join(LOCAL_UPLOADS_DIR, safeName);
    await fs.writeFile(dest, req.file.buffer);

    const baseUrl = `${req.protocol}://${req.get('host')}`;
    return res.status(201).json({
      storage: 'local',
      resourceType: isVideo ? 'video' : 'image',
      url: `${baseUrl}/uploads/${safeName}`,
      publicId: safeName,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;

