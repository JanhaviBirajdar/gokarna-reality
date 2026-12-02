import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import {
  MapPin,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Phone,
  ShieldAlert,
  ExternalLink,
  Landmark,
  Calculator,
} from 'lucide-react';
import { fetchPropertyById } from '@/lib/api';
import {
  BUSINESS_CONFIG,
  buildWhatsAppUrl,
  formatExactINR,
  formatINR,
} from '@/lib/formatters';
import { PropertyMediaGallery } from '@/components/PropertyMediaGallery';
import { EnquiryForm } from '@/components/EnquiryForm';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  try {
    const property = await fetchPropertyById(id);
    if (!property) {
      return { title: 'Property Not Found' };
    }
    return {
      title: `${property.title} (${property.propertyId}) — ${property.locality}, Pune`,
      description: `${property.propertyType} plot of ${property.areaSqFt.toLocaleString('en-IN')} sq. ft. (${property.areaGuntha} guntha) in ${property.locality}, Pune with Gokarna Realty.`,
    };
  } catch {
    return { title: 'Property Details' };
  }
}

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await fetchPropertyById(id);

  if (!property) {
    notFound();
  }

  const lat = property.mapLocation?.lat || 18.5204;
  const lng = property.mapLocation?.lng || 73.8567;
  const mapEmbedUrl = `https://maps.google.com/maps?q=${lat},${lng}&z=14&output=embed`;

  return (
    <div className="py-10 sm:py-14 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900 hover:text-gold-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pune Listings</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm">
              {property.availability}
            </span>
            <span className="px-3 py-1 bg-ivory-200 text-forest-950 text-xs font-semibold uppercase tracking-wider rounded-sm">
              {property.propertyType}
            </span>
            {property.verification?.isDemoData && (
              <span className="px-3 py-1 bg-gold-200 text-forest-950 border border-gold-500/50 text-xs font-semibold uppercase tracking-wider rounded-sm">
                Demo Sample Data
              </span>
            )}
          </div>
        </div>

        {/* Title Header */}
        <div className="border-b border-ivory-300 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-600 block">
              Property ID: {property.propertyId}
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-forest-950">
              {property.title}
            </h1>
            <div className="flex items-center gap-2 text-sm text-charcoal-700">
              <MapPin className="w-4 h-4 text-gold-600" />
              <span>{property.locality}, Pune, Maharashtra</span>
            </div>
          </div>

          <div className="bg-ivory-50 border border-gold-500/40 rounded-sm px-6 py-4 min-w-[260px]">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-charcoal-500 block">
              Asking Price
            </span>
            <p className="font-serif text-3xl font-semibold text-forest-900 mt-0.5">
              {property.priceOnRequest ? 'Price on Request' : formatINR(property.askingPrice)}
            </p>
            {!property.priceOnRequest && property.calculatedMetrics?.pricePerSqFt && (
              <p className="text-xs text-gold-600 font-medium mt-1">
                {formatExactINR(property.calculatedMetrics.pricePerSqFt)} / sq.ft. &bull;{' '}
                {formatExactINR(property.calculatedMetrics.pricePerGuntha)} / guntha
              </p>
            )}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Media + Specs + Landmarks + Map */}
          <div className="lg:col-span-7 space-y-8">
            <PropertyMediaGallery
              title={property.title}
              images={property.images}
              videos={property.videos}
            />

            {/* Key Dimensions & Automatic Rates */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-ivory-50 border border-ivory-300 p-4 rounded-sm">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                  Area (Sq. Ft.)
                </span>
                <span className="font-serif text-2xl font-semibold text-forest-950">
                  {property.areaSqFt.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="bg-ivory-50 border border-ivory-300 p-4 rounded-sm">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                  Area (Guntha)
                </span>
                <span className="font-serif text-2xl font-semibold text-forest-950">
                  {property.areaGuntha}
                </span>
              </div>
              <div className="bg-ivory-50 border border-ivory-300 p-4 rounded-sm">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                  Calc. ₹ / Sq. Ft.
                </span>
                <span className="font-serif text-2xl font-semibold text-forest-900">
                  {property.calculatedMetrics?.pricePerSqFt
                    ? formatExactINR(property.calculatedMetrics.pricePerSqFt)
                    : 'On Request'}
                </span>
              </div>
              <div className="bg-ivory-50 border border-ivory-300 p-4 rounded-sm">
                <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                  Calc. ₹ / Guntha
                </span>
                <span className="font-serif text-2xl font-semibold text-forest-900">
                  {property.calculatedMetrics?.pricePerGuntha
                    ? formatINR(property.calculatedMetrics.pricePerGuntha)
                    : 'On Request'}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="bg-ivory-50 border border-ivory-300 p-6 rounded-sm space-y-3">
              <h2 className="font-serif text-2xl font-semibold text-forest-950">
                Property Overview
              </h2>
              <p className="text-sm text-charcoal-700 leading-relaxed">
                {property.description || 'Pune land listing managed by Gokarna Realty.'}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href={`/analysis?compare=${encodeURIComponent(property.propertyId)}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600"
                >
                  <Calculator className="w-4 h-4" />
                  <span>Analyze &amp; Compare in Land Tool</span>
                </Link>
              </div>
            </div>

            {/* Verified Facts vs Pending Disclosures */}
            <div className="bg-ivory-50 border border-ivory-300 p-6 rounded-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-forest-950">
                  Road Access, Amenities &amp; Verification Status
                </h2>
                <span className="text-xs px-2.5 py-1 bg-gold-100 border border-gold-500/40 text-forest-950 rounded-sm font-medium">
                  Status: {property.verification?.verificationStatus || 'Pending Verification'}
                </span>
              </div>

              <div className="p-4 bg-ivory-100 border border-ivory-200 rounded-sm space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-charcoal-600">
                    Road Access
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      property.roadAccess?.verified ? 'text-forest-800' : 'text-gold-600'
                    }`}
                  >
                    {property.roadAccess?.verified ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                      </>
                    ) : (
                      <>
                        <AlertCircle className="w-3.5 h-3.5" /> Unverified / Confirm on Site
                      </>
                    )}
                  </span>
                </div>
                <p className="text-sm font-medium text-charcoal-900">
                  {property.roadAccess?.widthFt
                    ? `${property.roadAccess.widthFt} ft — ${property.roadAccess.roadType || 'Approach Road'}`
                    : 'Approach details shared during site visit'}
                </p>
                {property.roadAccess?.note && (
                  <p className="text-xs text-charcoal-600">{property.roadAccess.note}</p>
                )}
              </div>

              {property.amenities && property.amenities.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-600 mb-3">
                    Listed Amenities &amp; Site Features
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {property.amenities.map((a, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 bg-white border border-ivory-200 rounded-sm text-sm"
                      >
                        <span className="text-charcoal-800">{a.name}</span>
                        {a.verified ? (
                          <span className="text-[11px] font-medium text-forest-800 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-gold-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> Indicative
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Legal & Ownership Clarity */}
              <div className="p-4 bg-forest-950 text-ivory-200 rounded-sm space-y-2 text-xs">
                <div className="flex items-center gap-2 text-gold-400 font-semibold uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4" />
                  <span>Ownership &amp; Approvals Disclosure</span>
                </div>
                <p>{property.verification?.ownershipNote}</p>
                <p className="text-ivory-300/80">{property.verification?.approvalNote}</p>
              </div>
            </div>

            {/* Landmarks & Infrastructure */}
            {property.landmarks && property.landmarks.length > 0 && (
              <div className="bg-ivory-50 border border-ivory-300 p-6 rounded-sm space-y-4">
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-gold-600" />
                  <h2 className="font-serif text-2xl font-semibold text-forest-950">
                    Nearby Landmarks &amp; Pune Infrastructure
                  </h2>
                </div>
                <div className="divide-y divide-ivory-200">
                  {property.landmarks.map((lm, idx) => (
                    <div key={idx} className="py-3 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <p className="font-medium text-charcoal-900">{lm.name}</p>
                        <p className="text-xs text-charcoal-500">{lm.category}</p>
                      </div>
                      <div className="text-right">
                        <span className="font-semibold text-forest-900 block">
                          {lm.distanceKm !== null ? `${lm.distanceKm} km` : 'Nearby'}
                        </span>
                        <span className="text-[10px] text-charcoal-500">
                          {lm.verified ? 'Verified distance' : 'Approx. estimate'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Google Maps Integration */}
            <div className="bg-ivory-50 border border-ivory-300 p-6 rounded-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-2xl font-semibold text-forest-950">
                  Pune Map Location
                </h2>
                <a
                  href={property.mapLocation?.googleMapsUrl || `https://maps.google.com/?q=${lat},${lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-800 hover:text-gold-600"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              {property.mapLocation?.addressNote && (
                <p className="text-xs text-charcoal-600">{property.mapLocation.addressNote}</p>
              )}
              <div className="aspect-[16/9] w-full rounded-sm overflow-hidden border border-ivory-300">
                <iframe
                  title={`Map of ${property.title}`}
                  src={mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Instant WhatsApp, Call, Enquiry & Site Visit */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-forest-950 text-ivory-100 p-6 rounded-sm border border-gold-500/40 space-y-4">
              <h3 className="font-serif text-2xl font-semibold text-ivory-50">
                Direct Advisory for {property.propertyId}
              </h3>
              <p className="text-xs text-ivory-300/85 leading-relaxed">
                Connect directly with Gokarna Realty to confirm exact availability, review verified land papers, or schedule a guided site visit in {property.locality}, Pune.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={buildWhatsAppUrl(property.propertyId, property.title, property.locality)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-gold-500 text-forest-950 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-gold-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 border border-ivory-200/30 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:border-gold-400 hover:text-gold-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-gold-400" />
                  <span>Call Business</span>
                </a>
              </div>
            </div>

            <EnquiryForm
              mode="enquiry"
              defaultPropertyId={property.propertyId}
              defaultPropertyTitle={property.title}
              heading="Enquire About This Plot"
              subtitle="Ask about ownership records, exact dimensions, or price negotiations."
            />

            <EnquiryForm
              mode="site_visit"
              defaultPropertyId={property.propertyId}
              defaultPropertyTitle={property.title}
              heading="Request a Site Visit"
              subtitle={`Schedule an escorted plot inspection in ${property.locality}, Pune.`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

