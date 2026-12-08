import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildProductGallery,
  buildWhatsAppOrderText,
  buildWhatsAppOrderUrl,
  calculateCartTotals,
  calculateDeliveryCharge,
  calculateDiscountPercent,
  filterAndSortProducts,
  getProductById,
  getRelatedProducts,
  lookupOrderStatus,
  parseStoredCart,
  parseStoredOrders,
  validateCheckoutForm,
} from './shopLogic';
import { PRODUCTS, SAMPLE_ORDERS } from '../data/products';
import { STORE_CONFIG } from '../config/store';

test('discount percentage calculation handles sale and non-sale items', () => {
  assert.equal(calculateDiscountPercent(1150, 1450), 21);
  assert.equal(calculateDiscountPercent(1000, undefined), 0);
  assert.equal(calculateDiscountPercent(1000, 900), 0);
});

test('delivery charge uses Tangail vs outside Tangail rates from config', () => {
  assert.equal(calculateDeliveryCharge('Tangail', STORE_CONFIG), 60);
  assert.equal(calculateDeliveryCharge('tangail ', STORE_CONFIG), 60);
  assert.equal(calculateDeliveryCharge('Dhaka', STORE_CONFIG), 120);
});

test('cart totals sum item subtotals and apply delivery charge', () => {
  const totals = calculateCartTotals(
    [
      {
        productId: 'tr-01',
        name: 'Tangail Heritage Slim Chino',
        price: 1150,
        image: '/img.jpg',
        size: '32',
        color: 'Deep Navy',
        quantity: 2,
      },
    ],
    'Tangail',
    STORE_CONFIG,
  );
  assert.equal(totals.itemCount, 2);
  assert.equal(totals.subtotal, 2300);
  assert.equal(totals.delivery, 60);
  assert.equal(totals.total, 2360);

  const emptyTotals = calculateCartTotals([], 'Dhaka', STORE_CONFIG);
  assert.equal(emptyTotals.total, 0);
});

test('product catalog includes 6 products for each of the 10 categories', () => {
  const counts = PRODUCTS.reduce<Record<string, number>>((acc, p) => {
    acc[p.category] = (acc[p.category] ?? 0) + 1;
    return acc;
  }, {});
  assert.equal(Object.keys(counts).length, 10);
  for (const count of Object.values(counts)) {
    assert.equal(count, 6);
  }
});

test('filtering and sorting works by category, search query (including new types), and price', () => {
  const jackets = filterAndSortProducts(PRODUCTS, { category: 'winter-jackets' });
  assert.equal(jackets.length, 6);

  const dropShoulders = filterAndSortProducts(PRODUCTS, { category: 'drop-shoulder' });
  assert.equal(dropShoulders.length, 6);

  const halfSleeve = filterAndSortProducts(PRODUCTS, { category: 'half-sleeve-t-shirts' });
  assert.equal(halfSleeve.length, 6);

  const fullSleeve = filterAndSortProducts(PRODUCTS, { category: 'full-sleeve-t-shirts' });
  assert.equal(fullSleeve.length, 6);

  const dogShoulderSearch = filterAndSortProducts(PRODUCTS, { query: 'dog shoulder' });
  assert.equal(dogShoulderSearch.length, 6);

  const searchRes = filterAndSortProducts(PRODUCTS, { query: 'Oxford' });
  assert.ok(searchRes.some((p) => p.id === 'sh-01'));

  const sortedAsc = filterAndSortProducts(PRODUCTS, {
    category: 'socks',
    sortBy: 'price-asc',
  });
  assert.ok(sortedAsc[0].price <= sortedAsc[sortedAsc.length - 1].price);
});

test('checkout validation rejects invalid BD phone and missing address', () => {
  const invalid = validateCheckoutForm({
    name: 'A',
    phone: '12345',
    district: 'Tangail',
    address: 'Hi',
    note: '',
    paymentMethod: 'cod',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.address);

  const valid = validateCheckoutForm({
    name: 'Arif Hossain',
    phone: '01712345678',
    district: 'Tangail',
    address: 'House 12, Bepari Para, Tangail',
    note: 'Call before arrival',
    paymentMethod: 'bkash',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('WhatsApp order URL includes order ID, items, total, and customer info', () => {
  const url = buildWhatsAppOrderUrl({
    orderId: 'TH-2026',
    items: [
      {
        productId: 'wj-01',
        name: 'Emerald Diamond Quilted Bomber',
        price: 2150,
        image: '/img.jpg',
        size: 'L',
        color: 'Forest Green',
        quantity: 1,
      },
    ],
    form: {
      name: 'Nabil Khan',
      phone: '01712345678',
      district: 'Dhaka',
      address: 'Road 4, Dhanmondi',
      note: '',
      paymentMethod: 'cod',
    },
    subtotal: 2150,
    delivery: 120,
    total: 2270,
    whatsappNumber: STORE_CONFIG.whatsappNumber,
  });
  assert.equal(STORE_CONFIG.whatsappNumber, '8801570230182');
  assert.equal(STORE_CONFIG.bkashNumber, '01570230182');
  assert.equal(STORE_CONFIG.nagadNumber, '01570230182');
  assert.ok(url.startsWith('https://wa.me/8801570230182?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /TH-2026/);
  assert.match(decoded, /Emerald Diamond Quilted Bomber/);
  assert.match(decoded, /Total Payable: ৳2270/);
});

test('order tracking lookup matches sample orders with normalized phone', () => {
  const found = lookupOrderStatus('th-1042', '+880 1712-000000', SAMPLE_ORDERS);
  assert.ok(found);
  assert.equal(found?.status, 'Out for Delivery');
  assert.equal(lookupOrderStatus('TH-9999', '01712000000', SAMPLE_ORDERS), null);
});

test('PDP helpers resolve product by id, related items, and gallery slides', () => {
  const product = getProductById(PRODUCTS, 'tr-01');
  assert.ok(product);
  assert.equal(getProductById(PRODUCTS, 'does-not-exist'), null);

  if (product) {
    const related = getRelatedProducts(PRODUCTS, product, 4);
    assert.equal(related.length, 4);
    assert.ok(related.every((r) => r.category === product.category && r.id !== product.id));

    const slides = buildProductGallery(product);
    assert.equal(slides.length, 3);
    assert.equal(slides[0].image, product.image);
  }
});

test('buildWhatsAppOrderText includes optional bKash/Nagad reference and parsed storage handles corrupt input', () => {
  const text = buildWhatsAppOrderText({
    orderId: 'TH-5501',
    items: [
      {
        productId: 'pa-01',
        name: 'Classic Straight Denim',
        price: 1350,
        image: '/img.jpg',
        size: '34',
        color: 'Indigo',
        quantity: 2,
      },
    ],
    form: {
      name: 'Tariqul Islam',
      phone: '01712345678',
      district: 'Tangail',
      address: 'Bepari Para, Tangail',
      note: 'Afternoon delivery',
      paymentMethod: 'bkash',
      paymentReference: 'TRX88912',
    },
    subtotal: 2700,
    delivery: 60,
    total: 2760,
  });
  assert.match(text, /Payment: bKash/);
  assert.match(text, /Payment Ref \/ TrxID: TRX88912/);
  assert.match(text, /Delivery \(Tangail\): ৳60/);
  assert.match(text, /Note: Afternoon delivery/);

  assert.deepEqual(parseStoredCart('not-valid-json'), []);
  assert.deepEqual(
    parseStoredCart(JSON.stringify([{ productId: 'pa-01', quantity: -1 }, { bad: true }])),
    [],
  );
  const validCart = parseStoredCart(
    JSON.stringify([
      {
        productId: 'pa-01',
        name: 'Classic Straight Denim',
        price: 1350,
        image: '/img.jpg',
        size: '34',
        color: 'Indigo',
        quantity: 2,
      },
    ]),
  );
  assert.equal(validCart.length, 1);
  assert.equal(validCart[0].quantity, 2);

  assert.equal(parseStoredOrders('{broken', SAMPLE_ORDERS), SAMPLE_ORDERS);
});
