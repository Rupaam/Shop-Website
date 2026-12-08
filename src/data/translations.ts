import { STORE_CONFIG } from '../config/store';

export type Language = 'en' | 'bn';

export interface Translations {
  announcement: string;
  nav: {
    newArrivals: string;
    winter: string;
    categories: string;
    allProducts: string;
    contact: string;
  };
  searchPlaceholder: string;
  whatsappBtn: string;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
    locationNote: string;
  };
  shopByCategory: string;
  shopByCategorySub: string;
  newArrivals: string;
  newArrivalsSub: string;
  winterBanner: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cta: string;
  };
  viewAll: string;
  allProducts: string;
  allProductsSub: string;
  allTab: string;
  sortLabel: string;
  sortFeatured: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortNewest: string;
  noResults: string;
  clearSearch: string;
  product: {
    newTag: string;
    codAvailable: string;
    buyNow: string;
    addToCart: string;
    orderWhatsapp: string;
    selectSize: string;
    selectColor: string;
    quantity: string;
    description: string;
    addedToast: string;
  };
  productDetail: {
    home: string;
    backToShop: string;
    inStock: string;
    savePrefix: string;
    waistHint: string;
    apparelHint: string;
    deliveryInfo: string;
    exchangeInfo: string;
    relatedTitle: string;
    studioView: string;
    detailView: string;
    collectionView: string;
  };
  trust: {
    codTitle: string;
    codSub: string;
    deliveryTitle: string;
    deliverySub: string;
    supportTitle: string;
    supportSub: string;
    exchangeTitle: string;
    exchangeSub: string;
  };
  questionBlock: {
    title: string;
    subtitle: string;
    whatsapp: string;
    call: string;
    facebook: string;
  };
  footer: {
    tagline: string;
    trackOrder: string;
    privacyPolicy: string;
    paymentTitle: string;
    copyright: string;
    visitUs: string;
  };
  cart: {
    title: string;
    empty: string;
    browseCta: string;
    subtotal: string;
    deliveryFee: string;
    total: string;
    tangailRateNote: string;
    outsideRateNote: string;
    customerDetails: string;
    fullName: string;
    phone: string;
    district: string;
    address: string;
    note: string;
    paymentMethod: string;
    cod: string;
    bkash: string;
    nagad: string;
    submitOrder: string;
    orderSuccessTitle: string;
    orderSuccessSub: string;
    orderIdLabel: string;
    reopenWhatsapp: string;
    continueShopping: string;
    checkoutTitle: string;
    checkoutSub: string;
    orderSummaryTitle: string;
    proceedToCheckout: string;
    clearCart: string;
    backToShop: string;
    paymentRefLabel: string;
    paymentRefPlaceholder: string;
    whatsappPreview: string;
    copyMessage: string;
    copiedMessage: string;
    trackOrderBtn: string;
    deliveryTimelineNote: string;
  };
  trackModal: {
    title: string;
    subtitle: string;
    orderId: string;
    phone: string;
    checkBtn: string;
    sampleHint: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    announcement: 'Free Delivery Inside Tangail Town | Cash on Delivery All Over Bangladesh',
    nav: {
      newArrivals: 'New Arrivals',
      winter: 'Winter',
      categories: 'Categories',
      allProducts: 'All Products',
      contact: 'Contact',
    },
    searchPlaceholder: 'Search shirts, chinos, jackets...',
    whatsappBtn: 'WhatsApp',
    hero: {
      eyebrow: 'Bepari Para, Tangail · Nationwide Delivery',
      title: 'Find Your Style. Find Your Treasure.',
      subtitle:
        'Crisp everyday menswear, tailored trousers, and winter layers curated in Tangail—delivered to your doorstep anywhere in Bangladesh with Cash on Delivery.',
      cta: 'Shop Now',
      secondaryCta: 'Winter Collection',
      locationNote: 'Open daily 10 AM – 9 PM · Bepari Para, Tangail',
    },
    shopByCategory: 'Shop by Category',
    shopByCategorySub: 'Explore ten curated essentials built for comfort and sharp everyday wear.',
    newArrivals: 'New Arrivals',
    newArrivalsSub: 'Fresh drops straight to our Tangail store.',
    winterBanner: {
      eyebrow: 'Seasonal Edit',
      title: 'Winter Collection 2026',
      subtitle:
        'Quilted bombers, weather-ready puffers, and brushed fleece layers built for cool mornings and evening rides.',
      cta: 'Shop Winter Jackets',
    },
    viewAll: 'View All',
    allProducts: 'All Products',
    allProductsSub: 'Filter by category, search by item, or sort by price.',
    allTab: 'All',
    sortLabel: 'Sort',
    sortFeatured: 'Featured',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortNewest: 'Newest First',
    noResults: 'No items matched your search. Try another keyword or switch category.',
    clearSearch: 'Reset Filters',
    product: {
      newTag: 'New',
      codAvailable: 'COD available',
      buyNow: 'Buy Now',
      addToCart: 'Add to Cart',
      orderWhatsapp: 'Order on WhatsApp',
      selectSize: 'Select Size',
      selectColor: 'Color',
      quantity: 'Quantity',
      description: 'Details',
      addedToast: 'Added to cart',
    },
    productDetail: {
      home: 'Home',
      backToShop: 'Back to Shop',
      inStock: 'In Stock · Ready to Ship',
      savePrefix: 'Save',
      waistHint: 'Waist size in inches (28–40)',
      apparelHint: 'Standard Asian/BD fit (S–XXL)',
      deliveryInfo: `Tangail delivery ৳${STORE_CONFIG.deliveryInsideTangail} · Outside Tangail ৳${STORE_CONFIG.deliveryOutsideTangail} · Dhaka 2–3 days, outside 4–5 days`,
      exchangeInfo: '7-day easy size exchange on unworn items with original tags',
      relatedTitle: 'You May Also Like',
      studioView: 'Studio View',
      detailView: 'Fabric Detail',
      collectionView: 'Full View',
    },
    trust: {
      codTitle: 'Cash on Delivery',
      codSub: 'Pay safely when your parcel arrives anywhere in Bangladesh',
      deliveryTitle: 'Fast Delivery',
      deliverySub: 'Dhaka 2–3 days · Outside Dhaka 4–5 days',
      supportTitle: `WhatsApp Support (${STORE_CONFIG.supportHours})`,
      supportSub: 'Quick sizing help and live order updates',
      exchangeTitle: '7-Day Exchange',
      exchangeSub: 'Easy size swap on unworn items with tags',
    },
    questionBlock: {
      title: 'Have a question? Message us',
      subtitle:
        'Need help choosing waist sizes, fabric weight, or Tangail Town pickup? Reach our team directly.',
      whatsapp: 'Message on WhatsApp',
      call: `Call ${STORE_CONFIG.phoneDisplay}`,
      facebook: 'Visit Facebook Page',
    },
    footer: {
      tagline: 'Find Your Style. Find Your Treasure.',
      trackOrder: 'Track Order',
      privacyPolicy: 'Privacy Policy',
      paymentTitle: 'Accepted Payments',
      copyright: '© 2026 Treasure Hunt. All rights reserved.',
      visitUs: 'Bepari Para, Tangail, Bangladesh',
    },
    cart: {
      title: 'Your Shopping Bag',
      empty: 'Your shopping bag is currently empty.',
      browseCta: 'Browse Collection',
      subtotal: 'Subtotal',
      deliveryFee: 'Delivery Charge',
      total: 'Total Payable',
      tangailRateNote: `Tangail delivery: ৳${STORE_CONFIG.deliveryInsideTangail} (Free inside Tangail Town on promos)`,
      outsideRateNote: `Outside Tangail delivery: ৳${STORE_CONFIG.deliveryOutsideTangail}`,
      customerDetails: 'Delivery & Checkout Details',
      fullName: 'Full Name',
      phone: 'Phone Number',
      district: 'District',
      address: 'Full Delivery Address',
      note: 'Order Note (Optional)',
      paymentMethod: 'Payment Method',
      cod: 'Cash on Delivery',
      bkash: 'bKash',
      nagad: 'Nagad',
      submitOrder: 'Confirm Order on WhatsApp',
      orderSuccessTitle: 'Order Ready on WhatsApp!',
      orderSuccessSub:
        'Your order details have been prepared. Send the pre-filled message on WhatsApp to confirm dispatch.',
      orderIdLabel: 'Order ID',
      reopenWhatsapp: 'Open WhatsApp Message',
      continueShopping: 'Continue Shopping',
      checkoutTitle: 'Cart & WhatsApp Checkout',
      checkoutSub: 'Review your items, pick your district delivery rate, and send your order directly on WhatsApp.',
      orderSummaryTitle: 'Order Summary',
      proceedToCheckout: 'Proceed to Checkout',
      clearCart: 'Clear Bag',
      backToShop: 'Back to Shop',
      paymentRefLabel: 'TrxID or Sender Number (Optional)',
      paymentRefPlaceholder: 'e.g. 9K7A2B1C or 017XXXXXXXX',
      whatsappPreview: 'WhatsApp Message Preview',
      copyMessage: 'Copy Order Message',
      copiedMessage: 'Copied!',
      trackOrderBtn: 'Track This Order',
      deliveryTimelineNote: 'Dhaka 2–3 days · Outside Dhaka 4–5 days · 7-day size exchange',
    },
    trackModal: {
      title: 'Track Your Order',
      subtitle: 'Enter your Order ID and phone number to check delivery status.',
      orderId: 'Order ID (e.g. TH-1042)',
      phone: 'Phone Number',
      checkBtn: 'Check Status',
      sampleHint: 'Try sample Order ID TH-1042 with phone 01712000000',
    },
  },
  bn: {
    announcement: 'টাঙ্গাইল শহরের ভেতরে ফ্রি ডেলিভারি | সারা বাংলাদেশে ক্যাশ অন ডেলিভারি',
    nav: {
      newArrivals: 'নতুন কালেকশন',
      winter: 'শীতের পোশাক',
      categories: 'ক্যাটাগরি',
      allProducts: 'সব পণ্য',
      contact: 'যোগাযোগ',
    },
    searchPlaceholder: 'শার্ট, চিনো, জ্যাকেট খুঁজুন...',
    whatsappBtn: 'হোয়াটসঅ্যাপ',
    hero: {
      eyebrow: 'ব্যাপারী পাড়া, টাঙ্গাইল · সারা দেশে ডেলিভারি',
      title: 'Find Your Style. Find Your Treasure.',
      subtitle:
        'টাঙ্গাইলের নিজস্ব সংগ্রহ থেকে আধুনিক মেনজওয়্যার, আরামদায়ক ট্রাউজার এবং শীতের জ্যাকেট—সারা বাংলাদেশে ক্যাশ অন ডেলিভারি সুবিধা।',
      cta: 'এখনই কিনুন',
      secondaryCta: 'শীতের কালেকশন',
      locationNote: 'প্রতিদিন সকাল ১০টা – রাত ৯টা · ব্যাপারী পাড়া, টাঙ্গাইল',
    },
    shopByCategory: 'ক্যাটাগরি অনুযায়ী কিনুন',
    shopByCategorySub: 'দৈনন্দিন ব্যবহারের জন্য আরামদায়ক ও স্টাইলিশ ১০টি ক্যাটাগরি।',
    newArrivals: 'নতুন কালেকশন',
    newArrivalsSub: 'আমাদের টাঙ্গাইল শোরুমের একদম নতুন পোশাক।',
    winterBanner: {
      eyebrow: 'সিজনাল কালেকশন',
      title: 'উইন্টার কালেকশন ২০২৬',
      subtitle:
        'কুইল্টেড বোম্বার, পাফার জ্যাকেট এবং উষ্ণ ফ্লিস লেয়ার—শীতের সকাল ও সন্ধ্যার জন্য উপযুক্ত।',
      cta: 'উইন্টার জ্যাকেট দেখুন',
    },
    viewAll: 'সব দেখুন',
    allProducts: 'সব পণ্য',
    allProductsSub: 'ক্যাটাগরি বাছাই করুন, খুঁজুন অথবা দাম অনুযায়ী সাজান।',
    allTab: 'সবগুলো',
    sortLabel: 'সাজান',
    sortFeatured: 'জনপ্রিয়',
    sortPriceAsc: 'কম থেকে বেশি দাম',
    sortPriceDesc: 'বেশি থেকে কম দাম',
    sortNewest: 'নতুন আগে',
    noResults: 'কোনো পণ্য পাওয়া যায়নি। অন্য শব্দ দিয়ে খুঁজুন।',
    clearSearch: 'ফিল্টার মুছুন',
    product: {
      newTag: 'নতুন',
      codAvailable: 'COD সুবিধা আছে',
      buyNow: 'কিনুন',
      addToCart: 'ব্যাগে যোগ করুন',
      orderWhatsapp: 'হোয়াটসঅ্যাপে অর্ডার',
      selectSize: 'সাইজ বাছাই করুন',
      selectColor: 'রঙ',
      quantity: 'পরিমাণ',
      description: 'বিবরণ',
      addedToast: 'ব্যাগে যোগ হয়েছে',
    },
    productDetail: {
      home: 'হোম',
      backToShop: 'শপে ফিরে যান',
      inStock: 'স্টকে আছে · দ্রুত ডেলিভারি',
      savePrefix: 'সাশ্রয়',
      waistHint: 'কোমরের মাপ ইঞ্চিতে (২৮–৪০)',
      apparelHint: 'স্ট্যান্ডার্ড বাংলাদেশি ফিট (S–XXL)',
      deliveryInfo: `টাঙ্গাইল ডেলিভারি ৳${STORE_CONFIG.deliveryInsideTangail} · টাঙ্গাইলের বাইরে ৳${STORE_CONFIG.deliveryOutsideTangail} · ঢাকা ২–৩ দিন, বাইরে ৪–৫ দিন`,
      exchangeInfo: 'ট্যাগসহ অব্যবহৃত পণ্যে ৭ দিনের সহজ সাইজ পরিবর্তন সুবিধা',
      relatedTitle: 'একই ক্যাটাগরির আরও পণ্য',
      studioView: 'স্টুডিও ভিউ',
      detailView: 'কাপড়ের ডিটেইল',
      collectionView: 'সম্পূর্ণ ভিউ',
    },
    trust: {
      codTitle: 'ক্যাশ অন ডেলিভারি',
      codSub: 'হাতে পণ্য পেয়ে সারা বাংলাদেশে মূল্য পরিশোধের সুবিধা',
      deliveryTitle: 'দ্রুত ডেলিভারি',
      deliverySub: 'ঢাকা ২–৩ দিন · ঢাকার বাইরে ৪–৫ দিন',
      supportTitle: `হোয়াটসঅ্যাপ সাপোর্ট (${STORE_CONFIG.supportHours})`,
      supportSub: 'সাইজ পরামর্শ ও অর্ডার আপডেটের জন্য সরাসরি কথা বলুন',
      exchangeTitle: '৭ দিনের এক্সচেঞ্জ',
      exchangeSub: 'অব্যবহৃত ও ট্যাগযুক্ত পণ্যে সহজ সাইজ পরিবর্তন',
    },
    questionBlock: {
      title: 'কোনো প্রশ্ন আছে? আমাদের মেসেজ করুন',
      subtitle:
        'সাইজ, কাপড়ের মান বা টাঙ্গাইল দোকান থেকে সংগ্রহ করতে সরাসরি আমাদের সাথে যোগাযোগ করুন।',
      whatsapp: 'হোয়াটসঅ্যাপে মেসেজ',
      call: `কল করুন ${STORE_CONFIG.phoneDisplay}`,
      facebook: 'ফেসবুক পেজ দেখুন',
    },
    footer: {
      tagline: 'Find Your Style. Find Your Treasure.',
      trackOrder: 'অর্ডার ট্র্যাক করুন',
      privacyPolicy: 'প্রাইভেসি পলিসি',
      paymentTitle: 'পেমেন্ট মাধ্যম',
      copyright: '© ২০২৬ Treasure Hunt. সর্বস্বত্ব সংরক্ষিত।',
      visitUs: 'ব্যাপারী পাড়া, টাঙ্গাইল, বাংলাদেশ',
    },
    cart: {
      title: 'আপনার শপিং ব্যাগ',
      empty: 'আপনার শপিং ব্যাগটি খালি রয়েছে।',
      browseCta: 'পণ্য দেখুন',
      subtotal: 'সাবটোটাল',
      deliveryFee: 'ডেলিভারি চার্জ',
      total: 'সর্বমোট',
      tangailRateNote: `টাঙ্গাইল ডেলিভারি: ৳${STORE_CONFIG.deliveryInsideTangail}`,
      outsideRateNote: `টাঙ্গাইলের বাইরে ডেলিভারি: ৳${STORE_CONFIG.deliveryOutsideTangail}`,
      customerDetails: 'ডেলিভারি তথ্য দিন',
      fullName: 'আপনার নাম',
      phone: 'মোবাইল নম্বর',
      district: 'জেলা',
      address: 'সম্পূর্ণ ঠিকানা',
      note: 'অতিরিক্ত নোট (ঐচ্ছিক)',
      paymentMethod: 'পেমেন্ট পদ্ধতি',
      cod: 'ক্যাশ অন ডেলিভারি',
      bkash: 'বিকাশ',
      nagad: 'নগদ',
      submitOrder: 'হোয়াটসঅ্যাপে অর্ডার কনফার্ম করুন',
      orderSuccessTitle: 'অর্ডার মেসেজ প্রস্তুত!',
      orderSuccessSub:
        'আপনার অর্ডারের বিস্তারিত হোয়াটসঅ্যাপে পাঠানো হয়েছে। অর্ডার কনফার্ম করতে মেসেজটি পাঠিয়ে দিন।',
      orderIdLabel: 'অর্ডার আইডি',
      reopenWhatsapp: 'হোয়াটসঅ্যাপ খুলুন',
      continueShopping: 'আরও কেনাকাটা করুন',
      checkoutTitle: 'কার্ট ও হোয়াটসঅ্যাপ চেকআউট',
      checkoutSub: 'আপনার পণ্য যাচাই করুন, জেলা অনুযায়ী ডেলিভারি চার্জ দেখুন এবং হোয়াটসঅ্যাপে অর্ডার পাঠান।',
      orderSummaryTitle: 'অর্ডার সামারি',
      proceedToCheckout: 'চেকআউটে যান',
      clearCart: 'ব্যাগ খালি করুন',
      backToShop: 'শপে ফিরে যান',
      paymentRefLabel: 'TrxID অথবা প্রেরকের নম্বর (ঐচ্ছিক)',
      paymentRefPlaceholder: 'যেমন: 9K7A2B1C অথবা 017XXXXXXXX',
      whatsappPreview: 'হোয়াটসঅ্যাপ মেসেজ প্রিভিউ',
      copyMessage: 'অর্ডার মেসেজ কপি করুন',
      copiedMessage: 'কপি হয়েছে!',
      trackOrderBtn: 'অর্ডার ট্র্যাক করুন',
      deliveryTimelineNote: 'ঢাকা ২–৩ দিন · ঢাকার বাইরে ৪–৫ দিন · ৭ দিনের সাইজ এক্সচেঞ্জ',
    },
    trackModal: {
      title: 'অর্ডার ট্র্যাক করুন',
      subtitle: 'আপনার অর্ডারের বর্তমান অবস্থা দেখতে অর্ডার আইডি ও ফোন নম্বর দিন।',
      orderId: 'অর্ডার আইডি (যেমন TH-1042)',
      phone: 'মোবাইল নম্বর',
      checkBtn: 'অবস্থা দেখুন',
      sampleHint: 'উদাহরণ: অর্ডার আইডি TH-1042 এবং ফোন 01712000000',
    },
  },
};
