import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import {
  MapPin,
  ShieldCheck,
  FileSearch,
  Instagram,
  ArrowRight,
  Compass,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/formatters';

export const metadata: Metadata = {
  title: 'About Gokarna Realty',
  description:
    'Learn about Gokarna Realty — a land and plot-focused real estate advisory operating exclusively in Pune city, Maharashtra.',
};

const PRINCIPLES = [
  {
    icon: MapPin,
    title: 'Pune-Only Mandate',
    text: 'We operate strictly within Pune city and its immediate metropolitan corridors. We do not dilute our focus with Mumbai, Nashik, or out-of-region properties.',
  },
  {
    icon: FileSearch,
    title: 'Verification First',
    text: 'Land transactions hinge on clear title and zoning. We highlight what is verified versus what requires independent legal or PMC/PMRDA verification.',
  },
  {
    icon: ShieldCheck,
    title: 'No Unverified Claims',
    text: 'We never publish fabricated customer testimonials, guaranteed ROI percentages, or assumed approvals. Only factual metrics and documented site visits.',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory-100">
      {/* Hero Banner */}
      <section className="relative py-20 bg-forest-950 text-ivory-100 overflow-hidden">
        <img
          src="/images/plot-bavdhan-hillview.jpg"
          alt="Pune hillside land plots"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-5">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
            <Compass className="w-4 h-4" />
            <span>About Gokarna Realty</span>
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-ivory-50 leading-tight">
            Focused on Land &amp; Plots Across Pune City
          </h1>
          <p className="text-base text-ivory-200/90 leading-relaxed">
            Gokarna Realty helps buyers, builders, and long-term landowners discover, evaluate, and acquire residential, commercial, and agricultural plots across Pune, Maharashtra — with clarity and transparent ground inspections.
          </p>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {PRINCIPLES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-ivory-50 border border-ivory-300 rounded-sm p-6 shadow-card space-y-3"
              >
                <div className="w-10 h-10 rounded-sm bg-forest-900 text-gold-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-2xl font-semibold text-forest-950">{item.title}</h2>
                <p className="text-sm text-charcoal-700 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>

        {/* Documentation Guidance */}
        <div className="bg-ivory-50 border border-ivory-300 rounded-sm p-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 block">
              Due Diligence Checklist
            </span>
            <h2 className="font-serif text-3xl font-semibold text-forest-950">
              What We Encourage Every Pune Land Buyer to Verify
            </h2>
            <p className="text-sm text-charcoal-700 leading-relaxed">
              During every property consultation and site visit, Gokarna Realty encourages formal verification of essential Maharashtra land records through qualified legal counsel:
            </p>
            <ul className="space-y-2 text-sm text-charcoal-800 list-disc pl-5">
              <li>Latest 7/12 (Satbara) extract and mutation entries (Ferfar)</li>
              <li>Zone confirmation under PMC / PMRDA Development Plan</li>
              <li>Non-Agricultural (NA) conversion order where applicable</li>
              <li>Physical plot demarcation &amp; legal road access (Vahiwat / DP road)</li>
            </ul>
          </div>

          <div className="bg-forest-950 text-ivory-100 p-7 rounded-sm border border-gold-500/40 space-y-5">
            <h3 className="font-serif text-2xl font-semibold text-ivory-50">
              Follow Our Ground Updates
            </h3>
            <p className="text-sm text-ivory-300/85 leading-relaxed">
              See aerial site walks, Pune plot availability updates, and land insights on our Instagram channel {BUSINESS_CONFIG.instagramHandle}.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-gold-500 text-forest-950 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-gold-400 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Visit Instagram</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 border border-ivory-200/30 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold-400 transition-colors"
              >
                <span>Schedule Site Visit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

