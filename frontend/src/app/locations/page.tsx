import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { MapPin, ArrowRight, Compass, CheckCircle2, Info } from 'lucide-react';
import { fetchPuneLocations } from '@/lib/api';
import { PuneLocationSummary } from '@/lib/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Explore Pune Locations',
  description:
    'Explore Pune city corridors and localities where Gokarna Realty lists residential, commercial, and agricultural plots.',
};

export default async function LocationsPage() {
  let locations: PuneLocationSummary[] = [];
  let offline = false;

  try {
    locations = await fetchPuneLocations();
  } catch {
    offline = true;
  }

  return (
    <div className="py-12 sm:py-16 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-ivory-300 pb-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
            <Compass className="w-4 h-4" />
            <span>Pune City Corridors</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest-950">
            Explore Pune Locations
          </h1>
          <p className="text-sm text-charcoal-600 mt-3 leading-relaxed">
            Gokarna Realty focuses strictly on Pune city and its immediate metropolitan corridors. Explore active localities below and filter live listings by zone.
          </p>
        </div>

        {/* Transparency Note */}
        <div className="flex items-start gap-3 p-4 bg-gold-100 border border-gold-500/40 rounded-sm text-xs text-forest-950">
          <Info className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
          <p>
            <strong>Reliable Context Only:</strong> Corridor highlights describe general Pune geography and civic connectivity. Specific plot zoning (PMC/PMRDA), FSI, and pricing must be verified per individual property dossier.
          </p>
        </div>

        {/* Location Cards */}
        {offline ? (
          <div className="p-8 bg-ivory-50 border border-ivory-300 rounded-sm text-center">
            <p className="font-serif text-xl text-forest-950">Start backend API to view live Pune locality counts.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {locations.map((loc) => (
              <div
                key={loc.name}
                className="bg-ivory-50 border border-ivory-300 rounded-sm p-6 shadow-card flex flex-col justify-between space-y-5 hover:border-gold-500/60 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-gold-600 block">
                        {loc.zone}
                      </span>
                      <h2 className="font-serif text-2xl font-semibold text-forest-950 mt-0.5">
                        {loc.name}, Pune
                      </h2>
                      <p className="text-xs text-charcoal-500 mt-0.5">{loc.corridor}</p>
                    </div>
                    <span className="px-2.5 py-1 bg-forest-900 text-ivory-100 text-[11px] font-semibold rounded-sm shrink-0">
                      {loc.availableListings} Available
                    </span>
                  </div>

                  <p className="text-sm text-charcoal-700 leading-relaxed">{loc.summary}</p>

                  <ul className="space-y-1.5 text-xs text-charcoal-700">
                    {loc.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-forest-700 shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-ivory-200 flex items-center justify-between gap-3">
                  <span className="text-xs text-charcoal-500">
                    {loc.totalListings} total listing{loc.totalListings === 1 ? '' : 's'}
                  </span>
                  <Link
                    href={`/properties?locality=${encodeURIComponent(loc.name)}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:text-gold-600 transition-colors"
                  >
                    <span>View Plots</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pune Map Overview */}
        <div className="bg-ivory-50 border border-ivory-300 rounded-sm p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gold-600" />
            <h2 className="font-serif text-2xl font-semibold text-forest-950">
              Pune City Coverage Map
            </h2>
          </div>
          <p className="text-sm text-charcoal-600">
            All Gokarna Realty listings are verified strictly within Pune city and its immediate corridors.
          </p>
          <div className="aspect-[16/9] max-h-[420px] w-full rounded-sm overflow-hidden border border-ivory-300">
            <iframe
              title="Pune City Map - Gokarna Realty"
              src="https://maps.google.com/maps?q=Pune,Maharashtra,India&z=11&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

