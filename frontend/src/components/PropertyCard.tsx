'use client';

import React from 'react';
import Link from 'next/link';
import {
  MapPin,
  Maximize2,
  Route,
  MessageCircle,
  ArrowUpRight,
  Scale,
  Video,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { PropertyListing } from '@/lib/types';
import { buildWhatsAppUrl, formatExactINR, formatINR } from '@/lib/formatters';
import { useCompare } from './CompareContext';

interface PropertyCardProps {
  property: PropertyListing;
}

const AVAILABILITY_STYLES: Record<string, string> = {
  Available: 'bg-forest-900 text-ivory-100 border-gold-500/40',
  Reserved: 'bg-gold-500 text-forest-950 border-gold-600/40',
  Sold: 'bg-charcoal-800 text-ivory-200 border-charcoal-700',
};

export function PropertyCard({ property }: PropertyCardProps) {
  const { isSelected, toggleCompare } = useCompare();
  const compared = isSelected(property.propertyId);
  const coverImage = property.images?.[0]?.url || '/images/hero-pune-aerial.jpg';
  const hasVideo = (property.videos?.length || 0) > 0;
  const isDemo = property.verification?.isDemoData;

  return (
    <article className="group bg-ivory-50 border border-ivory-300 rounded-sm overflow-hidden shadow-card hover:shadow-luxury transition-all duration-300 flex flex-col">
      {/* Media Header */}
      <div className="relative h-60 overflow-hidden bg-forest-950">
        <Link href={`/properties/${encodeURIComponent(property.propertyId)}`} className="block w-full h-full">
          <img
            src={coverImage}
            alt={`${property.title} in ${property.locality}, Pune`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-forest-950/30" />
        </Link>

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap gap-1.5">
            <span
              className={`px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-sm border ${
                AVAILABILITY_STYLES[property.availability] || AVAILABILITY_STYLES.Available
              }`}
            >
              {property.availability}
            </span>
            <span className="px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider rounded-sm bg-ivory-100/95 text-forest-950">
              {property.propertyType}
            </span>
            {isDemo && (
              <span className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-sm bg-gold-200/95 text-forest-950 border border-gold-500/50">
                Demo Data
              </span>
            )}
          </div>

          {hasVideo && (
            <span className="inline-flex items-center gap-1 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-sm bg-forest-950/85 text-gold-400 border border-gold-500/40">
              <Video className="w-3 h-3" />
              <span>Video</span>
            </span>
          )}
        </div>

        {/* Bottom ID & Locality Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between text-ivory-100 pointer-events-none">
          <div>
            <span className="text-[11px] font-mono tracking-wider text-gold-400 uppercase block">
              ID: {property.propertyId}
            </span>
            <div className="flex items-center gap-1 text-sm font-medium">
              <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span>{property.locality}, Pune</span>
            </div>
          </div>
          {property.mapLocation?.googleMapsUrl && (
            <a
              href={property.mapLocation.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto text-[11px] underline text-ivory-200 hover:text-gold-400"
            >
              Map
            </a>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <Link href={`/properties/${encodeURIComponent(property.propertyId)}`}>
            <h3 className="font-serif text-xl font-semibold text-forest-950 group-hover:text-forest-700 transition-colors leading-snug">
              {property.title}
            </h3>
          </Link>

          {/* Price & Unit Rate */}
          <div className="flex items-baseline justify-between gap-2 pt-1 border-t border-ivory-200">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-charcoal-500 block">
                Asking Price
              </span>
              <span className="font-serif text-2xl font-semibold text-forest-900">
                {property.priceOnRequest ? 'Price on Request' : formatINR(property.askingPrice)}
              </span>
            </div>
            {!property.priceOnRequest && property.calculatedMetrics?.pricePerSqFt && (
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider text-charcoal-500 block">
                  Indicative Rate
                </span>
                <span className="text-xs font-semibold text-gold-600">
                  {formatExactINR(property.calculatedMetrics.pricePerSqFt)} / sq.ft.
                </span>
              </div>
            )}
          </div>

          {/* Plot Area & Road Access */}
          <div className="grid grid-cols-2 gap-2.5 pt-2 text-xs">
            <div className="bg-ivory-100 border border-ivory-200 p-2.5 rounded-sm">
              <div className="flex items-center gap-1.5 text-charcoal-500 mb-0.5">
                <Maximize2 className="w-3.5 h-3.5 text-forest-800" />
                <span>Plot Area</span>
              </div>
              <p className="font-semibold text-charcoal-900">
                {property.areaSqFt.toLocaleString('en-IN')} sq. ft.
              </p>
              <p className="text-[11px] text-forest-800 font-medium">
                ({property.areaGuntha} Guntha)
              </p>
            </div>

            <div className="bg-ivory-100 border border-ivory-200 p-2.5 rounded-sm">
              <div className="flex items-center gap-1.5 text-charcoal-500 mb-0.5">
                <Route className="w-3.5 h-3.5 text-forest-800" />
                <span>Road Access</span>
              </div>
              <p className="font-semibold text-charcoal-900 truncate">
                {property.roadAccess?.widthFt
                  ? `${property.roadAccess.widthFt} ft Road`
                  : 'Confirm on Visit'}
              </p>
              <p className="text-[10px] flex items-center gap-1 mt-0.5 text-charcoal-500">
                {property.roadAccess?.verified ? (
                  <>
                    <CheckCircle2 className="w-3 h-3 text-forest-700" />
                    <span>Verified</span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-3 h-3 text-gold-600" />
                    <span>Pending site check</span>
                  </>
                )}
              </p>
            </div>
          </div>

          {/* Verified Amenities Preview */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {property.amenities.slice(0, 2).map((a, idx) => (
                <span
                  key={idx}
                  className="text-[11px] px-2 py-0.5 bg-ivory-200/70 text-charcoal-700 rounded-sm"
                >
                  {a.name}
                  {!a.verified && ' *'}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="pt-3 border-t border-ivory-200 flex items-center gap-2">
          <Link
            href={`/properties/${encodeURIComponent(property.propertyId)}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors"
          >
            <span>Enquire / Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>

          <a
            href={buildWhatsAppUrl(property.propertyId, property.title, property.locality)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center p-2.5 border border-forest-800/30 text-forest-900 rounded-sm hover:bg-forest-100 transition-colors"
            title="Enquire on WhatsApp"
            aria-label={`WhatsApp enquiry for ${property.propertyId}`}
          >
            <MessageCircle className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={() => toggleCompare(property.propertyId)}
            className={`inline-flex items-center justify-center p-2.5 border rounded-sm transition-colors ${
              compared
                ? 'bg-gold-500 border-gold-600 text-forest-950'
                : 'border-ivory-300 text-charcoal-700 hover:border-gold-500'
            }`}
            title={compared ? 'Remove from comparison' : 'Compare plot'}
            aria-label={`Compare ${property.propertyId}`}
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

