export const CONCERT_IMAGES = {
  heroStage: '/src/assets/images/hero_concert_stage_1797026924133.jpg',
  heroArtist: '/src/assets/images/rico_blanco_hero.png',
  stageSmokeCrimson: '/src/assets/images/stage_smoke_crimson_1797027747839.jpg',
  artistMicGuitar: '/src/assets/images/artist_mic_guitar_1797027748211.jpg',
  artistPortrait: '/src/assets/images/rico_blanco_portrait.jpg',
  mainPerformance: '/src/assets/images/rico_blanco_live_performance.jpg',
  aboutCrowd: '/src/assets/images/about_live_crowd_1797026924293.jpg',
  experienceRig: '/src/assets/images/experience_stage_rig_1797026924704.jpg',
  merchKeepsake: '/src/assets/images/merch_keepsake_box_1797026924567.jpg',
  merchWristbandLanyard: '/src/assets/images/merch_lanyard_wristband_1797026925922.jpg',
  finaleCrowd: '/src/assets/images/finale_arena_crowd_1797027750030.jpg',
  organizerPortrait: '/src/assets/images/organizer_nathaniel.png',
} as const;

export interface EventDetailItem {
  id: string;
  label: string;
  value: string;
  note: string;
}

export const EVENT_DETAILS: EventDetailItem[] = [
  {
    id: 'event',
    label: 'Proposed Event',
    value: 'Rico Blanco Live in Cebu',
    note: 'One-night vintage rock concert',
  },
  {
    id: 'venue',
    label: 'Proposed Venue',
    value: 'SM Seaside Cebu Arena',
    note: 'South Road Properties, Cebu City',
  },
  {
    id: 'date',
    label: 'Event Date',
    value: 'Coming Soon (TBA)',
    note: 'Schedule subject to confirmation',
  },
  {
    id: 'audience',
    label: 'Target Attendance',
    value: '10,000 Guests',
    note: 'Proposed floor & bowl seating',
  },
  {
    id: 'organizer',
    label: 'Organizer & Planner',
    value: 'Golden Stage Events',
    note: 'Event Planner: Nathaniel',
  },
  {
    id: 'stay',
    label: 'Proposed Artist Stay',
    value: 'NUSTAR Hotel Cebu',
    note: 'SRP coastal corridor',
  },
];

export interface ExperienceChapter {
  id: string;
  index: string;
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
}

export const EXPERIENCE_CHAPTERS: ExperienceChapter[] = [
  {
    id: 'stage-led',
    index: '01',
    title: 'Monumental Stage & Panoramic LED',
    kicker: 'Arena Architecture',
    description:
      'A sweeping 24-meter concert deck framed by towering high-contrast IMAG and visual backdrop screens. Designed so every song carries cinema-scale visual storytelling across all tiers.',
    highlights: [
      'Multi-tiered central performance stage',
      'Ultra-wide synchronized LED visual canvas',
      'Unobstructed sightlines from floor pit to upper bowl',
    ],
    image: CONCERT_IMAGES.experienceRig,
    alt: 'Wide concert arena stage with panoramic LED screens and towering audio arrays',
  },
  {
    id: 'sound-light',
    index: '02',
    title: 'Touring Acoustics & Crimson Light',
    kicker: 'Sonic & Atmospheric Craft',
    description:
      'Delay-aligned line arrays deliver crystalline vocal warmth and full-band low-end punch, underscored by warm tungsten blinders and deep crimson volumetric beams.',
    highlights: [
      '360-degree touring line-array speaker hangs',
      'Dynamic crimson & warm tungsten beam choreography',
      'Atmospheric stage haze and vintage rock staging',
    ],
    image: CONCERT_IMAGES.stageSmokeCrimson,
    alt: 'Deep crimson and warm tungsten spotlight beams cutting through dark arena haze',
  },
  {
    id: 'crowd-vip',
    index: '03',
    title: 'Ten Thousand Voices & Premier Zones',
    kicker: 'Live Audience Environment',
    description:
      'Built for collective Cebu sing-alongs—combining effortless concourse flow for General Admission with dedicated priority lanes and stage-front proximity for VIP and Platinum VIP guests.',
    highlights: [
      '10,000-guest arena energy and acoustic balance',
      'Dedicated VIP concourse & priority entry lanes',
      'Front-of-stage Platinum VIP viewing corridor',
    ],
    image: CONCERT_IMAGES.aboutCrowd,
    alt: 'Arena audience with raised hands bathed in crimson and warm stage light',
  },
];

export interface TicketTier {
  id: 'ga' | 'vip' | 'platinum';
  name: string;
  subtitle: string;
  illustrativePrice: string;
  proposedAllocation: string;
  viewingZone: string;
  featured?: boolean;
  highlights: string[];
  keepsakeIncluded: string;
}

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'ga',
    name: 'General Admission',
    subtitle: 'Arena Concourse & Bowl',
    illustrativePrice: '₱550',
    proposedAllocation: '7,500',
    viewingZone: 'Elevated Arena Bowl · Panoramic Stage & Screen Sightlines',
    highlights: [
      'Main arena bowl seating & general concourse entry',
      'Clear sightlines to main stage and panoramic IMAG screens',
      'Standard gate entry starting 4:00 PM (proposed)',
      'Access to concourse merchandise & refreshment zones',
    ],
    keepsakeIncluded: 'Woven commemorative concert wristband',
  },
  {
    id: 'vip',
    name: 'VIP',
    subtitle: 'Lower Tier & Floor Sweet Spot',
    illustrativePrice: '₱1,000',
    proposedAllocation: '2,000',
    viewingZone: 'Lower Bowl & Central Floor · Acoustic Sweet Spot',
    highlights: [
      'Dedicated priority gate entry to minimize wait times',
      'Central front-of-house acoustic & visual positioning',
      'Access to dedicated VIP concourse lounge',
      'Includes commemorative satin lanyard & woven wristband',
    ],
    keepsakeIncluded: 'Woven wristband + satin commemorative lanyard',
  },
  {
    id: 'platinum',
    name: 'Platinum VIP',
    subtitle: 'Front-of-Stage Collector Experience',
    illustrativePrice: '₱1,800',
    proposedAllocation: '500',
    viewingZone: 'Stage-Front Pit / Premier Rows · Closest Artist Proximity',
    featured: true,
    highlights: [
      'Closest front-of-stage viewing zone with unobstructed access',
      'Express Platinum VIP check-in & hospitality concierge',
      'Early merchandise access prior to general arena doors',
      'Includes collector VIP Keepsake Box & metallic pass',
    ],
    keepsakeIncluded: 'Platinum Keepsake Box, numbered art print, metal lanyard & wristband',
  },
];

export interface ProgramItem {
  time: string;
  title: string;
  detail: string;
  isMainSet?: boolean;
  vignetteImage?: string;
}

export const EVENT_PROGRAM: ProgramItem[] = [
  {
    time: '3:00 PM',
    title: 'Production Call Time',
    detail: 'Technical line-checks, arena audio dispersion calibration, lighting cue rehearsal, and operations briefing.',
    vignetteImage: CONCERT_IMAGES.stageSmokeCrimson,
  },
  {
    time: '4:00 PM',
    title: 'Doors Open',
    detail: 'General Admission, VIP, and Platinum VIP gates open across SM Seaside Cebu Arena.',
  },
  {
    time: '5:00 PM',
    title: 'Pre-show Entertainment',
    detail: 'Curated vintage rock and OPM vinyl-inspired DJ set as guests fill the arena concourse.',
  },
  {
    time: '6:00 PM',
    title: 'Opening Act',
    detail: 'Live support performance showcasing Cebuano talent on the full arena sound and lighting rig.',
    vignetteImage: CONCERT_IMAGES.aboutCrowd,
  },
  {
    time: '7:00 PM',
    title: 'Host Welcome',
    detail: 'Official welcome from Golden Stage Events, venue safety notes, and evening countdown.',
  },
  {
    time: '7:30 PM',
    title: 'Main Performance',
    detail: 'Rico Blanco live in concert—two hours of signature rock anthems, deep cuts, and full-band staging.',
    isMainSet: true,
    vignetteImage: CONCERT_IMAGES.mainPerformance,
  },
  {
    time: '9:30 PM',
    title: 'Closing Remarks',
    detail: 'Final encore acknowledgments, crowd appreciation, and arena egress guidance.',
  },
  {
    time: '10:00 PM',
    title: 'Show Ends',
    detail: 'Arena doors clear with coordinated South Road Properties shuttle and ride-hailing dispersal.',
  },
];

export interface VenueRoute {
  id: string;
  label: string;
  origin: string;
  estimatedTime: string;
  distance: string;
  steps: string[];
  pathId: 'srp-north' | 'cclex' | 'srp-south';
}

export const VENUE_ROUTES: VenueRoute[] = [
  {
    id: 'srp-north',
    label: 'From Cebu City Center',
    origin: 'Fuente Osmeña / Colon / IT Park',
    estimatedTime: '15–25 mins',
    distance: '6.5 km',
    pathId: 'srp-north',
    steps: [
      'Head south toward Plaza Independencia and enter the Cebu South Coastal Road (CSCR) tunnel.',
      'Continue along South Road Properties (SRP) coastal highway past the NUSTAR Resort corridor.',
      'Take the SM Seaside Cebu Arena drop-off and multi-level parking entrance ramp.',
    ],
  },
  {
    id: 'cclex',
    label: 'From Mactan-Cebu Airport',
    origin: 'MCIA / Lapu-Lapu City via CCLEX',
    estimatedTime: '25–35 mins',
    distance: '14.2 km',
    pathId: 'cclex',
    steps: [
      'Cross the Cebu-Cordova Link Expressway (CCLEX) straight onto South Road Properties.',
      'Exit toward the SM Seaside / NUSTAR waterfront boulevard.',
      'Follow event marshals to VIP drop-off bays or North/South Arena Parking Wings.',
    ],
  },
  {
    id: 'srp-south',
    label: 'From South Cebu',
    origin: 'Talisay / Minglanilla / South Bus Terminal',
    estimatedTime: '15–20 mins',
    distance: '5.8 km',
    pathId: 'srp-south',
    steps: [
      'Merge onto the Cebu South Coastal Road northbound from Talisay City.',
      'Follow directional signage toward SM Seaside City Cebu and SRP Arena Entrance.',
      'Dedicated public utility shuttle bays sit along the West Concourse.',
    ],
  },
];

export interface MerchItem {
  id: string;
  name: string;
  edition: string;
  description: string;
  tierNote: string;
  image?: string;
  visualType: 'image' | 'poster';
}

export const MERCH_ITEMS: MerchItem[] = [
  {
    id: 'wristbands',
    name: 'Concert Wristbands',
    edition: 'Jacquard Woven Edition',
    description:
      'Heavyweight black and deep crimson woven fabric wristbands finished with brushed bronze barrel locks.',
    tierNote: 'Proposed for all ticket tiers · Subject to authorization',
    image: CONCERT_IMAGES.merchWristbandLanyard,
    visualType: 'image',
  },
  {
    id: 'posters',
    name: 'Event Posters',
    edition: 'Archival Screen Print',
    description:
      '18×24 inch cream cotton stock poster rendered in vintage crimson and obsidian concert typography.',
    tierNote: 'Limited commemorative concept · Subject to authorization',
    visualType: 'poster',
  },
  {
    id: 'lanyards',
    name: 'Commemorative Lanyards',
    edition: 'Embossed Metal Pass',
    description:
      'Satin-weave matte black neck strap paired with a brushed metallic commemorative Cebu credential.',
    tierNote: 'Proposed for VIP & Platinum VIP · Subject to authorization',
    image: CONCERT_IMAGES.merchWristbandLanyard,
    visualType: 'image',
  },
  {
    id: 'vip-box',
    name: 'VIP Keepsakes',
    edition: 'Collector Box Set',
    description:
      'Matte-black presentation folio housing a red-label vinyl-inspired print, woven band, and metal credential.',
    tierNote: 'Proposed for Platinum VIP · Subject to authorization',
    image: CONCERT_IMAGES.merchKeepsake,
    visualType: 'image',
  },
];
