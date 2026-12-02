# Gokarna Realty — Pune Land & Plot Advisory Platform

A full-stack real estate web application built exclusively for **Gokarna Realty** (`@gokarna_realty`), specializing in residential, commercial, and agricultural land and plots across **Pune city, Maharashtra**.

## Architecture

- **Frontend (`frontend/`)**: Next.js (App Router, TypeScript, Tailwind CSS)
- **Backend (`backend/`)**: Node.js + Express REST API, JWT Admin Auth, Mongoose (MongoDB) with automatic persistent JSON store fallback for zero-config local preview, and Multer + Cloudinary media upload support (with local `/uploads/` fallback).

## Pages Implemented

1. **Home (`/`)** — Hero (`Find Your Land. Build Your Future.`), Pune search bar (locality, budget, plot size), featured listings, Why Choose Gokarna Realty, Instagram `@gokarna_realty` updates, enquiry form & WhatsApp CTAs.
2. **Properties for Sale (`/properties`)** — Filter by Pune locality, min/max budget, plot size, property type (`Residential`, `Commercial`, `Agricultural`), and availability (`Available`, `Reserved`, `Sold`).
3. **Property Details (`/properties/[id]`)** — Photo/video gallery, area in sq. ft. & guntha, automatic ₹/sq.ft. & ₹/guntha readout, road access & verified vs unverified amenities, landmarks, embedded Google Map, WhatsApp/Call buttons, enquiry & site visit forms.
4. **Explore Pune Locations (`/locations`)** — Pune-only locality explorer with live listing counts and Pune city map.
5. **Land Investment Analysis (`/analysis`)** — Interactive ₹/sq.ft. & ₹/guntha calculator (`1 Guntha = 1,089 sq. ft.`) and side-by-side comparison for up to 3 Pune properties.
6. **About Gokarna Realty (`/about`)** — Pune-exclusive advisory principles and buyer due-diligence checklist.
7. **Contact & Site Visit (`/contact`)** — Call, WhatsApp, Instagram, General Enquiry Form, Site Visit Request Form, and Google Maps embed.
8. **Secure Admin Panel (`/admin`)** — JWT-protected owner console to add/edit/delete properties, upload photos/videos to Cloudinary, update prices & availability (including marking Sold), and manage customer enquiries & site visit requests.

## Quick Start

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:5000`. If `MONGODB_URI` is empty, the API automatically uses `backend/data/store.json` pre-seeded with clearly labeled Pune Demo Data.

### 2. Frontend
```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```
Runs at `http://localhost:3000`.

## Running Backend Tests
```bash
cd backend
npm test
```

## Deploying on Vercel
- **Single-project deploy from repo root**: Root [vercel.json](vercel.json) builds both the Next.js frontend (`frontend/package.json`) and Express API serverless entrypoint (`backend/api/index.js`).
- **Environment variables on Vercel**: Set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `CLOUDINARY_*` in Vercel Project Settings (when `MONGODB_URI` is omitted, the demo store writes ephemerally to `/tmp` on Vercel).


