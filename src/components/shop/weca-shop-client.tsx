'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ChevronRight,
  MessageCircle,
  RotateCcw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  WifiOff,
  X,
} from 'lucide-react';
import {
  FLAGSHIP_PRODUCTS,
  NAMIBIA_HUBS,
  SHOP_CATEGORIES,
  filterCatalog,
  getBrands,
  getCategoryCounts,
  getVehicleMakes,
  getVehicleModels,
  getVehicleYears,
  type FlagshipCategoryId,
  type FlagshipProduct,
  type RouteTag,
  type SortOption,
} from '@/lib/shop-catalog';
import {
  addQuoteItem,
  buildQuoteWhatsAppUrl,
  getTotalQuoteUnits,
  removeQuoteItem,
  updateQuoteQty,
  type QuoteBasketItem,
} from '@/lib/quote-basket';
import { ProductCard } from '@/components/shop/product-card';
import { QuickViewModal } from '@/components/shop/quick-view-modal';
import { CompareDrawer } from '@/components/shop/compare-drawer';
import { QuoteBasketDrawer } from '@/components/shop/quote-basket-drawer';

const STORAGE_KEY = 'weca_poa_quote_basket_v1';
const COMPARE_STORAGE_KEY = 'weca_compare_v1';
const PAGE_SIZE = 24;

const ROUTE_OPTIONS: readonly RouteTag[] = [
  'Namib Dunes',
  'Kunene & Kaokoland',
  'Kalahari',
  'Skeleton Coast',
  'Base Camp',
];

function isValidCategory(value: string | null): value is FlagshipCategoryId {
  return Boolean(value && SHOP_CATEGORIES.some((cat) => cat.id === value));
}

function mapLegacyCategory(param: string | null): FlagshipCategoryId {
  if (!param) return 'all';
  if (isValidCategory(param)) return param;
  const map: Record<string, FlagshipCategoryId> = {
    power: 'power-solar',
    lighting: 'vehicle-electronics',
    navigation: 'vehicle-electronics',
    electronics: 'vehicle-electronics',
    canopies: 'storage-drawers',
    'roof-racks': 'storage-drawers',
    bumpers: 'bumpers-protection',
    suspension: 'bumpers-protection',
    recovery: 'recovery-air',
    winches: 'recovery-air',
    tyres: 'recovery-air',
    camping: 'camp-expedition',
    'rooftop-tents': 'camp-expedition',
  };
  return map[param] ?? 'all';
}

export function WecaShopClient() {
  const searchParams = useSearchParams();

  // Filter state
  const [category, setCategory] = useState<FlagshipCategoryId>(() =>
    mapLegacyCategory(searchParams.get('category')),
  );
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [routeFilter, setRouteFilter] = useState('');
  const [brandFilter, setBrandFilter] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [search, setSearch] = useState(() => searchParams.get('search') ?? '');
  const [sort, setSort] = useState<SortOption>('featured');
  const [mobileFitmentOpen, setMobileFitmentOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [isOnline, setIsOnline] = useState(true);

  // Interactive drawers & modals
  const [basket, setBasket] = useState<QuoteBasketItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [isBasketOpen, setIsBasketOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<FlagshipProduct | null>(() => {
    const prodId = searchParams.get('product');
    if (!prodId) return null;
    return FLAGSHIP_PRODUCTS.find((p) => p.id === prodId || p.sku === prodId) ?? null;
  });
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  // Hydrate persistent quote basket & comparison list from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as QuoteBasketItem[];
        if (Array.isArray(parsed)) setBasket(parsed);
      }
      const savedCompare = window.localStorage.getItem(COMPARE_STORAGE_KEY);
      if (savedCompare) {
        const parsedCompare = JSON.parse(savedCompare) as string[];
        if (Array.isArray(parsedCompare)) {
          const validIds = new Set(FLAGSHIP_PRODUCTS.map((p) => p.id));
          setCompareIds(parsedCompare.filter((id) => validIds.has(id)).slice(0, 3));
        }
      }
    } catch {
      // ignore corrupted storage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(basket));
    } catch {
      // ignore storage quota errors
    }
  }, [basket, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore storage quota errors
    }
  }, [compareIds, hydrated]);

  // Monitor browser online/offline connectivity
  useEffect(() => {
    const updateStatus = () => setIsOnline(navigator.onLine);
    updateStatus();
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  // Reset pagination whenever filters or sort change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, make, model, year, routeFilter, brandFilter, inStockOnly, search, sort]);

  // Brief non-intrusive feedback banner when adding items
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 2600);
    return () => window.clearTimeout(t);
  }, [notice]);

  const makes = useMemo(() => getVehicleMakes(), []);
  const models = useMemo(() => getVehicleModels(make), [make]);
  const years = useMemo(() => getVehicleYears(make, model), [make, model]);
  const brands = useMemo(() => getBrands(FLAGSHIP_PRODUCTS), []);
  const categoryCounts = useMemo(() => getCategoryCounts(), []);

  const selectedVehicleLabel = model ? `${make} ${model}${year ? ` (${year})` : ''}` : make;
  const vehicleFilterToken = model || make;

  const filteredProducts = useMemo(
    () =>
      filterCatalog(FLAGSHIP_PRODUCTS, {
        category,
        vehicle: vehicleFilterToken,
        route: routeFilter,
        brand: brandFilter || undefined,
        inStockOnly,
        search,
        sort,
      }),
    [category, vehicleFilterToken, routeFilter, brandFilter, inStockOnly, search, sort],
  );

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount],
  );
  const remainingCount = Math.max(0, filteredProducts.length - visibleProducts.length);

  const activeCategoryDef =
    SHOP_CATEGORIES.find((cat) => cat.id === category) ?? SHOP_CATEGORIES[0];

  const compareProducts = useMemo(
    () =>
      compareIds
        .map((id) => FLAGSHIP_PRODUCTS.find((p) => p.id === id))
        .filter((p): p is FlagshipProduct => Boolean(p)),
    [compareIds],
  );

  const totalUnits = getTotalQuoteUnits(basket);
  const qtyByProductId = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of basket) map.set(item.productId, item.qty);
    return map;
  }, [basket]);

  const hasActiveFilters = Boolean(
    category !== 'all' ||
      make ||
      model ||
      year ||
      routeFilter ||
      brandFilter ||
      inStockOnly ||
      search.trim(),
  );

  function handleResetFilters() {
    setCategory('all');
    setMake('');
    setModel('');
    setYear('');
    setRouteFilter('');
    setBrandFilter('');
    setInStockOnly(false);
    setSearch('');
    setSort('featured');
    setVisibleCount(PAGE_SIZE);
  }

  function handleAddToQuote(product: FlagshipProduct) {
    setBasket((prev) => addQuoteItem(prev, product, selectedVehicleLabel || undefined));
    setNotice(`Added ${product.shortName} to your POA quote basket`);
  }

  function handleToggleCompare(product: FlagshipProduct) {
    setCompareIds((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      if (prev.length >= 3) {
        setNotice('Compare up to 3 items at a time. Remove one to add another.');
        return prev;
      }
      return [...prev, product.id];
    });
  }

  const directWhatsAppUrl = buildQuoteWhatsAppUrl(basket, {
    vehicle: selectedVehicleLabel,
  });

  return (
    <div className="min-h-screen bg-[#F7F6F3] text-[#111111]">
      {/* Band 1: Compact Atmospheric Expedition Hero */}
      <section className="relative overflow-hidden bg-[#0D0D0D] pt-[76px] text-[#F5F5F5] md:pt-[84px]">
        <Image
          src="/images/gallery/rooftent_safari_02.webp"
          alt="Expedition-built 4x4 equipped with snorkel, winch bumper, and roof rack for Namibian touring"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-[center_42%] opacity-45"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0D0D0D]/95 via-[#0D0D0D]/75 to-[#0D0D0D]/35"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/55"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1440px] px-4 py-7 sm:py-8 lg:px-10 lg:py-9">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-accent text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E67E22]">
                Swakopmund · Walvis Bay · Windhoek
              </p>
              <h1 className="mt-1.5 font-heading text-4xl leading-[0.95] tracking-wide text-[#F5F5F5] sm:text-5xl lg:text-[54px]">
                Built for the Namib. Quoted On Request.
              </h1>
              <p className="mt-2.5 max-w-xl text-[13px] leading-relaxed text-[#D4D4D4] sm:text-sm">
                {FLAGSHIP_PRODUCTS.length} verified 4x4 SKUs stocked in Swakopmund for Kunene
                corrugations, Kalahari sand, and Skeleton Coast salt air. All prices are POA with
                written quotes via WhatsApp or email.
              </p>
            </div>

            <div className="flex shrink-0 items-center">
              <a
                href="#catalog"
                className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap bg-[#E67E22] px-6 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.1em] text-[#0D0D0D] transition-colors hover:bg-[#F39C12]"
              >
                Browse {FLAGSHIP_PRODUCTS.length} Items
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Offline Banner */}
      {!isOnline && (
        <div
          role="alert"
          className="border-b border-[#E67E22]/50 bg-[#FFF4E8] px-4 py-2.5 text-[#5C3107]"
        >
          <div className="mx-auto flex max-w-[1440px] items-center gap-2 text-xs font-medium lg:px-10">
            <WifiOff className="h-4 w-4 shrink-0 text-[#B95D0F]" aria-hidden="true" />
            <span>
              You appear to be offline. You can keep building your POA quote basket locally—send it
              via WhatsApp or email once signal returns.
            </span>
          </div>
        </div>
      )}

      {/* Band 2: Signature Vehicle Fitment Bar (Mirrors Front Runner Dometic bar) */}
      <section
        aria-label="Outfit your vehicle filter"
        className="border-b border-[#DFDCD5] bg-white"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-3 lg:px-10">
          {/* Mobile toggle row */}
          <div className="flex items-center justify-between gap-3 md:hidden">
            <button
              type="button"
              onClick={() => setMobileFitmentOpen((prev) => !prev)}
              aria-expanded={mobileFitmentOpen}
              className="inline-flex min-h-[40px] items-center gap-2 text-xs font-accent font-bold uppercase tracking-[0.09em] text-[#111111]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#B95D0F]" aria-hidden="true" />
              <span>
                {selectedVehicleLabel ? `Vehicle: ${selectedVehicleLabel}` : 'Outfit Your Vehicle'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setIsBasketOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#111111] px-3.5 py-2 text-[11px] font-accent font-bold uppercase tracking-[0.08em] text-[#F5F5F5]"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#E67E22]" aria-hidden="true" />
              <span className="tabular-nums">Quote [{totalUnits}]</span>
            </button>
          </div>

          <div
            className={`${
              mobileFitmentOpen ? 'mt-3 flex' : 'hidden'
            } flex-col gap-3 md:mt-0 md:flex md:flex-row md:items-center md:justify-between`}
          >
            <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:gap-3">
              <span className="whitespace-nowrap font-accent text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
                Outfit Your Vehicle
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 md:flex md:items-center md:gap-2">
                <select
                  aria-label="Vehicle make"
                  value={make}
                  onChange={(e) => {
                    setMake(e.target.value);
                    setModel('');
                    setYear('');
                  }}
                  className="h-10 min-w-[140px] border border-[#CFCCC4] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
                >
                  <option value="">Make</option>
                  {makes.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Vehicle model"
                  value={model}
                  disabled={!make}
                  onChange={(e) => {
                    setModel(e.target.value);
                    setYear('');
                  }}
                  className="h-10 min-w-[170px] border border-[#CFCCC4] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none disabled:bg-[#F3F2EE] disabled:text-[#8B867D]"
                >
                  <option value="">Model</option>
                  {models.map((mod) => (
                    <option key={mod} value={mod}>
                      {mod}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Vehicle year"
                  value={year}
                  disabled={!model}
                  onChange={(e) => setYear(e.target.value)}
                  className="h-10 min-w-[145px] border border-[#CFCCC4] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none disabled:bg-[#F3F2EE] disabled:text-[#8B867D]"
                >
                  <option value="">Year</option>
                  {years.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr}
                    </option>
                  ))}
                </select>
              </div>

              {selectedVehicleLabel && (
                <button
                  type="button"
                  onClick={() => {
                    setMake('');
                    setModel('');
                    setYear('');
                  }}
                  className="inline-flex h-10 items-center gap-1 self-start px-2 text-[11px] font-accent font-semibold uppercase tracking-[0.08em] text-[#5C5852] hover:text-[#111111] md:self-auto"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear</span>
                </button>
              )}
            </div>

            <div className="hidden items-center gap-5 md:flex">
              <span className="border-l border-[#DFDCD5] pl-5 font-accent text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C5852]">
                All Prices POA · Namibia Stock
              </span>
              <button
                type="button"
                onClick={() => setIsBasketOpen(true)}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap bg-[#111111] px-4 py-2 text-[11px] font-accent font-bold uppercase tracking-[0.09em] text-[#F5F5F5] transition-colors hover:bg-[#E67E22] hover:text-[#0D0D0D]"
              >
                <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="tabular-nums">Quote Basket [{totalUnits}]</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Light Editorial Catalog Surface */}
      <section id="catalog" className="mx-auto max-w-[1440px] px-4 pt-5 pb-20 lg:px-10 lg:pt-6">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-3">
          <ol className="flex items-center gap-1.5 font-accent text-[11px] font-semibold uppercase tracking-[0.1em] text-[#6B675F]">
            <li>
              <Link href="/" className="hover:text-[#111111]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3 w-3" />
            </li>
            <li className="text-[#111111]" aria-current="page">
              Shop
            </li>
            {category !== 'all' && (
              <>
                <li aria-hidden="true">
                  <ChevronRight className="h-3 w-3" />
                </li>
                <li className="text-[#B95D0F]">{activeCategoryDef.shortLabel}</li>
              </>
            )}
          </ol>
        </nav>

        {/* Split Category Header */}
        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="font-heading text-3xl tracking-wide text-[#111111] sm:text-4xl lg:text-[42px]">
              {activeCategoryDef.label}
            </h2>
            {selectedVehicleLabel && (
              <p className="mt-1 text-xs font-medium text-[#B95D0F]">
                Showing gear compatible with {selectedVehicleLabel} (including universal items)
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5">
            <p className="max-w-sm text-[13px] leading-snug text-[#4A4640] md:text-right">
              {activeCategoryDef.description}
            </p>
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#111111] px-4 py-2 text-[11px] font-accent font-bold uppercase tracking-[0.09em] text-[#F5F5F5] transition-colors hover:bg-[#E67E22] hover:text-[#0D0D0D]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp · +264 85 269 1942</span>
            </a>
          </div>
        </div>

        {/* Category Quick-Jump Bar */}
        <div
          role="tablist"
          aria-label="Product categories"
          className="mb-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SHOP_CATEGORIES.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setCategory(cat.id)}
                className={`inline-flex min-h-[38px] shrink-0 items-center gap-2 whitespace-nowrap border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'border-[#111111] bg-[#111111] text-[#F5F5F5]'
                    : 'border-[#D4D0C7] bg-white text-[#2E2B27] hover:border-[#111111]'
                }`}
              >
                <span>{cat.shortLabel}</span>
                <span
                  className={`font-accent text-[11px] tabular-nums ${
                    active ? 'text-[#E67E22]' : 'text-[#767168]'
                  }`}
                >
                  {categoryCounts[cat.id]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hairline Filter, Search, Sort & Results Toolbar */}
        <div className="mb-6 flex flex-col gap-3 border-y border-[#DFDCD5] py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
            {/* Live Search */}
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#6B675F]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Search flagship gear"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search SKU, brand, or gear…"
                className="h-10 w-full border border-[#D4D0C7] bg-white pr-3 pl-9 text-xs text-[#111111] placeholder:text-[#7F7A70] focus:border-[#111111] focus:outline-none"
              />
            </div>

            {/* Brand filter */}
            <select
              aria-label="Filter by brand"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="h-10 border border-[#D4D0C7] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="">All Brands ({brands.length})</option>
              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            {/* Route suitability filter */}
            <select
              aria-label="Filter by Namibian route"
              value={routeFilter}
              onChange={(e) => setRouteFilter(e.target.value)}
              className="h-10 border border-[#D4D0C7] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="">All Namibia Routes</option>
              {ROUTE_OPTIONS.map((route) => (
                <option key={route} value={route}>
                  {route}
                </option>
              ))}
            </select>

            {/* In-Stock Toggle */}
            <label className="inline-flex h-10 cursor-pointer items-center gap-2 border border-[#D4D0C7] bg-white px-3 text-xs font-medium text-[#111111]">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="h-3.5 w-3.5 accent-[#E67E22]"
              />
              <span className="whitespace-nowrap">In Stock Only</span>
            </label>

            {/* Sort */}
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="h-10 border border-[#D4D0C7] bg-white px-3 text-xs text-[#111111] focus:border-[#111111] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="name-asc">Sort: Name A–Z</option>
              <option value="brand-asc">Sort: Brand A–Z</option>
              <option value="availability">Sort: Highest Stock</option>
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex h-10 items-center gap-1.5 px-2.5 text-xs font-semibold text-[#5C5852] underline-offset-4 hover:text-[#111111] hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <p
            role="status"
            aria-live="polite"
            className="shrink-0 font-accent text-xs font-bold uppercase tracking-[0.12em] text-[#4A4640] tabular-nums"
          >
            RESULTS [{filteredProducts.length}]
          </p>
        </div>

        {/* Toast notice */}
        {notice && (
          <div
            role="status"
            aria-live="polite"
            className="mb-6 flex items-center justify-between bg-[#0D0D0D] px-4 py-3 text-xs text-[#F5F5F5]"
          >
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setIsBasketOpen(true)}
              className="font-accent font-bold uppercase tracking-[0.08em] text-[#E67E22] hover:underline"
            >
              View Basket ({totalUnits})
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="border border-[#DFDCD5] bg-white px-6 py-16 text-center">
            <h3 className="font-heading text-3xl text-[#111111]">No Matching Gear Found</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#5C5852]">
              Try clearing your search or vehicle filter, or message our Swakopmund desk—we carry
              316+ live stock lines beyond our curated flagship selection.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleResetFilters}
                className="min-h-[42px] bg-[#111111] px-5 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.08em] text-white hover:bg-[#E67E22] hover:text-[#0D0D0D]"
              >
                Reset All Filters
              </button>
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#111111] px-5 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.08em] text-[#111111] hover:bg-[#111111] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ask for Any Stock Item</span>
              </a>
            </div>
          </div>
        ) : (
          <>
            <div
              className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-12"
              data-testid="product-grid"
            >
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  qtyInBasket={qtyByProductId.get(product.id) ?? 0}
                  isCompared={compareIds.includes(product.id)}
                  compareDisabled={compareIds.length >= 3}
                  onAddToQuote={handleAddToQuote}
                  onQuickView={setQuickViewProduct}
                  onToggleCompare={handleToggleCompare}
                />
              ))}
            </div>

            {remainingCount > 0 && (
              <div className="mt-12 flex flex-col items-center justify-center gap-3 border-t border-[#DFDCD5] pt-8 sm:flex-row">
                <span className="font-accent text-[11px] font-semibold uppercase tracking-[0.1em] text-[#5C5852] tabular-nums">
                  Showing {visibleProducts.length} of {filteredProducts.length} items
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="min-h-[44px] bg-[#111111] px-6 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.1em] text-[#F5F5F5] transition-colors hover:bg-[#E67E22] hover:text-[#0D0D0D]"
                  >
                    Load {Math.min(PAGE_SIZE, remainingCount)} More
                  </button>
                  {remainingCount > PAGE_SIZE && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredProducts.length)}
                      className="min-h-[44px] border border-[#111111] bg-white px-5 py-2.5 text-xs font-accent font-bold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                    >
                      Show All ({filteredProducts.length})
                    </button>
                  )}
                </div>
              </div>
            )}
          </>
        )}

        {/* Namibia Distribution & Price-Match Strip */}
        <div className="mt-20 grid grid-cols-1 gap-px border border-[#DFDCD5] bg-[#DFDCD5] md:grid-cols-3">
          {NAMIBIA_HUBS.map((hub) => (
            <div key={hub.city} className="bg-white p-6">
              <p className="font-accent text-[11px] font-bold uppercase tracking-[0.12em] text-[#B95D0F]">
                {hub.role}
              </p>
              <h3 className="mt-1 font-heading text-2xl tracking-wide text-[#111111]">
                {hub.city}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C5852]">{hub.detail}</p>
            </div>
          ))}
        </div>

        {/* Editorial 3-Column Buying Guide */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#DFDCD5] pt-12 md:grid-cols-3">
          <div>
            <h3 className="font-heading text-2xl tracking-wide text-[#111111]">
              Stocked In Swakopmund
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A4640]">
              Browse {FLAGSHIP_PRODUCTS.length} verified 4x4, power, storage, recovery, armor, camp,
              and electronics lines straight from our live floor stock—plus 200+ fasteners, brackets,
              and consumables available on request via WhatsApp.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-2xl tracking-wide text-[#111111]">
              How POA Quoting Works
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A4640]">
              Every item is listed POA (Price on Request) so we can quote accurate current landed
              NAD pricing with 15% Namibian VAT clearly stated, valid for 7 days, and bundle
              workshop fitment without locking you into stale online numbers.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-2xl tracking-wide text-[#111111]">
              Fitted in Swakopmund
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4A4640]">
              From dual-battery EcoFlow alternator wiring to Gobi-X bumpers and modular drawer
              decks, Werner’s team fits everything in-bay at Swakopmund Industrial, ready for Walvis
              Bay dunes, Damaraland gravel, and remote Kunene crossings.
            </p>
          </div>
        </div>

        {/* Namibian Compliance, Quote Validity & Image Attribution Strip */}
        <div className="mt-10 border-t border-[#DFDCD5] pt-6 text-[11px] leading-relaxed text-[#5C5852]">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <p className="max-w-3xl">
              <strong className="font-semibold text-[#111111]">Namibia Quote Terms:</strong> All
              items are quoted strictly on a POA basis in NAD with{' '}
              <strong className="font-semibold text-[#111111]">15% Namibian VAT</strong> itemised
              on your written quote. Written quotes remain valid for{' '}
              <strong className="font-semibold text-[#111111]">7 calendar days</strong> subject to
              stock availability. Vehicle-specific parts undergo final VIN / SKU fitment
              verification prior to dispatch or workshop booking.
            </p>
            <div className="flex shrink-0 flex-wrap items-center gap-4 font-accent font-semibold uppercase tracking-[0.08em]">
              <Link href="/legal/returns" className="text-[#111111] underline underline-offset-4 hover:text-[#B95D0F]">
                Returns & Guarantee
              </Link>
              <Link href="/legal/shipping" className="text-[#111111] underline underline-offset-4 hover:text-[#B95D0F]">
                Namibia Freight
              </Link>
              <Link href="/legal/terms" className="text-[#111111] underline underline-offset-4 hover:text-[#B95D0F]">
                Full Terms
              </Link>
            </div>
          </div>
          <p className="mt-2.5 text-[10px] text-[#767168]">
            Third-party product trademarks and reference photography remain the property of their
            respective manufacturers and authorized distributors (including EcoFlow, Dometic Front
            Runner, Tentco, Runva, Hi-Lift, GOBI X, Airmax, Intervolt, Rhinoman, and Moremi) and
            are displayed solely for accurate identification and quotation purposes.
          </p>
        </div>
      </section>

      {/* Modals & Drawers */}
      <QuickViewModal
        product={quickViewProduct}
        qtyInBasket={quickViewProduct ? (qtyByProductId.get(quickViewProduct.id) ?? 0) : 0}
        isCompared={quickViewProduct ? compareIds.includes(quickViewProduct.id) : false}
        compareDisabled={compareIds.length >= 3}
        selectedVehicle={selectedVehicleLabel}
        onClose={() => setQuickViewProduct(null)}
        onAddToQuote={handleAddToQuote}
        onToggleCompare={handleToggleCompare}
      />

      <CompareDrawer
        items={compareProducts}
        isOpen={isCompareOpen}
        onOpen={() => setIsCompareOpen(true)}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onClear={() => {
          setCompareIds([]);
          setIsCompareOpen(false);
        }}
        onAddToQuote={handleAddToQuote}
      />

      <QuoteBasketDrawer
        isOpen={isBasketOpen}
        items={basket}
        defaultVehicle={selectedVehicleLabel}
        onClose={() => setIsBasketOpen(false)}
        onUpdateQty={(productId, nextQty) =>
          setBasket((prev) => updateQuoteQty(prev, productId, nextQty))
        }
        onRemoveItem={(productId) => setBasket((prev) => removeQuoteItem(prev, productId))}
        onClearBasket={() => setBasket([])}
      />
    </div>
  );
}
