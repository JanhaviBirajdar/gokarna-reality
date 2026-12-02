import { PropertyListing, PuneLocationSummary, EnquiryRecord } from './types';

export function getApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (configured) return configured.replace(/\/$/, '');

  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      return 'http://localhost:5000';
    }
    return '';
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return 'http://localhost:5000';
}

export interface PropertyFilterParams {
  locality?: string;
  minBudget?: string;
  maxBudget?: string;
  minAreaSqFt?: string;
  maxAreaSqFt?: string;
  propertyType?: string;
  availability?: string;
  featured?: string;
  search?: string;
}

export async function fetchProperties(filters: PropertyFilterParams = {}): Promise<PropertyListing[]> {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, val]) => {
    if (val !== undefined && val !== '' && val !== 'All') {
      params.set(key, String(val));
    }
  });
  const qs = params.toString();
  const res = await fetch(`${getApiBaseUrl()}/api/properties${qs ? `?${qs}` : ''}`, {
    cache: 'no-store',
  });
  if (!res.ok) {
    throw new Error('Unable to load Pune property listings.');
  }
  const data = await res.json();
  return data.properties || [];
}

export async function fetchPropertyById(id: string): Promise<PropertyListing | null> {
  const res = await fetch(`${getApiBaseUrl()}/api/properties/${encodeURIComponent(id)}`, {
    cache: 'no-store',
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Unable to load property details.');
  const data = await res.json();
  return data.property || null;
}

export async function fetchPuneLocations(): Promise<PuneLocationSummary[]> {
  const res = await fetch(`${getApiBaseUrl()}/api/properties/locations`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Unable to load Pune locations.');
  const data = await res.json();
  return data.locations || [];
}

export async function submitEnquiry(payload: {
  type: 'enquiry' | 'site_visit';
  name: string;
  phone: string;
  email?: string;
  propertyId?: string;
  propertyTitle?: string;
  message?: string;
  preferredDate?: string;
  preferredTimeSlot?: string;
}): Promise<EnquiryRecord> {
  const res = await fetch(`${getApiBaseUrl()}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Could not submit enquiry.');
  }
  return data.enquiry;
}
