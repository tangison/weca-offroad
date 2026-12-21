'use client';

import { useEffect } from 'react';
import { ArrowLeftRight, Plus, Trash2, X } from 'lucide-react';
import { getStockLabel, type FlagshipProduct } from '@/lib/shop-catalog';
import { ShopImage } from '@/components/shop/shop-image';

interface CompareDrawerProps {
  items: readonly FlagshipProduct[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  onAddToQuote: (product: FlagshipProduct) => void;
}

export function CompareDrawer({
  items,
  isOpen,
  onOpen,
  onClose,
  onRemove,
  onClear,
  onAddToQuote,
}: CompareDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  if (items.length === 0) return null;

  return (
    <>
      {/* Sticky compare tray */}
      {!isOpen && (
        <div
          className="fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-24px)] max-w-xl -translate-x-1/2 items-center justify-between gap-3 border border-[#2A2A2A] bg-[#0D0D0D] px-4 py-3 text-[#F5F5F5] shadow-2xl"
          role="region"
          aria-label="Product comparison tray"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ArrowLeftRight className="h-4 w-4 shrink-0 text-[#E67E22]" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-accent text-xs font-bold uppercase tracking-[0.08em]">
                Compare Gear [{items.length}/3]
              </p>
              <p className="truncate text-[11px] text-[#A0A0A0]">
                {items.map((i) => i.shortName).join(' · ')}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onClear}
              className="px-2.5 py-2 text-[11px] font-accent uppercase tracking-[0.08em] text-[#A0A0A0] hover:text-white"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={onOpen}
              className="min-h-[38px] whitespace-nowrap bg-[#E67E22] px-4 py-2 text-[11px] font-accent font-bold uppercase tracking-[0.08em] text-[#0D0D0D] hover:bg-[#F39C12]"
            >
              Compare
            </button>
          </div>
        </div>
      )}

      {/* Full comparison drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70"
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-side product comparison"
          onClick={onClose}
        >
          <div
            className="max-h-[85vh] w-full max-w-6xl overflow-y-auto bg-[#F7F6F3] text-[#111111] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#DFDCD5] bg-[#0D0D0D] px-6 py-4 text-[#F5F5F5]">
              <div>
                <h2 className="font-heading text-2xl tracking-wide">Technical Comparison</h2>
                <p className="text-xs text-[#A0A0A0]">
                  Compare up to 3 flagship items side-by-side before requesting a POA quote.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClear}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-accent uppercase tracking-[0.08em] text-[#A0A0A0] hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear All</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close comparison drawer"
                  className="flex h-10 w-10 items-center justify-center border border-[#2A2A2A] text-[#F5F5F5] hover:border-[#E67E22] hover:text-[#E67E22]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto p-6">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                <thead>
                  <tr>
                    <th className="w-40 border-b border-[#DFDCD5] py-3 pr-4 align-bottom font-accent text-[11px] uppercase tracking-[0.08em] text-[#5C5852]">
                      Specification
                    </th>
                    {items.map((item) => (
                      <th key={item.id} className="w-64 border-b border-[#DFDCD5] px-4 py-3 align-top">
                        <div className="relative mb-3 aspect-[4/3] w-full overflow-hidden bg-[#EEEDE9]">
                          <ShopImage
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="240px"
                            className={item.imageStyle === 'studio' ? 'object-contain p-4 mix-blend-multiply' : 'object-cover'}
                          />
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.shortName} from comparison`}
                            className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center border border-[#D8D5CD] bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
                          >
                            <X className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="text-[10px] font-accent font-semibold uppercase tracking-[0.08em] text-[#B95D0F]">
                          {item.brand} · {item.sku}
                        </p>
                        <p className="mt-1 text-sm font-semibold leading-snug text-[#111111]">
                          {item.shortName}
                        </p>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4E1DA]">
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#5C5852]">Pricing</td>
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-3 font-accent text-sm font-bold uppercase tracking-wider">
                        {item.priceLabel}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#5C5852]">Availability</td>
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-3 tabular-nums text-[#2F6A3B]">
                        {getStockLabel(item)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#5C5852]">Lead Time</td>
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-3">{item.leadTime}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#5C5852]">Vehicle Fitment</td>
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-3 leading-relaxed">
                        {item.fitment.join(', ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#5C5852]">Namibia Routes</td>
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-3 leading-relaxed">
                        {item.routes.join(' · ')}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold text-[#5C5852]">Key Specs</td>
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-3 align-top">
                        <ul className="space-y-1">
                          {item.specs.slice(0, 4).map((s) => (
                            <li key={s.label} className="tabular-nums">
                              <span className="font-semibold text-[#5C5852]">{s.label}:</span> {s.value}
                            </li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-4 pr-4" />
                    {items.map((item) => (
                      <td key={item.id} className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() => onAddToQuote(item)}
                          className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 bg-[#111111] px-4 py-2 text-[11px] font-accent font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#E67E22] hover:text-[#0D0D0D]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Quote</span>
                        </button>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
