export const SQFT_PER_GUNTHA = 1089;

export const BUSINESS_CONFIG = {
  brandName: 'Gokarna Realty',
  city: 'Pune, Maharashtra',
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/gokarna_realty/',
  instagramHandle: '@gokarna_realty',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919800000000',
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_NUMBER || '+91 98000 00000',
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_PHONE_NUMBER || '+919800000000').replace(/\s+/g, '')}`,
  isDemoContact: !process.env.NEXT_PUBLIC_PHONE_NUMBER,
};

export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Price on Request';
  }
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹ ${cr.toFixed(2).replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    const lakh = amount / 100000;
    return `₹ ${lakh.toFixed(2).replace(/\.00$/, '')} Lakh`;
  }
  return `₹ ${amount.toLocaleString('en-IN')}`;
}

export function formatExactINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'N/A';
  }
  return `₹ ${Math.round(amount).toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(propertyId?: string, propertyTitle?: string, locality?: string): string {
  const base = `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}`;
  const text = propertyId
    ? `Hello Gokarna Realty, I would like verified details and site visit availability for ${propertyId} (${propertyTitle || 'Land/Plot'} in ${locality || 'Pune'}).`
    : 'Hello Gokarna Realty, I am exploring land and plots in Pune and would like to enquire.';
  return `${base}?text=${encodeURIComponent(text)}`;
}

