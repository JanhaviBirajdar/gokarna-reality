'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, RotateCcw, Search, Info, Loader2 } from 'lucide-react';
import { fetchProperties } from '@/lib/api';
import { PropertyListing } from '@/lib/types';
import { PropertyCard } from '@/components/PropertyCard';

const LOCALITIES = ['All', 'Baner', 'Bavdhan', 'Kharadi', 'Pirangut', 'Undri', 'Wagholi'];
const TYPES = ['All', 'Residential', 'Commercial', 'Agricultural'];
const AVAILABILITIES = ['All', 'Available', 'Reserved', 'Sold'];

export function PropertiesCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [locality, setLocality] = useState(searchParams.get('locality') || 'All');
  const [propertyType, setPropertyType] = useState(searchParams.get('propertyType') || 'All');
  const [availability, setAvailability] = useState(searchParams.get('availability') || 'All');
  const [minBudget, setMinBudget] = useState(searchParams.get('minBudget') || '');
  const [maxBudget, setMaxBudget] = useState(searchParams.get('maxBudget') || '');
  const [minAreaSqFt, setMinAreaSqFt] = useState(searchParams.get('minAreaSqFt') || '');
  const [maxAreaSqFt, setMaxAreaSqFt] = useState(searchParams.get('maxAreaSqFt') || '');
  const [search, setSearch] = useState(searchParams.get('search') || '');

  const [properties, setProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const items = await fetchProperties({
        locality,
        propertyType,
        availability,
        minBudget,
        maxBudget,
        minAreaSqFt,
        maxAreaSqFt,
        search,
      });
      setProperties(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load properties.');
    } finally {
      setLoading(false);
    }
  }, [locality, propertyType, availability, minBudget, maxBudget, minAreaSqFt, maxAreaSqFt, search]);

  useEffect(() => {
    load();
  }, [load]);

  function resetFilters() {
    setLocality('All');
    setPropertyType('All');
    setAvailability('All');
    setMinBudget('');
    setMaxBudget('');
    setMinAreaSqFt('');
    setMaxAreaSqFt('');
    setSearch('');
    router.replace('/properties');
  }

  const hasDemoItems = properties.some((p) => p.verification?.isDemoData);

  return (
    <div className="space-y-8">
      {/* Filter Panel */}
      <div className="bg-ivory-50 border border-ivory-300 rounded-sm p-5 sm:p-6 shadow-card space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-ivory-200">
          <div className="flex items-center gap-2 text-forest-950 font-serif text-xl font-semibold">
            <SlidersHorizontal className="w-5 h-5 text-gold-600" />
            <span>Filter Pune Land &amp; Plots</span>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal-600 hover:text-forest-900"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Search Title / ID
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-charcoal-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="e.g., GR-PUN-101 or Baner"
                className="w-full pl-9 pr-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Pune Locality
            </label>
            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            >
              {LOCALITIES.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === 'All' ? 'All Pune Localities' : `${loc}, Pune`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Land Category
            </label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            >
              {TYPES.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All Land Types' : `${t} Land`}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            >
              {AVAILABILITIES.map((a) => (
                <option key={a} value={a}>
                  {a === 'All' ? 'All Statuses' : a}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Min Budget (₹)
            </label>
            <input
              type="number"
              min={0}
              step={500000}
              value={minBudget}
              onChange={(e) => setMinBudget(e.target.value)}
              placeholder="e.g., 10000000"
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Max Budget (₹)
            </label>
            <input
              type="number"
              min={0}
              step={500000}
              value={maxBudget}
              onChange={(e) => setMaxBudget(e.target.value)}
              placeholder="e.g., 30000000"
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Min Plot Size (sq. ft.)
            </label>
            <input
              type="number"
              min={0}
              step={500}
              value={minAreaSqFt}
              onChange={(e) => setMinAreaSqFt(e.target.value)}
              placeholder="e.g., 2178 (2 Guntha)"
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
              Max Plot Size (sq. ft.)
            </label>
            <input
              type="number"
              min={0}
              step={500}
              value={maxAreaSqFt}
              onChange={(e) => setMaxAreaSqFt(e.target.value)}
              placeholder="e.g., 25000"
              className="w-full px-3 py-2 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>
        </div>
      </div>

      {/* Demo Data Transparency Notice */}
      {hasDemoItems && (
        <div className="flex items-start gap-3 p-4 bg-gold-100 border border-gold-500/40 rounded-sm text-xs text-forest-950">
          <Info className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
          <p>
            <strong>Demo Data Notice:</strong> Listings marked <em>Demo Data</em> are realistic Pune sample entries created to showcase layout, unit conversions (1 Guntha = 1,089 sq. ft.), and analysis tools. Live inventory can be added or edited anytime via the Admin Panel.
          </p>
        </div>
      )}

      {/* Results Header */}
      <div className="flex items-center justify-between text-sm text-charcoal-600">
        <span>
          Showing <strong className="text-forest-950">{properties.length}</strong> Pune land &amp; plot listing{properties.length === 1 ? '' : 's'}
        </span>
        <span className="text-xs">1 Guntha = 1,089 sq. ft.</span>
      </div>

      {/* Listing Grid */}
      {loading ? (
        <div className="py-16 flex flex-col items-center justify-center text-charcoal-500 gap-3">
          <Loader2 className="w-7 h-7 animate-spin text-forest-800" />
          <span className="text-sm">Loading Pune land listings...</span>
        </div>
      ) : error ? (
        <div className="p-6 bg-red-50 border border-red-200 text-red-800 rounded-sm text-sm">
          {error}
        </div>
      ) : properties.length === 0 ? (
        <div className="py-16 px-6 bg-ivory-50 border border-ivory-300 rounded-sm text-center space-y-3">
          <p className="font-serif text-2xl text-forest-950">No matching Pune plots found</p>
          <p className="text-sm text-charcoal-600">
            Try clearing budget or plot size limits, or contact Gokarna Realty directly with your custom Pune requirement.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm"
          >
            Show All Pune Listings
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {properties.map((property) => (
            <PropertyCard key={property.propertyId} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}

