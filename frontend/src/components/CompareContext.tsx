'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { PropertyListing } from '@/lib/types';

interface CompareContextValue {
  selectedIds: string[];
  toggleCompare: (propertyId: string) => void;
  clearCompare: () => void;
  isSelected: (propertyId: string) => boolean;
}

const CompareContext = createContext<CompareContextValue>({
  selectedIds: [],
  toggleCompare: () => {},
  clearCompare: () => {},
  isSelected: () => false,
});

const STORAGE_KEY = 'gokarna_compare_ids';

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setSelectedIds(parsed.slice(0, 3));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persist = (next: string[]) => {
    setSelectedIds(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const toggleCompare = (propertyId: string) => {
    if (selectedIds.includes(propertyId)) {
      persist(selectedIds.filter((id) => id !== propertyId));
      return;
    }
    if (selectedIds.length >= 3) {
      persist([...selectedIds.slice(1), propertyId]);
      return;
    }
    persist([...selectedIds, propertyId]);
  };

  const clearCompare = () => persist([]);
  const isSelected = (propertyId: string) => selectedIds.includes(propertyId);

  return (
    <CompareContext.Provider value={{ selectedIds, toggleCompare, clearCompare, isSelected }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}

export function filterCompareProperties(all: PropertyListing[], ids: string[]): PropertyListing[] {
  return ids.map((id) => all.find((p) => p.propertyId === id)).filter(Boolean) as PropertyListing[];
}

