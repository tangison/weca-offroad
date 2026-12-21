'use client';

import { ArrowLeftRight, Check, Eye, Plus } from 'lucide-react';
import { getStockLabel, type FlagshipProduct } from '@/lib/shop-catalog';
import { ShopImage } from '@/components/shop/shop-image';

interface ProductCardProps {
  product: FlagshipProduct;
  qtyInBasket: number;
  isCompared: boolean;
  compareDisabled: boolean;
  onAddToQuote: (product: FlagshipProduct) => void;
  onQuickView: (product: FlagshipProduct) => void;
  onToggleCompare: (product: FlagshipProduct) => void;
}

export function ProductCard({
  product,
  qtyInBasket,
  isCompared,
  compareDisabled,
  onAddToQuote,
  onQuickView,
  onToggleCompare,
}: ProductCardProps) {
  const isStudio = product.imageStyle === 'studio';
  const stockBadge =
    product.stockStatus === 'low-stock'
      ? `${product.stockQty} left`
      : product.bestseller
        ? 'Bestseller'
        : null;

  return (
    <article
      className="group flex flex-col bg-transparent"
      data-testid={`product-card-${product.sku}`}
    >
      {/* Neutral studio well — matches Front Runner Dometic product framing */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EEEDE9]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="relative block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E67E22]"
          aria-label={`Inspect technical specs for ${product.name}`}
        >
          <ShopImage
            src={product.image}
            alt={product.imageAlt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className={`transition-transform duration-300 ease-out group-hover:scale-[1.03] ${
              isStudio ? 'object-contain p-3.5 md:p-4 mix-blend-multiply' : 'object-cover object-center'
            }`}
          />
          {!isStudio && (
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
          )}
        </button>

        {/* Single quiet top-left kicker (no pill stack) */}
        {stockBadge && (
          <span
            className={`pointer-events-none absolute top-2.5 left-2.5 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.09em] ${
              product.stockStatus === 'low-stock'
                ? 'bg-[#0D0D0D] text-[#F5F5F5]'
                : 'bg-[#E67E22] text-[#0D0D0D]'
            }`}
          >
            {stockBadge}
          </span>
        )}

        {/* Top-right compact utility actions */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleCompare(product)}
            disabled={compareDisabled && !isCompared}
            aria-label={isCompared ? `Remove ${product.shortName} from comparison` : `Compare ${product.shortName}`}
            aria-pressed={isCompared}
            title={isCompared ? 'Remove from comparison' : compareDisabled ? 'Max 3 items to compare' : 'Compare specs'}
            className={`flex h-9 w-9 items-center justify-center border transition-colors ${
              isCompared
                ? 'border-[#0D0D0D] bg-[#0D0D0D] text-[#E67E22]'
                : 'border-[#D8D5CD] bg-white/95 text-[#1A1A1A] hover:border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white disabled:opacity-40'
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.shortName}`}
            title="Technical quick view"
            className="hidden h-9 w-9 items-center justify-center border border-[#D8D5CD] bg-white/95 text-[#1A1A1A] transition-colors hover:border-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-white sm:flex"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Clean unboxed editorial metadata */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-accent font-semibold uppercase tracking-[0.08em] text-[#5C5852]">
          <span className="truncate">{product.brand}</span>
          <span className="shrink-0 tabular-nums text-[#767168]">{product.sku}</span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="mt-1.5 text-left"
        >
          <h3 className="text-[14px] md:text-[15px] font-semibold leading-[1.32] text-[#111111] transition-colors group-hover:text-[#B95D0F] line-clamp-2">
            {product.name}
          </h3>
        </button>

        <p className="mt-1 text-[12px] md:text-[12.5px] leading-snug text-[#5C5852] line-clamp-1">
          {product.summary}
        </p>

        {/* Bottom aligned POA row */}
        <div className="mt-auto pt-3.5">
          <div className="flex items-center justify-between gap-2 border-t border-[#DFDCD5] pt-3">
            <div className="min-w-0">
              <p className="font-accent text-[15px] font-bold uppercase tracking-[0.06em] text-[#111111] leading-none">
                POA
              </p>
              <p className="mt-1 truncate text-[11px] text-[#5C5852] tabular-nums">
                {getStockLabel(product)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onAddToQuote(product)}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap px-3 py-2 text-[11px] font-accent font-bold uppercase tracking-[0.08em] transition-colors min-h-[44px] ${
                qtyInBasket > 0
                  ? 'bg-[#E67E22] text-[#0D0D0D] hover:bg-[#F39C12]'
                  : 'bg-[#111111] text-[#F5F5F5] hover:bg-[#E67E22] hover:text-[#0D0D0D]'
              }`}
              aria-label={`Add ${product.shortName} to POA quote basket`}
            >
              {qtyInBasket > 0 ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added ({qtyInBasket})</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quote</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
