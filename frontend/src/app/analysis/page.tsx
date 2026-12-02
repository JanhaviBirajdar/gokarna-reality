import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { Calculator } from 'lucide-react';
import { LandAnalysisClient } from '@/components/LandAnalysisClient';

export const metadata: Metadata = {
  title: 'Land Investment Analysis',
  description:
    'Calculate price per sq. ft. and price per guntha, compare Pune land listings side-by-side, and review verified landmarks with Gokarna Realty.',
};

export default function AnalysisPage() {
  return (
    <div className="py-12 sm:py-16 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="border-b border-ivory-300 pb-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
            <Calculator className="w-4 h-4" />
            <span>Pune Plot Intelligence</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest-950">
            Land Investment Analysis
          </h1>
          <p className="text-sm text-charcoal-600 mt-3 leading-relaxed">
            Evaluate Pune plots objectively. Compute exact price per sq. ft. and price per guntha, compare multiple listings side-by-side, and distinguish verified facts from indicative estimates.
          </p>
        </div>

        <Suspense fallback={<div className="py-10 text-sm text-charcoal-500">Loading analysis tools...</div>}>
          <LandAnalysisClient />
        </Suspense>
      </div>
    </div>
  );
}

