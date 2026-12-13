export interface ColorSwatch {
  id: string;
  name: string;
  hex: string;
  frameTint: string;
}

export interface BikeModel {
  id: string;
  index: string;
  category: string;
  titlePrefix: string;
  titleScript: string;
  fullName: string;
  price: number;
  rangeKm: number;
  weightKg: number;
  batteryWh: number;
  motorW: number;
  chargeHours: string;
  topSpeedKmh: number;
  description: string;
  highlights: string[];
  swatches: ColorSwatch[];
}

export interface UseCaseItem {
  id: string;
  index: string;
  label: string;
  title: string;
  summary: string;
  specs: { label: string; value: string }[];
}

export interface ServiceHub {
  id: string;
  name: string;
  address: string;
  statusLabel: string;
  rating: number;
  reviewCount: number;
  etaLabel: string;
  portsAvailable: number;
  portsTotal: number;
  avgWaitMinutes: number;
  sessionsCount: number;
  totalRidersLabel: string;
  mapX: number;
  mapY: number;
  routePath: string;
}

export interface RidingMode {
  id: 'eco' | 'mixed' | 'full';
  label: string;
  rangeKm: number;
  subtitle: string;
  conditions: string;
  barPercent: number;
}

export interface RiderStory {
  id: string;
  name: string;
  role: string;
  city: string;
  rating: number;
  quote: string;
  bikeUsed: string;
  imageVariant: 'portrait1' | 'portrait2' | 'weather';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_EDITIONS = [
  {
    id: '01',
    label: '01 FourWays',
    headlineTop: 'Real urban life,',
    headlineBottom: 'reduced to four',
    headlineEnd: 'ways®',
    scriptWord: 'Ride',
    subcopy:
      'Choose the right electric bike for your daily route, storage, weather and load — then configure it your way.',
    linkedModelId: 'daily-rider',
  },
  {
    id: '02',
    label: '02',
    headlineTop: 'Quiet carbon belt,',
    headlineBottom: 'built for city',
    headlineEnd: 'routes®',
    scriptWord: 'Flow',
    subcopy:
      'Zero chain grease, sealed internal electronics, and 120 km of real range tuned for stop-and-go city avenues.',
    linkedModelId: 'urban-cargo',
  },
  {
    id: '03',
    label: '03',
    headlineTop: 'Forty-eight hour',
    headlineBottom: 'hub support,',
    headlineEnd: 'always®',
    scriptWord: 'Care',
    subcopy:
      'Every frame ships backed by certified city service hubs, instant diagnostics, and mobile doorstep repair.',
    linkedModelId: 'fold-compact',
  },
] as const;

export const BIKE_SWATCHES: ColorSwatch[] = [
  { id: 'obsidian', name: 'Obsidian Matte', hex: '#141416', frameTint: 'brightness-95 contrast-105' },
  { id: 'chalk', name: 'Chalk White', hex: '#F3F3EE', frameTint: 'brightness-110 contrast-95' },
  { id: 'titanium', name: 'Brushed Titanium', hex: '#C2C4BE', frameTint: 'brightness-105 saturate-50' },
  { id: 'sand', name: 'Warm Clay', hex: '#C7B299', frameTint: 'sepia-[.15] brightness-100' },
];

export const BIKE_MODELS: BikeModel[] = [
  {
    id: 'daily-rider',
    index: '01',
    category: 'CITY',
    titlePrefix: 'Daily',
    titleScript: 'Rider',
    fullName: 'Daily Rider',
    price: 2550,
    rangeKm: 120,
    weightKg: 16.8,
    batteryWh: 540,
    motorW: 250,
    chargeHours: '3.2 h',
    topSpeedKmh: 25,
    description:
      'Engineered for the commute. Effortless in traffic, easy to carry upstairs, confident in any weather.',
    highlights: [
      'Gates CDX carbon belt drive (30,000 km rated)',
      'Concealed removable 540 Wh downtube battery',
      'Integrated 80-lux stem headlight & brake halo',
      'Hydraulic flat-mount disc brakes',
    ],
    swatches: BIKE_SWATCHES,
  },
  {
    id: 'urban-cargo',
    index: '02',
    category: 'UTILITY',
    titlePrefix: 'Urban',
    titleScript: 'Cargo',
    fullName: 'Urban Cargo',
    price: 2890,
    rangeKm: 145,
    weightKg: 19.4,
    batteryWh: 720,
    motorW: 350,
    chargeHours: '3.8 h',
    topSpeedKmh: 25,
    description:
      'Modular rear and front MIK carrier rails built to haul camera cases, studio gear, and weekly groceries effortlessly.',
    highlights: [
      'Dual-rack 45 kg certified payload rating',
      'High-torque 65 Nm rear hub for loaded starts',
      '65W USB-C power tap on the cockpit stem',
      'Double-leg architectural center kickstand',
    ],
    swatches: BIKE_SWATCHES,
  },
  {
    id: 'all-road-cross',
    index: '03',
    category: 'ALL-ROAD',
    titlePrefix: 'All-Road',
    titleScript: 'Cross',
    fullName: 'All-Road Cross',
    price: 2740,
    rangeKm: 110,
    weightKg: 17.5,
    batteryWh: 540,
    motorW: 350,
    chargeHours: '3.2 h',
    topSpeedKmh: 25,
    description:
      'Wider 47 mm puncture-armored tires and responsive torque mapping for cobblestones, gravel paths, and wet tracks.',
    highlights: [
      '47 mm Schwalbe gravel-commute tubeless tires',
      'Forged hydroformed fork with vibration damping',
      'All-weather sintered ceramic brake pads',
      'Internal GPS & motion tamper alert module',
    ],
    swatches: BIKE_SWATCHES,
  },
  {
    id: 'fold-compact',
    index: '04',
    category: 'COMPACT',
    titlePrefix: 'Fold',
    titleScript: 'Compact',
    fullName: 'Fold Compact',
    price: 2350,
    rangeKm: 95,
    weightKg: 14.9,
    batteryWh: 420,
    motorW: 250,
    chargeHours: '2.5 h',
    topSpeedKmh: 25,
    description:
      'Folds flat in twelve seconds for regional trains, studio elevators, and compact apartment hallways.',
    highlights: [
      '14.9 kg featherweight alloy chassis',
      '12-second magnetic latch folding hinge',
      'Seatpost-integrated 420 Wh quick-lock pack',
      'Tucks cleanly under standard studio desks',
    ],
    swatches: BIKE_SWATCHES,
  },
];

export const USE_CASES: UseCaseItem[] = [
  {
    id: 'weather',
    index: '01',
    label: 'Rain & Cold',
    title: 'Ready for rain, wind and cold mornings',
    summary:
      'Reliable performance when the weather turns. Practical details that keep you riding through wet streets, strong wind and colder months — without overcomplicating the bike.',
    specs: [
      { label: 'Ingress rating', value: 'IPX6 sealed' },
      { label: 'Drivetrain', value: 'Grease-free belt' },
      { label: 'Cold cell guard', value: '-10 °C rated' },
    ],
  },
  {
    id: 'creator',
    index: '02',
    label: 'Creator Rig',
    title: 'Built for the daily commuter & content creator',
    summary:
      'Mount gimbals, camera backpacks, or audio packs onto damped MIK rails while charging devices directly from the 65W USB-C stem port during location hops.',
    specs: [
      { label: 'Cockpit power', value: '65 W USB-C PD' },
      { label: 'Motor acoustics', value: '38 dB silent' },
      { label: 'Payload mount', value: '45 kg MIK rail' },
    ],
  },
  {
    id: 'night',
    index: '03',
    label: 'Night Visibility',
    title: 'Crisp street illumination before sunrise',
    summary:
      'An integrated 80-lux cut-off lens illuminates potholes without blinding oncoming traffic, paired with deceleration-sensing brake light strips.',
    specs: [
      { label: 'Front beam', value: '80 lux optics' },
      { label: 'Rear visibility', value: '300 m halo' },
      { label: 'Standby reserve', value: '4 h safety light' },
    ],
  },
  {
    id: 'climbs',
    index: '04',
    label: 'Steep Climbs',
    title: 'Smooth torque sensing on 18% city grades',
    summary:
      'Dual-sided bottom bracket strain gauges read pedal pressure 1,000 times per second, delivering proportional lift without sudden lurches.',
    specs: [
      { label: 'Sample rate', value: '1,000 Hz' },
      { label: 'Peak torque', value: '65 Nm output' },
      { label: 'Max gradient', value: '18% climb' },
    ],
  },
];

export const SERVICE_HUBS: ServiceHub[] = [
  {
    id: 'west-side',
    name: 'West Side Hub',
    address: '8053 Zürich, Switzerland',
    statusLabel: 'Open 24/7',
    rating: 4.8,
    reviewCount: 492,
    etaLabel: '9 min · 4.2 mi',
    portsAvailable: 4,
    portsTotal: 6,
    avgWaitMinutes: 4,
    sessionsCount: 860,
    totalRidersLabel: '17.3k',
    mapX: 62,
    mapY: 42,
    routePath: 'M 22 68 Q 44 52 62 42',
  },
  {
    id: 'central-station',
    name: 'Central Station Hub',
    address: '8001 Zürich, Switzerland',
    statusLabel: 'Open 06:00–23:00',
    rating: 4.9,
    reviewCount: 618,
    etaLabel: '6 min · 1.8 mi',
    portsAvailable: 5,
    portsTotal: 6,
    avgWaitMinutes: 2,
    sessionsCount: 1120,
    totalRidersLabel: '24.1k',
    mapX: 42,
    mapY: 54,
    routePath: 'M 18 74 Q 30 62 42 54',
  },
  {
    id: 'seefeld',
    name: 'Seefeld Lakefront Hub',
    address: '8008 Zürich, Switzerland',
    statusLabel: 'Open 07:00–21:00',
    rating: 4.7,
    reviewCount: 314,
    etaLabel: '12 min · 5.4 mi',
    portsAvailable: 3,
    portsTotal: 6,
    avgWaitMinutes: 6,
    sessionsCount: 640,
    totalRidersLabel: '11.8k',
    mapX: 74,
    mapY: 66,
    routePath: 'M 24 72 Q 52 72 74 66',
  },
];

export const RIDING_MODES: RidingMode[] = [
  {
    id: 'eco',
    label: 'Eco assist',
    rangeKm: 120,
    subtitle: 'Maximum distance',
    conditions: 'Flat city loops, gentle cadence, 20°C',
    barPercent: 100,
  },
  {
    id: 'mixed',
    label: 'Mixed city',
    rangeKm: 88,
    subtitle: 'Mixed city',
    conditions: 'Varied terrain, higher assist, some wind',
    barPercent: 74,
  },
  {
    id: 'full',
    label: 'Full assist',
    rangeKm: 64,
    subtitle: 'Full boost',
    conditions: 'Steep climbs, loaded rack, cold mornings',
    barPercent: 54,
  },
];

export const RIDER_STORIES: RiderStory[] = [
  {
    id: 'story-1',
    name: 'Lukas Meyer',
    role: 'Architectural Photographer & Content Creator',
    city: 'Zürich',
    rating: 5,
    quote:
      'The bike looks great. It is a high-quality product with a clean finish. Carrying my tripod and camera sling across four shoots a day is effortless now.',
    bikeUsed: 'Daily Rider · Obsidian Matte',
    imageVariant: 'weather',
  },
  {
    id: 'story-2',
    name: 'Clara Hofstetter',
    role: 'Independent Video Director',
    city: 'Basel',
    rating: 5,
    quote:
      'Zero chain oil on wool trousers, and charging my monitor straight off the stem port between downtown locations saves me an hour every week.',
    bikeUsed: 'Urban Cargo · Brushed Titanium',
    imageVariant: 'portrait1',
  },
  {
    id: 'story-3',
    name: 'Nadia Lindqvist',
    role: 'Editorial Designer & Daily Commuter',
    city: 'Geneva',
    rating: 5,
    quote:
      'Quiet in pedestrian zones, rock solid on wet tram tracks, and light enough to carry up two flights of stairs when I get back to the studio.',
    bikeUsed: 'Fold Compact · Chalk White',
    imageVariant: 'portrait2',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-range',
    question: 'How far can I ride on a single charge?',
    answer:
      'Realistic mixed-city range is 88 km on Mixed City mode, up to 120 km in Eco Assist, and 64 km on Full Assist with steep climbs or cargo loads. Regenerative cadence mapping protects battery longevity.',
  },
  {
    id: 'faq-weight',
    question: 'How heavy is the Daily Rider?',
    answer:
      'The Daily Rider weighs 16.8 kg including its concealed 540 Wh battery pack, while the Fold Compact comes in at 14.9 kg — balanced at the bottom bracket so lifting onto stairs feels natural.',
  },
  {
    id: 'faq-battery',
    question: 'Is the battery removable for apartment charging?',
    answer:
      'Yes. Unlock the recessed downtube latch with your physical key or app NFC tap and slide the 2.4 kg battery pack out to charge at your desk in 3.2 hours.',
  },
  {
    id: 'faq-trial',
    question: 'Can I try the bike before choosing a configuration?',
    answer:
      'You can book a complimentary 45-minute test ride at any FourWays Hub using the booking form below, with all four frame geometries and swatch finishes on site.',
  },
  {
    id: 'faq-service',
    question: 'How does the 48-hour service turnaround work?',
    answer:
      'Every registered frame receives priority hub diagnostics and mobile van support. Standard wear items, firmware updates, and belt tension checks are turned around within 48 hours.',
  },
];
