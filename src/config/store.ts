/**
 * TREASURE HUNT — STORE SETTINGS
 * ============================================================
 * Edit your phone number, WhatsApp number, delivery charges,
 * and store address in this single file.
 */

export interface StoreConfig {
  storeName: string;
  tagline: string;
  address: string;
  addressBn: string;
  /** Enter WhatsApp number in international format WITHOUT '+' or spaces (e.g. '8801711000000') */
  whatsappNumber: string;
  /** Display phone number for calls and customer support */
  phoneDisplay: string;
  facebookUrl: string;
  instagramUrl: string;
  supportHours: string;
  /** Delivery charge in BDT (৳) inside Tangail */
  deliveryInsideTangail: number;
  /** Delivery charge in BDT (৳) outside Tangail */
  deliveryOutsideTangail: number;
  /** bKash & Nagad merchant/personal numbers shown at checkout */
  bkashNumber: string;
  nagadNumber: string;
}

export const STORE_CONFIG: StoreConfig = {
  storeName: 'Treasure Hunt',
  tagline: 'Find Your Style. Find Your Treasure.',
  address: 'Bepari Para, Tangail, Bangladesh',
  addressBn: 'ব্যাপারী পাড়া, টাঙ্গাইল, বাংলাদেশ',
  whatsappNumber: '8801570230182',
  phoneDisplay: '+880 1570-230182',
  facebookUrl: 'https://www.facebook.com/', // <-- Replace with your Facebook page link
  instagramUrl: 'https://www.instagram.com/',
  supportHours: '10 AM - 9 PM',
  deliveryInsideTangail: 60, // <-- Edit Tangail delivery charge here
  deliveryOutsideTangail: 120, // <-- Edit outside Tangail delivery charge here
  bkashNumber: '01570230182',
  nagadNumber: '01570230182',
};

export const BANGLADESH_DISTRICTS: string[] = [
  'Tangail',
  'Dhaka',
  'Gazipur',
  'Narayanganj',
  'Mymensingh',
  'Chattogram',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Rangpur',
  'Barishal',
  'Cumilla',
  'Bogura',
  'Jamalpur',
  'Sirajganj',
  'Other District',
];
