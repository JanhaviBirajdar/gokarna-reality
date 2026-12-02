'use client';

import React, { useEffect, useState, useCallback } from 'react';
import {
  ShieldCheck,
  Plus,
  Trash2,
  Edit3,
  Upload,
  LogOut,
  Loader2,
  CheckCircle2,
  Image as ImageIcon,
  Video,
  X,
  MessageSquare,
  Building2,
} from 'lucide-react';
import { getApiBaseUrl } from '@/lib/api';
import {
  AvailabilityStatus,
  EnquiryRecord,
  PropertyImage,
  PropertyListing,
  PropertyType,
  PropertyVideo,
} from '@/lib/types';
import { formatINR, SQFT_PER_GUNTHA } from '@/lib/formatters';

const TOKEN_KEY = 'gokarna_admin_token';

interface PropertyFormState {
  propertyId: string;
  title: string;
  locality: string;
  propertyType: PropertyType;
  availability: AvailabilityStatus;
  areaSqFt: string;
  priceOnRequest: boolean;
  askingPrice: string;
  roadWidthFt: string;
  roadType: string;
  roadVerified: boolean;
  lat: string;
  lng: string;
  googleMapsUrl: string;
  amenitiesText: string;
  landmarksText: string;
  description: string;
  featured: boolean;
  isDemoData: boolean;
  verificationStatus: 'Demo Sample' | 'Pending Verification' | 'Partially Verified' | 'Verified';
  ownershipNote: string;
  approvalNote: string;
  images: PropertyImage[];
  videos: PropertyVideo[];
}

function emptyPropertyForm(): PropertyFormState {
  return {
    propertyId: `GR-PUN-${Math.floor(110 + Math.random() * 880)}`,
    title: '',
    locality: 'Baner',
    propertyType: 'Residential',
    availability: 'Available',
    areaSqFt: '4356',
    priceOnRequest: false,
    askingPrice: '',
    roadWidthFt: '30',
    roadType: 'Tarred Approach Road',
    roadVerified: false,
    lat: '18.5204',
    lng: '73.8567',
    googleMapsUrl: '',
    amenitiesText: 'Boundary Demarcation, Water Line Proximity',
    landmarksText: 'Main Highway | Highway | 2.5',
    description: '',
    featured: false,
    isDemoData: false,
    verificationStatus: 'Pending Verification',
    ownershipNote: 'Verify 7/12 extract & ownership records directly with Gokarna Realty.',
    approvalNote: 'Verify PMC/PMRDA zoning and approvals prior to transaction.',
    images: [],
    videos: [],
  };
}

export function AdminDashboardClient() {
  const [token, setToken] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  // Login form state
  const [email, setEmail] = useState('admin@gokarnarealty.in');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<'properties' | 'enquiries'>('properties');
  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [toast, setToast] = useState('');

  // Property Editor Modal State
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [form, setForm] = useState<PropertyFormState>(emptyPropertyForm);
  const [savingProperty, setSavingProperty] = useState(false);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [formError, setFormError] = useState('');
  const [imageUrlInput, setImageUrlInput] = useState('');

  // Enquiry Filter
  const [enquiryFilter, setEnquiryFilter] = useState<'All' | 'New' | 'Contacted' | 'Scheduled' | 'Closed'>('All');

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  }

  const loadDashboardData = useCallback(async (activeToken: string) => {
    setLoadingData(true);
    try {
      const [propRes, enqRes] = await Promise.all([
        fetch(`${getApiBaseUrl()}/api/properties`, { cache: 'no-store' }),
        fetch(`${getApiBaseUrl()}/api/enquiries`, {
          headers: { Authorization: `Bearer ${activeToken}` },
          cache: 'no-store',
        }),
      ]);

      if (enqRes.status === 401) {
        window.sessionStorage.removeItem(TOKEN_KEY);
        setToken(null);
        return;
      }

      const propData = await propRes.json();
      const enqData = await enqRes.json();
      setProperties(propData.properties || []);
      setEnquiries(enqData.enquiries || []);
    } catch {
      showToast('Failed to load dashboard data from backend.');
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    const saved = window.sessionStorage.getItem(TOKEN_KEY);
    if (!saved) {
      setAuthChecked(true);
      return;
    }
    fetch(`${getApiBaseUrl()}/api/auth/me`, {
      headers: { Authorization: `Bearer ${saved}` },
    })
      .then((res) => {
        if (res.ok) {
          setToken(saved);
          loadDashboardData(saved);
        } else {
          window.sessionStorage.removeItem(TOKEN_KEY);
        }
      })
      .catch(() => {})
      .finally(() => setAuthChecked(true));
  }, [loadDashboardData]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError('');
    setLoggingIn(true);
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }
      window.sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword('');
      loadDashboardData(data.token);
    } catch (err) {
      setLoginError(err instanceof Error ? err.message : 'Unable to sign in');
    } finally {
      setLoggingIn(false);
    }
  }

  function handleLogout() {
    window.sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setProperties([]);
    setEnquiries([]);
  }

  function openNewPropertyModal() {
    setEditingCode(null);
    setForm(emptyPropertyForm());
    setFormError('');
    setEditorOpen(true);
  }

  function openEditPropertyModal(prop: PropertyListing) {
    setEditingCode(prop.propertyId);
    setForm({
      propertyId: prop.propertyId,
      title: prop.title,
      locality: prop.locality,
      propertyType: prop.propertyType,
      availability: prop.availability,
      areaSqFt: String(prop.areaSqFt),
      priceOnRequest: prop.priceOnRequest,
      askingPrice: prop.askingPrice !== null ? String(prop.askingPrice) : '',
      roadWidthFt: prop.roadAccess?.widthFt ? String(prop.roadAccess.widthFt) : '',
      roadType: prop.roadAccess?.roadType || '',
      roadVerified: Boolean(prop.roadAccess?.verified),
      lat: prop.mapLocation?.lat ? String(prop.mapLocation.lat) : '18.5204',
      lng: prop.mapLocation?.lng ? String(prop.mapLocation.lng) : '73.8567',
      googleMapsUrl: prop.mapLocation?.googleMapsUrl || '',
      amenitiesText: (prop.amenities || []).map((a) => a.name).join(', '),
      landmarksText: (prop.landmarks || [])
        .map((l) => `${l.name} | ${l.category} | ${l.distanceKm ?? ''}`)
        .join('\n'),
      description: prop.description || '',
      featured: Boolean(prop.featured),
      isDemoData: Boolean(prop.verification?.isDemoData),
      verificationStatus: prop.verification?.verificationStatus || 'Pending Verification',
      ownershipNote: prop.verification?.ownershipNote || '',
      approvalNote: prop.verification?.approvalNote || '',
      images: prop.images || [],
      videos: prop.videos || [],
    });
    setFormError('');
    setEditorOpen(true);
  }

  async function handleMediaUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0 || !token) return;
    setUploadingMedia(true);
    setFormError('');
    try {
      const files = Array.from(e.target.files);
      for (const file of files) {
        const body = new FormData();
        body.append('file', file);
        const res = await fetch(`${getApiBaseUrl()}/api/upload`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body,
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Media upload failed');
        if (data.resourceType === 'video') {
          setForm((prev) => ({
            ...prev,
            videos: [...prev.videos, { url: data.url, publicId: data.publicId, title: file.name }],
          }));
        } else {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, { url: data.url, publicId: data.publicId, caption: file.name }],
          }));
        }
      }
      showToast('Media uploaded successfully.');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploadingMedia(false);
      e.target.value = '';
    }
  }

  async function handleSaveProperty(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    setSavingProperty(true);
    setFormError('');

    try {
      const areaSqFt = Number(form.areaSqFt);
      const amenities = form.amenitiesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .map((name) => ({ name, verified: false }));

      const landmarks = form.landmarksText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [name, category = 'Infrastructure', dist] = line.split('|').map((s) => s.trim());
          return {
            name,
            category,
            distanceKm: dist ? Number(dist) : null,
            verified: false,
          };
        });

      const payload = {
        propertyId: form.propertyId.trim().toUpperCase(),
        title: form.title.trim(),
        city: 'Pune',
        locality: form.locality.trim(),
        propertyType: form.propertyType,
        availability: form.availability,
        areaSqFt,
        areaGuntha: Math.round((areaSqFt / SQFT_PER_GUNTHA) * 100) / 100,
        priceOnRequest: form.priceOnRequest,
        askingPrice: form.priceOnRequest || !form.askingPrice ? null : Number(form.askingPrice),
        roadAccess: {
          widthFt: form.roadWidthFt ? Number(form.roadWidthFt) : null,
          roadType: form.roadType,
          verified: form.roadVerified,
          note: '',
        },
        amenities,
        landmarks,
        mapLocation: {
          lat: Number(form.lat) || 18.5204,
          lng: Number(form.lng) || 73.8567,
          googleMapsUrl:
            form.googleMapsUrl ||
            `https://maps.google.com/?q=${Number(form.lat) || 18.5204},${Number(form.lng) || 73.8567}`,
          addressNote: `${form.locality}, Pune`,
        },
        images: form.images,
        videos: form.videos,
        description: form.description,
        featured: form.featured,
        verification: {
          isDemoData: form.isDemoData,
          verificationStatus: form.verificationStatus,
          ownershipNote: form.ownershipNote,
          approvalNote: form.approvalNote,
        },
      };

      const url = editingCode
        ? `${getApiBaseUrl()}/api/properties/${encodeURIComponent(editingCode)}`
        : `${getApiBaseUrl()}/api/properties`;
      const method = editingCode ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not save property.');

      setEditorOpen(false);
      await loadDashboardData(token);
      showToast(editingCode ? 'Property updated.' : 'New Pune property added.');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Save failed.');
    } finally {
      setSavingProperty(false);
    }
  }

  async function quickUpdateProperty(
    propertyId: string,
    patch: { availability?: AvailabilityStatus; askingPrice?: number | null; priceOnRequest?: boolean }
  ) {
    if (!token) return;
    const res = await fetch(`${getApiBaseUrl()}/api/properties/${encodeURIComponent(propertyId)}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(patch),
    });
    if (res.ok) {
      await loadDashboardData(token);
      showToast(`Updated ${propertyId}`);
    }
  }

  async function handleDeleteProperty(propertyId: string) {
    if (!token || !window.confirm(`Delete listing ${propertyId}?`)) return;
    const res = await fetch(`${getApiBaseUrl()}/api/properties/${encodeURIComponent(propertyId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await loadDashboardData(token);
      showToast(`Deleted ${propertyId}`);
    }
  }

  async function handleEnquiryUpdate(id: string, status: EnquiryRecord['status'], adminNotes?: string) {
    if (!token) return;
    const res = await fetch(`${getApiBaseUrl()}/api/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, adminNotes }),
    });
    if (res.ok) {
      await loadDashboardData(token);
      showToast('Enquiry updated.');
    }
  }

  async function handleDeleteEnquiry(id: string) {
    if (!token || !window.confirm('Delete this enquiry?')) return;
    const res = await fetch(`${getApiBaseUrl()}/api/enquiries/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      await loadDashboardData(token);
      showToast('Enquiry removed.');
    }
  }

  if (!authChecked) {
    return (
      <div className="py-20 flex items-center justify-center text-charcoal-500 gap-2">
        <Loader2 className="w-5 h-5 animate-spin" />
        <span className="text-sm">Checking admin session...</span>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="max-w-md mx-auto my-12 bg-ivory-50 border border-ivory-300 rounded-sm p-8 shadow-luxury space-y-6">
        <div className="text-center space-y-2">
          <div className="w-12 h-12 mx-auto rounded-sm bg-forest-900 text-gold-400 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-forest-950">
            Gokarna Realty Admin
          </h1>
          <p className="text-xs text-charcoal-600">
            Sign in to manage Pune plot listings, media uploads, pricing, and customer enquiries.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {loginError && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-sm">
              {loginError}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>

          <button
            type="submit"
            disabled={loggingIn}
            className="w-full py-3 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors disabled:opacity-60"
          >
            {loggingIn ? 'Signing in...' : 'Sign In to Admin Panel'}
          </button>
        </form>

        <div className="p-3 bg-gold-100 border border-gold-500/40 rounded-sm text-[11px] text-forest-950">
          Default development credentials (set via <code>backend/.env</code>):{' '}
          <code>admin@gokarnarealty.in</code> / <code>Gokarna@Pune2026</code>
        </div>
      </div>
    );
  }

  const availableCount = properties.filter((p) => p.availability === 'Available').length;
  const soldCount = properties.filter((p) => p.availability === 'Sold').length;
  const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;
  const filteredEnquiries =
    enquiryFilter === 'All' ? enquiries : enquiries.filter((e) => e.status === enquiryFilter);

  return (
    <div className="space-y-8">
      {/* Header & Logout */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ivory-300 pb-6">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 block">
            Owner Management Console
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-950">
            Gokarna Realty — Pune Inventory &amp; Enquiries
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={openNewPropertyModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors"
          >
            <Plus className="w-4 h-4 text-gold-400" />
            <span>Add Pune Plot</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-ivory-300 text-charcoal-700 text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-forest-800"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {toast && (
        <div className="p-3.5 bg-forest-900 text-ivory-100 rounded-sm text-xs flex items-center gap-2 border border-gold-500/40">
          <CheckCircle2 className="w-4 h-4 text-gold-400" />
          <span>{toast}</span>
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-ivory-50 border border-ivory-300 p-5 rounded-sm">
          <span className="text-xs text-charcoal-500 uppercase tracking-wider block">Total Listings</span>
          <span className="font-serif text-3xl font-semibold text-forest-950 mt-1 block">
            {properties.length}
          </span>
        </div>
        <div className="bg-ivory-50 border border-ivory-300 p-5 rounded-sm">
          <span className="text-xs text-charcoal-500 uppercase tracking-wider block">Available</span>
          <span className="font-serif text-3xl font-semibold text-forest-800 mt-1 block">
            {availableCount}
          </span>
        </div>
        <div className="bg-ivory-50 border border-ivory-300 p-5 rounded-sm">
          <span className="text-xs text-charcoal-500 uppercase tracking-wider block">Sold</span>
          <span className="font-serif text-3xl font-semibold text-charcoal-800 mt-1 block">
            {soldCount}
          </span>
        </div>
        <div className="bg-ivory-50 border border-ivory-300 p-5 rounded-sm">
          <span className="text-xs text-charcoal-500 uppercase tracking-wider block">New Enquiries</span>
          <span className="font-serif text-3xl font-semibold text-gold-600 mt-1 block">
            {newEnquiriesCount}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-ivory-300 gap-6">
        <button
          type="button"
          onClick={() => setActiveTab('properties')}
          className={`pb-3 text-sm font-semibold inline-flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'properties'
              ? 'border-forest-900 text-forest-950'
              : 'border-transparent text-charcoal-500 hover:text-forest-900'
          }`}
        >
          <Building2 className="w-4 h-4" />
          <span>Properties ({properties.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('enquiries')}
          className={`pb-3 text-sm font-semibold inline-flex items-center gap-2 border-b-2 transition-colors ${
            activeTab === 'enquiries'
              ? 'border-forest-900 text-forest-950'
              : 'border-transparent text-charcoal-500 hover:text-forest-900'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>Enquiries &amp; Site Visits ({enquiries.length})</span>
        </button>
      </div>

      {loadingData ? (
        <div className="py-12 flex items-center justify-center text-charcoal-500 gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Refreshing records...</span>
        </div>
      ) : activeTab === 'properties' ? (
        <div className="overflow-x-auto bg-ivory-50 border border-ivory-300 rounded-sm shadow-card">
          <table className="w-full text-left border-collapse min-w-[820px]">
            <thead>
              <tr className="bg-forest-950 text-ivory-100 text-xs uppercase tracking-wider">
                <th className="p-4">ID &amp; Title</th>
                <th className="p-4">Pune Locality</th>
                <th className="p-4">Area</th>
                <th className="p-4">Asking Price</th>
                <th className="p-4">Availability</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-200 text-sm">
              {properties.map((prop) => (
                <tr key={prop.propertyId} className="hover:bg-ivory-100/70">
                  <td className="p-4">
                    <span className="font-mono text-xs text-gold-600 font-semibold block">
                      {prop.propertyId} {prop.verification?.isDemoData && '(Demo)'}
                    </span>
                    <span className="font-medium text-forest-950">{prop.title}</span>
                    <span className="text-xs text-charcoal-500 block">{prop.propertyType}</span>
                  </td>
                  <td className="p-4">{prop.locality}, Pune</td>
                  <td className="p-4">
                    <span className="block font-medium">
                      {prop.areaSqFt.toLocaleString('en-IN')} sq. ft.
                    </span>
                    <span className="text-xs text-charcoal-500">{prop.areaGuntha} Guntha</span>
                  </td>
                  <td className="p-4 font-medium text-forest-900">
                    {prop.priceOnRequest ? 'Price on Request' : formatINR(prop.askingPrice)}
                  </td>
                  <td className="p-4">
                    <select
                      value={prop.availability}
                      onChange={(e) =>
                        quickUpdateProperty(prop.propertyId, {
                          availability: e.target.value as AvailabilityStatus,
                        })
                      }
                      className="px-2.5 py-1.5 bg-white border border-ivory-300 rounded-sm text-xs font-semibold"
                    >
                      <option value="Available">Available</option>
                      <option value="Reserved">Reserved</option>
                      <option value="Sold">Sold</option>
                    </select>
                  </td>
                  <td className="p-4 text-right space-x-2">
                    {prop.availability !== 'Sold' && (
                      <button
                        type="button"
                        onClick={() => quickUpdateProperty(prop.propertyId, { availability: 'Sold' })}
                        className="px-2.5 py-1.5 bg-charcoal-800 text-ivory-100 text-xs rounded-sm hover:bg-charcoal-900"
                      >
                        Mark Sold
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => openEditPropertyModal(prop)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-forest-800 text-forest-900 text-xs rounded-sm hover:bg-forest-100"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProperty(prop.propertyId)}
                      className="inline-flex items-center p-1.5 text-red-700 hover:bg-red-50 rounded-sm"
                      title="Delete listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['All', 'New', 'Contacted', 'Scheduled', 'Closed'] as const).map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setEnquiryFilter(status)}
                className={`px-3 py-1.5 rounded-sm text-xs font-semibold border ${
                  enquiryFilter === status
                    ? 'bg-forest-900 text-ivory-100 border-forest-900'
                    : 'bg-ivory-50 text-charcoal-700 border-ivory-300'
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          {filteredEnquiries.length === 0 ? (
            <div className="p-8 bg-ivory-50 border border-ivory-300 rounded-sm text-center text-sm text-charcoal-600">
              No enquiries found under this filter.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredEnquiries.map((enq) => (
                <div
                  key={enq._id}
                  className="bg-ivory-50 border border-ivory-300 rounded-sm p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2 py-0.5 bg-forest-900 text-ivory-100 text-[10px] uppercase tracking-wider rounded-sm font-semibold">
                        {enq.type === 'site_visit' ? 'Site Visit' : 'Enquiry'}
                      </span>
                      {enq.propertyId && (
                        <span className="font-mono text-xs font-semibold text-gold-600">
                          {enq.propertyId}
                        </span>
                      )}
                      <span className="text-xs text-charcoal-500">
                        {new Date(enq.createdAt).toLocaleString('en-IN')}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-forest-950">
                      {enq.name} &mdash; <span className="font-sans text-sm">{enq.phone}</span>
                    </h3>
                    {enq.preferredDate && (
                      <p className="text-xs text-forest-800 font-medium">
                        Requested Visit: {enq.preferredDate} ({enq.preferredTimeSlot})
                      </p>
                    )}
                    {enq.message && <p className="text-sm text-charcoal-700">{enq.message}</p>}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <select
                      value={enq.status}
                      onChange={(e) =>
                        handleEnquiryUpdate(enq._id, e.target.value as EnquiryRecord['status'], enq.adminNotes)
                      }
                      className="px-3 py-2 bg-white border border-ivory-300 rounded-sm text-xs font-semibold"
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleDeleteEnquiry(enq._id)}
                      className="p-2 text-red-700 hover:bg-red-50 rounded-sm"
                      title="Delete enquiry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Property Add/Edit Modal */}
      {editorOpen && (
        <div className="fixed inset-0 z-50 bg-forest-950/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-ivory-50 border border-gold-500/40 rounded-sm w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-luxury space-y-6">
            <div className="flex items-center justify-between border-b border-ivory-300 pb-4">
              <h2 className="font-serif text-2xl font-semibold text-forest-950">
                {editingCode ? `Edit ${editingCode}` : 'Add New Pune Property'}
              </h2>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="p-1.5 text-charcoal-600 hover:text-forest-950"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {formError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs rounded-sm">
                {formError}
              </div>
            )}

            <form onSubmit={handleSaveProperty} className="space-y-5 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Property ID *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.propertyId}
                    onChange={(e) => setForm({ ...form, propertyId: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm font-mono"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Property Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder="e.g., Baner Residential Corner Plot"
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Pune Locality *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.locality}
                    onChange={(e) => setForm({ ...form, locality: e.target.value })}
                    placeholder="Baner, Bavdhan, Kharadi..."
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Property Type
                  </label>
                  <select
                    value={form.propertyType}
                    onChange={(e) => setForm({ ...form, propertyType: e.target.value as PropertyType })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Agricultural">Agricultural</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Availability
                  </label>
                  <select
                    value={form.availability}
                    onChange={(e) =>
                      setForm({ ...form, availability: e.target.value as AvailabilityStatus })
                    }
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  >
                    <option value="Available">Available</option>
                    <option value="Reserved">Reserved</option>
                    <option value="Sold">Sold</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Area (Sq. Ft.) *
                  </label>
                  <input
                    type="number"
                    required
                    min={100}
                    value={form.areaSqFt}
                    onChange={(e) => setForm({ ...form, areaSqFt: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                  <span className="text-[11px] text-forest-800 block mt-1">
                    Auto Guntha: {(Number(form.areaSqFt || 0) / SQFT_PER_GUNTHA).toFixed(2)}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Asking Price (₹)
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={form.priceOnRequest}
                    value={form.askingPrice}
                    onChange={(e) => setForm({ ...form, askingPrice: e.target.value })}
                    placeholder={form.priceOnRequest ? 'Price on Request' : 'e.g., 25000000'}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm disabled:bg-ivory-200"
                  />
                </div>

                <label className="flex items-center gap-2 pb-2 text-xs font-semibold text-forest-950">
                  <input
                    type="checkbox"
                    checked={form.priceOnRequest}
                    onChange={(e) => setForm({ ...form, priceOnRequest: e.target.checked })}
                  />
                  <span>Price on Request</span>
                </label>
              </div>

              {/* Road & Coordinates */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Road Width (ft)
                  </label>
                  <input
                    type="number"
                    value={form.roadWidthFt}
                    onChange={(e) => setForm({ ...form, roadWidthFt: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Road Surface
                  </label>
                  <input
                    type="text"
                    value={form.roadType}
                    onChange={(e) => setForm({ ...form, roadType: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Latitude
                  </label>
                  <input
                    type="text"
                    value={form.lat}
                    onChange={(e) => setForm({ ...form, lat: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Longitude
                  </label>
                  <input
                    type="text"
                    value={form.lng}
                    onChange={(e) => setForm({ ...form, lng: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
              </div>

              {/* Media Upload (Photos & Videos -> Cloudinary / Local fallback) */}
              <div className="p-4 bg-ivory-100 border border-ivory-300 rounded-sm space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-forest-950">
                    Photos &amp; Videos (Cloudinary / Media Upload)
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-900 text-ivory-100 text-xs font-semibold rounded-sm cursor-pointer hover:bg-forest-800">
                    {uploadingMedia ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5 text-gold-400" />
                    )}
                    <span>{uploadingMedia ? 'Uploading...' : 'Upload Photo / Video'}</span>
                    <input
                      type="file"
                      accept="image/*,video/*"
                      multiple
                      onChange={handleMediaUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Quick image URL add */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={imageUrlInput}
                    onChange={(e) => setImageUrlInput(e.target.value)}
                    placeholder="Or paste image URL (e.g., /images/plot-baner-residential.jpg)"
                    className="flex-1 px-3 py-1.5 bg-white border border-ivory-300 rounded-sm text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!imageUrlInput.trim()) return;
                      setForm((prev) => ({
                        ...prev,
                        images: [...prev.images, { url: imageUrlInput.trim(), caption: prev.title }],
                      }));
                      setImageUrlInput('');
                    }}
                    className="px-3 py-1.5 border border-forest-800 text-forest-900 text-xs font-semibold rounded-sm"
                  >
                    Add URL
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {form.images.map((img, i) => (
                    <div
                      key={i}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-ivory-300 rounded-sm text-xs"
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-forest-800" />
                      <span className="max-w-[140px] truncate">{img.url}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            images: prev.images.filter((_, idx) => idx !== i),
                          }))
                        }
                      >
                        <X className="w-3 h-3 text-red-600" />
                      </button>
                    </div>
                  ))}
                  {form.videos.map((vid, i) => (
                    <div
                      key={i}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-ivory-300 rounded-sm text-xs"
                    >
                      <Video className="w-3.5 h-3.5 text-gold-600" />
                      <span className="max-w-[140px] truncate">{vid.title || vid.url}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            videos: prev.videos.filter((_, idx) => idx !== i),
                          }))
                        }
                      >
                        <X className="w-3 h-3 text-red-600" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Amenities (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={form.amenitiesText}
                    onChange={(e) => setForm({ ...form, amenitiesText: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                    Landmarks (one per line: Name | Category | km)
                  </label>
                  <textarea
                    rows={2}
                    value={form.landmarksText}
                    onChange={(e) => setForm({ ...form, landmarksText: e.target.value })}
                    className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm"
                />
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-xs font-semibold text-forest-950">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  />
                  <span>Featured on Home Page</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.roadVerified}
                    onChange={(e) => setForm({ ...form, roadVerified: e.target.checked })}
                  />
                  <span>Road Access Verified</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.isDemoData}
                    onChange={(e) => setForm({ ...form, isDemoData: e.target.checked })}
                  />
                  <span>Mark as Demo Sample Data</span>
                </label>
              </div>

              <div className="pt-4 border-t border-ivory-300 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="px-4 py-2.5 border border-ivory-300 text-xs font-semibold uppercase tracking-wider rounded-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingProperty}
                  className="px-6 py-2.5 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 disabled:opacity-60"
                >
                  {savingProperty ? 'Saving...' : 'Save Property'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

