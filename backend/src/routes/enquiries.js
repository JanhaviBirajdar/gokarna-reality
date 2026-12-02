import express from 'express';
import {
  listEnquiries,
  createEnquiry,
  updateEnquiry,
  deleteEnquiry,
} from '../services/dataStore.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.post('/', async (req, res, next) => {
  try {
    const created = await createEnquiry(req.body);
    return res.status(201).json({ enquiry: created });
  } catch (err) {
    return next(err);
  }
});

router.get('/', requireAdmin, async (_req, res, next) => {
  try {
    const enquiries = await listEnquiries();
    return res.json({ count: enquiries.length, enquiries });
  } catch (err) {
    return next(err);
  }
});

router.patch('/:id', requireAdmin, async (req, res, next) => {
  try {
    const updated = await updateEnquiry(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Enquiry not found.' });
    }
    return res.json({ enquiry: updated });
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const ok = await deleteEnquiry(req.params.id);
    if (!ok) {
      return res.status(404).json({ error: 'Enquiry not found.' });
    }
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
});

export default router;

