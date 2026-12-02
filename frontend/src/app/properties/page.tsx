import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { MapPin } from 'lucide-react';
import { PropertiesCatalogClient } from '@/components/PropertiesCatalogClient';

export const metadata: Metadata = {
  title: 'Properties for Sale in Pune',
  description:
    'Filter residential, commercial, and agricultural land and plots for sale exclusively across Pune localities with Gokarna Realty.',
};

export default function PropertiesPage() {
  return (
    <div className="py-12 sm:py-16 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="border-b border-ivory-300 pb-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>Pune City Exclusive Inventory</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest-950">
            Land &amp; Plots for Sale in Pune
          </h1>
          <p className="text-sm text-charcoal-600 mt-2 max-w-2xl">
            Browse residential NA plots, commercial corner parcels, and agricultural land exclusively across Pune localities. Filter by budget, plot size in sq. ft. or guntha, and availability.
          </p>
        </div>

        <Suspense fallback={<div className="py-12 text-sm text-charcoal-500">Loading filters...</div>}>
          <PropertiesCatalogClient />
        </Suspense>
      </div>
    </div>
  );
}

