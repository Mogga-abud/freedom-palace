/**
 * FREEDOM PALACE — SITE CONFIGURATION
 *
 * Verified info:
 *   - Name: FREEDOM PALACE
 *   - Tagline: Bar & Restaurant (Food • Drinks • Accommodation)
 *   - Location: Lajopi Cesia, Adjumani town, Uganda
 *   - Phones: 0790 167 906 / 0748 925 062
 *   - Email: freedompalace256@gmail.com
 *   - Opening hours: Open 24 hours
 */
export const siteConfig = {
  name: 'Freedom Palace',
  tagline: 'Bar & Restaurant',
  taglineLong: 'Food • Drinks • Accommodation',

  // WhatsApp in international format (leading 0 dropped, +256 added)
  whatsappNumber: '+256790167906',

  // Contact — verified
  phone: '0790 167 906 / 0748 925 062',
  phonePrimary: '0790 167 906',
  phoneSecondary: '0748 925 062',
  email: 'freedompalace256@gmail.com',
  address: 'Lajopi Cesia, Adjumani town, Uganda',

  // PLACEHOLDER — replace with real Google Maps embed URL when ready
  mapEmbedUrl: 'PLACEHOLDER_GOOGLE_MAPS_EMBED_URL',

  // Opening hours — Verified: Open 24 hours
  openingHours: {
    reception: 'Open 24 hours',
    restaurant: 'Open 24 hours',
    bar: 'Open 24 hours'
  },

  // PLACEHOLDER — add real social links when available
  social: {
    instagram: 'PLACEHOLDER_INSTAGRAM_URL',
    facebook: 'PLACEHOLDER_FACEBOOK_URL',
    twitter: 'PLACEHOLDER_TWITTER_URL'
  },

  apiBase: '/api'
};