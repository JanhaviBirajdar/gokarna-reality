'use client';

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  Calculator,
  Scale,
  CheckCircle2,
  AlertCircle,
  Landmark,
  ShieldAlert,
  ArrowUpRight,
  Plus,
  X,
} from 'lucide-react';
import { fetchProperties } from '@/lib/api';
import { PropertyListing } from '@/lib/types';
import { formatExactINR, formatINR, SQFT_PER_GUNTHA } from '@/lib/formatters';
import { useCompare } from './CompareContext';

export function LandAnalysisClient() {
  const searchParams = useSearchParams();
  const { selectedIds, toggleCompare } = useCompare();

  const [allProperties, setAllProperties] = useState<PropertyListing[]>([]);
  const [loading, setLoading] = useState(true);

  // Custom Interactive Rate & Guntha Calculator
  const [calcInputMode, setCalcInputMode] = useState<'sqft' | 'guntha'>('sqft');
  const [calcAreaInput, setCalcAreaInput] = useState('4356');
  const [calcTotalPrice, setCalcTotalPrice] = useState('28500000');

  useEffect(() => {
    fetchProperties()
      .then((items) => setAllProperties(items))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Determine which properties to compare (query param or context or default first 2 available)
  const queryCompare = searchParams.get('compare');
  const queryIds = queryCompare
    ? queryCompare
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const activeIds =
    queryIds.length > 0
      ? queryIds.slice(0, 3)
      : selectedIds.length > 0
      ? selectedIds
      : allProperties.slice(0, 2).map((p) => p.propertyId);

  const comparedProperties = activeIds
    .map((id) => allProperties.find((p) => p.propertyId === id))
    .filter(Boolean) as PropertyListing[];

  // Calculator math
  const numericArea = Number(calcAreaInput) || 0;
  const areaSqFt = calcInputMode === 'sqft' ? numericArea : numericArea * SQFT_PER_GUNTHA;
  const areaGuntha = calcInputMode === 'guntha' ? numericArea : numericArea / SQFT_PER_GUNTHA;
  const numericPrice = Number(calcTotalPrice) || 0;
  const calcPerSqFt = areaSqFt > 0 && numericPrice > 0 ? Math.round(numericPrice / areaSqFt) : 0;
  const calcPerGuntha = areaGuntha > 0 && numericPrice > 0 ? Math.round(numericPrice / areaGuntha) : 0;

  return (
    <div className="space-y-12">
      {/* Verified Facts vs Estimates Banner */}
      <div className="bg-forest-950 text-ivory-100 rounded-sm p-5 sm:p-6 border border-gold-500/40 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm space-y-1">
          <p className="font-semibold text-gold-400 uppercase tracking-wider text-xs">
            Verified Facts vs. Indicative Calculations
          </p>
          <p className="text-ivory-200/90 leading-relaxed">
            Price per sq. ft. and price per guntha are computed mathematically from listed asking price and plot area (<strong>1 Guntha = 1,089 sq. ft.</strong>). Gokarna Realty does <strong>not</strong> project speculative returns or unverified appreciation percentages. Each row explicitly indicates whether attributes are verified or pending site verification.
          </p>
        </div>
      </div>

      {/* Interactive Calculator */}
      <section className="bg-ivory-50 border border-ivory-300 rounded-sm p-6 sm:p-8 shadow-card space-y-6">
        <div className="flex items-center gap-2.5">
          <Calculator className="w-5 h-5 text-gold-600" />
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-forest-950">
            Plot Price Per Sq.Ft. &amp; Per Guntha Calculator
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
                Area Unit
              </label>
              <select
                value={calcInputMode}
                onChange={(e) => {
                  const next = e.target.value as 'sqft' | 'guntha';
                  setCalcInputMode(next);
                  setCalcAreaInput(next === 'sqft' ? '4356' : '4');
                }}
                className="w-full px-3 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
              >
                <option value="sqft">Square Feet (sq. ft.)</option>
                <option value="guntha">Guntha (1,089 sq. ft.)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
                Plot Area ({calcInputMode === 'sqft' ? 'sq. ft.' : 'guntha'})
              </label>
              <input
                type="number"
                min={0}
                step="any"
                value={calcAreaInput}
                onChange={(e) => setCalcAreaInput(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-charcoal-600 mb-1.5">
                Total Plot Price (₹)
              </label>
              <input
                type="number"
                min={0}
                step={100000}
                value={calcTotalPrice}
                onChange={(e) => setCalcTotalPrice(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3">
            <div className="bg-forest-900 text-ivory-100 p-4 rounded-sm border border-gold-500/40">
              <span className="text-[10px] uppercase tracking-wider text-gold-400 block">
                Price / Sq. Ft.
              </span>
              <span className="font-serif text-2xl font-semibold block mt-1">
                {calcPerSqFt ? formatExactINR(calcPerSqFt) : '—'}
              </span>
              <span className="text-[11px] text-ivory-300/80 block mt-1">
                {Math.round(areaSqFt).toLocaleString('en-IN')} sq. ft.
              </span>
            </div>

            <div className="bg-forest-900 text-ivory-100 p-4 rounded-sm border border-gold-500/40">
              <span className="text-[10px] uppercase tracking-wider text-gold-400 block">
                Price / Guntha
              </span>
              <span className="font-serif text-2xl font-semibold block mt-1">
                {calcPerGuntha ? formatINR(calcPerGuntha) : '—'}
              </span>
              <span className="text-[11px] text-ivory-300/80 block mt-1">
                {areaGuntha.toFixed(2)} Guntha
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Property Comparison */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-gold-600 text-xs font-semibold uppercase tracking-widest mb-1">
              <Scale className="w-4 h-4" />
              <span>Side-by-Side Comparison (Up to 3 Plots)</span>
            </div>
            <h2 className="font-serif text-3xl font-semibold text-forest-950">
              Compare Selected Pune Properties
            </h2>
          </div>

          {/* Selector Pills */}
          {!loading && allProperties.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allProperties.map((p) => {
                const isActive = comparedProperties.some((c) => c.propertyId === p.propertyId);
                return (
                  <button
                    key={p.propertyId}
                    type="button"
                    onClick={() => toggleCompare(p.propertyId)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium border transition-colors ${
                      isActive
                        ? 'bg-forest-900 text-ivory-100 border-gold-500'
                        : 'bg-ivory-50 text-charcoal-700 border-ivory-300 hover:border-forest-800'
                    }`}
                  >
                    {isActive ? <X className="w-3 h-3 text-gold-400" /> : <Plus className="w-3 h-3" />}
                    <span>
                      {p.propertyId} ({p.locality})
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {loading ? (
          <div className="p-8 bg-ivory-50 border border-ivory-300 rounded-sm text-sm text-charcoal-500">
            Loading Pune properties for analysis...
          </div>
        ) : comparedProperties.length === 0 ? (
          <div className="p-8 bg-ivory-50 border border-ivory-300 rounded-sm text-center space-y-2">
            <p className="font-serif text-xl text-forest-950">Select properties above to compare</p>
          </div>
        ) : (
          <div className="overflow-x-auto bg-ivory-50 border border-ivory-300 rounded-sm shadow-card">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <thead>
                <tr className="bg-forest-950 text-ivory-100 border-b border-gold-500/40">
                  <th className="p-4 text-xs font-semibold uppercase tracking-wider w-52">
                    Land Parameter
                  </th>
                  {comparedProperties.map((prop) => (
                    <th key={prop.propertyId} className="p-4 align-top">
                      <span className="font-mono text-[11px] text-gold-400 block">
                        {prop.propertyId}
                      </span>
                      <Link
                        href={`/properties/${encodeURIComponent(prop.propertyId)}`}
                        className="font-serif text-lg font-semibold text-ivory-50 hover:text-gold-400 inline-flex items-center gap-1 mt-0.5"
                      >
                        <span>{prop.title}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ivory-200 text-sm">
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">Data Status</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4">
                      <span className="px-2.5 py-1 text-xs rounded-sm bg-gold-100 border border-gold-500/40 text-forest-950 font-medium">
                        {prop.verification?.verificationStatus || 'Pending Verification'}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">Pune Locality</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 font-medium text-forest-950">
                      {prop.locality}, Pune
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">Land Category</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4">
                      {prop.propertyType} ({prop.availability})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">Plot Area</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4">
                      <span className="font-semibold text-forest-950 block">
                        {prop.areaSqFt.toLocaleString('en-IN')} sq. ft.
                      </span>
                      <span className="text-xs text-charcoal-500">{prop.areaGuntha} Guntha</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">Asking Price</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 font-serif text-xl font-semibold text-forest-900">
                      {prop.priceOnRequest ? 'Price on Request' : formatINR(prop.askingPrice)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">
                    Price / Sq. Ft. <span className="block text-[10px] font-normal text-charcoal-500">(Calculated)</span>
                  </td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 font-semibold text-gold-600">
                      {prop.calculatedMetrics?.pricePerSqFt
                        ? `${formatExactINR(prop.calculatedMetrics.pricePerSqFt)} / sq.ft.`
                        : 'On Request'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">
                    Price / Guntha <span className="block text-[10px] font-normal text-charcoal-500">(Calculated)</span>
                  </td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 font-semibold text-forest-900">
                      {prop.calculatedMetrics?.pricePerGuntha
                        ? `${formatINR(prop.calculatedMetrics.pricePerGuntha)} / guntha`
                        : 'On Request'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">Road Access</td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 text-xs space-y-1">
                      <p className="font-medium text-charcoal-900 text-sm">
                        {prop.roadAccess?.widthFt
                          ? `${prop.roadAccess.widthFt} ft (${prop.roadAccess.roadType || 'Road'})`
                          : 'Confirm on site'}
                      </p>
                      <span
                        className={`inline-flex items-center gap-1 ${
                          prop.roadAccess?.verified ? 'text-forest-800' : 'text-gold-600'
                        }`}
                      >
                        {prop.roadAccess?.verified ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> Verified Fact
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3 h-3" /> Unverified / Demo
                          </>
                        )}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">
                    Nearby Landmarks &amp; Infrastructure
                  </td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 align-top">
                      {prop.landmarks && prop.landmarks.length > 0 ? (
                        <ul className="space-y-1.5 text-xs">
                          {prop.landmarks.map((lm, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <Landmark className="w-3.5 h-3.5 text-gold-600 shrink-0 mt-0.5" />
                              <span>
                                <strong>{lm.name}</strong> ({lm.distanceKm !== null ? `${lm.distanceKm} km` : 'Nearby'})
                                <span className="text-charcoal-500">
                                  {' '}
                                  — {lm.verified ? 'Verified' : 'Approx.'}
                                </span>
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <span className="text-xs text-charcoal-500">Not listed</span>
                      )}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-charcoal-700 bg-ivory-100/60">
                    Locality Insight
                  </td>
                  {comparedProperties.map((prop) => (
                    <td key={prop.propertyId} className="p-4 align-top text-xs space-y-1.5">
                      <p className="text-charcoal-800 leading-relaxed">
                        {prop.localityInsight?.summary || 'General Pune locality context only.'}
                      </p>
                      <p className="text-[11px] text-charcoal-500 italic">
                        {prop.localityInsight?.isVerified ? 'Verified Data' : 'General Context / Demo Note'}
                      </p>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

