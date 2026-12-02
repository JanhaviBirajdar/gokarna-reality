import React from 'react';
import type { Metadata } from 'next';
import { Phone, MessageCircle, MapPin, Instagram } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/lib/formatters';
import { EnquiryForm } from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Contact & Site Visit',
  description:
    'Contact Gokarna Realty in Pune via phone, WhatsApp, enquiry form, or book a guided land site visit.',
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 bg-ivory-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="border-b border-ivory-300 pb-6 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
            <MapPin className="w-4 h-4" />
            <span>Pune Advisory Desk</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-forest-950">
            Contact &amp; Book a Pune Site Visit
          </h1>
          <p className="text-sm text-charcoal-600 mt-3 leading-relaxed">
            Reach out directly for verified plot documentation, pricing discussions, or to schedule an escorted inspection anywhere in Pune.
          </p>
        </div>

        {/* Direct Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="bg-forest-950 text-ivory-100 p-6 rounded-sm border border-gold-500/40 hover:border-gold-400 transition-colors space-y-2"
          >
            <Phone className="w-6 h-6 text-gold-400" />
            <h2 className="font-serif text-2xl font-semibold">Call Business</h2>
            <p className="text-sm text-ivory-200">{BUSINESS_CONFIG.phoneDisplay}</p>
            <span className="text-xs text-gold-400 block">
              {BUSINESS_CONFIG.isDemoContact
                ? 'Configure NEXT_PUBLIC_PHONE_NUMBER for live number'
                : 'Tap to call Pune desk'}
            </span>
          </a>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-forest-900 text-ivory-100 p-6 rounded-sm border border-gold-500/40 hover:border-gold-400 transition-colors space-y-2"
          >
            <MessageCircle className="w-6 h-6 text-gold-400" />
            <h2 className="font-serif text-2xl font-semibold">WhatsApp Enquiry</h2>
            <p className="text-sm text-ivory-200">Instant land &amp; plot assistance</p>
            <span className="text-xs text-gold-400 block">Start WhatsApp chat &rarr;</span>
          </a>

          <a
            href={BUSINESS_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-ivory-50 text-forest-950 p-6 rounded-sm border border-ivory-300 hover:border-gold-500 transition-colors space-y-2"
          >
            <Instagram className="w-6 h-6 text-gold-600" />
            <h2 className="font-serif text-2xl font-semibold">Instagram</h2>
            <p className="text-sm text-charcoal-700">{BUSINESS_CONFIG.instagramHandle}</p>
            <span className="text-xs text-forest-800 font-medium block">
              View site updates &amp; reels &rarr;
            </span>
          </a>
        </div>

        {/* Contact Form & Site Visit Form Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <EnquiryForm
            mode="enquiry"
            heading="General & Property Enquiry"
            subtitle="Send your name, phone number, optional Property ID, and enquiry message."
          />

          <div id="site-visit">
            <EnquiryForm
              mode="site_visit"
              heading="Site Visit Request Form"
              subtitle="Pick your preferred Pune inspection date and time slot."
            />
          </div>
        </div>

        {/* Google Maps Integration */}
        <div className="bg-ivory-50 border border-ivory-300 rounded-sm p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-forest-950">
                Pune Service Region — Google Maps
              </h2>
              <p className="text-xs text-charcoal-600 mt-1">
                Operating exclusively across Pune city localities, Maharashtra, India.
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Pune,Maharashtra,India"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-wider text-forest-900 underline"
            >
              Open Google Maps
            </a>
          </div>
          <div className="aspect-[16/9] max-h-[420px] w-full rounded-sm overflow-hidden border border-ivory-300">
            <iframe
              title="Gokarna Realty Pune Map"
              src="https://maps.google.com/maps?q=Pune,Maharashtra,India&z=12&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

