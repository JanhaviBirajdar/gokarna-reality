import React from 'react';
import { Instagram, ArrowUpRight, MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '@/lib/formatters';

const DEMO_FEED_UPDATES = [
  {
    id: 'IG-1',
    locality: 'Baner, Pune',
    caption: 'Drone site walk & boundary demarcation inspection for 4-guntha residential plot corridor (Demo Feed Preview).',
    image: '/images/plot-baner-residential.jpg',
    tag: 'Site Walk Preview',
  },
  {
    id: 'IG-2',
    locality: 'Bavdhan, Pune',
    caption: 'Golden-hour elevation perspective across western Pune foothill villa plots near Chandni Chowk (Demo Feed Preview).',
    image: '/images/plot-bavdhan-hillview.jpg',
    tag: 'Aerial Reel Cover',
  },
  {
    id: 'IG-3',
    locality: 'Pirangut, Pune',
    caption: 'Green agricultural & farmhouse parcel documentation checklist walkthrough along Paud Road (Demo Feed Preview).',
    image: '/images/plot-pirangut-agricultural.jpg',
    tag: 'Land Advisory',
  },
];

export function InstagramUpdates() {
  return (
    <section className="py-20 bg-ivory-200/60 border-y border-ivory-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-2">
              <Instagram className="w-4 h-4" />
              <span>Instagram Updates</span>
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-forest-950">
              Latest from {BUSINESS_CONFIG.instagramHandle}
            </h2>
            <p className="text-sm text-charcoal-600 mt-2 max-w-2xl">
              Follow aerial site walks, Pune plot availability alerts, and ground-level updates directly on Instagram. Cards below are sample previews linking to the official profile.
            </p>
          </div>
          <a
            href={BUSINESS_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors shrink-0"
          >
            <Instagram className="w-4 h-4 text-gold-400" />
            <span>Follow @gokarna_realty</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DEMO_FEED_UPDATES.map((item) => (
            <a
              key={item.id}
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-ivory-50 border border-ivory-300 rounded-sm overflow-hidden shadow-card hover:shadow-luxury transition-all"
            >
              <div className="relative h-64 overflow-hidden bg-forest-950">
                <img
                  src={item.image}
                  alt={item.locality}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-ivory-100/95 text-forest-950 text-[10px] font-semibold uppercase tracking-wider rounded-sm">
                  {item.tag} • Demo Preview
                </span>
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-ivory-100 text-xs font-medium">
                  <MapPin className="w-3.5 h-3.5 text-gold-400" />
                  <span>{item.locality}</span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-charcoal-700 leading-relaxed">{item.caption}</p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest-800 mt-3 group-hover:text-gold-600 transition-colors">
                  <span>View on Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

