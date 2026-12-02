import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMongoConnected } from '../config/db.js';
import { Property } from '../models/Property.js';
import { Enquiry } from '../models/Enquiry.js';
import { DEMO_PROPERTIES } from '../data/demoSeed.js';
import { enrichPropertyMetrics, sqFtToGuntha } from '../utils/calculations.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL
  ? '/tmp/gokarna-data'
  : path.resolve(__dirname, '../../data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

async function ensureLocalStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    const raw = await fs.readFile(STORE_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    const now = new Date().toISOString();
    const initial = {
      properties: DEMO_PROPERTIES.map((p, idx) => ({
        ...p,
        _id: `demo-${idx + 1}`,
        createdAt: now,
        updatedAt: now,
      })),
      enquiries: [],
    };
    await fs.writeFile(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
}

async function saveLocalStore(store) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

export async function seedDatabaseIfEmpty() {
  if (isMongoConnected()) {
    const count = await Property.countDocuments();
    if (count === 0) {
      await Property.insertMany(DEMO_PROPERTIES);
      console.log(`[Seed] Inserted ${DEMO_PROPERTIES.length} Pune demo properties into MongoDB.`);
    }
  } else {
    await ensureLocalStore();
  }
}

function normalizePropertyInput(payload, existing = null) {
  const city = (payload.city || existing?.city || 'Pune').trim();
  if (city.toLowerCase() !== 'pune') {
    const err = new Error('Gokarna Realty operates exclusively in Pune city. Listings from other cities are not permitted.');
    err.statusCode = 400;
    throw err;
  }

  const areaSqFt = Number(payload.areaSqFt ?? existing?.areaSqFt);
  if (!areaSqFt || Number.isNaN(areaSqFt) || areaSqFt < 100) {
    const err = new Error('Valid plot area in sq. ft. (minimum 100) is required.');
    err.statusCode = 400;
    throw err;
  }

  const areaGuntha =
    payload.areaGuntha && Number(payload.areaGuntha) > 0
      ? Number(payload.areaGuntha)
      : sqFtToGuntha(areaSqFt);

  const priceOnRequest = Boolean(payload.priceOnRequest ?? existing?.priceOnRequest ?? false);
  const rawPrice = payload.askingPrice ?? existing?.askingPrice;
  const askingPrice = priceOnRequest || rawPrice === '' || rawPrice === null || rawPrice === undefined ? null : Number(rawPrice);

  return {
    propertyId: (payload.propertyId || existing?.propertyId || `GR-PUN-${Math.floor(100 + Math.random() * 900)}`).trim().toUpperCase(),
    title: (payload.title ?? existing?.title ?? '').trim(),
    city: 'Pune',
    locality: (payload.locality ?? existing?.locality ?? '').trim(),
    propertyType: payload.propertyType ?? existing?.propertyType ?? 'Residential',
    availability: payload.availability ?? existing?.availability ?? 'Available',
    areaSqFt,
    areaGuntha,
    priceOnRequest,
    askingPrice,
    roadAccess: payload.roadAccess ?? existing?.roadAccess ?? { widthFt: null, roadType: '', verified: false, note: '' },
    amenities: Array.isArray(payload.amenities) ? payload.amenities : existing?.amenities ?? [],
    mapLocation: payload.mapLocation ?? existing?.mapLocation ?? { lat: 18.5204, lng: 73.8567, googleMapsUrl: '', addressNote: '' },
    images: Array.isArray(payload.images) ? payload.images : existing?.images ?? [],
    videos: Array.isArray(payload.videos) ? payload.videos : existing?.videos ?? [],
    landmarks: Array.isArray(payload.landmarks) ? payload.landmarks : existing?.landmarks ?? [],
    localityInsight: payload.localityInsight ?? existing?.localityInsight ?? { summary: '', dataSourceNote: '', isVerified: false },
    verification: {
      isDemoData: payload.verification?.isDemoData ?? existing?.verification?.isDemoData ?? false,
      ownershipNote:
        payload.verification?.ownershipNote ??
        existing?.verification?.ownershipNote ??
        'Verify 7/12 extract & ownership records directly with Gokarna Realty.',
      approvalNote:
        payload.verification?.approvalNote ??
        existing?.verification?.approvalNote ??
        'Verify PMC/PMRDA zoning and approvals prior to transaction.',
      verificationStatus:
        payload.verification?.verificationStatus ??
        existing?.verification?.verificationStatus ??
        'Pending Verification',
    },
    featured: Boolean(payload.featured ?? existing?.featured ?? false),
    description: payload.description ?? existing?.description ?? '',
  };
}

function matchesPropertyFilters(prop, filters) {
  if (filters.locality && filters.locality !== 'All') {
    if (prop.locality.toLowerCase() !== filters.locality.toLowerCase()) return false;
  }
  if (filters.propertyType && filters.propertyType !== 'All') {
    if (prop.propertyType.toLowerCase() !== filters.propertyType.toLowerCase()) return false;
  }
  if (filters.availability && filters.availability !== 'All') {
    if (prop.availability.toLowerCase() !== filters.availability.toLowerCase()) return false;
  }
  if (filters.featured === 'true') {
    if (!prop.featured) return false;
  }
  if (filters.minBudget) {
    const minB = Number(filters.minBudget);
    if (!Number.isNaN(minB) && (prop.priceOnRequest || prop.askingPrice === null || prop.askingPrice < minB)) {
      return false;
    }
  }
  if (filters.maxBudget) {
    const maxB = Number(filters.maxBudget);
    if (!Number.isNaN(maxB) && (prop.priceOnRequest || prop.askingPrice === null || prop.askingPrice > maxB)) {
      return false;
    }
  }
  if (filters.minAreaSqFt) {
    const minA = Number(filters.minAreaSqFt);
    if (!Number.isNaN(minA) && prop.areaSqFt < minA) return false;
  }
  if (filters.maxAreaSqFt) {
    const maxA = Number(filters.maxAreaSqFt);
    if (!Number.isNaN(maxA) && prop.areaSqFt > maxA) return false;
  }
  if (filters.search) {
    const q = filters.search.toLowerCase().trim();
    const hay = `${prop.propertyId} ${prop.title} ${prop.locality} ${prop.propertyType} ${prop.description}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

export async function listProperties(filters = {}) {
  if (isMongoConnected()) {
    const docs = await Property.find().sort({ featured: -1, createdAt: -1 });
    return docs.map(enrichPropertyMetrics).filter((p) => matchesPropertyFilters(p, filters));
  }
  const store = await ensureLocalStore();
  return [...store.properties]
    .sort((a, b) => Number(b.featured) - Number(a.featured) || new Date(b.createdAt) - new Date(a.createdAt))
    .map(enrichPropertyMetrics)
    .filter((p) => matchesPropertyFilters(p, filters));
}

export async function getPropertyByIdOrCode(idOrCode) {
  const key = decodeURIComponent(idOrCode).trim();
  if (isMongoConnected()) {
    const byCode = await Property.findOne({ propertyId: key.toUpperCase() });
    if (byCode) return enrichPropertyMetrics(byCode);
    if (/^[0-9a-fA-F]{24}$/.test(key)) {
      const byObjectId = await Property.findById(key);
      return enrichPropertyMetrics(byObjectId);
    }
    return null;
  }
  const store = await ensureLocalStore();
  const found = store.properties.find(
    (p) => p._id === key || p.propertyId.toUpperCase() === key.toUpperCase()
  );
  return enrichPropertyMetrics(found || null);
}

export async function createProperty(payload) {
  const data = normalizePropertyInput(payload);
  if (!data.title || !data.locality) {
    const err = new Error('Property title and Pune locality are required.');
    err.statusCode = 400;
    throw err;
  }

  if (isMongoConnected()) {
    const exists = await Property.findOne({ propertyId: data.propertyId });
    if (exists) {
      const err = new Error(`Property ID ${data.propertyId} already exists.`);
      err.statusCode = 409;
      throw err;
    }
    const created = await Property.create(data);
    return enrichPropertyMetrics(created);
  }

  const store = await ensureLocalStore();
  if (store.properties.some((p) => p.propertyId.toUpperCase() === data.propertyId.toUpperCase())) {
    const err = new Error(`Property ID ${data.propertyId} already exists.`);
    err.statusCode = 409;
    throw err;
  }
  const now = new Date().toISOString();
  const item = {
    ...data,
    _id: `prop-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  store.properties.unshift(item);
  await saveLocalStore(store);
  return enrichPropertyMetrics(item);
}

export async function updateProperty(idOrCode, payload) {
  const key = decodeURIComponent(idOrCode).trim();
  if (isMongoConnected()) {
    const existing =
      (await Property.findOne({ propertyId: key.toUpperCase() })) ||
      (/^[0-9a-fA-F]{24}$/.test(key) ? await Property.findById(key) : null);
    if (!existing) return null;
    const normalized = normalizePropertyInput(payload, existing);
    Object.assign(existing, normalized);
    await existing.save();
    return enrichPropertyMetrics(existing);
  }

  const store = await ensureLocalStore();
  const idx = store.properties.findIndex(
    (p) => p._id === key || p.propertyId.toUpperCase() === key.toUpperCase()
  );
  if (idx === -1) return null;
  const existing = store.properties[idx];
  const normalized = normalizePropertyInput(payload, existing);
  store.properties[idx] = {
    ...existing,
    ...normalized,
    _id: existing._id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await saveLocalStore(store);
  return enrichPropertyMetrics(store.properties[idx]);
}

export async function deleteProperty(idOrCode) {
  const key = decodeURIComponent(idOrCode).trim();
  if (isMongoConnected()) {
    const existing =
      (await Property.findOne({ propertyId: key.toUpperCase() })) ||
      (/^[0-9a-fA-F]{24}$/.test(key) ? await Property.findById(key) : null);
    if (!existing) return false;
    await existing.deleteOne();
    return true;
  }

  const store = await ensureLocalStore();
  const initialLen = store.properties.length;
  store.properties = store.properties.filter(
    (p) => p._id !== key && p.propertyId.toUpperCase() !== key.toUpperCase()
  );
  if (store.properties.length === initialLen) return false;
  await saveLocalStore(store);
  return true;
}

export async function listEnquiries() {
  if (isMongoConnected()) {
    return Enquiry.find().sort({ createdAt: -1 }).lean();
  }
  const store = await ensureLocalStore();
  return [...store.enquiries].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function createEnquiry(payload) {
  const name = (payload.name || '').trim();
  const phone = (payload.phone || '').trim();
  if (!name || !phone) {
    const err = new Error('Name and phone number are required.');
    err.statusCode = 400;
    throw err;
  }

  const entry = {
    type: payload.type === 'site_visit' ? 'site_visit' : 'enquiry',
    name,
    phone,
    email: (payload.email || '').trim(),
    propertyId: (payload.propertyId || '').trim().toUpperCase(),
    propertyTitle: (payload.propertyTitle || '').trim(),
    message: (payload.message || '').trim(),
    preferredDate: (payload.preferredDate || '').trim(),
    preferredTimeSlot: (payload.preferredTimeSlot || '').trim(),
    status: 'New',
    adminNotes: '',
  };

  if (isMongoConnected()) {
    const created = await Enquiry.create(entry);
    return created.toObject();
  }

  const store = await ensureLocalStore();
  const now = new Date().toISOString();
  const saved = { ...entry, _id: `enq-${Date.now()}`, createdAt: now, updatedAt: now };
  store.enquiries.unshift(saved);
  await saveLocalStore(store);
  return saved;
}

export async function updateEnquiry(id, payload) {
  if (isMongoConnected()) {
    const doc = await Enquiry.findById(id);
    if (!doc) return null;
    if (payload.status) doc.status = payload.status;
    if (payload.adminNotes !== undefined) doc.adminNotes = payload.adminNotes;
    await doc.save();
    return doc.toObject();
  }

  const store = await ensureLocalStore();
  const idx = store.enquiries.findIndex((e) => e._id === id);
  if (idx === -1) return null;
  if (payload.status) store.enquiries[idx].status = payload.status;
  if (payload.adminNotes !== undefined) store.enquiries[idx].adminNotes = payload.adminNotes;
  store.enquiries[idx].updatedAt = new Date().toISOString();
  await saveLocalStore(store);
  return store.enquiries[idx];
}

export async function deleteEnquiry(id) {
  if (isMongoConnected()) {
    const res = await Enquiry.findByIdAndDelete(id);
    return Boolean(res);
  }
  const store = await ensureLocalStore();
  const before = store.enquiries.length;
  store.enquiries = store.enquiries.filter((e) => e._id !== id);
  if (store.enquiries.length === before) return false;
  await saveLocalStore(store);
  return true;
}

