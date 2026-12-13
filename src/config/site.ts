export const siteConfig = {
  projectName: 'the-bahar-foods',
  brandName: {
    en: 'The Bahar Foods',
    mr: 'द बहार फूड्स',
  },
  tagline: {
    mr: 'चव अशी, जी जिभेवर रेंगाळेल!',
    en: 'Taste That Lingers on Your Palate',
  },
  contact: {
    phone: '+91 9322605453',
    phoneHref: 'tel:+919322605453',
    instagramHandle: '@bahar_hotel',
    instagramUrl: 'https://www.instagram.com/bahar_hotel/',
    youtubeUrl: 'https://www.youtube.com/@baharhotelmayani',
  },
  location: {
    mr: 'चांदणी चौक, विटा–मायणी रोड, मायणी, ता. खटाव, जि. सातारा, महाराष्ट्र',
    en: 'Chandni Chowk, Vita–Mayani Road, Mayani, Khatav Taluka, Satara District, Maharashtra, India',
    locality: 'Mayani',
    taluka: 'Khatav',
    district: 'Satara',
    state: 'Maharashtra',
    country: 'IN',
  },
  heritageOperations: {
    mr: ['बहार हॉटेल', 'बहार नमकीन अँड स्वीट्स', 'बहार कोल्ड ड्रिंक्स'],
    en: ['Bahar Hotel', 'Bahar Namkeen & Sweets', 'Bahar Cold Drinks'],
  },
  regionalSeo: {
    primary: ['Mayani', 'Khatav', 'Man Taluka', 'Satara'],
    secondary: ['Vita', 'Vaduj', 'Dahiwadi', 'Mhaswad', 'Sangli', 'Kolhapur', 'Pune'],
  },
  defaultLocale: 'mr' as const,
  locales: ['mr', 'en'] as const,
} as const;

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
}
