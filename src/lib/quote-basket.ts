import { siteConfig } from '@/lib/config';
import type { FlagshipProduct } from '@/lib/shop-catalog';

export interface QuoteBasketItem {
  readonly productId: string;
  readonly sku: string;
  readonly name: string;
  readonly brand: string;
  readonly image: string;
  readonly qty: number;
  readonly fitmentNote?: string;
}

export type DistributionHub = 'Swakopmund Workshop' | 'Walvis Bay Courier' | 'Windhoek Courier' | 'Other Namibia';

export interface QuoteCustomerDetails {
  readonly name: string;
  readonly phone: string;
  readonly email: string;
  readonly vehicle: string;
  readonly hub: DistributionHub;
  readonly includeFitment: boolean;
  readonly notes: string;
}

export function addQuoteItem(
  basket: readonly QuoteBasketItem[],
  product: FlagshipProduct,
  fitmentNote?: string,
): QuoteBasketItem[] {
  const existing = basket.find((item) => item.productId === product.id);
  if (existing) {
    return basket.map((item) =>
      item.productId === product.id
        ? { ...item, qty: Math.min(20, item.qty + 1), fitmentNote: fitmentNote ?? item.fitmentNote }
        : item,
    );
  }
  return [
    ...basket,
    {
      productId: product.id,
      sku: product.sku,
      name: product.name,
      brand: product.brand,
      image: product.image,
      qty: 1,
      fitmentNote,
    },
  ];
}

export function updateQuoteQty(
  basket: readonly QuoteBasketItem[],
  productId: string,
  nextQty: number,
): QuoteBasketItem[] {
  if (nextQty <= 0) {
    return basket.filter((item) => item.productId !== productId);
  }
  const clamped = Math.min(20, Math.floor(nextQty));
  return basket.map((item) => (item.productId === productId ? { ...item, qty: clamped } : item));
}

export function removeQuoteItem(
  basket: readonly QuoteBasketItem[],
  productId: string,
): QuoteBasketItem[] {
  return basket.filter((item) => item.productId !== productId);
}

export function getTotalQuoteUnits(basket: readonly QuoteBasketItem[]): number {
  return basket.reduce((sum, item) => sum + item.qty, 0);
}

export function buildQuoteSubject(basket: readonly QuoteBasketItem[]): string {
  const total = getTotalQuoteUnits(basket);
  if (total === 0) return 'Shop POA Quote Request';
  if (basket.length === 1) return `POA Quote: ${basket[0].name} (${basket[0].sku})`;
  return `POA Quote Request: ${total} item${total === 1 ? '' : 's'} (${basket.length} SKUs)`;
}

export function buildQuoteMessage(
  basket: readonly QuoteBasketItem[],
  details: Partial<QuoteCustomerDetails> = {},
): string {
  const lines: string[] = [
    'Hello Weca Offroad Centre,',
    '',
    'Please send me a written POA quotation for the following flagship gear:',
    '',
  ];

  if (basket.length === 0) {
    lines.push('- General 4x4 accessories enquiry');
  } else {
    basket.forEach((item, index) => {
      const fitment = item.fitmentNote ? ` [${item.fitmentNote}]` : '';
      lines.push(`${index + 1}. ${item.name} (${item.sku}) x${item.qty}${fitment}`);
    });
  }

  lines.push('');
  if (details.vehicle?.trim()) lines.push(`Vehicle: ${details.vehicle.trim()}`);
  if (details.hub) lines.push(`Collection / Dispatch: ${details.hub}`);
  if (details.includeFitment) lines.push('Fitment Quote: Yes, include Swakopmund workshop installation');
  if (details.name?.trim()) lines.push(`Name: ${details.name.trim()}`);
  if (details.phone?.trim()) lines.push(`Phone: ${details.phone.trim()}`);
  if (details.notes?.trim()) {
    lines.push('');
    lines.push(`Notes: ${details.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildQuoteWhatsAppUrl(
  basket: readonly QuoteBasketItem[],
  details: Partial<QuoteCustomerDetails> = {},
): string {
  const digits = siteConfig.contact.whatsapp.replace(/[^\d]/g, '');
  const message = buildQuoteMessage(basket, details);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export interface QuoteValidationResult {
  readonly ok: boolean;
  readonly errors: Partial<Record<'name' | 'email' | 'basket', string>>;
}

export function validateQuoteRequest(
  basket: readonly QuoteBasketItem[],
  details: Pick<QuoteCustomerDetails, 'name' | 'email'>,
  channel: 'whatsapp' | 'email',
): QuoteValidationResult {
  const errors: Partial<Record<'name' | 'email' | 'basket', string>> = {};
  if (basket.length === 0) {
    errors.basket = 'Add at least one item to request a quote.';
  }
  if (!details.name.trim() || details.name.trim().length < 2) {
    errors.name = 'Enter your name (at least 2 characters).';
  }
  if (channel === 'email') {
    const email = details.email.trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Enter a valid email address to receive your written quote.';
    }
  }
  return { ok: Object.keys(errors).length === 0, errors };
}
