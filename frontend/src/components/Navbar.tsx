'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/formatters';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties for Sale' },
  { href: '/locations', label: 'Explore Pune' },
  { href: '/analysis', label: 'Land Analysis' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact & Site Visit' },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300/80 bg-ivory-100/95 backdrop-blur-md">
      {/* Top subtle Pune-only ribbon */}
      <div className="bg-forest-950 text-ivory-200 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-gold-400" />
            <span>Exclusively Serving Pune City &amp; Immediate Pune Corridors, Maharashtra</span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-400 transition-colors"
            >
              Instagram: {BUSINESS_CONFIG.instagramHandle}
            </a>
            <Link href="/admin" className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-200 transition-colors">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-sm bg-forest-900 border border-gold-500/60 flex items-center justify-center text-gold-400 font-serif text-xl font-semibold tracking-wider group-hover:bg-forest-800 transition-colors">
              G
            </div>
            <div>
              <span className="block font-serif text-2xl font-semibold text-forest-950 tracking-wide leading-none">
                Gokarna Realty
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-gold-600 mt-1">
                Pune Land &amp; Plots
              </span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative py-1 ${
                    active
                      ? 'text-forest-900 font-semibold'
                      : 'text-charcoal-700 hover:text-forest-800'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider border border-forest-900/20 text-forest-900 rounded-sm hover:border-forest-900 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-600" />
              <span>Call Advisory</span>
            </a>
            <Link
              href="/contact#site-visit"
              className="inline-flex items-center px-5 py-2.5 text-xs font-semibold uppercase tracking-wider bg-forest-900 text-ivory-100 rounded-sm hover:bg-forest-800 transition-colors border border-gold-500/30"
            >
              Book Site Visit
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden p-2 text-forest-950 rounded-sm border border-ivory-300"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden border-t border-ivory-300 bg-ivory-50 px-4 py-5 space-y-3">
          {NAV_LINKS.map((link) => {
            const active = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`block py-2 px-3 rounded-sm text-sm font-medium ${
                  active
                    ? 'bg-forest-900 text-ivory-100'
                    : 'text-charcoal-800 hover:bg-ivory-200'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-ivory-300 flex flex-col gap-2.5">
            <a
              href={BUSINESS_CONFIG.phoneHref}
              className="inline-flex items-center justify-center gap-2 py-2.5 px-4 border border-forest-900 text-forest-900 rounded-sm text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>{BUSINESS_CONFIG.phoneDisplay}</span>
            </a>
            <Link
              href="/contact#site-visit"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center py-2.5 px-4 bg-forest-900 text-ivory-100 rounded-sm text-sm font-medium"
            >
              Book a Pune Site Visit
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

