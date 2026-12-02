import React from 'react';
import Link from 'next/link';
import { MapPin, Phone, Instagram, MessageCircle, ShieldAlert } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '@/lib/formatters';

export function Footer() {
  return (
    <footer className="bg-forest-950 text-ivory-200 border-t border-gold-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <h3 className="font-serif text-2xl text-ivory-50 font-semibold tracking-wide">
                Gokarna Realty
              </h3>
              <p className="text-xs uppercase tracking-[0.22em] text-gold-400 mt-1">
                Pune Land &amp; Plot Advisory
              </p>
            </div>
            <p className="text-sm text-ivory-300/80 leading-relaxed">
              Dedicated exclusively to residential, commercial, and agricultural land parcels across Pune city, Maharashtra.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-gold-400">
              <MapPin className="w-4 h-4" />
              <span>Pune City, Maharashtra, India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-ivory-50 mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-ivory-300/80">
              <li>
                <Link href="/properties" className="hover:text-gold-400 transition-colors">
                  Properties for Sale
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-gold-400 transition-colors">
                  Explore Pune Locations
                </Link>
              </li>
              <li>
                <Link href="/analysis" className="hover:text-gold-400 transition-colors">
                  Land Investment Analysis
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors">
                  About Gokarna Realty
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">
                  Contact &amp; Site Visit
                </Link>
              </li>
            </ul>
          </div>

          {/* Pune Corridors */}
          <div>
            <h4 className="font-serif text-lg text-ivory-50 mb-4">Pune Localities</h4>
            <ul className="space-y-2.5 text-sm text-ivory-300/80">
              {['Baner', 'Bavdhan', 'Kharadi', 'Pirangut', 'Undri', 'Wagholi'].map((loc) => (
                <li key={loc}>
                  <Link
                    href={`/properties?locality=${encodeURIComponent(loc)}`}
                    className="hover:text-gold-400 transition-colors"
                  >
                    Plots in {loc}, Pune
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Connect */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg text-ivory-50">Direct Connect</h4>
            <div className="space-y-3 text-sm">
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="flex items-center gap-2.5 text-ivory-200 hover:text-gold-400 transition-colors"
              >
                <Phone className="w-4 h-4 text-gold-400" />
                <span>
                  {BUSINESS_CONFIG.phoneDisplay}
                  {BUSINESS_CONFIG.isDemoContact && (
                    <span className="ml-1.5 text-[10px] uppercase tracking-wider text-gold-400/80">
                      (Demo)
                    </span>
                  )}
                </span>
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ivory-200 hover:text-gold-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-400" />
                <span>WhatsApp Land Desk</span>
              </a>
              <a
                href={BUSINESS_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-ivory-200 hover:text-gold-400 transition-colors"
              >
                <Instagram className="w-4 h-4 text-gold-400" />
                <span>{BUSINESS_CONFIG.instagramHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Transparency Disclaimer */}
        <div className="mt-12 pt-8 border-t border-forest-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-ivory-300/70">
          <div className="flex items-start gap-2 max-w-3xl">
            <ShieldAlert className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
            <p>
              <strong>Transparency Notice:</strong> Listings marked &ldquo;Demo Sample&rdquo; contain representative sample data for illustration. Verified ownership documents (7/12 extract, zone certificates, NA orders) and exact pricing are shared strictly on verification with Gokarna Realty. Calculated ₹/sq.ft. and ₹/guntha metrics are mathematical ratios, not guaranteed investment returns.
            </p>
          </div>
          <p className="shrink-0">&copy; {new Date().getFullYear()} Gokarna Realty, Pune.</p>
        </div>
      </div>
    </footer>
  );
}

