// ============================================================
// SITE CONFIGURATION — edit everything here, nowhere else
// ============================================================

// TODO: Confirm the business name if different from "Al Hafiz Furniture"
export const BUSINESS_NAME = 'Al Hafiz Furniture';
export const BUSINESS_TAGLINE = 'Crafted. Restored. Delivered.';
export const BUSINESS_DESCRIPTION =
  'Custom-made new furniture, expert restoration of old pieces, and wholesale supply across Pakistan.';

// TODO: Update address once confirmed
export const ADDRESS = 'TODO: Add your full address here';
// TODO: Update hours
export const HOURS = 'Mon–Sat: 9 AM – 8 PM  |  Sun: 11 AM – 6 PM';

export const PHONE = '+923007543381';
export const PHONE_DISPLAY = '0300-754-3381';
export const WHATSAPP = '923007543381';
export const WHATSAPP_DEFAULT_MSG = 'Hello,%20I%20saw%20your%20website%20and%20I%27m%20interested%20in%20your%20furniture%20services.';
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}?text=${WHATSAPP_DEFAULT_MSG}`;

// TODO: Add real social links
export const SOCIALS = {
  facebook:  'https://facebook.com/',   // TODO: replace with real URL
  instagram: 'https://instagram.com/',  // TODO: replace with real URL
  tiktok:    'https://tiktok.com/',     // TODO: replace with real URL
};

export const NAV_LINKS = [
  { label: 'Home',      href: '#home' },
  { label: 'Services',  href: '#services' },
  { label: 'Gallery',   href: '#gallery' },
  { label: 'Wholesale', href: '#wholesale' },
  { label: 'About',     href: '#about' },
  { label: 'Contact',   href: '#contact' },
];

export const SERVICES = [
  {
    id: 'new',
    title: 'New Furniture Manufacturing',
    icon: 'Hammer',
    description:
      'Built-to-order sofas, beds, dining sets, wardrobes, TV units, and more. Every piece is crafted from premium timber and finished to your exact specifications — dimensions, fabric, wood stain, and hardware.',
    features: ['Custom dimensions & designs', 'Premium timber & fabrics', 'Sofas, beds, dining sets, wardrobes', 'Factory-direct pricing'],
    whatsappMsg: 'Hi%2C%20I%20want%20to%20order%20custom%20new%20furniture.%20Please%20guide%20me.',
  },
  {
    id: 'restoration',
    title: 'Old Furniture Restoration & Repair',
    icon: 'Sparkles',
    description:
      'Breathing new life into old and antique pieces. From structural repairs and re-polishing to full re-upholstery and antique revival — we restore your treasured furniture to better-than-new condition.',
    features: ['Structural repair & strengthening', 'Re-polishing & refinishing', 'Re-upholstery & fabric replacement', 'Antique revival & restoration'],
    whatsappMsg: 'Hi%2C%20I%20need%20old%20furniture%20repair%20or%20restoration.%20Can%20you%20help%3F',
  },
  {
    id: 'wholesale',
    title: 'Wholesale Supply',
    icon: 'PackageOpen',
    description:
      'Bulk orders for retailers, hotels, offices, restaurants, and event halls. We supply freshly manufactured pieces alongside quality-restored stock — all at competitive factory rates with flexible delivery across Pakistan.',
    features: ['Bulk orders at factory rates', 'New & restored stock available', 'Hotels, offices, retail supply', 'Nationwide delivery'],
    whatsappMsg: 'Hi%2C%20I%27m%20interested%20in%20wholesale%20furniture%20supply.%20Please%20share%20details.',
  },
];

// TODO: Replace placeholder testimonials with real customer reviews
export const TESTIMONIALS = [
  {
    name: 'Imran Sheikh',
    city: 'Lahore',
    initials: 'IS',
    rating: 5,
    quote:
      'Exceptional craftsmanship! We ordered a full bedroom set and the quality exceeded our expectations. Al Hafiz Furniture truly delivers on their promise.',
  },
  {
    name: 'Ayesha Malik',
    city: 'Karachi',
    initials: 'AM',
    rating: 5,
    quote:
      'Had our grandmother\'s antique wardrobe fully restored. The team was professional, punctual, and the result was absolutely stunning — it looks brand new!',
  },
  {
    name: 'Tariq Hussain',
    city: 'Islamabad',
    initials: 'TH',
    rating: 5,
    quote:
      'Supplied furniture for our new hotel in Islamabad. 40+ rooms fitted perfectly within our timeline and budget. Outstanding wholesale service!',
  },
  {
    name: 'Sana Rehman',
    city: 'Faisalabad',
    initials: 'SR',
    rating: 5,
    quote:
      'The custom dining set they built for our restaurant is a centerpiece everyone admires. Quality wood, beautiful finish, and great price. Highly recommended!',
  },
  {
    name: 'Bilal Ahmed',
    city: 'Multan',
    initials: 'BA',
    rating: 5,
    quote:
      'Ordered restored office chairs and tables for our firm. All pieces arrived in perfect condition. Reliable, professional, and value for money.',
  },
];

// TODO: Update counters with real numbers if different
export const COUNTERS = [
  { label: 'Years of Experience', value: '15+' },
  { label: 'Pieces Delivered',    value: '5000+' },
  { label: 'Happy Clients',       value: '1200+' },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consult',
    description: 'Share your vision with us via WhatsApp or visit our workshop. We discuss dimensions, materials, style, and budget.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Our craftsmen sketch your piece or assess what restoration is needed. We agree on a design, timeline, and final quote.',
  },
  {
    step: '03',
    title: 'Craft / Restore',
    description: 'Skilled artisans build your new furniture from scratch or meticulously restore your treasured old piece in our workshop.',
  },
  {
    step: '04',
    title: 'Deliver',
    description: 'We deliver safely to your door anywhere in Pakistan — and can install on-site. Your satisfaction is guaranteed.',
  },
];

// Furniture images in /public/furniture-pics/
// TODO: Add a "category" field to each image below to enable gallery filtering
// Categories: 'new' | 'restored' | 'wholesale'
// thumbFile: used in gallery grid (600px webp — fast on 3G)
// fullFile: used in lightbox (1600px webp — only loaded when tapped)
// TODO: Update category tags: 'new' | 'restored' | 'wholesale'
export const GALLERY_IMAGES = [
  {
    file: 'Cozy-Living-Room-with-Bold-Plant-Showpiece.jpeg',
    thumbFile: 'Cozy-Living-Room-with-Bold-Plant-Showpiece-thumb.webp',
    fullFile:  'Cozy-Living-Room-with-Bold-Plant-Showpiece.webp',
    alt: 'Cozy living room with bold plant showpiece',
    category: 'new', // TODO: tag correctly
  },
  {
    file: 'download--35-.jpeg',
    thumbFile: 'download--35--thumb.webp',
    fullFile:  'download--35-.webp',
    alt: 'Furniture showcase',
    category: 'new', // TODO: tag correctly
  },
  {
    file: 'download--36-.jpeg',
    thumbFile: 'download--36--thumb.webp',
    fullFile:  'download--36-.webp',
    alt: 'Furniture showcase',
    category: 'restored', // TODO: tag correctly
  },
  {
    file: 'download--37-.jpeg',
    thumbFile: 'download--37--thumb.webp',
    fullFile:  'download--37-.webp',
    alt: 'Furniture showcase',
    category: 'wholesale', // TODO: tag correctly
  },
  {
    file: 'Modern-Living-Room-Ideas----Cozy---Minimal-Home-Design-2026.jpeg',
    thumbFile: 'Modern-Living-Room-Ideas----Cozy---Minimal-Home-Design-2026-thumb.webp',
    fullFile:  'Modern-Living-Room-Ideas----Cozy---Minimal-Home-Design-2026.webp',
    alt: 'Modern cozy minimal living room design',
    category: 'new', // TODO: tag correctly
  },
  {
    file: 'Queen-Size-Hydraulic-Storage-Platform-Bed-with-Rectangular-Pattern-Headboard---Storage-Underneath--Noise-Free-Bed-Frame.jpeg',
    thumbFile: 'Queen-Size-Hydraulic-Storage-Platform-Bed-with-Rectangular-Pattern-Headboard---Storage-Underneath--Noise-Free-Bed-Frame-thumb.webp',
    fullFile:  'Queen-Size-Hydraulic-Storage-Platform-Bed-with-Rectangular-Pattern-Headboard---Storage-Underneath--Noise-Free-Bed-Frame.webp',
    alt: 'Queen size hydraulic storage platform bed',
    category: 'new', // TODO: tag correctly
  },
  {
    file: 'Taupe-Sectional-Sofa-Ideas-for-Modern-Living-Rooms.jpeg',
    thumbFile: 'Taupe-Sectional-Sofa-Ideas-for-Modern-Living-Rooms-thumb.webp',
    fullFile:  'Taupe-Sectional-Sofa-Ideas-for-Modern-Living-Rooms.webp',
    alt: 'Taupe sectional sofa for modern living rooms',
    category: 'new', // TODO: tag correctly
  },
];
