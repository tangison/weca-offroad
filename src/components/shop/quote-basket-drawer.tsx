'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Mail, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { ShopImage } from '@/components/shop/shop-image';
import {
  buildQuoteMessage,
  buildQuoteSubject,
  buildQuoteWhatsAppUrl,
  getTotalQuoteUnits,
  validateQuoteRequest,
  type DistributionHub,
  type QuoteBasketItem,
} from '@/lib/quote-basket';

interface QuoteBasketDrawerProps {
  isOpen: boolean;
  items: readonly QuoteBasketItem[];
  defaultVehicle: string;
  onClose: () => void;
  onUpdateQty: (productId: string, nextQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBasket: () => void;
}

const HUB_OPTIONS: readonly DistributionHub[] = [
  'Swakopmund Workshop',
  'Walvis Bay Courier',
  'Windhoek Courier',
  'Other Namibia',
];

export function QuoteBasketDrawer({
  isOpen,
  items,
  defaultVehicle,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBasket,
}: QuoteBasketDrawerProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicle, setVehicle] = useState(defaultVehicle);
  const [hub, setHub] = useState<DistributionHub>('Swakopmund Workshop');
  const [includeFitment, setIncludeFitment] = useState(true);
  const [notes, setNotes] = useState('');
  const [formLoadedAt] = useState(() => Date.now());
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedState, setSubmittedState] = useState<{
    channel: 'email' | 'whatsapp';
    message: string;
    ref?: string;
  } | null>(null);

  useEffect(() => {
    if (defaultVehicle && !vehicle) setVehicle(defaultVehicle);
  }, [defaultVehicle, vehicle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalUnits = getTotalQuoteUnits(items);
  const whatsappUrl = buildQuoteWhatsAppUrl(items, {
    name,
    phone,
    email,
    vehicle,
    hub,
    includeFitment,
    notes,
  });

  async function handleEmailSubmit() {
    setError(null);
    const check = validateQuoteRequest(items, { name, email }, 'email');
    if (!check.ok) {
      setError(Object.values(check.errors).filter(Boolean)[0] ?? 'Please complete the required fields.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          vehicle: vehicle.trim(),
          service: includeFitment ? `POA Shop Quote + Fitment (${hub})` : `POA Shop Quote (${hub})`,
          subject: buildQuoteSubject(items),
          message: buildQuoteMessage(items, {
            name,
            phone,
            email,
            vehicle,
            hub,
            includeFitment,
            notes,
          }),
          contactMethod: 'email',
          consent: true,
          website: '',
          formLoadedAt,
        }),
      });
      const json = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !json.ok) {
        setError(
          json.error ||
            'Email quote delivery is temporarily unavailable. Use the WhatsApp Quote button below for an instant reply.',
        );
        return;
      }
      const quoteRef = `WECA-${String(Date.now()).slice(-6)}`;
      setSubmittedState({
        channel: 'email',
        ref: quoteRef,
        message: 'Your POA quote request has been sent to info@wecaoffroad.com. Expect a written NAD quotation (stating 15% Namibian VAT, valid 7 days) within one business day.',
      });
    } catch {
      setError('Could not reach the quote server. Please use WhatsApp Quote for immediate service.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[75] flex justify-end bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label="POA Quote Basket"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-lg flex-col bg-[#F7F6F3] text-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#2A2A2A] bg-[#0D0D0D] px-6 py-4 text-[#F5F5F5]">
          <div>
            <h2 className="font-heading text-2xl tracking-wide">POA Quote Basket</h2>
            <p className="text-[11px] font-accent uppercase tracking-[0.08em] text-[#A0A0A0] tabular-nums">
              {totalUnits} {totalUnits === 1 ? 'unit' : 'units'} · Written NAD quote from Swakopmund
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote basket"
            className="flex h-10 w-10 items-center justify-center border border-[#2A2A2A] text-[#F5F5F5] hover:border-[#E67E22] hover:text-[#E67E22]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {submittedState ? (
            <div className="flex flex-col items-start py-8">
              <CheckCircle2 className="h-10 w-10 text-[#2F6A3B]" aria-hidden="true" />
              <h3 className="mt-4 font-heading text-3xl text-[#111111]">Quote Request Sent</h3>
              {submittedState.ref && (
                <p className="mt-2 bg-[#EEEDE9] px-3 py-1.5 font-accent text-xs font-bold uppercase tracking-[0.1em] text-[#111111] tabular-nums">
                  Reference: {submittedState.ref}
                </p>
              )}
              <p className="mt-2 text-sm leading-relaxed text-[#4A4640]">{submittedState.message}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onClearBasket();
                    setSubmittedState(null);
                    onClose();
                  }}
                  className="bg-[#111111] px-5 py-3 text-xs font-accent font-bold uppercase tracking-[0.08em] text-white hover:bg-[#E67E22] hover:text-[#0D0D0D]"
                >
                  Done
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#111111] px-5 py-3 text-xs font-accent font-bold uppercase tracking-[0.08em] text-[#111111] hover:bg-[#111111] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Also Send on WhatsApp</span>
                </a>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-heading text-3xl text-[#111111]">Your Quote List Is Empty</p>
              <p className="mx-auto mt-2 max-w-xs text-sm text-[#5C5852]">
                Add flagship gear from the shop to build a single written quotation for Swakopmund collection, Walvis Bay, or Windhoek dispatch.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 bg-[#111111] px-6 py-3 text-xs font-accent font-bold uppercase tracking-[0.08em] text-white hover:bg-[#E67E22] hover:text-[#0D0D0D]"
              >
                Browse Flagship Gear
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Itemized List */}
              <div className="divide-y divide-[#DFDCD5] border-y border-[#DFDCD5]">
                {items.map((item) => (
                  <div key={item.productId} className="flex gap-3.5 py-3.5">
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-[#EEEDE9]">
                      <ShopImage src={item.image} alt={item.name} fill sizes="80px" className="object-contain p-1.5 mix-blend-multiply" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] font-accent font-semibold uppercase tracking-[0.08em] text-[#5C5852]">
                            {item.brand} · {item.sku}
                          </p>
                          <p className="text-xs font-semibold leading-snug text-[#111111] line-clamp-2">
                            {item.name}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1 text-[#767168] hover:text-[#111111]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D4D0C7] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.qty - 1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center hover:bg-[#EEEDE9]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-[28px] text-center text-xs font-semibold tabular-nums">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.qty + 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="flex h-7 w-7 items-center justify-center hover:bg-[#EEEDE9]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="font-accent text-xs font-bold uppercase tracking-[0.08em] text-[#111111]">
                          POA
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between text-[11px] font-accent uppercase tracking-[0.08em] text-[#5C5852]">
                <span>Pricing Basis: Price on Request (NAD)</span>
                <button type="button" onClick={onClearBasket} className="underline hover:text-[#111111]">
                  Clear All
                </button>
              </div>

              {/* Namibian Quote Form */}
              <div className="space-y-3 border-t border-[#DFDCD5] pt-5">
                <h3 className="font-accent text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
                  Your Details &amp; Namibian Dispatch
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="mb-1 block text-[11px] font-semibold text-[#4A4640]">
                      Full Name *
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Pieter van der Merwe"
                      className="h-10 w-full border border-[#CFCBC2] bg-white px-3 text-xs text-[#111111] placeholder:text-[#9A958C] focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-phone" className="mb-1 block text-[11px] font-semibold text-[#4A4640]">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+264 81 ..."
                      className="h-10 w-full border border-[#CFCBC2] bg-white px-3 text-xs text-[#111111] placeholder:text-[#9A958C] focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="quote-email" className="mb-1 block text-[11px] font-semibold text-[#4A4640]">
                    Email (required for email quote)
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com.na"
                    className="h-10 w-full border border-[#CFCBC2] bg-white px-3 text-xs text-[#111111] placeholder:text-[#9A958C] focus:border-[#111111] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-vehicle" className="mb-1 block text-[11px] font-semibold text-[#4A4640]">
                      Vehicle Make / Model / Year
                    </label>
                    <input
                      id="quote-vehicle"
                      type="text"
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      placeholder="e.g. LC79 DC 2024"
                      className="h-10 w-full border border-[#CFCBC2] bg-white px-3 text-xs text-[#111111] placeholder:text-[#9A958C] focus:border-[#111111] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="quote-hub" className="mb-1 block text-[11px] font-semibold text-[#4A4640]">
                      Collection / Courier Hub
                    </label>
                    <select
                      id="quote-hub"
                      value={hub}
                      onChange={(e) => setHub(e.target.value as DistributionHub)}
                      className="h-10 w-full border border-[#CFCBC2] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
                    >
                      {HUB_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-xs text-[#3A3733]">
                  <input
                    type="checkbox"
                    checked={includeFitment}
                    onChange={(e) => setIncludeFitment(e.target.checked)}
                    className="h-4 w-4 accent-[#E67E22]"
                  />
                  <span>Include Swakopmund workshop fitment quote</span>
                </label>

                <div>
                  <label htmlFor="quote-notes" className="mb-1 block text-[11px] font-semibold text-[#4A4640]">
                    Notes (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Upcoming trip date, roof canopy brand, or written competitor quote to beat..."
                    className="w-full border border-[#CFCBC2] bg-white px-3 py-2 text-xs text-[#111111] placeholder:text-[#9A958C] focus:border-[#111111] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="border border-[#EF4444]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
                    {error}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Actions */}
        {items.length > 0 && !submittedState && (
          <div className="space-y-2 border-t border-[#DFDCD5] bg-white px-6 py-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setSubmittedState({
                channel: 'whatsapp',
                message: 'WhatsApp opened with your pre-filled POA quote list. Our Swakopmund desk (+264 85 269 1942) will reply with stock confirmation and pricing.',
              })}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 bg-[#E67E22] px-5 py-3 text-xs font-accent font-bold uppercase tracking-[0.09em] text-[#0D0D0D] transition-colors hover:bg-[#F39C12]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Quote via WhatsApp ({totalUnits})</span>
            </a>
            <button
              type="button"
              onClick={handleEmailSubmit}
              disabled={submitting}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#111111] px-5 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.09em] text-[#F5F5F5] transition-colors hover:bg-[#2A2A2A] disabled:opacity-50"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Mail className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{submitting ? 'Sending Request…' : 'Email Written Quote Request'}</span>
            </button>
            <p className="text-center text-[11px] text-[#5C5852]">
              POA · 15% Namibian VAT &amp; 7-day validity stated on quote · Mon–Fri 08:00–17:00
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
