'use client';

import React from 'react';
import Link from 'next/link';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useCompare } from './CompareContext';

export function CompareBar() {
  const { selectedIds, clearCompare, toggleCompare } = useCompare();

  if (selectedIds.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-3xl bg-forest-950 text-ivory-100 border border-gold-500/50 shadow-luxury rounded-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider">
          <Scale className="w-4 h-4" />
          <span>Compare ({selectedIds.length}/3)</span>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {selectedIds.map((id) => (
            <span
              key={id}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-forest-800 border border-gold-500/30 rounded-sm text-xs"
            >
              <span>{id}</span>
              <button
                type="button"
                onClick={() => toggleCompare(id)}
                className="text-ivory-300 hover:text-gold-400"
                aria-label={`Remove ${id} from comparison`}
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={clearCompare}
          className="text-xs text-ivory-300 hover:text-ivory-100 underline"
        >
          Clear
        </button>
        <Link
          href={`/analysis?compare=${encodeURIComponent(selectedIds.join(','))}`}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-gold-500 text-forest-950 font-semibold text-xs uppercase tracking-wider rounded-sm hover:bg-gold-400 transition-colors"
        >
          <span>Compare Land</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}

