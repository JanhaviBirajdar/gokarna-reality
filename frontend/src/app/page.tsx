import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  ShieldCheck,
  Compass,
  FileCheck2,
  Phone,
  MessageCircle,
  ArrowRight,
  Calculator,
} from 'lucide-react';
import { fetchProperties } from '@/lib/api';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/lib/formatters';
import { PropertyListing } from '@/lib/types';
import { SearchHeroBar } from '@/components/SearchHeroBar';
import { PropertyCard } from '@/components/PropertyCard';
import { InstagramUpdates } from '@/components/InstagramUpdates';
import { EnquiryForm } from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

const WHY_CHOOSE_ITEMS = [
  {
    icon: MapPin,
    title: 'Exclusively Pune City',
    description:
      'Focused solely on Pune localities — from Baner, Bavdhan, and Pirangut in the west to Kharadi, Wagholi, and Undri in the east and south.',
  },
  {
    icon: FileCheck2,
    title: 'Facts vs. Estimates Clarity',
    description:
      'We separate verified site facts (road width, amenities, landmarks) from unverified disclosures and indicative price-per-sq.ft. calculations.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Due Diligence',
    description:
      'Guidance toward checking 7/12 extracts, zone certificates, demarcation boundaries, and PMC/PMRDA sanctioned layouts prior to commitment.',
  },
  {
    icon: Compass,
    title: 'Guided On-Site Visits',
    description:
      'Every plot inspection is coordinated on-ground so you can evaluate approach roads, surroundings, and actual topography firsthand.',
  },
];

export default async function HomePage() {
  let featuredProperties: PropertyListing[] = [];
  let apiOffline = false;

  try {
    featuredProperties = await fetchProperties({ featured: 'true' });
    if (featuredProperties.length === 0) {
      featuredProperties = (await fetchProperties()).slice(0, 4);
    }
  } catch {
    apiOffline = true;
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[84vh] flex items-center bg-forest-950 overflow-hidden">
        <img
          src="/images/hero-pune-aerial.jpg"
          alt="Aerial view of Pune residential and hillside land plots"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="luxury-gradient-overlay absolute inset-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-sm bg-forest-950/75 border border-gold-500/50 text-gold-400 text-xs font-semibold uppercase tracking-[0.2em]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Pune Land &amp; Plot Specialists</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold text-ivory-50 leading-[1.08]">
              Find Your Land.
              <span className="block text-gold-400">Build Your Future.</span>
            </h1>

            <p className="text-lg sm:text-xl text-ivory-200/90 max-w-2xl leading-relaxed font-light">
              Explore land and plots across Pune with Gokarna Realty.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-500 text-forest-950 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-gold-400 transition-colors"
              >
                <span>Browse Pune Listings</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-forest-950/80 border border-ivory-200/40 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold-400 hover:text-gold-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-400" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-forest-950/60 border border-ivory-200/20 text-ivory-200 text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>Call Desk</span>
              </a>
            </div>
          </div>

          {/* Search Filter Bar */}
          <div className="mt-12">
            <SearchHeroBar />
          </div>
        </div>
      </section>

      {/* Featured Pune Listings */}
      <section className="py-20 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 block mb-2">
                Curated Pune Portfolio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-950">
                Featured Land &amp; Plot Listings
              </h2>
              <p className="text-sm text-charcoal-600 mt-2 max-w-2xl">
                Every parcel listed below is located within Pune, Maharashtra. Sample entries are clearly marked as Demo Data until replaced via the Admin Panel.
              </p>
            </div>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900 border-b border-gold-500 pb-1 hover:text-gold-600 transition-colors shrink-0"
            >
              <span>View All Pune Properties</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {apiOffline ? (
            <div className="p-8 bg-ivory-50 border border-ivory-300 rounded-sm text-center space-y-2">
              <p className="font-serif text-xl text-forest-950">Backend API Connection Pending</p>
              <p className="text-sm text-charcoal-600">
                Start the Express backend server to browse live and demo Pune land listings.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {featuredProperties.slice(0, 6).map((property) => (
                <PropertyCard key={property.propertyId} property={property} />
              ))}
            </div>
          )}

          {/* Land Analysis Banner */}
          <div className="mt-12 bg-forest-900 text-ivory-100 rounded-sm p-6 sm:p-8 border border-gold-500/40 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-forest-800 border border-gold-500/40 rounded-sm text-gold-400 shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-ivory-50">
                  Compare Plots &amp; Analyze ₹/Sq.Ft. and ₹/Guntha
                </h3>
                <p className="text-sm text-ivory-300/85 mt-1 max-w-2xl">
                  Use our Pune Land Investment Analysis tool to compute exact square-foot and guntha rates, compare up to 3 parcels side by side, and inspect nearby infrastructure.
                </p>
              </div>
            </div>
            <Link
              href="/analysis"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 text-forest-950 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-gold-400 transition-colors shrink-0"
            >
              <span>Open Land Analysis</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Gokarna Realty */}
      <section className="py-20 bg-forest-950 text-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 block mb-2">
              The Gokarna Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-ivory-50">
              Why Choose Gokarna Realty in Pune
            </h2>
            <p className="text-sm text-ivory-300/80 mt-3 leading-relaxed">
              Land acquisition demands local clarity and factual verification — never inflated promises or unverified claims.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-6 bg-forest-900/70 border border-gold-500/25 rounded-sm space-y-3 hover:border-gold-500/60 transition-colors"
                >
                  <div className="w-10 h-10 rounded-sm bg-forest-800 border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-ivory-50">{item.title}</h3>
                  <p className="text-sm text-ivory-300/80 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instagram Feed Preview */}
      <InstagramUpdates />

      {/* Direct Customer Enquiry Section */}
      <section className="py-20 bg-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 block">
                Speak With Pune Land Advisors
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-950">
                Looking for a Specific Plot Size or Pune Locality?
              </h2>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                Share your preferred Pune corridor, plot area in guntha or sq. ft., and intended use (residential, commercial, or agricultural). Our team coordinates site inspections and verified document reviews directly.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold-400" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-forest-900 text-forest-900 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-100 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-600" />
                  <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                mode="enquiry"
                heading="Send a Land Enquiry"
                subtitle="Submit your contact details and property ID (if applicable) for a direct callback."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

