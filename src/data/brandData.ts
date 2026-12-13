export type PageRoute = '/' | '/epoxy-floors' | '/concrete-services' | '/our-work';

export interface FlooringAsset {
  src: string;
  alt: string;
  title: string;
  category: 'epoxy' | 'metallic' | 'concrete' | 'commercial' | 'pool';
  origin: 'Verified Omar Epoxy Photo' | 'Architectural Concept Visual';
  caption: string;
  naturalRatio?: string;
}

export const BRAND = {
  name: 'OMAR EPOXY LLC',
  shortName: 'OMAR EPOXY',
  instagramHandle: '@omarepoxyllc23',
  instagramUrl: 'https://www.instagram.com/omarepoxyllc23/',
  websiteUrl: 'https://omarepoxy.com/',
  email: 'omarepoxyllc23@gmail.com',
  phones: [
    {
      display: '(561) 303-5536',
      href: 'tel:+15613035536',
      note: 'Published on omarepoxy.com',
    },
    {
      display: '(346) 453-8968',
      href: 'tel:+13464538968',
      note: 'Houston / Tomball Area Line',
    },
  ],
  serviceArea: 'Houston, Texas & Gulf Coast Region',
  hours: 'Monday – Friday: 7:00 AM – 5:00 PM · Weekend Appointments by Request',
  logoSvg: '/assets/images/omar-epoxy/Original%20Logo/omar-epoxy-logo.svg',
  originalLogoJpg: '/assets/images/omar-epoxy/Original%20Logo/omar_epoxy_logo.jpg',
};

export const OWNER_PHOTO: FlooringAsset = {
  src: '/assets/aistudio/image_c33ed3c0.png',
  alt: 'Omar Epoxy LLC owner standing inside a newly completed full-broadcast flake garage holding the OMAR EPOXY sign',
  title: 'The Owner — Hands-On Craftsmanship',
  category: 'epoxy',
  origin: 'Verified Omar Epoxy Photo',
  caption:
    'The Omar Epoxy LLC owner standing on a freshly finished decorative flake garage floor with seamless flake cove base and spiked installation shoes.',
};

export const HERO_VISUALS = {
  homeHero: {
    src: '/src/assets/images/hero_luxury_garage_epoxy_1797157130480.jpg',
    alt: 'Architectural luxury residential garage with high-gloss electric blue and metallic silver epoxy flooring',
    origin: 'Architectural Concept Visual' as const,
  },
  epoxyHero: {
    src: '/src/assets/images/metallic_epoxy_showroom_1797157130962.jpg',
    alt: 'Bespoke metallic epoxy collector garage showroom with charcoal and cobalt pearl resin swirls',
    origin: 'Architectural Concept Visual' as const,
  },
  concreteHero: {
    src: '/assets/images/omar-epoxy/Installation%20Process/carousel_2.jpg',
    alt: 'Mirror-gloss polished concrete retail floor completed by Omar Epoxy LLC',
    origin: 'Verified Omar Epoxy Photo' as const,
  },
  commercialHero: {
    src: '/assets/images/omar-epoxy/Installation%20Process/carousel_1.jpg',
    alt: 'Commercial and industrial high-gloss concrete coating installation by Omar Epoxy LLC',
    origin: 'Verified Omar Epoxy Photo' as const,
  },
};

export const CONCEPT_VISUALS = {
  decorativeFlakeGarage: {
    src: '/src/assets/images/decorative_flake_garage_1797157131461.jpg',
    alt: 'Modern residential garage finished with full-broadcast slate and charcoal decorative epoxy flake',
    origin: 'Architectural Concept Visual' as const,
  },
  urethaneFacility: {
    src: '/src/assets/images/urethane_concrete_facility_1797157129744.jpg',
    alt: 'Commercial facility featuring seamless charcoal urethane concrete floor and integrated cove base',
    origin: 'Architectural Concept Visual' as const,
  },
  poolDeck: {
    src: '/src/assets/images/pool_deck_transformation_1797157131862.jpg',
    alt: 'Texas backyard swimming pool surrounded by textured slate and stone decorative concrete pool deck coating',
    origin: 'Architectural Concept Visual' as const,
  },
  concreteStaining: {
    src: '/src/assets/images/concrete_staining_restoration_1797157131662.jpg',
    alt: 'Restored and mineral-stained architectural concrete indoor-outdoor living surface',
    origin: 'Architectural Concept Visual' as const,
  },
};

export const VERIFIED_OMAR_PHOTOS: FlooringAsset[] = [
  {
    src: '/assets/images/omar-epoxy/Original%20Brand%20Identity/about_1.jpg',
    alt: 'Omar Epoxy installation crew pouring self-leveling grey epoxy resin while wearing spiked shoes',
    title: 'Self-Leveling Resin Installation',
    category: 'epoxy',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Certified crew pouring high-build self-leveling epoxy coating during active site application.',
  },
  {
    src: '/assets/images/omar-epoxy/Installation%20Process/carousel_1.jpg',
    alt: 'Multi-bay commercial parking and industrial epoxy floor with safety striping',
    title: 'Commercial Deck & Safety Coating',
    category: 'commercial',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'High-visibility commercial garage deck finished with protective resin coating and line striping.',
  },
  {
    src: '/assets/images/omar-epoxy/Installation%20Process/carousel_2.jpg',
    alt: 'High-sheen polished concrete floor inside a busy commercial retail entrance',
    title: 'Commercial Polished Concrete',
    category: 'concrete',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Reflective diamond-polished concrete surface engineered for high-traffic commercial floors.',
  },
  {
    src: '/assets/images/omar-epoxy/Residential%20Projects/service_1.jpg',
    alt: 'Residential garage with granite-style decorative flake epoxy floor',
    title: 'Residential Flake Garage System',
    category: 'epoxy',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Seamless decorative flake garage finish built to resist tire marks and everyday garage wear.',
  },
  {
    src: '/assets/images/omar-epoxy/Metallic%20Epoxy/metallic_flooring.jpg',
    alt: 'Large-format silver and charcoal metallic epoxy floor with dramatic swirl patterns',
    title: 'Metallic Epoxy Facility Floor',
    category: 'metallic',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Custom multi-toned metallic silver and charcoal resin floor with glass-like depth.',
  },
  {
    src: '/assets/images/omar-epoxy/Commercial%20Projects/service_3.jpg',
    alt: 'Bright electric-blue seamless epoxy floor inside a laboratory and cleanroom workspace',
    title: 'Electric Blue Industrial Lab Epoxy',
    category: 'commercial',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Seamless high-build electric blue resin flooring installed for commercial laboratory operations.',
  },
  {
    src: '/assets/images/omar-epoxy/Epoxy%20Garage%20Floors/full_broadcast_flake.jpg',
    alt: 'Close-up texture of full broadcast charcoal, grey, and white epoxy flake system',
    title: 'Full Broadcast Flake Texture',
    category: 'epoxy',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Complete chip saturation yielding a granite-like texture and rugged protective wear layer.',
  },
  {
    src: '/assets/images/omar-epoxy/Epoxy%20Garage%20Floors/partial_flake.jpg',
    alt: 'Partial broadcast decorative flake epoxy garage coating detail',
    title: 'Partial Broadcast Flake',
    category: 'epoxy',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Custom color base coat accented with decorative vinyl chips for balanced texture and sheen.',
  },
  {
    src: '/assets/images/omar-epoxy/Epoxy%20Garage%20Floors/solid_color_epoxy.jpg',
    alt: 'Clean solid-color industrial epoxy floor finish',
    title: 'Solid Color Epoxy System',
    category: 'commercial',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Uniform solid-pigment epoxy system designed for heavy commercial bays and workshops.',
  },
  {
    src: '/assets/images/omar-epoxy/Urethane%20Concrete/urethane_concrete_flooring.jpg',
    alt: 'Seamless urethane concrete floor surface',
    title: 'Urethane Concrete System',
    category: 'concrete',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Heavy-duty urethane concrete system built for demanding industrial and wet-processing environments.',
  },
  {
    src: '/assets/images/omar-epoxy/Polished%20Concrete/polished_concrete.jpg',
    alt: 'Smooth honed and polished concrete floor slab',
    title: 'Polished Concrete Slab',
    category: 'concrete',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Mechanically refined concrete floor offering clean natural sheen and low-maintenance upkeep.',
  },
  {
    src: '/assets/images/omar-epoxy/Commercial%20Projects/cove_base_flooring.jpg',
    alt: 'Seamless resinous cove base transition between floor and wall',
    title: 'Sanitary Cove Base Molding',
    category: 'commercial',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Integral floor-to-wall cove base creating a sealed, easy-to-sanitize perimeter.',
  },
  {
    src: '/assets/images/omar-epoxy/Commercial%20Projects/anti_slip_flooring.jpg',
    alt: 'Textured anti-slip epoxy flooring surface',
    title: 'Anti-Slip Safety Flooring',
    category: 'commercial',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Textured broadcast finish engineered to improve traction in wet or high-traffic zones.',
  },
  {
    src: '/assets/images/omar-epoxy/Commercial%20Projects/anti_static_flooring.jpg',
    alt: 'Conductive anti-static industrial epoxy flooring',
    title: 'Anti-Static Industrial Coating',
    category: 'commercial',
    origin: 'Verified Omar Epoxy Photo',
    caption: 'Specialized dissipative flooring system tailored for sensitive commercial and lab spaces.',
  },
];

export const FLOORING_SYSTEM_OPTIONS = [
  'Epoxy Garage Floor',
  'Metallic Epoxy',
  'Decorative Flake Flooring',
  'Solid Color Epoxy',
  'Urethane Concrete',
  'Polished Concrete',
  'Concrete Repairs',
  'Concrete Staining',
  'Pool Deck Coating',
  'Commercial / Industrial Epoxy',
  'Other Epoxy System',
];
