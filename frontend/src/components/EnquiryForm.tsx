'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, Calendar, Send } from 'lucide-react';
import { submitEnquiry } from '@/lib/api';

interface EnquiryFormProps {
  mode?: 'enquiry' | 'site_visit';
  defaultPropertyId?: string;
  defaultPropertyTitle?: string;
  heading?: string;
  subtitle?: string;
}

export function EnquiryForm({
  mode = 'enquiry',
  defaultPropertyId = '',
  defaultPropertyTitle = '',
  heading,
  subtitle,
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyId, setPropertyId] = useState(defaultPropertyId);
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTimeSlot, setPreferredTimeSlot] = useState('Morning (10 AM – 1 PM)');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isSiteVisit = mode === 'site_visit';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await submitEnquiry({
        type: mode,
        name,
        phone,
        email,
        propertyId,
        propertyTitle: defaultPropertyTitle,
        message,
        preferredDate: isSiteVisit ? preferredDate : '',
        preferredTimeSlot: isSiteVisit ? preferredTimeSlot : '',
      });
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
      setPreferredDate('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-ivory-50 border border-ivory-300 rounded-sm p-6 sm:p-8 shadow-card">
      {heading && (
        <div className="mb-6">
          <h3 className="font-serif text-2xl font-semibold text-forest-950">{heading}</h3>
          {subtitle && <p className="text-sm text-charcoal-600 mt-1">{subtitle}</p>}
        </div>
      )}

      {submitted ? (
        <div className="bg-forest-100 border border-forest-600/30 rounded-sm p-6 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-forest-800 mx-auto" />
          <h4 className="font-serif text-xl font-semibold text-forest-950">
            {isSiteVisit ? 'Site Visit Request Received' : 'Enquiry Submitted Successfully'}
          </h4>
          <p className="text-sm text-charcoal-700">
            Thank you. Gokarna Realty&apos;s Pune land advisory desk has logged your request{propertyId ? ` for ${propertyId}` : ''} and will respond shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="text-xs font-semibold uppercase tracking-wider text-forest-900 underline pt-2"
          >
            Submit another request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-sm rounded-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                Property ID (Optional)
              </label>
              <input
                type="text"
                value={propertyId}
                onChange={(e) => setPropertyId(e.target.value)}
                placeholder="e.g., GR-PUN-101"
                className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800 font-mono"
              />
            </div>

            {isSiteVisit && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
                />
              </div>
            )}
          </div>

          {isSiteVisit && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                  Preferred Visit Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
                  Preferred Time Slot
                </label>
                <select
                  value={preferredTimeSlot}
                  onChange={(e) => setPreferredTimeSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
                >
                  <option>Morning (10 AM – 1 PM)</option>
                  <option>Afternoon (1 PM – 4 PM)</option>
                  <option>Evening (4 PM – 6:30 PM)</option>
                </select>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1.5">
              Message / Requirements
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                isSiteVisit
                  ? 'Share Pune locality preference, plot size requirement, or pickup details...'
                  : 'Ask about 7/12 documentation, site visit availability, or plot dimensions...'
              }
              className="w-full px-3.5 py-2.5 bg-white border border-ivory-300 rounded-sm text-sm focus:outline-none focus:border-forest-800"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 bg-forest-900 text-ivory-100 text-xs font-semibold uppercase tracking-wider rounded-sm hover:bg-forest-800 transition-colors disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : isSiteVisit ? (
              <>
                <Calendar className="w-4 h-4 text-gold-400" />
                <span>Request Guided Site Visit</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4 text-gold-400" />
                <span>Send Enquiry</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

