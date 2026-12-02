import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { Duplex } from 'node:stream';
import { createApp } from '../src/app.js';
import { seedDatabaseIfEmpty } from '../src/services/dataStore.js';
import { sqFtToGuntha, enrichPropertyMetrics } from '../src/utils/calculations.js';

class MockSocket extends Duplex {
  _read() {}
  _write(_chunk, _encoding, callback) {
    callback();
  }
}

async function requestApp(app, method, url, { body = null, headers = {} } = {}) {
  const socket = new MockSocket();
  const req = new http.IncomingMessage(socket);
  req.method = method;
  req.url = url;
  req.headers = {
    host: 'localhost:5000',
    ...Object.fromEntries(Object.entries(headers).map(([k, v]) => [k.toLowerCase(), v])),
  };

  if (body !== null) {
    const payload = typeof body === 'string' ? body : JSON.stringify(body);
    req.headers['content-type'] = 'application/json';
    req.headers['content-length'] = String(Buffer.byteLength(payload));
    req.push(payload);
  }
  req.push(null);

  const res = new http.ServerResponse(req);
  const chunks = [];
  const origWrite = res.write.bind(res);
  const origEnd = res.end.bind(res);

  return new Promise((resolve, reject) => {
    res.write = (chunk, encoding, cb) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      return origWrite(chunk, encoding, cb);
    };
    res.end = (chunk, encoding, cb) => {
      if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding));
      const result = origEnd(chunk, encoding, cb);
      const raw = Buffer.concat(chunks).toString('utf8');
      let json = null;
      try {
        json = raw ? JSON.parse(raw) : null;
      } catch {
        json = null;
      }
      resolve({ status: res.statusCode, body: json, text: raw });
      return result;
    };
    res.on('error', reject);
    app(req, res);
  });
}

let app;

test.before(async () => {
  await seedDatabaseIfEmpty();
  app = createApp();
});

test('calculations convert sq.ft. to guntha and compute per-sqft / per-guntha prices', () => {
  assert.equal(sqFtToGuntha(4356), 4);
  const enriched = enrichPropertyMetrics({
    propertyId: 'GR-TEST',
    title: 'Test Plot',
    city: 'Pune',
    locality: 'Baner',
    propertyType: 'Residential',
    availability: 'Available',
    areaSqFt: 2178,
    askingPrice: 10890000,
    priceOnRequest: false,
  });
  assert.equal(enriched.areaGuntha, 2);
  assert.equal(enriched.calculatedMetrics.pricePerSqFt, 5000);
  assert.equal(enriched.calculatedMetrics.pricePerGuntha, 5445000);
});

test('GET /api/properties returns Pune-only listings and supports locality filtering', async () => {
  const res = await requestApp(app, 'GET', '/api/properties?locality=Baner');
  assert.equal(res.status, 200);
  assert.equal(res.body.city, 'Pune');
  assert.ok(res.body.properties.length >= 1);
  for (const prop of res.body.properties) {
    assert.equal(prop.city, 'Pune');
    assert.equal(prop.locality, 'Baner');
  }
});

test('Admin auth + Pune-only enforcement + CRUD property + enquiry lifecycle', async () => {
  const loginRes = await requestApp(app, 'POST', '/api/auth/login', {
    body: {
      email: process.env.ADMIN_EMAIL || 'admin@gokarnarealty.in',
      password: process.env.ADMIN_PASSWORD || 'Gokarna@Pune2026',
    },
  });
  assert.equal(loginRes.status, 200);
  const { token } = loginRes.body;
  assert.ok(token);

  // Reject non-Pune city
  const nonPuneRes = await requestApp(app, 'POST', '/api/properties', {
    headers: { Authorization: `Bearer ${token}` },
    body: {
      propertyId: 'GR-MUM-999',
      title: 'Mumbai Plot Should Fail',
      city: 'Mumbai',
      locality: 'Bandra',
      propertyType: 'Residential',
      areaSqFt: 2178,
    },
  });
  assert.equal(nonPuneRes.status, 400);

  // Create Pune plot
  const createRes = await requestApp(app, 'POST', '/api/properties', {
    headers: { Authorization: `Bearer ${token}` },
    body: {
      propertyId: 'GR-PUN-999',
      title: 'Test Hinjewadi Plot',
      city: 'Pune',
      locality: 'Hinjewadi',
      propertyType: 'Residential',
      areaSqFt: 3267,
      askingPrice: 13068000,
    },
  });
  assert.equal(createRes.status, 201);
  assert.equal(createRes.body.property.areaGuntha, 3);
  assert.equal(createRes.body.property.calculatedMetrics.pricePerSqFt, 4000);

  // Patch to Sold
  const patchRes = await requestApp(app, 'PATCH', '/api/properties/GR-PUN-999/status', {
    headers: { Authorization: `Bearer ${token}` },
    body: { availability: 'Sold' },
  });
  assert.equal(patchRes.status, 200);
  assert.equal(patchRes.body.property.availability, 'Sold');

  // Enquiry submission + admin update + cleanup
  const enqRes = await requestApp(app, 'POST', '/api/enquiries', {
    body: {
      type: 'site_visit',
      name: 'Test Visitor',
      phone: '+919999999999',
      propertyId: 'GR-PUN-999',
      preferredDate: '2026-12-10',
      preferredTimeSlot: 'Morning (10 AM – 1 PM)',
    },
  });
  assert.equal(enqRes.status, 201);
  const enqId = enqRes.body.enquiry._id;

  const delEnqRes = await requestApp(app, 'DELETE', `/api/enquiries/${enqId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(delEnqRes.status, 200);

  const delRes = await requestApp(app, 'DELETE', '/api/properties/GR-PUN-999', {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(delRes.status, 200);
});
