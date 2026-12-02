import express from 'express';
import {
  listProperties,
  getPropertyByIdOrCode,
  createProperty,
  updateProperty,
  deleteProperty,
} from '../services/dataStore.js';
import { PUNE_LOCALITIES_META } from '../data/demoSeed.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const items = await listProperties(req.query);
    res.json({
      city: 'Pune',
      count: items.length,
      properties: items,
    });
  } catch (err) {
    next(err);
  }
});

router.get('/locations', async (_req, res, next) => {
  try {
    const allProperties = await listProperties({});
    const countsByLocality = new Map();

    for (const prop of allProperties) {
      const key = prop.locality;
      const entry = countsByLocality.get(key) || { total: 0, available: 0, types: new Set() };
      entry.total += 1;
      if (prop.availability === 'Available') entry.available += 1;
      entry.types.add(prop.propertyType);
      countsByLocality.set(key, entry);
    }

    const metaMap = new Map(PUNE_LOCALITIES_META.map((m) => [m.name.toLowerCase(), m]));
    const merged = [];

    for (const meta of PUNE_LOCALITIES_META) {
      const stats = countsByLocality.get(meta.name) || { total: 0, available: 0, types: new Set() };
      merged.push({
        ...meta,
        totalListings: stats.total,
        availableListings: stats.available,
        propertyTypes: Array.from(stats.types),
      });
    }

    for (const [locality, stats] of countsByLocality.entries()) {
      if (!metaMap.has(locality.toLowerCase())) {
        merged.push({
          name: locality,
          zone: 'Pune City',
          corridor: 'Pune Local Belt',
          summary: `Active Gokarna Realty land and plot listings in ${locality}, Pune.`,
          highlights: ['Verified on site visit'],
          totalListings: stats.total,
          availableListings: stats.available,
          propertyTypes: Array.from(stats.types),
        });
      }
    }

    res.json({ city: 'Pune', locations: merged });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const item = await getPropertyByIdOrCode(req.params.id);
    if (!item) {
      return res.status(404).json({ error: 'Property listing not found.' });
    }
    return res.json({ property: item });
  } catch (err) {
    return next(err);
  }
});

router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const created = await createProperty(req.body);
    return res.status(201).json({ property: created });
  } catch (err) {
    return next(err);
  }
});

router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const updated = await updateProperty(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Property listing not found.' });
    }
    return res.json({ property: updated });
  } catch (err) {
    return next(err);
  }
});

router.patch('/:id/status', requireAdmin, async (req, res, next) => {
  try {
    const patch = {};
    if (req.body.availability !== undefined) patch.availability = req.body.availability;
    if (req.body.askingPrice !== undefined) patch.askingPrice = req.body.askingPrice;
    if (req.body.priceOnRequest !== undefined) patch.priceOnRequest = req.body.priceOnRequest;
    if (req.body.featured !== undefined) patch.featured = req.body.featured;

    const updated = await updateProperty(req.params.id, patch);
    if (!updated) {
      return res.status(404).json({ error: 'Property listing not found.' });
    }
    return res.json({ property: updated });
  } catch (err) {
    return next(err);
  }
});

router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await deleteProperty(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Property listing not found.' });
    }
    return res.json({ deleted: true });
  } catch (err) {
    return next(err);
  }
});

export default router;

