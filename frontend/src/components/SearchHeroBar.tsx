'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, MapPin, IndianRupee, Maximize2 } from 'lucide-react';

const PUNE_LOCALITIES = ['All', 'Baner', 'Bavdhan', 'Kharadi', 'Pirangut', 'Undri', 'Wagholi'];

export function SearchHeroBar() {
  const router = useRouter();
  const [locality, setLocality] = useState('All');
  const [maxBudget, setMaxBudget] = useState('');
  const [minAreaSqFt, setMinAreaSqFt] = useState('');

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (locality && locality !== 'All') params.set('locality', locality);
    if (maxBudget) params.set('maxBudget', maxBudget);
    if (minAreaSqFt) params.set('minAreaSqFt', minAreaSqFt);
    const qs = params.toString();
    router.push(`/properties${qs ? `?${qs}` : ''}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="bg-ivory-50/95 backdrop-blur-md border border-gold-500/40 rounded-sm p-4 sm:p-5 shadow-luxury grid grid-cols-1 md:grid-cols-4 gap-3.5 items-end"
    >
      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-900 mb-1.5">
          <MapPin className="w-3.5 h-3.5 text-gold-600" />
          <span>Pune Locality</span>
        </label>
        <select
          value={locality}
          onChange={(e) => setLocality(e.target.value)}
          className="w-full px-3 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm text-charcoal-900 focus:outline-none focus:border-forest-800"
        >
          {PUNE_LOCALITIES.map((loc) => (
            <option key={loc} value={loc}>
              {loc === 'All' ? 'All Pune Localities' : `${loc}, Pune`}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-900 mb-1.5">
          <IndianRupee className="w-3.5 h-3.5 text-gold-600" />
          <span>Maximum Budget</span>
        </label>
        <select
          value={maxBudget}
          onChange={(e) => setMaxBudget(e.target.value)}
          className="w-full px-3 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm text-charcoal-900 focus:outline-none focus:border-forest-800"
        >
          <option value="">Any Budget</option>
          <option value="15000000">Up to ₹ 1.5 Cr</option>
          <option value="25000000">Up to ₹ 2.5 Cr</option>
          <option value="35000000">Up to ₹ 3.5 Cr</option>
          <option value="50000000">Up to ₹ 5 Cr</option>
        </select>
      </div>

      <div>
        <label className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-forest-900 mb-1.5">
          <Maximize2 className="w-3.5 h-3.5 text-gold-600" />
          <span>Minimum Plot Size</span>
        </label>
        <select
          value={minAreaSqFt}
          onChange={(e) => setMinAreaSqFt(e.target.value)}
          className="w-full px-3 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm text-charcoal-900 focus:outline-none focus:border-forest-800"
        >
          <option value="">Any Plot Size</option>
          <option value="2178">2+ Guntha (2,178+ sq.ft.)</option>
          <option value="4356">4+ Guntha (4,356+ sq.ft.)</option>
          <option value="6534">6+ Guntha (6,534+ sq.ft.)</option>
          <option value="10890">10+ Guntha (10,890+ sq.ft.)</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors h-[42px]"
      >
        <Search className="w-4 h-4 text-gold-400" />
        <span>Explore Pune Plots</span>
      </button>
    </form>
  );
}

