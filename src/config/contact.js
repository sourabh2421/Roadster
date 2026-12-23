// Single source of truth for the business contact numbers.
//
// Override in your environment (e.g. Vercel project settings or a local
// .env file) with VITE_BUSINESS_PHONE / VITE_BUSINESS_PHONE_ALT.
// Values may be given as a 10-digit Indian mobile number or with the
// country code; anything else falls back to the number below, which is
// the business number already published on the live site.

const normalizePhone = (value, fallback) => {
  const digits = String(value ?? '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith('91')) return digits;
  return fallback;
};

// Primary number: used for both calls and WhatsApp.
export const BUSINESS_PHONE = normalizePhone(
  import.meta.env.VITE_BUSINESS_PHONE,
  '919540771001',
);

// Alternative call-only number shown in the footer and on the contact page.
export const BUSINESS_PHONE_ALT = normalizePhone(
  import.meta.env.VITE_BUSINESS_PHONE_ALT,
  '918470004900',
);

// 10-digit form for display in the UI.
export const BUSINESS_PHONE_DISPLAY = BUSINESS_PHONE.slice(-10);
export const BUSINESS_PHONE_ALT_DISPLAY = BUSINESS_PHONE_ALT.slice(-10);
