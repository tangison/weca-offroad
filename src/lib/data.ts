// Weca Offroad Centre - Site Content Data Store
// Services, FAQs, gallery items, brands, business info, and hero slides.
// Live /shop catalog products live in src/lib/shop-catalog.ts.

export interface Service {
  id: string;
  name: string;
  description: string;
  startingPrice: string | null;
  duration: string;
  features: string[];
  image: string;
  /** Honest alt text describing what the image actually shows. */
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  vehicle: string;
  description: string;
  image: string;
  workDone: string[];
  date: string;
}

export interface Brand {
  name: string;
  logo: string;
  description: string;
  website?: string;
}

// Services
export const services: Service[] = [
  {
    id: '1',
    name: 'Rooftop Tent Installation',
    description: 'Professional installation of rooftop tents including roof rack mounting, wiring for accessories, and demonstration.',
    startingPrice: 'N$ 2,500',
    duration: '2-4 hours',
    features: ['Professional mounting', 'Wiring integration', 'Demonstration included', 'Warranty on installation', 'Safety inspection'],
    image: '/images/gallery/rooftent_with_sparewheel_01.webp',
    imageAlt: 'Customer Toyota Land Cruiser 70 Series overland build',
  },
  {
    id: '2',
    name: 'Suspension System Fitment',
    description: 'Complete suspension upgrades including shocks, springs, and lift kit installation with professional alignment.',
    startingPrice: 'N$ 4,500',
    duration: '4-6 hours',
    features: ['Full system install', 'Wheel alignment', 'Test drive included', 'Adjustment service', 'Parts warranty'],
    image: '/images/gallery/roofrack_70series_03.webp',
    imageAlt: 'Falcon shock absorber and coil spring ready for fitment',
  },
  {
    id: '3',
    name: 'Bumper Replacement',
    description: 'Front and rear bumper installation with winch mounting, light integration, and sensor calibration.',
    startingPrice: 'N$ 3,500',
    duration: '3-5 hours',
    features: ['Winch ready', 'Light integration', 'Sensor calibration', 'Paint matching available', 'Tow bar install'],
    image: '/images/gallery/awning_desert_01.webp',
    imageAlt: 'Toyota Hilux with steel front bumper and TRD accents',
  },
  {
    id: '4',
    name: 'Custom Canopy Building',
    description: 'Bespoke canopy solutions designed and built to your specifications for work or adventure.',
    startingPrice: 'On Request',
    duration: '1-3 weeks',
    features: ['Custom design', 'Material options', 'Interior fitout', 'Electrical integration', 'Paint matching'],
    image: '/images/gallery/rooftent_dual_awning.webp',
    imageAlt: 'Custom rear storage box fabricated for a Suzuki Jimny',
  },
  {
    id: '5',
    name: 'Vehicle Upgrades & Accessories',
    description: 'Installation of various accessories including lighting, snorkels, roof racks, and more.',
    startingPrice: 'N$ 1,500',
    duration: '1-4 hours',
    features: ['Wide range of accessories', 'Professional fitment', 'Electrical work', 'Testing included', 'Clean finish'],
    image: '/images/gallery/rooftent_with_awning_01.webp',
    imageAlt: 'Nissan Navara with bull bar and Hella LED light',
  },
  {
    id: '6',
    name: 'Repair Services',
    description: 'Diagnostic and repair services for 4x4 systems, suspension, and accessories.',
    startingPrice: 'N$ 850',
    duration: 'Varies',
    features: ['Diagnostics', 'OEM parts available', 'Expert technicians', 'Transparent pricing', 'Warranty on repairs'],
    image: '/images/gallery/rooftent_desert_04.webp',
    imageAlt: 'Customer Toyota Hilux parked outside the Weca workshop',
  },
  {
    id: '7',
    name: 'Tyre Fitting & Balancing',
    description: 'Professional tyre fitting, balancing, and alignment for all 4x4 vehicles.',
    startingPrice: 'N$ 1,200',
    duration: '1-2 hours',
    features: ['All tyre types', 'Computer balancing', 'Alignment check', 'Pressure monitoring', 'Disposal included'],
    image: '/images/gallery/awning_patrol.webp',
    imageAlt: 'Maxxis Razr MT tyres stacked and ready for fitment',
  },
  {
    id: '8',
    name: 'Custom Vehicle Builds',
    description: 'Complete vehicle builds from ground up. Turn your 4x4 into the ultimate adventure machine.',
    startingPrice: 'On Request',
    duration: '2-8 weeks',
    features: ['Full customization', 'Project management', 'Quality parts', 'Unique builds', 'Documentation'],
    image: '/images/gallery/rooftent_desert_02.webp',
    imageAlt: 'Customer Jeep Wrangler custom build with front bumper and beadlock wheels',
  },
];

// FAQ entries shown on the Services page accordion AND rendered as
// FAQPage JSON-LD structured data for SEO. If you change the questions
// here, both the UI and the schema update automatically.
export const faqs: { question: string; answer: string }[] = [
  {
    question: 'How long does a typical suspension installation take?',
    answer:
      'A complete suspension system installation typically takes 4 to 6 hours. More complex setups with custom lift kits, replacement bushes, or additional fabrication may require a full day. We will give you a realistic timeframe when we quote.',
  },
  {
    question: 'Do you offer warranties on your installations?',
    answer:
      'Yes. All our installations come with a workmanship warranty. Most products we supply also carry the manufacturer warranty. We will tell you exactly what is covered before we start the job.',
  },
  {
    question: 'Can I bring my own parts for installation?',
    answer:
      'We prefer to supply the parts ourselves so we can verify quality, fit, and warranty coverage. If you already have parts, we can discuss it on a case-by-case basis. Customer-supplied parts are not covered by our workmanship warranty if the part itself fails.',
  },
  {
    question: 'Do I need to book an appointment?',
    answer:
      'Walk-ins are welcome for basic enquiries, but installations and fitments must be booked in advance so we can allocate a bay and a technician. WhatsApp us on +264 85 269 1942 to book a slot.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept cash, bank transfers (EFT), and major credit and debit cards. For larger custom builds, we agree a staged payment schedule in writing before work begins.',
  },
  {
    question: 'Do you work on all vehicle types?',
    answer:
      'We specialise in 4x4 and double-cab vehicles including Toyota Hilux and Land Cruiser, Ford Ranger, Nissan Navara and Patrol, Isuzu D-Max, Land Rover Defender, Jeep, and VW Amarok. If you are not sure, just ask.',
  },
];


// Gallery Items - POPULATED WITH 47+ REAL ASSETS
export const galleryItems: GalleryItem[] = [
  // BUMPERS
  { id: 'g01', title: 'Toyota Hilux with Steel Front Bumper and TRD Accents', category: 'bumpers', vehicle: 'Toyota Hilux', description: 'Grey Toyota Hilux fitted with a black steel front bumper, red TRD accents, and off-road tyres, photographed outside a commercial building in Swakopmund Industrial.', image: '/images/gallery/awning_desert_01.webp', workDone: ['Steel Front Bumper', 'TRD Accents', 'Off-Road Tyres'], date: '2024-03-10' },
  { id: 'g03', title: 'Toyota Hilux Bull Bar Outside Weca Workshop', category: 'bumpers', vehicle: 'Toyota Hilux', description: 'White Toyota Hilux fitted with a large black bull bar and off-road tyres, parked outside the Weca Offroad Centre workshop in Swakopmund Industrial.', image: '/images/gallery/rooftent_desert_04.webp', workDone: ['Bull Bar Install', 'Off-Road Tyres'], date: '2024-02-20' },
  { id: 'g08', title: 'Jeep Wrangler Bull Bar with Winch and Recovery Hooks', category: 'bumpers', vehicle: 'Jeep Wrangler', description: 'Tan Jeep Wrangler fitted with a black bull bar, integrated winch with red control knob, and two red recovery hooks. Photographed outside the workshop with a Teraflex Suspensions windshield visor.', image: '/images/gallery/workshop_sign_01.webp', workDone: ['Bull Bar', 'Winch', 'Recovery Hooks'], date: '2024-04-20' },
  { id: 'g24', title: 'Toyota Hilux with Aftermarket Bull Bar', category: 'bumpers', vehicle: 'Toyota Hilux', description: 'White Toyota Hilux pickup truck fitted with a black aftermarket bull bar, photographed in an outdoor commercial lot.', image: '/images/gallery/shop_sign_orange.webp', workDone: ['Bull Bar Install'], date: '2024-07-01' },
  { id: 'g27', title: 'Nissan Navara Bull Bar with Hella LED Light', category: 'bumpers', vehicle: 'Nissan Navara', description: 'Grey Nissan Navara pickup truck fitted with a large black aftermarket bull bar and integrated Hella LED light, photographed outside the Weca workshop.', image: '/images/gallery/rooftent_with_awning_01.webp', workDone: ['Bull Bar', 'Hella LED Light'], date: '2024-07-15' },
  // FULL-BUILD
  { id: 'g05', title: 'Jeep Wrangler Rubicon on Sand', category: 'full-build', vehicle: 'Jeep Wrangler Rubicon', description: 'Grey Jeep Wrangler Rubicon photographed on a sandy dirt mound during off-road testing outside the workshop.', image: '/images/gallery/rooftent_safari_03.webp', workDone: ['Off-Road Testing'], date: '2024-04-05' },
  { id: 'g09', title: 'Lime Green Jeep Wrangler Sahara on Bighorn Tyres', category: 'full-build', vehicle: 'Jeep Wrangler Sahara', description: 'Lime green Jeep Wrangler Sahara with a black hardtop, fitted with Bighorn off-road tyres. Photographed outside the Weca workshop on brick paving.', image: '/images/gallery/roofrack_70series_01.webp', workDone: ['Off-Road Tyres', 'Custom Colour'], date: '2024-04-25' },
  { id: 'g10', title: 'White Jeep Wrangler with Red Beadlock Wheels', category: 'full-build', vehicle: 'Jeep Wrangler Unlimited', description: 'White Jeep Wrangler Unlimited with black hood, fender flares, and front bumper, fitted with red beadlock wheels. Photographed at the Weca workshop.', image: '/images/gallery/rooftent_desert_02.webp', workDone: ['Front Bumper', 'Beadlock Wheels', 'Fender Flares'], date: '2024-05-01' },
  { id: 'g11', title: 'Toyota Land Cruiser 79 Series Pickup Build', category: 'full-build', vehicle: 'Toyota Land Cruiser 79 Series', description: 'White Toyota Land Cruiser 79 Series pickup truck fitted with a black bull bar, photographed outside the Weca Adventure Centre workshop.', image: '/images/gallery/roofrack_70series_04.webp', workDone: ['Bull Bar Install', 'Workshop Build'], date: '2024-05-05' },
  { id: 'g12', title: 'SACCS Race Truck #363 in Desert Sunset', category: 'full-build', vehicle: 'Race Truck', description: 'Red and white SACCS race truck #363, driven by Elsabe Verho and Schalk Burger, sponsored by Prince Xtreme, Total Quartz, Pirelli, and Clipsa. Photographed in the Namib desert at sunset.', image: '/images/gallery/rooftent_desert_05.webp', workDone: ['Race Build', 'Desert Testing'], date: '2024-05-05' },
  { id: 'g13', title: 'Nitto Trail Grappler Tyre Close-Up', category: 'full-build', vehicle: 'Showcase', description: 'Close-up of a Nitto Trail Grappler off-road tyre (LT285/70R17) showing the aggressive blocky tread pattern and sidewall branding. One of the tyre brands we carry and recommend.', image: '/images/gallery/awning_extended_02.webp', workDone: ['Tyre Supply'], date: '2024-05-10' },
  { id: 'g14', title: 'Maxxis Razr MT Tyre Stack', category: 'full-build', vehicle: 'Showcase', description: 'A stack of four new Maxxis Razr MT mud-terrain tyres (LT285/75R16) in the Weca workshop, ready for fitment to customer vehicles.', image: '/images/gallery/awning_patrol.webp', workDone: ['Tyre Supply', 'Fitment Ready'], date: '2024-05-10' },
  { id: 'g17', title: 'Bighorn Off-Road Tyre on Red Rim', category: 'full-build', vehicle: 'Showcase', description: 'Close-up of a Bighorn off-road tyre (425/85) with deep treads mounted on a red rim, with a Goodyear strap visible. Photographed in the Weca workshop.', image: '/images/gallery/roofrack_70series_02.webp', workDone: ['Tyre Supply', 'Wheel Fitment'], date: '2024-05-25' },
  { id: 'g18', title: 'Maroon Jeep Wrangler Rubicon at Wash Bay', category: 'full-build', vehicle: 'Jeep Wrangler Rubicon', description: 'Maroon Jeep Wrangler Rubicon with BFGoodrich tyres and MOPAR side step, freshly washed under a green-roofed shelter. Photographed outside the Weca workshop.', image: '/images/gallery/rooftent_safari_01.webp', workDone: ['Vehicle Wash', 'Customer Vehicle'], date: '2024-06-01' },
  { id: 'g21', title: 'Black Jeep Wrangler with Snorkel and Recovery Gear', category: 'full-build', vehicle: 'Jeep Wrangler', description: 'Matte black Jeep Wrangler with red-rimmed beadlock wheels, snorkel, front bull bar with red D-shackles, and Opposite Lock decals, parked outside the Weca workshop.', image: '/images/gallery/rooftent_dual_01.webp', workDone: ['Bull Bar', 'Snorkel', 'Recovery Shackles', 'Beadlock Wheels'], date: '2024-06-15' },
  { id: 'g22', title: 'Toyota FJ Cruiser on Sand Track', category: 'full-build', vehicle: 'Toyota FJ Cruiser', description: 'Beige and black Toyota FJ Cruiser with ARB 4x4 accessories and a Monster front bumper, photographed on a sandy desert track during off-road testing.', image: '/images/gallery/awning_extended_01.webp', workDone: ['ARB Accessories', 'Off-Road Testing'], date: '2024-06-20' },
  { id: 'g25', title: 'Silver Jeep Wrangler Soft Top For Sale', category: 'full-build', vehicle: 'Jeep Wrangler', description: 'Silver Jeep Wrangler soft top with aftermarket wheels, displayed for sale at N$129,999. Photographed at the Weca workshop with a For Sale sign in the windshield.', image: '/images/gallery/rooftent_desert_03.webp', workDone: ['Vehicle Sales', 'Aftermarket Wheels'], date: '2024-07-05' },
  { id: 'g29', title: 'Jeep Wrangler Desert Run', category: 'full-build', vehicle: 'Jeep Wrangler', description: 'White Jeep Wrangler alongside other modified Jeeps during a desert trail run, photographed on sandy terrain.', image: '/images/gallery/entrance_sign.webp', workDone: ['Off-Road Event', 'Customer Vehicles'], date: '2024-07-20' },
  { id: 'g30', title: 'Jeep Wrangler with Maxxis and Ironman 4x4 Accessories', category: 'full-build', vehicle: 'Jeep Wrangler', description: 'Matte grey Jeep Wrangler with a blue hood, fitted with Maxxis tyres, Ironman 4x4 accessories, and a Rhino-Rack roof rack. Photographed outside a commercial building near the workshop.', image: '/images/gallery/brand_sign_metal.webp', workDone: ['Maxxis Tyres', 'Ironman 4x4 Accessories', 'Roof Rack'], date: '2024-07-25' },
  // SUSPENSION
  { id: 'g02', title: 'Falcon Shock Absorber and Black Coil Spring', category: 'suspension', vehicle: '4x4', description: 'Close-up of a Falcon branded silver shock absorber paired with a black coil spring, photographed in the Weca workshop. Falcon is one of our carried suspension brands.', image: '/images/gallery/roofrack_70series_03.webp', workDone: ['Falcon Shock', 'Coil Spring'], date: '2024-02-15' },
  { id: 'g07', title: 'Red Anodised Coil Spacers for Ford Ranger and Toyota Hilux', category: 'suspension', vehicle: 'Ford Ranger / Toyota Hilux', description: 'Stacks of red anodised aluminium coil spacers for Ford Ranger and Toyota Hilux suspension lifts, displayed in the Weca workshop.', image: '/images/gallery/rooftent_with_awning_03.webp', workDone: ['Coil Spacers', 'Suspension Lift'], date: '2024-04-15' },
  { id: 'g16', title: 'Dobinsons 4WD Shock Absorber and Yellow Coil Spring', category: 'suspension', vehicle: '4x4', description: 'Dobinsons 4WD Suspension shock absorber paired with a matching yellow coil spring, installed on a customer vehicle. Dobinsons is one of our carried suspension brands.', image: '/images/gallery/awning_desert_02.webp', workDone: ['Dobinsons Shock', 'Coil Spring'], date: '2024-05-20' },
  // RECOVERY
  { id: 'g06', title: 'Air Compressor Installation in Vehicle', category: 'recovery', vehicle: '4x4', description: 'Black air compressor unit mounted on a custom metal bracket inside a customer vehicle, wired to the electrical system with a clear hose for tyre inflation.', image: '/images/gallery/rooftent_safari_06.webp', workDone: ['Air Compressor', 'Custom Bracket', 'Wiring'], date: '2024-04-10' },
  { id: 'g19', title: 'Ford Front Grille Display Stand', category: 'recovery', vehicle: 'Showcase', description: 'Display of six automotive front grilles, primarily for Ford trucks, arranged on a metal rack inside the Weca workshop parts area.', image: '/images/gallery/roofrack_offroad_01.webp', workDone: ['Parts Display', 'Ford Grilles'], date: '2024-06-05' },
  { id: 'g20', title: 'Runva EWX 9500S2 Winch on Display Stand', category: 'recovery', vehicle: '4x4', description: 'Runva EWX 9500S2 electric winch mounted on a red display stand in the Weca workshop, ready for fitment to a customer vehicle. Runva is one of our carried winch brands.', image: '/images/gallery/rooftent_desert_06.webp', workDone: ['Runva Winch', 'Display Stand'], date: '2024-06-10' },
  // CANOPY
  { id: 'g04', title: 'Suzuki Jimny Custom Rear Storage Box', category: 'canopy', vehicle: 'Suzuki Jimny', description: 'Custom-built grey carpeted storage box fitted in the rear cargo area of a silver Suzuki Jimny, fabricated in the Weca workshop.', image: '/images/gallery/rooftent_dual_awning.webp', workDone: ['Custom Storage Box', 'Carpet Fitout'], date: '2024-04-01' },
  { id: 'g15', title: 'Interior Storage Console Between Front Seats', category: 'canopy', vehicle: '4x4', description: 'Black plastic storage console or cooler unit mounted between the front seats of a customer vehicle, with light grey fabric seats and red seatbelt buckles visible.', image: '/images/gallery/awning_extended_03.webp', workDone: ['Storage Console', 'Interior Fitout'], date: '2024-05-15' },
  { id: 'g23', title: 'Diamond-Plate Side Step Detail', category: 'canopy', vehicle: '4x4', description: 'Close-up of a metallic diamond-plate side step or running board fitted to a custom black bracket, photographed in the Weca workshop.', image: '/images/gallery/rooftent_with_awning_04.webp', workDone: ['Side Step', 'Custom Bracket'], date: '2024-06-25' },
  { id: 'g26', title: 'WECA Branded Storage Bracket', category: 'canopy', vehicle: '4x4', description: 'Black metal storage bracket branded with the WECA logo, custom fabricated and installed in a customer vehicle.', image: '/images/gallery/rooftent_with_sparewheel_02.webp', workDone: ['Custom Bracket', 'Branding'], date: '2024-07-10' },
  // BRANDING
  { id: 'g31', title: 'M and Z Motor Show Promotional Graphic', category: 'branding', vehicle: 'Event', description: 'Weca Offroad Centre promotional graphic for the M and Z Motor Show, organised by the Metje and Ziegler Group. Features a Jeep Wrangler and showcases our Opposite Lock and Tough Dog 4x4 accessory partnerships.', image: '/images/gallery/workshop_interior_01.webp', workDone: ['Event Promotion', 'Brand Partnership'], date: '2024-08-01' },
  { id: 'g32', title: 'Customer Toyota Pickup at Workshop', category: 'branding', vehicle: 'Toyota Pickup', description: 'Rear view of a white Toyota 4WD pickup truck, photographed in the outdoor paved area outside the Weca workshop.', image: '/images/gallery/workshop_interior_02.webp', workDone: ['Customer Vehicle'], date: '2024-08-05' },
  { id: 'g33', title: 'Weca Offroad Centre Quality Tyres Mud Splash Promo', category: 'branding', vehicle: 'Showcase', description: 'Weca Offroad Centre promotional image featuring a muddy off-road tyre splashing through thick mud, with the Weca logo and Quality Tyres tagline. This is the cover photo from our live Google Maps listing.', image: '/images/gallery/gmaps/weca-gmaps-cover.webp', workDone: ['Brand Marketing', 'Google Maps Cover Photo'], date: '2024-08-07' },
];

// Gallery Categories
export const galleryCategories = [
  { id: 'all', name: 'All Projects' },
  { id: 'full-build', name: 'Full Builds' },
  { id: 'suspension', name: 'Suspension' },
  { id: 'bumpers', name: 'Bumpers' },
  { id: 'recovery', name: 'Recovery' },
  { id: 'canopy', name: 'Canopy & Storage' },
  { id: 'branding', name: 'Shop & Branding' },
];

// Brands
export const brands: Brand[] = [
  // Confirmed real brand list per client (Shalyn), 2026-08-06.
  // Removed: Front Runner, ARB, BF Goodrich, Rhinoman - not carried.
  // All logos sourced from each brand's own official site (never
  // third-party aggregators), in small batches to avoid timeouts.
  // Logos are display-only (non-clickable) in the carousel per client
  // instruction - the `website` field is kept for reference only and is
  // NOT rendered as a link.
  //
  // Pending (confirmed by client but logo not yet sourced):
  //  - DAG: no independent official site found; distributed by 4x4
  //    Wholesalers Africa. Client to provide logo directly.
  //  - 'Gerbers': client mentioned but name unconfirmed - DO NOT add
  //    until Tangi confirms the exact brand name.
  //  - Tyre brands: client said 'different tyre brands and rims' but did
  //    not name which - DO NOT add until client provides specific names.
  { name: 'Wildog', logo: '/brands/wildog.webp', description: 'Bumpers and protection', website: 'https://wildog.co.za/' },
  { name: 'Dometic', logo: '/brands/dometic.svg', description: 'Camping equipment', website: 'https://dometic.com/' },
  { name: 'Tentco', logo: '/brands/tentco.webp', description: 'Premium rooftop tents', website: 'https://tentco.co.za/' },
  { name: 'Tough Dog', logo: '/brands/tough-dog.webp', description: 'Suspension systems', website: 'https://toughdog.com.au/' },
  { name: 'EcoFlow', logo: '/brands/ecoflow.svg', description: 'Portable power', website: 'https://ecoflow.com/' },
  { name: 'WARN', logo: '/brands/warn.svg', description: 'Winches and recovery gear', website: 'https://www.warn.com/' },
  { name: 'Howling Moon', logo: '/brands/howling-moon.webp', description: 'Rooftop tents and awnings', website: 'https://www.howlingmoon.co.za/' },
  { name: 'Fox', logo: '/brands/fox.svg', description: 'Performance suspension', website: 'https://ridefox.com/' },
  { name: 'Runva', logo: '/brands/runva.svg', description: 'Electric winches', website: 'https://www.runva.com/' },
  { name: 'GOBI X', logo: '/brands/gobi-x.webp', description: 'Front bumpers and protection', website: 'https://www.gobi-x.co.za/' },
  { name: 'Ratel', logo: '/brands/ratel.webp', description: 'Bos bumpers and protection', website: 'https://bosbumper.co.za/' },
  { name: 'Moremi', logo: '/brands/moremi.webp', description: 'Custom campers and trailers', website: 'https://www.moremitrailers.co.za/' },
  { name: 'DeGraaf Exhausts', logo: '/brands/degraaf.webp', description: 'Performance exhaust systems', website: 'https://degraaf.co.za/' },
  { name: 'Fredlin Hoists', logo: '/brands/fredlin.webp', description: 'Rooftop tent hoists', website: 'https://fredlin.co.za/' },
  { name: 'EFS', logo: '/brands/efs.webp', description: '4x4 suspension and accessories', website: 'https://efs4wd.com.au/' },
  { name: 'Tougher', logo: '/brands/tougher.webp', description: 'Seat covers and accessories', website: 'https://tougher.co.za/' },
  { name: 'Beesdam', logo: '/brands/beesdam.webp', description: 'Premium seat covers', website: 'https://beesdam.co.za/' },
  { name: 'Escape Gear', logo: '/brands/escape-gear.webp', description: 'Vehicle seat covers and protection', website: 'https://escapegear.com/' },
  { name: 'AluBlack', logo: '/brands/alublack.webp', description: 'Flatbed trays and canopies', website: 'https://alublack.com/' },
  { name: 'Rockford', logo: '/brands/rockford.svg', description: 'Premium audio systems', website: 'https://rockfordfosgate.com/' },
];

// Business Information - Complete with all contact details
export const businessInfo = {
  name: 'Weca Offroad Centre',
  tagline: "The only 4x4 shop in Swakopmund with EVERYTHING you need",
  description: 'Your trusted partner for 4x4 accessories, fitment, and offroad equipment in Namibia.',
  owner: 'Werner Schaap',
  founded: '2015',
  address: 'Eliaser Tuhadeleni Erf 4802',
  addressFull: 'Eliaser Tuhadeleni Erf 4802, Swakopmund Industrial, 13001, Namibia',
  addressStreet: 'CNR Eberston and Nelson Mandela Street',
  city: 'Swakopmund',
  region: 'Erongo',
  country: 'Namibia',
  postalCode: '13001',
  phone: ['+264 85 269 1942'],
  phoneLandline: ['+264 64 462 725', '+264 64 462 840'],
  email: 'info@wecaoffroad.com',
  whatsapp: '+264 85 269 1942',
  hours: {
    weekdays: '08:00 - 17:00',
    saturday: '08:00 - 12:00',
    sunday: 'Closed',
  },
  social: {
    facebook: 'https://www.facebook.com/100064362595359/',
    instagram: 'https://www.instagram.com/wecaoffroadcentre/',
    tiktok: 'https://www.tiktok.com/@wecaoffroadcentre',
  },
  maps: {
    placeId: 'ChIJoa5Ba9xYdhwRzBnhVLf64Pc',
    googleMapsLink: 'https://www.google.com/maps/place/?q=place_id:ChIJoa5Ba9xYdhwRzBnhVLf64Pc',
    directionsLink: 'https://www.google.com/maps/dir/?api=1&destination=-22.6712912,14.5492686&destination_place_id=ChIJoa5Ba9xYdhwRzBnhVLf64Pc',
    embedUrl: 'https://maps.google.com/maps?q=Weca+Offroad+Centre+Swakopmund&z=17&output=embed',
    reviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJoa5Ba9xYdhwRzBnhVLf64Pc',
    coordinates: {
      lat: -22.6712912,
      lng: 14.5492686,
    },
    plusCode: '8GHX+FP Swakopmund, Namibia',
  },
  websites: {
    primary: 'https://weca.co.za',
    secondary: 'https://weca4x4.co.za',
  },
};

// Hero Slides - REAL ASSETS, HONEST ALTS (audit 2026-09-12).
// Every slide now shows exactly what its alt text says. The previous set
// reused gallery photos with aspirational labels that did not match the
// pixels: a motor-show booth as "Professional Fitment Centre", a B&W
// engine bay as "Swakopmund Industrial Premises", a showroom interior as
// "Namib Desert Exploration", and a lime Jeep with a FOR SALE sign at a
// DoorTEC garage-doors business as "Custom Storage Solutions".
// Sources (all verified against the actual photos):
//   slide-1.webp - white Toyota Hilux in front of the WECA OFF-ROAD
//                  CENTRE building (2400x1333)
//   slide-2.webp - the shop's showroom interior (2400x1792)
//   entrance_sign.webp - customer Jeeps on a desert trail run (1080x810)
//   awning_extended_01.webp - Toyota FJ Cruiser on a sandy track (1080x618)
//   rooftent_safari_02.webp - customer Jeep Wrangler build (1440x1080)
export const heroSlides = [
  { src: '/images/hero/slide-1.webp', alt: 'Weca Offroad Centre premises in Swakopmund Industrial with a customer Toyota Hilux' },
  { src: '/images/hero/slide-2.webp', alt: 'Weca Offroad Centre showroom interior with tyres and accessories' },
  { src: '/images/gallery/entrance_sign.webp', alt: 'Customer Jeeps on a desert trail run' },
  { src: '/images/gallery/awning_extended_01.webp', alt: 'Toyota FJ Cruiser on a sandy desert track' },
  { src: '/images/gallery/rooftent_safari_02.webp', alt: 'Customer Jeep Wrangler build at Weca Offroad Centre' },
];
