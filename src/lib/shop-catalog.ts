/**
 * Curated Full Catalog for Weca Offroad Centre (/shop).
 *
 * Source of truth: verified Weca Offroad Centre Swakopmund stock list (316 items).
 * Features 306 verified 4x4, power, storage, armor, recovery, camp, hardware,
 * and vehicle electronics SKUs covering the full 316-row stock sheet (duplicate
 * spreadsheet batches merged). Every item is priced strictly as POA (Price on
 * Request) — internal spreadsheet unit prices are never exposed.
 */
import { EXTENDED_PRODUCTS } from '@/lib/shop-catalog-extended';
import { FULL_STOCK_PRODUCTS } from '@/lib/shop-catalog-full';

export type FlagshipCategoryId =
  | 'all'
  | 'power-solar'
  | 'storage-drawers'
  | 'bumpers-protection'
  | 'recovery-air'
  | 'camp-expedition'
  | 'vehicle-electronics';

export type StockStatus = 'in-stock' | 'low-stock' | 'on-order';

export type FitmentTag =
  | 'Universal'
  | 'Toyota Land Cruiser 79'
  | 'Toyota Hilux'
  | 'Toyota Fortuner'
  | 'Ford Ranger'
  | 'Isuzu D-Max'
  | 'Jeep Wrangler JK/JL'
  | 'Suzuki Jimny'
  | 'VW Amarok'
  | 'GWM P-Series';

export type RouteTag =
  | 'Namib Dunes'
  | 'Kunene & Kaokoland'
  | 'Kalahari'
  | 'Skeleton Coast'
  | 'Base Camp';

export interface ProductSpec {
  readonly label: string;
  readonly value: string;
}

export interface VehicleCompatibility {
  readonly make: string;
  readonly model: string;
  readonly years: readonly string[];
}

export interface FlagshipProduct {
  readonly id: string;
  readonly sku: string;
  readonly stockRef: string;
  readonly name: string;
  readonly shortName: string;
  readonly brand: string;
  readonly category: Exclude<FlagshipCategoryId, 'all'>;
  readonly priceLabel: 'POA';
  readonly stockQty: number;
  readonly stockStatus: StockStatus;
  readonly image: string;
  readonly imageAlt: string;
  readonly imageStyle: 'studio' | 'field';
  readonly summary: string;
  readonly description: string;
  readonly fitment: readonly FitmentTag[];
  readonly routes: readonly RouteTag[];
  readonly specs: readonly ProductSpec[];
  readonly highlights: readonly string[];
  readonly installationNote: string;
  readonly leadTime: string;
  readonly featured?: boolean;
  readonly bestseller?: boolean;
  readonly officialSourceLabel: string;
}

export interface ShopCategoryDef {
  readonly id: FlagshipCategoryId;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
}

export const SHOP_CATEGORIES: readonly ShopCategoryDef[] = [
  {
    id: 'all',
    label: 'All 4x4 Gear',
    shortLabel: 'All Gear',
    description: 'Verified expedition hardware held in Swakopmund and distributed to Walvis Bay and Windhoek.',
  },
  {
    id: 'power-solar',
    label: 'Power & Solar',
    shortLabel: 'Power & Solar',
    description: 'Lithium stations, alternator fast-chargers, DC-DC dual-battery kits, inverters, and solar panels.',
  },
  {
    id: 'storage-drawers',
    label: 'Drawers & Storage',
    shortLabel: 'Storage & Racks',
    description: 'Modular drawer decks, canopy units, toolboxes, racks, tie-down rings, and Stratchit lashings.',
  },
  {
    id: 'bumpers-protection',
    label: 'Bumpers & Armor',
    shortLabel: 'Armor & Bumpers',
    description: 'Winch-ready replacement bumpers, Rhino Bars, grilles, flares, and bonnet guards.',
  },
  {
    id: 'recovery-air',
    label: 'Recovery & Air',
    shortLabel: 'Recovery & Air',
    description: 'Traction boards, Hi-Lift jacks, kinetic ropes, shackles, deflators, and onboard compressors.',
  },
  {
    id: 'camp-expedition',
    label: 'Camp & Water',
    shortLabel: 'Camp & Water',
    description: 'Camping trailers, rooftop tents, ammo boxes, braai grids, geysers, fridges, and hydration tanks.',
  },
  {
    id: 'vehicle-electronics',
    label: 'Vehicle Parts & Comms',
    shortLabel: 'Parts & Comms',
    description: 'Switch panels, two-way radios, iDrive controllers, LED lighting, gas struts, and security locks.',
  },
] as const;

export const VEHICLE_MATRIX: readonly VehicleCompatibility[] = [
  { make: 'Toyota', model: 'Land Cruiser 79', years: ['2024–Current', '2016–2023', '2007–2015'] },
  { make: 'Toyota', model: 'Hilux', years: ['2021–Current', '2016–2020', '2005–2015'] },
  { make: 'Toyota', model: 'Fortuner', years: ['2021–Current', '2016–2020'] },
  { make: 'Ford', model: 'Ranger', years: ['2023–Current (T9)', '2016–2022 (T7/T8)'] },
  { make: 'Isuzu', model: 'D-Max', years: ['2022–Current', '2017–2021'] },
  { make: 'Jeep', model: 'Wrangler JK/JL', years: ['2018–Current (JL)', '2007–2017 (JK)'] },
  { make: 'Suzuki', model: 'Jimny', years: ['2019–Current (JB74)'] },
  { make: 'VW', model: 'Amarok', years: ['2022–Current'] },
  { make: 'GWM', model: 'P-Series', years: ['2021–Current'] },
] as const;

export const NAMIBIA_HUBS = [
  {
    city: 'Swakopmund',
    role: 'Workshop & Showroom',
    detail: 'Eliaser Tuhadeleni Erf 4802 · Fitment & collection',
  },
  {
    city: 'Walvis Bay',
    role: 'Coastal Dispatch',
    detail: 'Same-day coastal courier · 35 min from workshop',
  },
  {
    city: 'Windhoek',
    role: 'Inland Courier Hub',
    detail: 'Overnight freight to Khomas & northern routes',
  },
] as const;

export const FLAGSHIP_PRODUCTS: readonly FlagshipProduct[] = [
  {
    id: 'ecoflow-delta-2',
    sku: 'ECOFLOW001',
    stockRef: 'Stock List #301',
    name: 'EcoFlow DELTA 2 Portable Power Station',
    shortName: 'EcoFlow DELTA 2',
    brand: 'EcoFlow',
    category: 'power-solar',
    priceLabel: 'POA',
    stockQty: 2,
    stockStatus: 'in-stock',
    image: '/images/shop/products/ecoflow-delta-2.webp',
    imageAlt: 'EcoFlow DELTA 2 portable LiFePO4 power station',
    imageStyle: 'studio',
    summary: '1,024Wh LiFePO4 · 1,800W AC · 0–80% in 50 min',
    description:
      'Flagship lithium expedition power hub capable of running camp fridges, induction cookers, and camera rigs deep in Kaokoland without draining your starter battery.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari', 'Base Camp'],
    specs: [
      { label: 'Capacity', value: '1,024Wh (LiFePO4)' },
      { label: 'AC Output', value: '1,800W (2,700W surge)' },
      { label: 'Solar Input', value: 'Up to 500W max' },
      { label: 'Weight', value: '12 kg' },
      { label: 'Cycle Life', value: '3,000+ cycles to 80%' },
    ],
    highlights: [
      'Expandable capacity with extra battery packs',
      'App monitoring via Wi-Fi and Bluetooth',
      'Safe LiFePO4 chemistry rated for Namibian ambient heat',
    ],
    installationNote: 'Plug-and-play. Optional Anderson / alternator charger wiring available in Swakopmund.',
    leadTime: 'Ready for dispatch',
    featured: true,
    bestseller: true,
    officialSourceLabel: 'EcoFlow Official',
  },
  {
    id: 'ecoflow-800w-alternator',
    sku: 'ECOFLOWALTC',
    stockRef: 'Stock List #299',
    name: 'EcoFlow 800W Alternator Charger',
    shortName: 'EcoFlow 800W Charger',
    brand: 'EcoFlow',
    category: 'power-solar',
    priceLabel: 'POA',
    stockQty: 3,
    stockStatus: 'in-stock',
    image: '/images/shop/products/ecoflow-800w-alternator.webp',
    imageAlt: 'EcoFlow 800W 3-in-1 vehicle alternator charger',
    imageStyle: 'studio',
    summary: '8× faster in-vehicle charging · Reverse battery boost',
    description:
      '3-in-1 smart DC-to-DC alternator charger delivering up to 800W while driving between Swakopmund, Sesfontein, and Epupa Falls—plus starter-battery jump maintenance.',
    fitment: ['Universal', 'Toyota Land Cruiser 79', 'Toyota Hilux', 'Ford Ranger', 'Isuzu D-Max'],
    routes: ['Kunene & Kaokoland', 'Kalahari', 'Skeleton Coast'],
    specs: [
      { label: 'Charge Rate', value: '800W max DC input' },
      { label: 'Modes', value: 'Charge · Maintain · Reverse' },
      { label: 'Protection', value: 'Low-voltage cut-off' },
      { label: 'Compatibility', value: '12V / 24V vehicles' },
      { label: 'Cable Harness', value: 'Included (XT150)' },
    ],
    highlights: [
      'Replenishes 1 kWh in roughly 1.3 hours of driving',
      'Protects starter battery with automatic cutoff',
      'Workshop mounting & fused cabling available',
    ],
    installationNote: 'Workshop fitment recommended (approx. 1.5–2 hrs at Swakopmund Industrial).',
    leadTime: 'Ready for dispatch',
    featured: true,
    bestseller: true,
    officialSourceLabel: 'EcoFlow Official',
  },
  {
    id: 'front-runner-6cub-drawer',
    sku: 'CUB-6DRW',
    stockRef: 'Stock List #306',
    name: '6 Cub Box Drawer System with Cargo Slide',
    shortName: '6 Cub Box Drawer System',
    brand: 'Front Runner',
    category: 'storage-drawers',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/front-runner-6cub-drawer-ssam012.webp',
    imageAlt: '6 Cub Box modular drawer system with cargo sliding top',
    imageStyle: 'studio',
    summary: '6× modular Cub Pack capacity · Heavy-duty fridge slide',
    description:
      'Heavy-duty vehicle cargo drawer housing six stackable Cub Pack storage boxes underneath a lockable sliding top deck built for corrugated gravel tracks.',
    fitment: ['Toyota Land Cruiser 79', 'Toyota Hilux', 'Toyota Fortuner', 'Ford Ranger', 'Isuzu D-Max'],
    routes: ['Kunene & Kaokoland', 'Kalahari', 'Skeleton Coast', 'Base Camp'],
    specs: [
      { label: 'Capacity', value: '6 Cub Pack containers' },
      { label: 'Top Deck', value: 'Lockable cargo / fridge slide' },
      { label: 'Slide Type', value: 'High-strength sealed bearings' },
      { label: 'Finish', value: 'Black powder-coated steel' },
      { label: 'Stock Unit', value: '1 unit in Swakopmund' },
    ],
    highlights: [
      'Dust-resistant latch hardware for Namib tracks',
      'Modular Cub Packs lift straight into camp kitchen',
      'Flat deck preserves full load-bin tie-down utility',
    ],
    installationNote: 'Can be bolted in-bay at Swakopmund with vehicle-specific deck surrounds.',
    leadTime: '1 unit ready · workshop fit',
    featured: true,
    bestseller: true,
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'armando-ranger-front-bumper',
    sku: 'ARM-RGR-FB',
    stockRef: 'Stock List #195',
    name: 'Armando Replacement Front Bumper — Ford Ranger',
    shortName: 'Armando Ranger Bumper',
    brand: 'Armando',
    category: 'bumpers-protection',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/armando-ranger-bumper.webp',
    imageAlt: 'Armando heavy-duty steel front bumper fitted to Ford Ranger',
    imageStyle: 'field',
    summary: 'Heavy-duty winch-ready steel · Improved approach angle',
    description:
      'Full steel replacement front bumper for Ford Ranger featuring reinforced recovery points, winch cradle provisions, and improved frontal clearance for steep dune exits.',
    fitment: ['Ford Ranger'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari'],
    specs: [
      { label: 'Vehicle', value: 'Ford Ranger (confirm year)' },
      { label: 'Construction', value: 'Powder-coated steel plate' },
      { label: 'Winch Ready', value: 'Integrated cradle support' },
      { label: 'Recovery', value: 'Rated front anchor points' },
      { label: 'Stock Unit', value: '1 unit on floor' },
    ],
    highlights: [
      'Direct chassis mount with improved approach clearance',
      'Compatible with LED fog and auxiliary spot lighting',
      'Full fitment & sensor calibration quote available',
    ],
    installationNote: 'Confirm Ranger generation (T7/T8 or Next-Gen T9) when submitting quote.',
    leadTime: 'Ready for Swakopmund fitment',
    featured: true,
    officialSourceLabel: 'Authorized Distributor',
  },
  {
    id: 'intervolt-dcc1225',
    sku: 'DCC1225ACD-P',
    stockRef: 'Stock List #117',
    name: 'Intervolt 12V 25A DC-DC Auto Charging Device',
    shortName: 'Intervolt 12V 25A DC-DC',
    brand: 'Intervolt',
    category: 'power-solar',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/intervolt-dcc1225.webp',
    imageAlt: 'Intervolt DCC1225 Pro 12V 25A DC-DC in-vehicle battery charger',
    imageStyle: 'studio',
    summary: 'Dual-battery smart charger · MPPT solar regulator',
    description:
      'Australian-engineered 12V 25A in-vehicle DC-DC charger with built-in MPPT solar input for smart alternators and reliable auxiliary AGM or lithium charging.',
    fitment: ['Universal', 'Toyota Land Cruiser 79', 'Toyota Hilux', 'Toyota Fortuner', 'Ford Ranger', 'Isuzu D-Max'],
    routes: ['Kunene & Kaokoland', 'Kalahari', 'Skeleton Coast'],
    specs: [
      { label: 'Charge Output', value: '25A @ 12V multi-stage' },
      { label: 'Solar Input', value: 'Built-in MPPT regulator' },
      { label: 'Alternators', value: 'Smart & conventional' },
      { label: 'Battery Types', value: 'AGM · Gel · Wet · Lithium' },
      { label: 'Enclosure', value: 'Sealed heavy-duty alloy' },
    ],
    highlights: [
      'Automatic switchover between alternator and solar',
      'Protects against over-temperature in engine bays',
      'Ideal companion for National Luna or Dometic fridges',
    ],
    installationNote: 'Workshop dual-battery loom installation available in Swakopmund.',
    leadTime: '1 unit ready',
    featured: true,
    officialSourceLabel: 'Intervolt Official',
  },
  {
    id: 'ecoflow-river-pro',
    sku: 'ECOFLOW-RPRO',
    stockRef: 'Stock List #300',
    name: 'EcoFlow RIVER Pro Portable Power Station',
    shortName: 'EcoFlow RIVER Pro',
    brand: 'EcoFlow',
    category: 'power-solar',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/ecoflow-river-pro.webp',
    imageAlt: 'EcoFlow RIVER Pro 720Wh portable power station',
    imageStyle: 'studio',
    summary: '720Wh capacity · 600W AC (X-Boost 1,200W) · 7.6 kg',
    description:
      'Compact grab-and-go power station built for weekend runs up the Skeleton Coast, running camp lights, drones, laptops, and 12V coolers cleanly.',
    fitment: ['Universal', 'Suzuki Jimny', 'Toyota Fortuner', 'Jeep Wrangler JK/JL'],
    routes: ['Skeleton Coast', 'Namib Dunes', 'Base Camp'],
    specs: [
      { label: 'Capacity', value: '720Wh lithium-ion' },
      { label: 'AC Output', value: '600W pure sine wave' },
      { label: 'X-Boost', value: 'Up to 1,200W devices' },
      { label: 'Charge Time', value: '0–80% in 60 min (AC)' },
      { label: 'Weight', value: '7.6 kg' },
    ],
    highlights: [
      'Small footprint fits neatly in Jimny or SUV cargo bays',
      'Multiple USB-C PD, 12V regulated, and AC outlets',
      'Charges via solar blanket, 12V car socket, or wall',
    ],
    installationNote: 'Zero fitment required — carry handle built in.',
    leadTime: '1 unit ready',
    officialSourceLabel: 'EcoFlow Official',
  },
  {
    id: 'badger-200w-solar',
    sku: 'BDG-200W-BXF',
    stockRef: 'Stock List #290',
    name: '200W Foldable Portable Solar Blanket (BXF-Plus)',
    shortName: '200W Foldable Solar Panel',
    brand: 'Badger',
    category: 'power-solar',
    priceLabel: 'POA',
    stockQty: 2,
    stockStatus: 'in-stock',
    image: '/images/shop/products/badger-200w-solar.webp',
    imageAlt: 'Foldable 200W portable monocrystalline solar blanket',
    imageStyle: 'studio',
    summary: '200W mono cells · 4.3 kg blanket · Anderson-ready',
    description:
      'Lightweight 4-panel folding solar blanket built to harvest Namibia’s abundant winter and desert sun without sacrificing roof-rack space.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari', 'Base Camp'],
    specs: [
      { label: 'Rated Power', value: '200W (4× 50W panels)' },
      { label: 'Efficiency', value: '>22.7% monocrystalline' },
      { label: 'Voltage / Amp', value: '17.4V Vmp · 11.5A Imp' },
      { label: 'Weight', value: '4.3 kg' },
      { label: 'Cable Length', value: '3m lead included' },
    ],
    highlights: [
      'Built-in tilt adjustment keeps sun angle optimal',
      'Durable weather-sealed surface layer',
      'Folds flat behind rear seats or drawer tops',
    ],
    installationNote: 'Check compatibility with your MPPT controller or EcoFlow XT60 adapter on quote.',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'SA 4x4 Retail Reference',
  },
  {
    id: 'front-runner-lc79-rack',
    sku: 'LC79-SLII-REF',
    stockRef: 'Stock List #263–284',
    name: 'Land Cruiser 79 Modular Roof Rack Hardware & Build',
    shortName: 'LC79 Rack System Package',
    brand: 'Front Runner',
    category: 'storage-drawers',
    priceLabel: 'POA',
    stockQty: 4,
    stockStatus: 'in-stock',
    image: '/images/shop/products/front-runner-lc79-rack.webp',
    imageAlt: 'Toyota Land Cruiser 79 Series fitted with black aluminium Slimline II roof rack',
    imageStyle: 'studio',
    summary: 'Modular T-slot aluminium rack kit · Custom loadout',
    description:
      'Complete customisable roof-rack solution quoted with wind deflectors, T-slot rubber beading, accessory locks, and tie-down rings held right here in Swakopmund.',
    fitment: ['Toyota Land Cruiser 79'],
    routes: ['Kunene & Kaokoland', 'Kalahari', 'Namib Dunes'],
    specs: [
      { label: 'Vehicle', value: 'Land Cruiser 79 SC / DC' },
      { label: 'Material', value: 'Black powder-coated alloy' },
      { label: 'Channel', value: 'Standard T-slot mounting' },
      { label: 'In-Stock Spares', value: 'Locks, rings, deflectors' },
      { label: 'Fitment', value: 'Swakopmund Workshop Bay' },
    ],
    highlights: [
      'Paired with stocked wind deflectors & end-cap kits',
      'Low wind noise on long Trans-Kalahari highway runs',
      'Add rooftop tent brackets and jerry can mounts to quote',
    ],
    installationNote: 'Quoted as rack kit + in-stock accessory bundle for your exact cab style.',
    leadTime: 'Custom quote · fast fit',
    featured: true,
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'front-runner-cub-pack',
    sku: 'CUB-PACK',
    stockRef: 'Stock List #307',
    name: 'Cub Pack / Modular Storage Case System',
    shortName: 'Modular Storage Case',
    brand: 'Front Runner',
    category: 'storage-drawers',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/front-runner-wolf-pack.webp',
    imageAlt: 'Front Runner rugged stackable black storage box',
    imageStyle: 'studio',
    summary: 'Impact-resistant HDPE · Dust-tight latches · Stackable',
    description:
      'Rigid stackable cargo box made to survive bone-jarring Kaokoland corrugations, protecting cooking gear, recovery hardware, and tools from fine Namib dust.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari', 'Base Camp'],
    specs: [
      { label: 'Construction', value: 'UV-stabilised black HDPE' },
      { label: 'Nesting', value: 'Interlocking stackable base' },
      { label: 'Use Case', value: 'Drawer or roof-rack mount' },
      { label: 'Stock Unit', value: '1 Cub Pack in stock' },
    ],
    highlights: [
      'Drop straight into 6 Cub Box drawer slides',
      'Wipe-clean interior resists spills and dust',
      'Secure lid latches stay shut off-road',
    ],
    installationNote: 'Pairs with stocked tie-down rings (RRAC012) and Stratchits (STRA034).',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'front-runner-expander-chair',
    sku: 'CHAI007',
    stockRef: 'Stock List #225',
    name: 'Front Runner Expander Camping Chair',
    shortName: 'Expander Camping Chair',
    brand: 'Front Runner',
    category: 'camp-expedition',
    priceLabel: 'POA',
    stockQty: 2,
    stockStatus: 'in-stock',
    image: '/images/shop/products/front-runner-chair-chai007.webp',
    imageAlt: 'Front Runner Expander compact folding camping chair in black',
    imageStyle: 'studio',
    summary: 'Folds to 1/16th size · 4 kg steel frame · Cup holder',
    description:
      'The gold-standard expedition chair that telescopes flat to laptop-case thickness in three steps—so four chairs fit where one traditional camp chair would.',
    fitment: ['Universal'],
    routes: ['Base Camp', 'Namib Dunes', 'Kunene & Kaokoland', 'Kalahari'],
    specs: [
      { label: 'Weight', value: '4.0 kg' },
      { label: 'Frame', value: 'Black powder-coated steel' },
      { label: 'Fabric', value: 'Rugged 600D polyester' },
      { label: 'Pack Size', value: 'Flat laptop-case profile' },
      { label: 'Storage', value: 'Cup + phone + map pockets' },
    ],
    highlights: [
      'Wide foot pads resist sinking in soft coastal sand',
      'Proper dining-table seat height',
      'Optional storage bag (CHAI002) also stocked in Swakopmund',
    ],
    installationNote: 'In stock for immediate collection in Swakopmund or Walvis Bay courier.',
    leadTime: 'Ready for dispatch',
    bestseller: true,
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'front-runner-jerry-can',
    sku: 'JCFU001',
    stockRef: 'Stock List #239',
    name: 'Front Runner 20L Steel Fuel Jerry Can (Black)',
    shortName: '20L Steel Jerry Can',
    brand: 'Front Runner',
    category: 'camp-expedition',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/front-runner-jerrycan-jcfu001.webp',
    imageAlt: 'Front Runner 20L matte black steel fuel jerry can',
    imageStyle: 'studio',
    summary: '20L heavy-gauge steel · Matte black · Fuel-rated',
    description:
      'Essential long-range fuel reserve for remote stretches across Damaraland, Skeleton Coast Park, and the western Kunene where fuel stations are hundreds of kilometres apart.',
    fitment: ['Universal'],
    routes: ['Kunene & Kaokoland', 'Namib Dunes', 'Kalahari', 'Skeleton Coast'],
    specs: [
      { label: 'Capacity', value: '20 Litres' },
      { label: 'Material', value: 'Powder-coated steel' },
      { label: 'Finish', value: 'Matte black' },
      { label: 'Closure', value: 'Locking bayonet cap + seal' },
    ],
    highlights: [
      'Standard NATO profile fits vertical & horizontal rack holders',
      'Internal anti-corrosion coating for petrol or diesel',
      'Built for harsh coastal salt air and gravel dust',
    ],
    installationNote: 'Ask about vertical spare-wheel jerry can holders (JCH0020) in your quote.',
    leadTime: '1 unit ready',
    bestseller: true,
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'adventure-water-tank-20l',
    sku: 'PA346',
    stockRef: 'Stock List #314',
    name: '20L Adventure Water Tank',
    shortName: '20L Adventure Water Tank',
    brand: 'Front Runner',
    category: 'camp-expedition',
    priceLabel: 'POA',
    stockQty: 4,
    stockStatus: 'in-stock',
    image: '/images/shop/products/front-runner-water-tank.webp',
    imageAlt: '20L BPA-free overland adventure water tank',
    imageStyle: 'studio',
    summary: '20L food-grade tank · Gravity tap ready · UV-safe',
    description:
      'Durable overland hydration tank designed for easy rack, drawer, or load-bin mounting—keeping drinking and wash water cool and accessible on multi-day desert trips.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari', 'Base Camp'],
    specs: [
      { label: 'Capacity', value: '20 Litres (10L also stocked)' },
      { label: 'Material', value: 'Food-grade UV-stabilised PE' },
      { label: 'Outlet', value: 'Tap / hose kit compatible' },
      { label: 'Stock Qty', value: '4 units in Swakopmund' },
    ],
    highlights: [
      'Pairs with stocked water tank hose kit (WTAN014)',
      'Also available in 10L Adventure Water Tank size',
      'Low-profile shape packs cleanly beside fridge slides',
    ],
    installationNote: 'Rack straps or stainless mounting brackets quoted to suit your vehicle.',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'recovery-boards-atr',
    sku: 'ATR',
    stockRef: 'Stock List #230',
    name: 'All Terrain Rescue Recovery Boards (Pair)',
    shortName: 'All Terrain Recovery Boards',
    brand: 'All Terrain Rescue',
    category: 'recovery-air',
    priceLabel: 'POA',
    stockQty: 2,
    stockStatus: 'in-stock',
    image: '/images/shop/products/recovery-boards-mkii.webp',
    imageAlt: 'Heavy-duty orange off-road sand recovery traction boards pair',
    imageStyle: 'studio',
    summary: 'Reinforced polymer pair · Deep sand teeth · Shovel ends',
    description:
      'High-traction recovery boards built for soft Namib dunes, Sandwich Harbour beaches, and muddy Kunene river crossings—nest compactly on your roof rack or spare wheel.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Skeleton Coast', 'Kunene & Kaokoland', 'Kalahari'],
    specs: [
      { label: 'Pack', value: 'Set of 2 nesting boards' },
      { label: 'Material', value: 'UV-stabilised reinforced nylon' },
      { label: 'Visibility', value: 'High-vis recovery finish' },
      { label: 'Stock Qty', value: '2 sets in Swakopmund' },
    ],
    highlights: [
      'Moulded shovel ends clear dune sand fast',
      'Aggressive lug pattern prevents wheelspin under load',
      'Essential companion to tyre deflators and 12V compressor',
    ],
    installationNote: 'Available for immediate pickup before Sandwich Harbour or Skeleton Coast trips.',
    leadTime: 'Ready for dispatch',
    bestseller: true,
    officialSourceLabel: 'Recovery Reference',
  },
  {
    id: 'hi-lift-jack-red',
    sku: 'HILIFT-RED',
    stockRef: 'Stock List #295',
    name: 'Red Hi-Lift Recovery Jack',
    shortName: 'Red Hi-Lift Jack',
    brand: 'Hi-Lift',
    category: 'recovery-air',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/hi-lift-jack-red.webp',
    imageAlt: 'Classic red cast-iron Hi-Lift off-road recovery jack',
    imageStyle: 'studio',
    summary: 'Cast mechanical recovery jack · Lift, clamp & winch',
    description:
      'Timeless expedition recovery tool capable of lifting high-clearance 4x4s with rated jack points, winching in emergencies, or clamping broken steering components in the bush.',
    fitment: ['Universal', 'Toyota Land Cruiser 79', 'Jeep Wrangler JK/JL', 'Toyota Hilux', 'Ford Ranger'],
    routes: ['Kunene & Kaokoland', 'Kalahari', 'Namib Dunes'],
    specs: [
      { label: 'Finish', value: 'Signature red enamel' },
      { label: 'Mechanism', value: 'Mechanical ratchet climb bar' },
      { label: 'Functions', value: 'Lift · Winch · Clamp · Spread' },
      { label: 'Mounts', value: 'TM-700 tube mount in stock' },
    ],
    highlights: [
      'Zero hydraulics to leak or fail in extreme heat',
      'Pairs with stocked steel bumper jack points',
      'Tube-mount bracket (TM-700) available to add to quote',
    ],
    installationNote: 'Confirm bumper or rock-slider jack-point compatibility when ordering.',
    leadTime: '1 unit ready',
    officialSourceLabel: 'Hi-Lift Official',
  },
  {
    id: 'front-runner-tie-down-rrac012',
    sku: 'RRAC012',
    stockRef: 'Stock List #275',
    name: 'Black Tie Down Rings / Eye Nuts (Pair)',
    shortName: 'Black Tie Down Rings',
    brand: 'Front Runner',
    category: 'storage-drawers',
    priceLabel: 'POA',
    stockQty: 6,
    stockStatus: 'in-stock',
    image: '/images/shop/products/front-runner-tie-down-rrac012.webp',
    imageAlt: 'Front Runner RRAC012 black stainless steel tie down rings pair',
    imageStyle: 'studio',
    summary: 'Stainless M8 eye nuts · Zero-drill T-slot fitment',
    description:
      'Forged stainless tie-down rings finished in matte black powder coat that slide straight into rack slats to anchor firewood, ammo boxes, spare tyres, and Stratchits.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari', 'Base Camp'],
    specs: [
      { label: 'SKU', value: 'RRAC012' },
      { label: 'Material', value: '304 stainless · black coat' },
      { label: 'Mounting', value: 'M8 T-slot hardware included' },
      { label: 'Stock Qty', value: '6 pairs in Swakopmund' },
    ],
    highlights: [
      'Corrosion-resistant for coastal Swakopmund fog',
      'Reposition in seconds without drilling',
      'Exact companion to Stratchit straps (STRA034)',
    ],
    installationNote: 'Ships same day with any rack or storage quote.',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'front-runner-stratchits-stra034',
    sku: 'STRA034',
    stockRef: 'Stock List #273',
    name: 'Front Runner Stratchits Heavy-Duty Tie-Down Pair',
    shortName: 'Stratchits (Pair)',
    brand: 'Front Runner',
    category: 'storage-drawers',
    priceLabel: 'POA',
    stockQty: 3,
    stockStatus: 'in-stock',
    image: '/images/shop/products/front-runner-stratchit-stra034.webp',
    imageAlt: 'Front Runner STRA034 elastic and webbing Stratchit tie-down straps',
    imageStyle: 'studio',
    summary: 'Adjustable webbing + bungee core · Self-tensioning',
    description:
      'Purpose-built stretch ratchet straps that hold shifting camp loads rock-solid across rough gravel corrugations without snapping hooks or chewing through gear.',
    fitment: ['Universal'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari', 'Base Camp'],
    specs: [
      { label: 'SKU', value: 'STRA034 (Shorties STRA037 stocked)' },
      { label: 'Design', value: 'Webbing + heavy elastic core' },
      { label: 'Hooks', value: 'Carabiner-style steel clips' },
      { label: 'Stock Qty', value: '3 sets in Swakopmund' },
    ],
    highlights: [
      'Keeps constant tension as boxes settle on corrugated roads',
      'No metal ratchet handles rattling against paint',
      'Shorties version (STRA037) also held in stock',
    ],
    installationNote: 'Ready to add as a bundle with tie-down rings (RRAC012).',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'front-runner-rack-lock-rrac134',
    sku: 'RRAC134',
    stockRef: 'Stock List #283',
    name: 'Rack Accessory Lock / Small',
    shortName: 'Rack Accessory Lock',
    brand: 'Front Runner',
    category: 'storage-drawers',
    priceLabel: 'POA',
    stockQty: 5,
    stockStatus: 'in-stock',
    image: '/images/shop/products/front-runner-rack-lock-rrac134.webp',
    imageAlt: 'Front Runner RRAC134 small stainless steel rack accessory lock',
    imageStyle: 'studio',
    summary: 'Corrosion-resistant padlock · Secures rack gear',
    description:
      'Compact weather-sealed lock tailored for Front Runner mounts, awning latches, gas bottle holders, and recovery brackets while parked in town or at coastal campsites.',
    fitment: ['Universal'],
    routes: ['Base Camp', 'Skeleton Coast', 'Namib Dunes'],
    specs: [
      { label: 'SKU', value: 'RRAC134' },
      { label: 'Finish', value: 'Coastal-grade stainless body' },
      { label: 'Keys', value: 'Keyed set included' },
      { label: 'Stock Qty', value: '5 units in Swakopmund' },
    ],
    highlights: [
      'Built to resist Atlantic coastal salt mist',
      'Fits jerry can clasps, recovery mounts & latches',
      'Clean matte finish matches black racks',
    ],
    installationNote: 'Add multiple locks to a single quote for matched rack security.',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'Dometic Front Runner Official',
  },
  {
    id: 'gobix-lc79-front-bumper',
    sku: 'GOBIX-LC79',
    stockRef: 'Stock List #200',
    name: 'Gobi-X Front Replacement Bumper — Land Cruiser 79',
    shortName: 'Gobi-X LC79 Front Bumper',
    brand: 'GOBI X',
    category: 'bumpers-protection',
    priceLabel: 'POA',
    stockQty: 1,
    stockStatus: 'low-stock',
    image: '/images/shop/products/gobi-x-lc79-bumper.webp',
    imageAlt: 'Gobi-X steel front replacement bumper fitted to Toyota Land Cruiser 79 Series',
    imageStyle: 'field',
    summary: 'Land Cruiser 79 (2019+) · 12,000 lb winch-ready',
    description:
      'South African laser-cut, CNC-bent mild steel expedition front bumper for the Toyota Land Cruiser 79 Series with integrated winch plate, rated recovery points, and Hi-Lift jack slots.',
    fitment: ['Toyota Land Cruiser 79'],
    routes: ['Kunene & Kaokoland', 'Namib Dunes', 'Kalahari'],
    specs: [
      { label: 'Vehicle', value: 'Toyota Land Cruiser 79 (2019+)' },
      { label: 'Winch Rating', value: 'Fits up to 12,000 lb winch' },
      { label: 'Coating', value: '7-step epoxy/polyester coat' },
      { label: 'Jack Points', value: 'Integrated Hi-Lift slots' },
      { label: 'Stock Unit', value: '1 unit in Swakopmund' },
    ],
    highlights: [
      'Uses factory OEM chassis mounting points',
      'Rated for 3.25T / 4.75T recovery shackles',
      'Spotlight and aerial tabs built into hoop',
    ],
    installationNote: 'Full bumper + winch installation available at our Swakopmund Industrial bay.',
    leadTime: '1 unit ready · fitment slot open',
    featured: true,
    officialSourceLabel: 'Gobi-X SA Reference',
  },
  {
    id: 'runva-wireless-remote',
    sku: 'RWLREMNEW',
    stockRef: 'Stock List #87',
    name: 'IP67 Universal Wireless Winch Remote & Receiver',
    shortName: 'Wireless Winch Remote IP67',
    brand: 'Runva',
    category: 'recovery-air',
    priceLabel: 'POA',
    stockQty: 6,
    stockStatus: 'in-stock',
    image: '/images/shop/products/runva-wireless-remote.webp',
    imageAlt: 'Runva WSE7+WSR4 IP67 wireless winch remote controller and 433MHz receiver kit',
    imageStyle: 'field',
    summary: 'WSE7+WSR4 waterproof kit · Safe stand-off recovery',
    description:
      'IP67-rated wireless winch controller and receiver kit allowing clear visual line-of-sight away from tensioned winch lines during self-recovery in sand or mud.',
    fitment: ['Universal', 'Toyota Land Cruiser 79', 'Toyota Hilux', 'Ford Ranger', 'Jeep Wrangler JK/JL'],
    routes: ['Namib Dunes', 'Kunene & Kaokoland', 'Kalahari'],
    specs: [
      { label: 'Model', value: 'WSE7 + WSR4 Universal' },
      { label: 'Ingress Rating', value: 'IP67 waterproof' },
      { label: 'Voltage', value: '12V winch control boxes' },
      { label: 'Stock Qty', value: '6 kits in Swakopmund' },
    ],
    highlights: [
      'Step clear of the line while controlling spool speed',
      'Weather-sealed for rain, river crossings, and coastal mist',
      'Fast install into most 12V winch solenoid boxes',
    ],
    installationNote: 'Quick workshop wiring available or plug-in DIY installation.',
    leadTime: 'Ready for dispatch',
    officialSourceLabel: 'Runva SA Official Reference',
  },
  {
    id: 'airmax-dual-compressor',
    sku: 'AM-YF6477R',
    stockRef: 'Stock List #216',
    name: 'Airmax Dual Portable 12V Compressor (170 LPM)',
    shortName: 'Airmax Dual Compressor',
    brand: 'Airmax',
    category: 'recovery-air',
    priceLabel: 'POA',
    stockQty: 2,
    stockStatus: 'in-stock',
    image: '/images/shop/products/airmax-dual-compressor.webp',
    imageAlt: 'Airmax dual-cylinder 170 LPM portable 12V air compressor kit in hard carry case',
    imageStyle: 'studio',
    summary: 'Twin-cylinder 170 LPM · 10.3 bar · Fast dune reinflation',
    description:
      'Heavy-duty dual-cylinder 12V compressor built to air up four 33-inch tyres in minutes after exiting Walvis Bay dunes, Langstrand, or Sandwich Harbour.',
    fitment: ['Universal', 'Toyota Land Cruiser 79', 'Toyota Hilux', 'Toyota Fortuner', 'Ford Ranger', 'Isuzu D-Max'],
    routes: ['Namib Dunes', 'Skeleton Coast', 'Kunene & Kaokoland', 'Kalahari'],
    specs: [
      { label: 'SKU', value: 'AM-YF6477R' },
      { label: 'Airflow', value: '170 LPM twin cylinder' },
      { label: 'Max Pressure', value: '10.3 Bar (150 PSI)' },
      { label: 'Duty Cycle', value: '100% continuous rating' },
      { label: 'Stock Qty', value: '2 units in Swakopmund' },
    ],
    highlights: [
      'Engineered for rapid post-dune reinflation',
      'Pairs with stocked 2/4-way Airmax pressure control kits',
      'Hard-mount engine bay or portable ammo-case use',
    ],
    installationNote: 'Ask about hard-wired engine-bay installation and air-chuck placement.',
    leadTime: 'Ready for dispatch',
    bestseller: true,
    officialSourceLabel: 'Airmax SA Reference',
  },
  ...EXTENDED_PRODUCTS,
  ...FULL_STOCK_PRODUCTS,
] as const;

export type SortOption = 'featured' | 'name-asc' | 'brand-asc' | 'availability';

export interface CatalogFilterState {
  category: FlagshipCategoryId;
  vehicle: string;
  route: string;
  brand?: string;
  inStockOnly: boolean;
  search: string;
  sort: SortOption;
}

export function getBrands(products: readonly FlagshipProduct[] = FLAGSHIP_PRODUCTS): string[] {
  return [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));
}

export function getVehicleModels(make: string): string[] {
  if (!make) return [];
  return VEHICLE_MATRIX.filter((v) => v.make === make).map((v) => v.model);
}

export function getVehicleYears(make: string, model: string): string[] {
  if (!make || !model) return [];
  return [...(VEHICLE_MATRIX.find((v) => v.make === make && v.model === model)?.years ?? [])];
}

export function getVehicleMakes(): string[] {
  return [...new Set(VEHICLE_MATRIX.map((v) => v.make))];
}

export function getCategoryCounts(): Record<FlagshipCategoryId, number> {
  const counts: Record<FlagshipCategoryId, number> = {
    all: FLAGSHIP_PRODUCTS.length,
    'power-solar': 0,
    'storage-drawers': 0,
    'bumpers-protection': 0,
    'recovery-air': 0,
    'camp-expedition': 0,
    'vehicle-electronics': 0,
  };
  for (const item of FLAGSHIP_PRODUCTS) {
    counts[item.category] += 1;
  }
  return counts;
}

export function matchesVehicle(product: FlagshipProduct, vehicleLabel: string): boolean {
  if (!vehicleLabel) return true;
  if (product.fitment.includes('Universal')) return true;
  const normalized = vehicleLabel.toLowerCase();
  return product.fitment.some((tag) => {
    const t = tag.toLowerCase();
    return t.includes(normalized) || normalized.includes(t);
  });
}

export function filterCatalog(
  products: readonly FlagshipProduct[],
  filters: CatalogFilterState,
): FlagshipProduct[] {
  const query = filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    if (filters.brand && product.brand !== filters.brand) {
      return false;
    }
    if (filters.inStockOnly && product.stockStatus === 'on-order') {
      return false;
    }
    if (filters.vehicle && !matchesVehicle(product, filters.vehicle)) {
      return false;
    }
    if (filters.route && !product.routes.includes(filters.route as RouteTag)) {
      return false;
    }
    if (query) {
      const haystack = [
        product.name,
        product.brand,
        product.sku,
        product.summary,
        product.description,
        ...product.fitment,
        ...product.routes,
        ...product.specs.map((s) => `${s.label} ${s.value}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  return sortCatalog(filtered, filters.sort);
}

export function sortCatalog(
  products: readonly FlagshipProduct[],
  sort: SortOption,
): FlagshipProduct[] {
  const copy = [...products];
  switch (sort) {
    case 'name-asc':
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case 'brand-asc':
      return copy.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
    case 'availability':
      return copy.sort((a, b) => b.stockQty - a.stockQty || a.name.localeCompare(b.name));
    case 'featured':
    default:
      return copy.sort(
        (a, b) =>
          Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
          Number(Boolean(b.bestseller)) - Number(Boolean(a.bestseller)) ||
          a.name.localeCompare(b.name),
      );
  }
}

export function getStockLabel(product: FlagshipProduct): string {
  if (product.stockStatus === 'low-stock') {
    return `${product.stockQty} left · Swakopmund`;
  }
  if (product.stockStatus === 'on-order') {
    return 'Available to order';
  }
  return `In stock (${product.stockQty}) · Swakopmund`;
}
