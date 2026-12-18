/**
 * Site-wide configuration defaults and utility functions.
 * These are used as fallbacks when Supabase is not configured.
 */

// ── Categories ────────────────────────────────────────────────────────

export const CATEGORIES = ['Saree'] as const;
export type Category = (typeof CATEGORIES)[number];

// ── Site Settings ─────────────────────────────────────────────────────

export interface SiteSettings {
  heroImage: string;
  logoImage: string;
  whatsappNumber: string;
  instagramUrl: string;
  email: string;
  phone: string;
  address: string;
  showroomHours: string;
  aboutText: string;
  aboutHeroImage: string;
  googleMapsUrl: string;
  facebookPixelId: string;
  pinterestUrl: string;
  twitterUrl: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  footerDescription?: string;
  defaultCraftingTime?: string;
  defaultOrigin?: string;
  defaultCustomization?: string;
  defaultEmbroidery?: string;
  defaultShipping?: string;
  quickFactsTitle?: string;
  labelCraftingTime?: string;
  labelOrigin?: string;
  labelCustomization?: string;
  labelEmbroidery?: string;
  labelShipping?: string;
  backlinksText?: string;
  facebookUrl?: string;
  trustBadge1Title?: string;
  trustBadge1Desc?: string;
  trustBadge2Title?: string;
  trustBadge2Desc?: string;
  trustBadge3Title?: string;
  trustBadge3Desc?: string;
  termsOfServiceText?: string;
  heroImageAlt?: string;
  aboutHeroImageAlt?: string;
  heroVideoUrl?: string;
  heroVideoPoster?: string;
  isUnderMaintenance?: boolean;
  maintenanceMessage?: string;
  confidenceTitle?: string;
  confidenceItem1?: string;
  confidenceItem2?: string;
  confidenceItem3?: string;
  confidenceItem4?: string;
  confidenceItem5?: string;
  confidenceItem6?: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  heroImage: '/images/products/regenerated_image_1779296299562.png',
  heroVideoUrl: 'https://cdn.coverr.co/videos/coverr-fashion-model-in-red-dress-5743/1080p.mp4',
  heroVideoPoster: '/images/products/regenerated_image_1779296299562.png',
  logoImage: '/images/logo.webp',
  whatsappNumber: '917359747911',
  instagramUrl: 'https://www.instagram.com/rachit__creation/',
  email: 'rachitcreation@gmail.com',
  phone: '+91 73597 47911',
  address: 'Surat, Gujarat, India',
  showroomHours: 'Mon - Sat: 10:00 AM - 8:00 PM',
  seoTitle: 'Rachit Creation — Luxury Handcrafted Sarees',
  seoDescription: 'Rachit Creation — Exquisite handcrafted sarees from Surat, Gujarat. Discover luxury craftsmanship for every celebration.',
  seoKeywords: 'Rachit Creation, luxury sarees, handcrafted sarees Surat, designer sarees, Indian handloom sarees',
  footerDescription: 'Crafting exquisite sarees that blend timeless tradition with modern elegance. Every piece tells a story of artistry and passion.',
  isUnderMaintenance: false,
  maintenanceMessage: 'We are currently curating our exclusive new saree collection and updating the website. Please check back shortly or connect with us directly on WhatsApp.',
  confidenceTitle: 'Shop with confidence',
  confidenceItem1: 'No Exchange, Return or Refund',
  confidenceItem2: 'Order Dispatch After Full Payment',
  confidenceItem3: 'Top Brand',
  confidenceItem4: 'Transportation Charges',
  confidenceItem5: 'Secure Transaction',
  confidenceItem6: 'Wholesale Price & Wholesale Product (No Retail)',
  aboutText: `RACHIT CREATION is a premier luxury saree brand based in Surat, Gujarat. We specialize in crafting exquisite handcrafted sarees that celebrate the artistry of Indian craftsmanship.

Each piece is meticulously handcrafted using premium fabrics and adorned with intricate Zari, Zardozi, Kundan, and stone work. Our master artisans pour their heart and soul into every weave, ensuring that each saree is a masterpiece worthy of your most special celebrations.

From timeless heritage drapes to contemporary luxury creations, our saree collection is curated to help every woman feel radiant on her special day.`,
  aboutHeroImage: '/images/products/regenerated_image_1779377157645.png',
  googleMapsUrl: 'https://maps.app.goo.gl/ndARWqQaobT93CUb7',
  facebookPixelId: '',
  pinterestUrl: '',
  twitterUrl: '',
  defaultCraftingTime: '4 - 8 Weeks',
  defaultOrigin: 'Surat, Gujarat, India',
  defaultCustomization: 'Available on Request',
  defaultEmbroidery: 'Zari, Zardozi, Resham & Stones',
  defaultShipping: 'Worldwide Express Delivery',
  quickFactsTitle: 'Atelier Quick Facts',
  labelCraftingTime: 'Crafting Time',
  labelOrigin: 'Origin',
  labelCustomization: 'Customization',
  labelEmbroidery: 'Embroidery Handwork',
  labelShipping: 'Shipping',
  backlinksText: 'Rachit Creation | https://raccreation.com/\nSarees Surat | https://raccreation.com/category/Saree',
  facebookUrl: 'https://www.facebook.com/rachitcreation/',
  trustBadge1Title: '100% Authentic Handloom',
  trustBadge1Desc: 'Certified traditional handwork and embroidery',
  trustBadge2Title: 'Secure WhatsApp Checkout',
  trustBadge2Desc: 'Direct chat verification and order protection',
  trustBadge3Title: 'Global Express Shipping',
  trustBadge3Desc: 'Safe delivery with international transit tracking',
  heroImageAlt: 'Rachit Creation luxury saree display',
  aboutHeroImageAlt: 'Mahesh Patodiya designing luxury sarees at Rachit Creation',
  termsOfServiceText: `## 1. Services and Orders
Rachit Creation specializes in manufacturing premium, high-quality, handcrafted sarees. All products presented on our website are subject to availability. Orders initiated through our website are structured as catalogs of interest. Selecting "Order" or "Inquire" opens a communication link to finalize fabrics, finishing, and payment details directly on WhatsApp.

## 2. Tailoring and Crafting Timelines
Our custom and hand-embroidered sarees require time-intensive craftsmanship. Custom handloom and heavily embroidered sarees typically require 2 to 6 weeks to weave and finish. We ask clients to plan and book orders well in advance of their ceremony dates to accommodate design schedules and transit windows.

## 3. Fabric and Craft Handwork Variance
Many of our collections utilize natural fibers, hand-loomed textiles, and hand-embroidered stone, Zardozi, and Zari details. Slight variations in color tones, weave texture, and finishing details are inherent to hand-crafted garments and represent a celebration of authentic Indian craftsmanship rather than a product defect.

## 4. Deliveries and Shipping
We provide domestic shipping within India and express international delivery. Delivery fees, transit timelines, and custom declarations are calculated during purchase checkout discussions on WhatsApp. International buyers are solely responsible for local custom duties, import taxes, or delivery clearance protocols requested in their home country.

## 5. Returns, Cancellations, and Refunds
Because custom-crafted sarees are individually tailored to unique design choices and finishing requests, customized orders cannot be canceled, returned, or refunded once production or weaving has commenced. For standard off-the-shelf catalog items, return eligibility is governed by individual agreements reached during WhatsApp checkout confirmation.`,
};

// ── Blogs ─────────────────────────────────────────────────────────────

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  imageUrl: string;
  createdAt: number;
  imageAlt?: string;
}

export const DEFAULT_BLOGS: BlogPost[] = [
  {
    id: 'blog1',
    title: 'How to Choose the Perfect Saree for Your Special Occasion',
    excerpt: 'Selecting a timeless saree is a memorable decision. Discover our curation guide on choosing weaves, fabrics, colors, and handwork that highlight your elegance.',
    content: `Selecting your saree is one of the most exciting styling decisions you will make for any celebration. With countless weaves, fabrics, and embroideries available, here is our master curation guide to help you find the saree of your dreams.

### 1. Identify Your Style
Are you drawn to opulent traditional zari work, or do you prefer contemporary silhouettes with minimalist borders? Clarifying your personal aesthetic is the first and most crucial step.

### 2. Select a Harmonious Color Palette
While classic crimson, maroon, and gold remain timeless choices, contemporary celebrations feature diverse colors. Pastel pinks, blush gold, mint green, and deep jewel tones like royal blue and emerald have gained massive popularity.

### 3. Fabric Matters
The fabric of your saree dictates its drape and comfort. Rich handloom weaves are perfect for grand ceremonies, while lightweight georgette and chiffon drape gracefully for festive receptions.

At Rachit Creation, we specialize in curating handcrafted sarees tailored to your preferences. Drop us a message on WhatsApp or visit our showroom to explore our collection!`,
    imageUrl: '/images/products/regenerated_image_1779296299562.png',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 5,
  },
  {
    id: 'blog2',
    title: 'The Exquisite Art of Zardozi and Zari Embroidery',
    excerpt: 'Explore the rich history and meticulous craftsmanship behind Zari and Zardozi work, the gold embroideries that adorn luxury sarees.',
    content: `Indian luxury textiles are incomplete without the shimmering gold and silver details of Zari and Zardozi embroidery. These crafts have adorned royal garments for centuries, representing the peak of Indian textile artistry.

### History of the Art
Zardozi, an ancient craft meaning "gold sewing," flourished in India across royal courts. Genuine metallic threads were woven onto rich silks and brocades with intricate hand-stitched motifs.

### The Crafting Process
Master artisans continue to practice this craft by hand. The fabric is stretched tightly over a wooden frame, known as the *Adda*, where artisans guide metallic threads, dabka, sequins, and stones onto every border and pallu.

### How to Maintain Handcrafted Zari Sarees
Because metallic threads can tarnish when exposed to moisture and air:
- **Storage**: Never store your saree in a plastic bag. Wrap it in a pure white cotton muslin cloth.
- **Folding**: Refold periodically so zari borders do not crease along the same lines.
- **Cleaning**: Dry-clean only with specialists experienced in handcrafted luxury sarees.`,
    imageUrl: '/images/products/regenerated_image_1779377157645.png',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 12,
  }
];

// ── Team Members ──────────────────────────────────────────────────────

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  displayOrder: number;
  createdAt: number;
}

export const DEFAULT_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team1',
    name: 'Mahesh Patodiya',
    role: 'FOUNDER & OWNER',
    imageUrl: 'https://zffuxuykmxnaedjokddm.supabase.co/storage/v1/object/public/product-images/products/1781108838743_e57tpv.png',
    displayOrder: 1,
    createdAt: Date.now(),
  },
  {
    id: 'team2',
    name: 'Rachit Patodiya',
    role: 'CO-OWNER & DIGITAL MARKETER',
    imageUrl: 'https://zffuxuykmxnaedjokddm.supabase.co/storage/v1/object/public/product-images/products/1781108879941_mxmmm6.jpeg',
    displayOrder: 2,
    createdAt: Date.now(),
  }
];

// ── FAQs ──────────────────────────────────────────────────────────────

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  createdAt: number;
}

export const DEFAULT_FAQS: FAQ[] = [
  {
    id: 'faq1',
    question: "Do you offer customization on sarees?",
    answer: "Yes! At Rachit Creation, we can assist with blouse tailoring details, fall & pico finishing, and custom color or embroidery requests on select saree designs.",
    createdAt: Date.now()
  },
  {
    id: 'faq2',
    question: "How long does delivery take for saree orders?",
    answer: "Ready-to-ship sarees are dispatched promptly within 2 to 4 business days. Custom handcrafted sarees take approximately 2 to 6 weeks depending on embroidery complexity.",
    createdAt: Date.now()
  },
  {
    id: 'faq3',
    question: "Do you ship worldwide?",
    answer: "Yes, we ship our luxury sarees internationally to the US, UK, Canada, Australia, UAE, and other global destinations with trusted express shipping partners.",
    createdAt: Date.now()
  },
  {
    id: 'faq4',
    question: "Where is your showroom located in Surat?",
    answer: "Our physical showroom is located at Millennium Textile Market, Ring Road, Surat, Gujarat, India. You can find detailed directions using the Google Maps section below.",
    createdAt: Date.now()
  }
];

// ── Testimonials ──────────────────────────────────────────────────────

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya Sharma',
    location: 'Mumbai',
    text: 'Absolutely stunning handcrafted saree! The craftsmanship is beyond anything I\'ve seen. Rachit Creation made my wedding celebration truly special.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Ananya Patel',
    location: 'Ahmedabad',
    text: 'The saree I ordered was even more beautiful in person. The attention to detail and the quality of embroidery is exceptional.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Sneha Reddy',
    location: 'Hyderabad',
    text: 'I ordered sarees for my sister\'s wedding and the entire family was in awe. The colors, the fabric, the work — everything was perfect.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'Riya Mehta',
    location: 'Surat',
    text: 'Being local to Surat, I visited their showroom and the saree collection blew me away. The staff was incredibly helpful.',
    rating: 5,
  },
  {
    id: 't5',
    name: 'Kavya Singh',
    location: 'Delhi',
    text: 'Ordered online and was nervous, but the saree arrived exactly as shown. Fast WhatsApp communication and timely delivery. Highly recommend!',
    rating: 5,
  },
  {
    id: 't6',
    name: 'Divya Joshi',
    location: 'Bangalore',
    text: 'The collection is gorgeous and timeless. My mother and I loved our sarees for the family ceremony. Elegant yet modern.',
    rating: 5,
  }
];

// ── Couture Reels (Instagram Reel 9:16 Video Showcase) ──────────────────

export interface ReelItem {
  id: string;
  title: string;
  videoUrl: string;
  posterUrl: string;
  category?: string;
  productId?: string;
  productName?: string;
  price?: number;
  instagramUrl?: string;
  createdAt?: number;
}

export const DEFAULT_REELS: ReelItem[] = [];

// ── Utility Functions ─────────────────────────────────────────────────

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function getWhatsAppLink(number: string, message?: string): string {
  const cleanNumber = number.replace(/[^0-9]/g, '');
  const encodedMsg = message ? `&text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${cleanNumber}?${encodedMsg}`;
}

export function getWhatsAppOrderLink(
  number: string,
  productName: string,
  price?: number
): string {
  const priceStr = price ? `\nPrice: ${formatPrice(price)}` : '';
  const msg = `Hi! I'm interested in ordering:\n\n*${productName}*${priceStr}\n\nPlease share more details.`;
  return getWhatsAppLink(number, msg);
}
