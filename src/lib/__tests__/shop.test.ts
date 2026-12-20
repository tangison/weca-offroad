import fs from 'node:fs';
import path from 'node:path';
import { describe, it, expect } from 'vitest';
import {
  FLAGSHIP_PRODUCTS,
  SHOP_CATEGORIES,
  filterCatalog,
  getCategoryCounts,
  getVehicleMakes,
  getVehicleModels,
  getVehicleYears,
  getStockLabel,
} from '@/lib/shop-catalog';
import {
  addQuoteItem,
  updateQuoteQty,
  removeQuoteItem,
  getTotalQuoteUnits,
  buildQuoteMessage,
  buildQuoteWhatsAppUrl,
  validateQuoteRequest,
} from '@/lib/quote-basket';

describe('FLAGSHIP_PRODUCTS integrity & POA discipline', () => {
  it('curates flagship products instead of dumping the raw 316-row sheet', () => {
    expect(FLAGSHIP_PRODUCTS.length).toBeGreaterThanOrEqual(16);
    expect(FLAGSHIP_PRODUCTS.length).toBeLessThanOrEqual(32);
  });

  it('has unique ids and unique SKUs', () => {
    expect(new Set(FLAGSHIP_PRODUCTS.map((p) => p.id)).size).toBe(FLAGSHIP_PRODUCTS.length);
    expect(new Set(FLAGSHIP_PRODUCTS.map((p) => p.sku)).size).toBe(FLAGSHIP_PRODUCTS.length);
  });

  it('enforces POA pricing with no exposed spreadsheet unit prices', () => {
    for (const product of FLAGSHIP_PRODUCTS) {
      expect(product.priceLabel).toBe('POA');
      expect(product.summary).not.toMatch(/N\$\s*\d/);
      expect(product.description).not.toMatch(/N\$\s*\d/);
    }
  });

  it('references existing local raster assets in /public for every product', () => {
    for (const product of FLAGSHIP_PRODUCTS) {
      expect(product.image).toMatch(/^\/images\/.+\.webp$/);
      const filePath = path.join(process.cwd(), 'public', product.image);
      expect(fs.existsSync(filePath), `Missing image asset: ${product.image}`).toBe(true);
    }
  });

  it('maps every product into a valid shop category', () => {
    const valid = new Set(SHOP_CATEGORIES.filter((c) => c.id !== 'all').map((c) => c.id));
    for (const product of FLAGSHIP_PRODUCTS) {
      expect(valid.has(product.category)).toBe(true);
      expect(product.specs.length).toBeGreaterThanOrEqual(3);
      expect(getStockLabel(product)).toBeTruthy();
    }
  });
});

describe('catalog filtering, fitment & sorting', () => {
  it('cascades vehicle makes, models, and years', () => {
    const makes = getVehicleMakes();
    expect(makes).toContain('Toyota');
    expect(makes).toContain('Ford');
    expect(getVehicleModels('Toyota')).toContain('Land Cruiser 79');
    expect(getVehicleYears('Toyota', 'Land Cruiser 79').length).toBeGreaterThan(0);
    expect(getVehicleModels('')).toEqual([]);
  });

  it('filters by category, vehicle, route, and search term', () => {
    const counts = getCategoryCounts();
    expect(counts.all).toBe(FLAGSHIP_PRODUCTS.length);

    const powerOnly = filterCatalog(FLAGSHIP_PRODUCTS, {
      category: 'power-solar',
      vehicle: '',
      route: '',
      inStockOnly: false,
      search: '',
      sort: 'featured',
    });
    expect(powerOnly.length).toBe(counts['power-solar']);
    expect(powerOnly.every((p) => p.category === 'power-solar')).toBe(true);

    const lc79 = filterCatalog(FLAGSHIP_PRODUCTS, {
      category: 'all',
      vehicle: 'Land Cruiser 79',
      route: '',
      inStockOnly: false,
      search: '',
      sort: 'featured',
    });
    expect(lc79.some((p) => p.sku === 'GOBIX-LC79')).toBe(true);
    expect(lc79.some((p) => p.sku === 'ARM-RGR-FB')).toBe(false);

    const skuMatch = filterCatalog(FLAGSHIP_PRODUCTS, {
      category: 'all',
      vehicle: '',
      route: '',
      inStockOnly: false,
      search: 'RRAC012',
      sort: 'name-asc',
    });
    expect(skuMatch).toHaveLength(1);
    expect(skuMatch[0].sku).toBe('RRAC012');
  });
});

describe('POA quote basket & Namibian WhatsApp workflow', () => {
  const sampleA = FLAGSHIP_PRODUCTS[0];
  const sampleB = FLAGSHIP_PRODUCTS[1];

  it('adds, increments, clamps, updates, and removes basket items', () => {
    let basket = addQuoteItem([], sampleA, 'Toyota Land Cruiser 79');
    expect(getTotalQuoteUnits(basket)).toBe(1);

    basket = addQuoteItem(basket, sampleA);
    expect(getTotalQuoteUnits(basket)).toBe(2);

    basket = addQuoteItem(basket, sampleB);
    expect(basket.length).toBe(2);
    expect(getTotalQuoteUnits(basket)).toBe(3);

    basket = updateQuoteQty(basket, sampleA.id, 99);
    expect(basket.find((i) => i.productId === sampleA.id)?.qty).toBe(20);

    basket = updateQuoteQty(basket, sampleB.id, 0);
    expect(basket.length).toBe(1);

    basket = removeQuoteItem(basket, sampleA.id);
    expect(basket).toEqual([]);
  });

  it('builds a properly encoded WhatsApp quote URL targeting +264 85 269 1942', () => {
    const basket = addQuoteItem([], sampleA, 'Ford Ranger (2023–Current)');
    const message = buildQuoteMessage(basket, {
      name: 'Werner Test',
      vehicle: 'Ford Ranger T9',
      hub: 'Walvis Bay Courier',
      includeFitment: true,
    });
    expect(message).toContain(sampleA.sku);
    expect(message).toContain('Walvis Bay Courier');
    expect(message).toContain('Swakopmund workshop installation');

    const url = buildQuoteWhatsAppUrl(basket, { name: 'Werner Test' });
    expect(url).toMatch(/^https:\/\/wa\.me\/264852691942\?text=/);
  });

  it('validates required quote fields cleanly per channel', () => {
    const basket = addQuoteItem([], sampleA);
    expect(validateQuoteRequest([], { name: 'Jan', email: 'jan@example.com' }, 'email').ok).toBe(false);
    expect(validateQuoteRequest(basket, { name: 'J', email: '' }, 'whatsapp').ok).toBe(false);
    expect(validateQuoteRequest(basket, { name: 'Jan', email: '' }, 'whatsapp').ok).toBe(true);
    expect(validateQuoteRequest(basket, { name: 'Jan', email: 'bad-email' }, 'email').ok).toBe(false);
    expect(validateQuoteRequest(basket, { name: 'Jan', email: 'jan@example.com' }, 'email').ok).toBe(true);
  });
});
