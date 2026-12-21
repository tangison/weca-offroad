'use client';

import { useEffect } from 'react';
import { ArrowLeftRight, Check, MapPin, MessageCircle, Plus, Wrench, X } from 'lucide-react';
import { getStockLabel, type FlagshipProduct } from '@/lib/shop-catalog';
import { buildQuoteWhatsAppUrl } from '@/lib/quote-basket';
import { ShopImage } from '@/components/shop/shop-image';

interface QuickViewModalProps {
  product: FlagshipProduct | null;
  qtyInBasket: number;
  isCompared: boolean;
  compareDisabled: boolean;
  selectedVehicle?: string;
  onClose: () => void;
  onAddToQuote: (product: FlagshipProduct) => void;
  onToggleCompare: (product: FlagshipProduct) => void;
}

export function QuickViewModal({
  product,
  qtyInBasket,
  isCompared,
  compareDisabled,
  selectedVehicle,
  onClose,
  onAddToQuote,
  onToggleCompare,
}: QuickViewModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const isStudio = product.imageStyle === 'studio';
  const whatsappUrl = buildQuoteWhatsAppUrl(
    [
      {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        brand: product.brand,
        image: product.image,
        qty: 1,
        fitmentNote: selectedVehicle || undefined,
      },
    ],
    { vehicle: selectedVehicle || '' },
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#F7F6F3] text-[#111111] shadow-2xl md:grid-cols-[1.05fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center border border-[#D8D5CD] bg-white text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Left: Studio Product Media */}
        <div className="flex flex-col bg-[#EEEDE9]">
          <div className="relative aspect-[4/3] w-full flex-1 md:min-h-[380px]">
            <ShopImage
              src={product.image}
              alt={product.imageAlt}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={isStudio ? 'object-contain p-8 mix-blend-multiply' : 'object-cover object-center'}
            />
          </div>
          <div className="flex items-center justify-between border-t border-[#DFDCD5] px-5 py-3 text-[11px] font-accent uppercase tracking-[0.08em] text-[#5C5852]">
            <span>{product.officialSourceLabel}</span>
            <span className="tabular-nums">{product.stockRef}</span>
          </div>
        </div>

        {/* Right: Technical Details & Actions */}
        <div className="flex flex-col p-5 md:p-6">
          <div className="flex items-center gap-2 text-[11px] font-accent font-semibold uppercase tracking-[0.1em] text-[#B95D0F]">
            <span>{product.brand}</span>
            <span aria-hidden="true" className="text-[#A8A49B]">·</span>
            <span className="tabular-nums text-[#5C5852]">{product.sku}</span>
          </div>

          <h2
            id="quick-view-title"
            className="mt-1.5 pr-10 font-heading text-2xl md:text-3xl tracking-wide text-[#111111] leading-[1.05]"
          >
            {product.name}
          </h2>

          <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-y border-[#DFDCD5] py-2.5">
            <div>
              <span className="font-accent text-lg font-bold uppercase tracking-[0.06em] text-[#111111]">
                POA
              </span>
              <span className="ml-2 text-xs text-[#5C5852]">POA (NAD · 15% VAT stated on quote)</span>
            </div>
            <span className="text-[11px] font-accent font-semibold uppercase tracking-[0.08em] text-[#2F6A3B]">
              {getStockLabel(product)}
            </span>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-[#3A3733]">{product.description}</p>

          {/* Specs Table */}
          <div className="mt-4">
            <h3 className="text-[11px] font-accent font-bold uppercase tracking-[0.1em] text-[#5C5852]">
              Technical Specifications
            </h3>
            <dl className="mt-1.5 divide-y divide-[#E4E1DA] border-y border-[#E4E1DA] text-xs">
              {product.specs.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[112px_1fr] gap-3 py-1.5">
                  <dt className="font-semibold text-[#5C5852]">{spec.label}</dt>
                  <dd className="text-[#111111] tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Fitment & Routes */}
          <div className="mt-3 space-y-1.5 text-xs text-[#4A4640]">
            <p className="flex items-start gap-2">
              <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B95D0F]" aria-hidden="true" />
              <span>
                <strong className="text-[#111111]">Fitment:</strong> {product.fitment.join(', ')}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B95D0F]" aria-hidden="true" />
              <span>
                <strong className="text-[#111111]">Built for:</strong> {product.routes.join(' · ')}
              </span>
            </p>
          </div>

          <p className="mt-2.5 bg-[#EEEDE9] px-3 py-2 text-xs leading-relaxed text-[#3A3733]">
            {product.installationNote}
          </p>

          {/* Actions */}
          <div className="mt-auto pt-4 space-y-2">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_auto]">
              <button
                type="button"
                onClick={() => onAddToQuote(product)}
                className={`inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap px-4 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.09em] transition-colors ${
                  qtyInBasket > 0
                    ? 'bg-[#E67E22] text-[#0D0D0D] hover:bg-[#F39C12]'
                    : 'bg-[#111111] text-[#F5F5F5] hover:bg-[#E67E22] hover:text-[#0D0D0D]'
                }`}
              >
                {qtyInBasket > 0 ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>In Basket ({qtyInBasket}) · Add</span>
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>Add to Quote Basket</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleCompare(product)}
                disabled={compareDisabled && !isCompared}
                className={`inline-flex min-h-[42px] items-center justify-center gap-2 whitespace-nowrap border px-4 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.08em] transition-colors disabled:opacity-40 ${
                  isCompared
                    ? 'border-[#111111] bg-[#111111] text-[#E67E22]'
                    : 'border-[#C9C5BC] bg-white text-[#111111] hover:border-[#111111]'
                }`}
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isCompared ? 'Compared' : 'Compare'}</span>
              </button>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 whitespace-nowrap border border-[#111111] bg-transparent px-4 py-2 text-xs font-accent font-bold uppercase tracking-[0.09em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>WhatsApp Quote · +264 85 269 1942</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
