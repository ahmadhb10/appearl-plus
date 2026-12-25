/**
 * APPEARL PLUS - Global Configuration
 * 
 * Edit this file to configure your store settings.
 * 
 * SECURITY NOTE: Frontend-only authentication is demonstration-level.
 * Anyone who can view the source code or browser storage can see these credentials.
 * For production use, implement a proper backend authentication system.
 */

const APPEARL_CONFIG = {

  // ─── Store Identity ───────────────────────────────────────────────────────
  storeName: 'APPEARL PLUS',
  tagline: 'Wear Your Confidence.',
  storeDescription: 'Premium fashion for the modern Nigerian.',

  // ─── WhatsApp Configuration ───────────────────────────────────────────────
  // Replace with the owner's actual WhatsApp number (international format, no +)
  // Example: 2348012345678
  ownerWhatsApp: '+2349045432459',

  // ─── Contact Information ──────────────────────────────────────────────────
  storeEmail: 'hello@appearlplus.com',
  storePhone: '+2349045432459',
  storeAddress: 'Kano, Nigeria',

  // ─── Currency ─────────────────────────────────────────────────────────────
  currency: '₦',
  currencyCode: 'NGN',

  // ─── Pricing ──────────────────────────────────────────────────────────────
  deliveryFee: 3000,       // flat delivery fee in Naira
  freeDeliveryThreshold: 50000,  // orders above this get free delivery

  // ─── Admin Credentials ────────────────────────────────────────────────────
  // DEMO CREDENTIALS — Change these before deploying.
  adminUsername: 'admin',
  adminPassword: 'appearlplus2024',

  // ─── Social Media ─────────────────────────────────────────────────────────
  social: {
    instagram: 'https://instagram.com/appearlplus',
    twitter: 'https://twitter.com/appearlplus',
    facebook: 'https://facebook.com/appearlplus',
    tiktok: 'https://tiktok.com/@appearlplus',
  },

  // ─── localStorage Keys ────────────────────────────────────────────────────
  keys: {
    products: 'appearl_products',
    cart: 'appearl_cart',
    orders: 'appearl_orders',
    session: 'appearl_owner_session',
    settings: 'appearl_settings',
    initialized: 'appearl_initialized',
  },

  // ─── Session ──────────────────────────────────────────────────────────────
  sessionDuration: 24 * 60 * 60 * 1000, // 24 hours in ms
};
