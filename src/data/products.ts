/**
 * TREASURE HUNT — PRODUCT CATALOG
 * ============================================================
 * HOW TO EDIT PRODUCTS WITHOUT CODING:
 * 1. Find any product block below between { ... },
 * 2. Change `name`, `price` (in ৳), `oldPrice` (optional, for sale badge),
 *    `sizes`, `colors`, `image`, `description`, or `isNew`.
 * 3. To add a new product, copy one block, give it a unique `id`, and paste it
 *    at the top or bottom of the `PRODUCTS` list.
 *
 * Valid category slugs:
 * 'trousers' | 'pants' | 'winter-jackets' | 't-shirts' | 'drop-shoulder' | 'half-sleeve-t-shirts' | 'full-sleeve-t-shirts' | 'shirts' | 'socks' | 'half-pants'
 */

import type { CategorySlug, OrderRecord, Product } from '../utils/shopLogic';

export interface CategoryMeta {
  slug: CategorySlug;
  labelEn: string;
  labelBn: string;
  shortDescEn: string;
  shortDescBn: string;
  image: string;
  imageFocusClass?: string;
}

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_treasure_hunt_1796733567178.jpg';
export const WINTER_BANNER_IMAGE = '/src/assets/images/winter_collection_banner_1796733566089.jpg';

const IMG_TROUSERS_PANTS = '/src/assets/images/apparel_trousers_pants_1796733565828.jpg';
const IMG_JACKET = '/src/assets/images/apparel_winter_jacket_1796733567761.jpg';
const IMG_SHIRT_TEE = '/src/assets/images/apparel_shirt_tshirt_1796733568492.jpg';
const IMG_SHORTS_SOCKS = '/src/assets/images/apparel_shorts_socks_1796733569274.jpg';

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: 'trousers',
    labelEn: 'Trousers',
    labelBn: 'ট্রাউজার',
    shortDescEn: 'Tailored chinos & formal stretch',
    shortDescBn: 'টেইলর্ড চিনো ও ফরমাল স্ট্রেচ ট্রাউজার',
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[18%_52%] scale-[2.2]',
  },
  {
    slug: 'pants',
    labelEn: 'Pants',
    labelBn: 'প্যান্টস',
    shortDescEn: 'Cargos, joggers & everyday denim',
    shortDescBn: 'কার্গো, জগার ও প্রতিদিনের ডেনিম প্যান্ট',
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[84%_52%] scale-[2.2]',
  },
  {
    slug: 'winter-jackets',
    labelEn: 'Winter Jackets',
    labelBn: 'শীতের জ্যাকেট',
    shortDescEn: 'Quilted bombers, puffers & hoodies',
    shortDescBn: 'কুইল্টেড বোম্বার, পাফার ও শীতের জ্যাকেট',
    image: IMG_JACKET,
  },
  {
    slug: 't-shirts',
    labelEn: 'T-Shirts',
    labelBn: 'টি-শার্ট',
    shortDescEn: 'Heavyweight 100% combed cotton',
    shortDescBn: 'হেভিওয়েট ১০০% কম্বড কটন টি-শার্ট',
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
  },
  {
    slug: 'drop-shoulder',
    labelEn: 'Drop Shoulder',
    labelBn: 'ড্রপ শোল্ডার',
    shortDescEn: 'Oversized streetwear tees & 240 GSM cuts',
    shortDescBn: 'ওভারসাইজড স্ট্রিটওয়্যার ও ২৪০ জিএসএম ড্রপ শোল্ডার',
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[82%_45%] scale-[2.1]',
  },
  {
    slug: 'half-sleeve-t-shirts',
    labelEn: 'Half Sleeve T-Shirt',
    labelBn: 'হাফ স্লিভ টি-শার্ট',
    shortDescEn: 'Breathable everyday summer half-sleeve tees',
    shortDescBn: 'গরমের আরামদায়ক হাফ স্লিভ কটন টি-শার্ট',
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[78%_48%] scale-[2.15]',
  },
  {
    slug: 'full-sleeve-t-shirts',
    labelEn: 'Full Sleeve T-Shirt',
    labelBn: 'ফুল স্লিভ টি-শার্ট',
    shortDescEn: 'Long-sleeve cotton crews, Henleys & layers',
    shortDescBn: 'লং-স্লিভ কটন ক্রু ও হেনলি টি-শার্ট',
    image: IMG_JACKET,
    imageFocusClass: 'origin-[50%_40%] scale-[1.3]',
  },
  {
    slug: 'shirts',
    labelEn: 'Shirts',
    labelBn: 'শার্ট',
    shortDescEn: 'Oxford solids, linen & casual checks',
    shortDescBn: 'অক্সফোর্ড সলিড, লিনেন ও ক্যাজুয়াল শার্ট',
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[16%_52%] scale-[1.95]',
  },
  {
    slug: 'socks',
    labelEn: 'Socks',
    labelBn: 'মোজা',
    shortDescEn: 'Breathable ribbed cotton crew & ankle',
    shortDescBn: 'আরামদায়ক কটন ক্রু ও অ্যাঙ্কেল মোজা',
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
  },
  {
    slug: 'half-pants',
    labelEn: 'Half Pants',
    labelBn: 'হাফ প্যান্ট',
    shortDescEn: 'Chino shorts & athletic summer cuts',
    shortDescBn: 'চিনো শর্টস ও সামার হাফ প্যান্ট',
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'origin-[16%_52%] scale-[1.95]',
  },
];

const WAIST_SIZES = ['28', '30', '32', '34', '36', '38', '40'];
const APPAREL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const SOCK_SIZES = ['Free Size (40–44)'];

export const PRODUCTS: Product[] = [
  // =========================================================================
  // 1. TROUSERS (6 products)
  // =========================================================================
  {
    id: 'tr-01',
    name: 'Tangail Heritage Slim Chino',
    category: 'trousers',
    price: 1150,
    oldPrice: 1450,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'Sand Khaki', hex: '#C6B497' },
      { name: 'Forest Olive', hex: '#2B4236' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[18%_52%] scale-[2.2]',
    description:
      'Breathable 98% cotton twill with 2% elastane for all-day comfort in Bangladesh weather. Clean tapered leg fit.',
    isNew: true,
  },
  {
    id: 'tr-02',
    name: 'Executive Stretch Formal Trouser',
    category: 'trousers',
    price: 1290,
    oldPrice: 1550,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Charcoal', hex: '#2D333B' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'object-[14%_50%] scale-115',
    description:
      'Wrinkle-resistant tailored dress trouser ideal for office, university presentations, and formal occasions.',
  },
  {
    id: 'tr-03',
    name: 'Sandstone Twill Chino Trouser',
    category: 'trousers',
    price: 1090,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Warm Khaki', hex: '#C6B497' },
      { name: 'Stone Grey', hex: '#8A8F98' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[50%_52%] scale-[2.35]',
    description:
      'Soft brushed cotton twill in a versatile neutral khaki tone that pairs cleanly with polo tees or Oxford shirts.',
    isNew: true,
  },
  {
    id: 'tr-04',
    name: 'Pleated Relaxed Tapered Trouser',
    category: 'trousers',
    price: 1250,
    oldPrice: 1490,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Deep Emerald', hex: '#0D3B2E' },
      { name: 'Midnight Black', hex: '#14171A' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'object-[50%_50%] scale-110',
    description:
      'Modern single-pleat front with relaxed thigh room and crisp ankle taper for smart-casual styling.',
  },
  {
    id: 'tr-05',
    name: 'Daily Comfort Gabardine Trouser',
    category: 'trousers',
    price: 980,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Coffee Brown', hex: '#5A4332' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[18%_52%] scale-[2.2]',
    description:
      'Durable mid-weight gabardine weave built for daily commutes, featuring reinforced pocket stitching.',
  },
  {
    id: 'tr-06',
    name: 'Ankle-Fit Linen Blend Trouser',
    category: 'trousers',
    price: 1190,
    oldPrice: 1390,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Oatmeal', hex: '#D8CFC2' },
      { name: 'Olive', hex: '#4B5842' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[50%_52%] scale-[2.35]',
    description:
      'Lightweight airy linen-cotton blend crafted specifically for humid afternoons without sacrificing structure.',
  },

  // =========================================================================
  // 2. PANTS (6 products)
  // =========================================================================
  {
    id: 'pn-01',
    name: 'Olive Utility 6-Pocket Cargo Pant',
    category: 'pants',
    price: 1290,
    oldPrice: 1600,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Army Olive', hex: '#4B5842' },
      { name: 'Charcoal', hex: '#2A2F36' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[84%_52%] scale-[2.2]',
    description:
      'Ripstop cotton cargo pants with gusseted flap pockets, reinforced knees, and an adjustable drawcord hem.',
    isNew: true,
  },
  {
    id: 'pn-02',
    name: 'Bepari Street Stretch Denim Pant',
    category: 'pants',
    price: 1350,
    oldPrice: 1650,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Indigo Wash', hex: '#1E3252' },
      { name: 'Jet Black', hex: '#14171A' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[18%_52%] scale-[2.2]',
    description:
      '11.5oz comfort-stretch denim washed for softness from day one with brass hardware and clean back pockets.',
  },
  {
    id: 'pn-03',
    name: 'Tech-Fleece Tapered Jogger Pant',
    category: 'pants',
    price: 890,
    oldPrice: 1100,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Slate Grey', hex: '#525A65' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'object-[86%_50%] scale-115',
    description:
      'Smooth double-knit cotton-poly joggers with zippered side pockets and ribbed ankle cuffs.',
  },
  {
    id: 'pn-04',
    name: 'Relaxed Fit Carpenter Pant',
    category: 'pants',
    price: 1240,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Khaki Stone', hex: '#C6B497' },
      { name: 'Forest Green', hex: '#0D3B2E' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[50%_52%] scale-[2.35]',
    description:
      'Heavy cotton canvas straight-leg workwear pant featuring utility loop and triple-needle felled seams.',
    isNew: true,
  },
  {
    id: 'pn-05',
    name: 'Midnight Tapered Denim Jean',
    category: 'pants',
    price: 1280,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Midnight Blue', hex: '#111E33' },
      { name: 'Washed Black', hex: '#26292E' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'object-[14%_50%] scale-120',
    description:
      'Clean dark-rinse denim with subtle whiskering and zero distressing—easy to dress up or down.',
  },
  {
    id: 'pn-06',
    name: 'Drawstring Cotton Lounge Pant',
    category: 'pants',
    price: 850,
    oldPrice: 1050,
    sizes: WAIST_SIZES,
    colors: [
      { name: 'Olive Moss', hex: '#4B5842' },
      { name: 'Sand', hex: '#D0C3AE' },
    ],
    image: IMG_TROUSERS_PANTS,
    imageFocusClass: 'origin-[84%_52%] scale-[2.2]',
    description:
      'Elasticated waistband with braided cotton drawcord for relaxed weekend travel and campus wear.',
  },

  // =========================================================================
  // 3. WINTER JACKETS (6 products)
  // =========================================================================
  {
    id: 'wj-01',
    name: 'Emerald Diamond Quilted Bomber',
    category: 'winter-jackets',
    price: 2150,
    oldPrice: 2650,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Forest Green', hex: '#0D3B2E' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_JACKET,
    description:
      'Wind-resistant diamond-quilted outer shell with warm thermal padding, ribbed collar, and brass snap placket.',
    isNew: true,
  },
  {
    id: 'wj-02',
    name: 'Nordic Hooded Puffer Jacket',
    category: 'winter-jackets',
    price: 2450,
    oldPrice: 2990,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Pine Green', hex: '#1C4B3B' },
      { name: 'Black', hex: '#14171A' },
    ],
    image: WINTER_BANNER_IMAGE,
    imageFocusClass: 'object-center',
    description:
      'High-loft insulated winter puffer with stand collar and insulated hand-warmer pockets for cold January nights.',
    isNew: true,
  },
  {
    id: 'wj-03',
    name: 'Navy Wool-Blend Overshirt Jacket',
    category: 'winter-jackets',
    price: 1890,
    oldPrice: 2290,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'Charcoal', hex: '#2D333B' },
    ],
    image: IMG_JACKET,
    imageFocusClass: 'object-[50%_30%] scale-115',
    description:
      'Structured heavyweight shacket that layers effortlessly over crew-neck tees or Oxford shirts.',
  },
  {
    id: 'wj-04',
    name: 'All-Weather Windbreaker Anorak',
    category: 'winter-jackets',
    price: 1690,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Forest & Navy', hex: '#0D3B2E' },
      { name: 'Slate', hex: '#4B5563' },
    ],
    image: IMG_JACKET,
    imageFocusClass: 'object-[50%_60%] scale-110',
    description:
      'Water-repellent matte nylon outer layer with mesh lining and storm-flap chest pocket for bike rides.',
  },
  {
    id: 'wj-05',
    name: 'Fleece-Lined Corduroy Trucker Jacket',
    category: 'winter-jackets',
    price: 2290,
    oldPrice: 2690,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Dark Olive', hex: '#2E3B2B' },
      { name: 'Espresso', hex: '#4A3528' },
    ],
    image: IMG_JACKET,
    description:
      '8-wale cotton corduroy lined with plush sherpa fleece through the body and quilted satin sleeves.',
  },
  {
    id: 'wj-06',
    name: 'Urban Zip-Up Varsity Jacket',
    category: 'winter-jackets',
    price: 1950,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Navy & Gold', hex: '#0F1E36' },
      { name: 'Forest Green', hex: '#0D3B2E' },
    ],
    image: IMG_JACKET,
    imageFocusClass: 'object-[50%_45%] scale-110',
    description:
      'Brushed heavy fleece body with striped rib-knit trim and durable metal zipper closure.',
  },

  // =========================================================================
  // 4. T-SHIRTS (6 products)
  // =========================================================================
  {
    id: 'ts-01',
    name: '220 GSM Heavyweight Navy Crew Tee',
    category: 't-shirts',
    price: 550,
    oldPrice: 700,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'White', hex: '#F8FAFC' },
      { name: 'Forest Green', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Thick 220 GSM combed ring-spun cotton that holds its collar shape wash after wash without shrinking.',
    isNew: true,
  },
  {
    id: 'ts-02',
    name: 'Treasure Crest Pique Polo Tee',
    category: 't-shirts',
    price: 750,
    oldPrice: 920,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Emerald Green', hex: '#0D3B2E' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[85%_50%] scale-115',
    description:
      'Breathable honeycomb cotton pique polo with two-button placket and subtle gold-thread crest detail.',
    isNew: true,
  },
  {
    id: 'ts-03',
    name: 'Everyday Crisp White Supima Tee',
    category: 't-shirts',
    price: 520,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Optic White', hex: '#FFFFFF' },
      { name: 'Heather Grey', hex: '#94A3B8' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[78%_48%] scale-[2.15]',
    description:
      'Ultra-smooth long-staple cotton t-shirt designed to wear solo or cleanly layered beneath blazers and overshirts.',
  },
  {
    id: 'ts-04',
    name: 'Drop-Shoulder Street Oversized Tee',
    category: 't-shirts',
    price: 650,
    oldPrice: 800,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Charcoal Black', hex: '#1E242B' },
      { name: 'Sage Olive', hex: '#5D6E58' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Relaxed drop-shoulder silhouette with thick 1-inch ribbed neckline and enzyme-washed soft handfeel.',
  },
  {
    id: 'ts-05',
    name: 'Henley 3-Button Cotton Tee',
    category: 't-shirts',
    price: 690,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Navy', hex: '#0F1E36' },
      { name: 'Maroon', hex: '#63222A' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[85%_50%] scale-120',
    description:
      'Classic ribbed-cuff Henley neckline in breathable slub cotton jersey for effortless casual evenings.',
  },
  {
    id: 'ts-06',
    name: 'Dry-Fit Active Training Tee',
    category: 't-shirts',
    price: 490,
    oldPrice: 620,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Cobalt Navy', hex: '#172E59' },
      { name: 'Slate', hex: '#475569' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Moisture-wicking micro-mesh knit built for football turf sessions, gym workouts, and hot summer days.',
  },

  // =========================================================================
  // 4B. DROP SHOULDER (6 products — also searchable via "dog shoulder")
  // =========================================================================
  {
    id: 'ds-01',
    name: '240 GSM Heavyweight Drop Shoulder Tee',
    category: 'drop-shoulder',
    price: 680,
    oldPrice: 850,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'Jet Black', hex: '#14171A' },
      { name: 'Off-White', hex: '#F3F1EC' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Boxy oversized drop shoulder fit with 240 GSM French terry cotton and wide 1.2-inch ribbed mock-neck collar.',
    searchTags: ['dog shoulder', 'drop shoulder', 'oversized'],
    isNew: true,
  },
  {
    id: 'ds-02',
    name: 'Bepari Street Back-Print Drop Shoulder',
    category: 'drop-shoulder',
    price: 720,
    oldPrice: 900,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Forest Green', hex: '#0D3B2E' },
      { name: 'Washed Charcoal', hex: '#2B3038' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[82%_45%] scale-[2.1]',
    description:
      'Relaxed drop-shoulder silhouette featuring subtle chest emblem and matte puff-print street typography on the back.',
    searchTags: ['dog shoulder', 'drop shoulder', 'oversized'],
    isNew: true,
  },
  {
    id: 'ds-03',
    name: 'Enzyme-Washed Vintage Drop Shoulder',
    category: 'drop-shoulder',
    price: 650,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Faded Slate', hex: '#475569' },
      { name: 'Sage Olive', hex: '#5D6E58' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[78%_48%] scale-[2.15]',
    description:
      'Garment-dyed vintage wash cotton with dropped armhole seams and breathable relaxed drape for everyday Tangail styling.',
    searchTags: ['dog shoulder', 'drop shoulder', 'oversized'],
  },
  {
    id: 'ds-04',
    name: 'Contrast Stitch Boxy Drop Shoulder',
    category: 'drop-shoulder',
    price: 690,
    oldPrice: 820,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Midnight Navy', hex: '#0F1E36' },
      { name: 'Espresso', hex: '#4A3528' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Heavy combed cotton jersey highlighted with crisp contrast cover-stitching along the shoulder drop and cuffs.',
    searchTags: ['dog shoulder', 'drop shoulder', 'oversized'],
  },
  {
    id: 'ds-05',
    name: 'Minimal Gold Crest Drop Shoulder Tee',
    category: 'drop-shoulder',
    price: 640,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Emerald Green', hex: '#0D3B2E' },
      { name: 'Cream', hex: '#F3EFE6' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[85%_50%] scale-120',
    description:
      'Clean solid oversized tee finished with a tiny embroidered Treasure Hunt gold emblem on the left chest.',
    searchTags: ['dog shoulder', 'drop shoulder', 'oversized'],
  },
  {
    id: 'ds-06',
    name: 'Waffle Knit Heavy Drop Shoulder Tee',
    category: 'drop-shoulder',
    price: 760,
    oldPrice: 920,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Sand Khaki', hex: '#C6B497' },
      { name: 'Charcoal', hex: '#22262C' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[82%_45%] scale-[2.1]',
    description:
      'Textured micro-waffle cotton knit in an effortless boxy drop-shoulder cut built for campus and evening hangouts.',
    searchTags: ['dog shoulder', 'drop shoulder', 'oversized'],
  },

  // =========================================================================
  // 4C. HALF SLEEVE T-SHIRTS (6 products)
  // =========================================================================
  {
    id: 'hs-01',
    name: 'Combed Cotton Classic Half Sleeve Tee',
    category: 'half-sleeve-t-shirts',
    price: 480,
    oldPrice: 600,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Optic White', hex: '#F8FAFC' },
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'Forest Green', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[78%_48%] scale-[2.15]',
    description:
      'Soft 180 GSM 100% ring-spun cotton half sleeve crew neck tailored for humid Bangladesh summers.',
    isNew: true,
  },
  {
    id: 'hs-02',
    name: 'Tipped Collar Half Sleeve Polo Tee',
    category: 'half-sleeve-t-shirts',
    price: 740,
    oldPrice: 890,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Navy & Gold', hex: '#0F1E36' },
      { name: 'Emerald & White', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Breathable cotton pique half sleeve polo featuring contrast gold collar tipping and neat side vents.',
    isNew: true,
  },
  {
    id: 'hs-03',
    name: 'Marled Heather Half Sleeve Crew Tee',
    category: 'half-sleeve-t-shirts',
    price: 510,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Heather Grey', hex: '#94A3B8' },
      { name: 'Steel Blue', hex: '#4B6584' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[85%_50%] scale-120',
    description:
      'Lightweight marled jersey half sleeve t-shirt with taped shoulder seams that prevent stretching.',
  },
  {
    id: 'hs-04',
    name: 'Chest Pocket Cotton Half Sleeve Tee',
    category: 'half-sleeve-t-shirts',
    price: 560,
    oldPrice: 680,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Olive', hex: '#3B4D3B' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Clean everyday half sleeve tee upgraded with a structured chest utility pocket and reinforced hem.',
  },
  {
    id: 'hs-05',
    name: 'Raglan Contrast Half Sleeve Tee',
    category: 'half-sleeve-t-shirts',
    price: 540,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'White / Navy', hex: '#1E3A5F' },
      { name: 'Grey / Forest', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[78%_48%] scale-[2.15]',
    description:
      'Sport-inspired raglan half sleeves cut for unrestricted shoulder movement during travel or casual outings.',
  },
  {
    id: 'hs-06',
    name: 'Summer Breeze Slub Half Sleeve Tee',
    category: 'half-sleeve-t-shirts',
    price: 490,
    oldPrice: 590,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Sky Blue', hex: '#7DA6CE' },
      { name: 'Mint', hex: '#A3C9B8' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[82%_45%] scale-[2.1]',
    description:
      'Airy slub-knit cotton half sleeve t-shirt that stays cool and lightweight through peak midday heat.',
  },

  // =========================================================================
  // 4D. FULL SLEEVE T-SHIRTS (6 products)
  // =========================================================================
  {
    id: 'fs-01',
    name: 'Ribbed Cuff Full Sleeve Crew T-Shirt',
    category: 'full-sleeve-t-shirts',
    price: 680,
    oldPrice: 840,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'Jet Black', hex: '#14171A' },
      { name: 'Forest Green', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      '210 GSM combed cotton full sleeve t-shirt with snug ribbed cuffs that stay neatly in place when pushed up.',
    isNew: true,
  },
  {
    id: 'fs-02',
    name: '3-Button Slub Full Sleeve Henley',
    category: 'full-sleeve-t-shirts',
    price: 780,
    oldPrice: 950,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Charcoal', hex: '#2B3038' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_JACKET,
    imageFocusClass: 'origin-[50%_40%] scale-[1.3]',
    description:
      'Versatile long-sleeve Henley with wooden-tone placket buttons—sharp on its own or under a winter jacket.',
    isNew: true,
  },
  {
    id: 'fs-03',
    name: 'Full Sleeve Pique Polo T-Shirt',
    category: 'full-sleeve-t-shirts',
    price: 890,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Emerald Green', hex: '#0D3B2E' },
      { name: 'Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[15%_50%] scale-115',
    description:
      'Structured collar and full-length sleeves in 220 GSM cotton pique for cool evenings and office-casual wear.',
  },
  {
    id: 'fs-04',
    name: 'Thermal Waffle Full Sleeve Tee',
    category: 'full-sleeve-t-shirts',
    price: 750,
    oldPrice: 920,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Oatmeal Cream', hex: '#E5DEC9' },
      { name: 'Slate Grey', hex: '#475569' },
    ],
    image: IMG_JACKET,
    imageFocusClass: 'origin-[50%_45%] scale-[1.2]',
    description:
      'Warm honeycomb thermal cotton full sleeve knit ideal for mild winters and morning bike commutes in Tangail.',
  },
  {
    id: 'fs-05',
    name: 'Raglan Sport Full Sleeve T-Shirt',
    category: 'full-sleeve-t-shirts',
    price: 690,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'White / Navy', hex: '#0F1E36' },
      { name: 'Heather / Green', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[16%_52%] scale-[1.95]',
    description:
      'Two-tone athletic raglan full sleeve cotton tee with soft brushed interior and curved bottom hem.',
  },
  {
    id: 'fs-06',
    name: 'Mock-Neck Minimal Full Sleeve Tee',
    category: 'full-sleeve-t-shirts',
    price: 790,
    oldPrice: 960,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Midnight Black', hex: '#14171A' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[78%_48%] scale-[2.15]',
    description:
      'Sleek 1-inch high mock collar in heavyweight stretch cotton built for clean layering beneath blazers and bombers.',
  },

  // =========================================================================
  // 5. SHIRTS (6 products)
  // =========================================================================
  {
    id: 'sh-01',
    name: 'Sky Blue Classic Oxford Shirt',
    category: 'shirts',
    price: 1180,
    oldPrice: 1450,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Sky Blue', hex: '#88AED6' },
      { name: 'Crisp White', hex: '#F8FAFC' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[16%_52%] scale-[1.95]',
    description:
      'Signature 100% cotton Oxford weave with button-down collar, mother-of-pearl buttons, and tailored back box pleat.',
    isNew: true,
  },
  {
    id: 'sh-02',
    name: 'Tangail Weave Textured Casual Shirt',
    category: 'shirts',
    price: 1250,
    oldPrice: 1500,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Off-White', hex: '#F2EFE9' },
      { name: 'Forest Green', hex: '#0D3B2E' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[15%_50%] scale-115',
    description:
      'Inspired by local Tangail cotton craftsmanship—airy slub texture with clean French front placket.',
    isNew: true,
  },
  {
    id: 'sh-03',
    name: 'Navy Chambray Long-Sleeve Shirt',
    category: 'shirts',
    price: 1120,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Washed Navy', hex: '#233B5D' },
      { name: 'Slate Blue', hex: '#5C7799' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[16%_52%] scale-[1.95]',
    description:
      'Soft indigo chambray that rolls neatly to the elbow and pairs sharply with sand khaki chinos.',
  },
  {
    id: 'sh-04',
    name: 'Mandarin Collar Linen Resort Shirt',
    category: 'shirts',
    price: 1090,
    oldPrice: 1320,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Ivory', hex: '#F5F2EB' },
      { name: 'Olive', hex: '#3B4D3B' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[15%_50%] scale-120',
    description:
      'Breezy stand-collar summer shirt with a clean straight hem designed to wear untucked.',
  },
  {
    id: 'sh-05',
    name: 'Micro-Check Poplin Dress Shirt',
    category: 'shirts',
    price: 1220,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Sky & White', hex: '#94B8DC' },
      { name: 'Navy Check', hex: '#1B3154' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'origin-[16%_52%] scale-[1.95]',
    description:
      'Smooth high-density 2-ply cotton poplin with crisp spread collar for meetings and Eid gatherings.',
  },
  {
    id: 'sh-06',
    name: 'Brushed Flannel Overshirt',
    category: 'shirts',
    price: 1350,
    oldPrice: 1620,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Emerald Plaid', hex: '#0D3B2E' },
      { name: 'Navy Slate', hex: '#1E293B' },
    ],
    image: IMG_SHIRT_TEE,
    imageFocusClass: 'object-[15%_50%] scale-115',
    description:
      'Double-brushed heavyweight cotton flannel with dual chest pockets—warm enough for cool evenings.',
  },

  // =========================================================================
  // 6. SOCKS (6 products)
  // =========================================================================
  {
    id: 'sk-01',
    name: 'Gold-Stripe Ribbed Crew Socks (3-Pack)',
    category: 'socks',
    price: 420,
    oldPrice: 540,
    sizes: SOCK_SIZES,
    colors: [
      { name: 'Navy / Green / Gold', hex: '#0F1E36' },
      { name: 'Black / Charcoal', hex: '#1E293B' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'origin-[84%_52%] scale-[1.95]',
    description:
      'Combed Turkish cotton crew socks with cushioned heel, seamless toe, and signature Treasure Hunt gold stripe.',
    isNew: true,
  },
  {
    id: 'sk-02',
    name: 'Forest & Navy Executive Dress Socks',
    category: 'socks',
    price: 290,
    sizes: SOCK_SIZES,
    colors: [
      { name: 'Forest Green', hex: '#0D3B2E' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[85%_25%] scale-135',
    description:
      'Fine-gauge breathable cotton dress socks that stay up cleanly under formal trousers without pinching.',
  },
  {
    id: 'sk-03',
    name: 'No-Show Silicone Grip Loafer Socks',
    category: 'socks',
    price: 240,
    oldPrice: 300,
    sizes: SOCK_SIZES,
    colors: [
      { name: 'Navy', hex: '#0F1E36' },
      { name: 'White', hex: '#F1F5F9' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[85%_60%] scale-125',
    description:
      'Low-profile invisible socks with anti-slip heel silicone grip—perfect for sneakers and loafers.',
  },
  {
    id: 'sk-04',
    name: 'Terry-Cushioned Athletic Ankle Socks',
    category: 'socks',
    price: 320,
    sizes: SOCK_SIZES,
    colors: [
      { name: 'White & Navy', hex: '#1E3A5F' },
      { name: 'Charcoal', hex: '#334155' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[85%_75%] scale-135',
    description:
      'Arch-support compression band with moisture-wicking terry footbed for running and gym workouts.',
  },
  {
    id: 'sk-05',
    name: 'Winter Thermal Merino Blend Socks',
    category: 'socks',
    price: 380,
    oldPrice: 460,
    sizes: SOCK_SIZES,
    colors: [
      { name: 'Forest Heather', hex: '#1B4332' },
      { name: 'Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[85%_35%] scale-125',
    description:
      'Thick brushed interior knit locks in warmth during cold Tangail mornings and motorcycle rides.',
  },
  {
    id: 'sk-06',
    name: 'Classic Varsity Striped Quarter Socks',
    category: 'socks',
    price: 260,
    sizes: SOCK_SIZES,
    colors: [
      { name: 'Navy & Gold', hex: '#D4AF37' },
      { name: 'Green & Cream', hex: '#0D3B2E' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[85%_85%] scale-135',
    description:
      'Retro athletic quarter-length cuff with triple-stripe varsity trim and reinforced toe box.',
  },

  // =========================================================================
  // 7. HALF PANTS (6 products)
  // =========================================================================
  {
    id: 'hp-01',
    name: 'Tailored 9-Inch Chino Half Pant',
    category: 'half-pants',
    price: 690,
    oldPrice: 880,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Beige Khaki', hex: '#C6B497' },
      { name: 'Deep Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[15%_45%] scale-125',
    description:
      'Clean above-the-knee 9-inch inseam chino shorts with buttoned welt back pockets and stretch twill comfort.',
    isNew: true,
  },
  {
    id: 'hp-02',
    name: 'Deep Navy Twill Summer Short',
    category: 'half-pants',
    price: 650,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Deep Navy', hex: '#0F1E36' },
      { name: 'Olive', hex: '#4B5842' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[15%_75%] scale-130',
    description:
      'Garment-washed cotton twill half pants with breathable cotton poplin pocket bags for hot summer days.',
  },
  {
    id: 'hp-03',
    name: 'Utility Cargo Half Pant',
    category: 'half-pants',
    price: 750,
    oldPrice: 920,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Olive Green', hex: '#4B5842' },
      { name: 'Khaki', hex: '#C2B296' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[15%_45%] scale-120',
    description:
      'Roomy multi-pocket cotton cargo shorts built for weekend outings, travel, and casual campus wear.',
  },
  {
    id: 'hp-04',
    name: 'French Terry Fleece Sweat Short',
    category: 'half-pants',
    price: 580,
    oldPrice: 720,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Navy', hex: '#0F1E36' },
      { name: 'Heather Grey', hex: '#94A3B8' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[15%_70%] scale-125',
    description:
      'Soft loopback French terry shorts with internal drawstring and deep smartphone-friendly side pockets.',
  },
  {
    id: 'hp-05',
    name: 'Quick-Dry Turf & Training Short',
    category: 'half-pants',
    price: 540,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Forest Green', hex: '#0D3B2E' },
      { name: 'Charcoal', hex: '#27272A' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[15%_70%] scale-130',
    description:
      'Lightweight 4-way stretch athletic half pants with zippered pocket and perforated side ventilation.',
  },
  {
    id: 'hp-06',
    name: 'Drawstring Linen Beach Half Pant',
    category: 'half-pants',
    price: 680,
    sizes: APPAREL_SIZES,
    colors: [
      { name: 'Sand', hex: '#D8CFC2' },
      { name: 'Navy', hex: '#0F1E36' },
    ],
    image: IMG_SHORTS_SOCKS,
    imageFocusClass: 'object-[15%_25%] scale-130',
    description:
      'Airy linen-cotton drawstring half pant crafted for maximum airflow during peak Bangladesh summer heat.',
  },
];

/** Sample orders for testing the Track Order form right away */
export const SAMPLE_ORDERS: OrderRecord[] = [
  {
    orderId: 'TH-1042',
    phone: '01712000000',
    customerName: 'Rafiqul Islam',
    status: 'Out for Delivery',
    district: 'Tangail',
    total: 1210,
    updatedAt: 'Today, 11:30 AM',
  },
  {
    orderId: 'TH-1039',
    phone: '01819000000',
    customerName: 'Tanvir Ahmed',
    status: 'Packing in Tangail',
    district: 'Dhaka',
    total: 2270,
    updatedAt: 'Yesterday, 6:15 PM',
  },
];
