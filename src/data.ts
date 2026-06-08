import { BikeVariant, FAQItem, Testimonial } from './types';

export const BIKE_VARIANTS: BikeVariant[] = [
  {
    id: 'cruxon-a',
    name: 'Cruxon Model A',
    tagline: 'PREMIUM CHRONO RACER',
    description: 'The pinnacle of aerodynamic efficiency and computational frame customization. Engineered with a self-damping ultra-rigid copper-mesh infused carbon frame for extreme track and open-road stability.',
    year: '2026',
    price: 1250,
    image: '/images/cruxon_model_a_1780937006535.png',
    accentColor: '#357af6', // Vibrant theme blue
    glowClass: 'blue-glow',
    specs: {
      speed: '85 km/h',
      range: '120 km',
      weight: '6.8 kg',
      charging: '35 min (80%)',
      power: '750W Dual Motor',
      frame: 'Copper-mesh Carbon Composite'
    },
    keyFeatures: [
      'Active drag-reduction profile design',
      'Copper-reinforced shock dispersion architecture',
      'Fully integrated digital aero HUD handlebars',
      'Thermodynamic regenerative braking hubs'
    ]
  },
  {
    id: 'cruxon-s',
    name: 'Cruxon Model S',
    tagline: 'MINIMALIST SPORT COUPE',
    description: 'A pure kinetic masterpiece designed for pristine speed and architectural clarity. Carved from singular architectural-grade white alloy composites with titanium-reinforced drive internals.',
    year: '2026',
    price: 1450,
    image: '/images/cruxon_model_s_1780937022550.png',
    accentColor: '#3b82f6', // Bright soft blue
    glowClass: 'blue-glow',
    specs: {
      speed: '95 km/h',
      range: '140 km',
      weight: '7.2 kg',
      charging: '45 min (100%)',
      power: '900W High Torque',
      frame: 'Titanium-White Composite Monocoque'
    },
    keyFeatures: [
      'Intelligent torque-vectoring traction',
      'Ultra-minimalist single-suspension frame',
      'Adaptive electronic gear ratio adjustments',
      'Holographic navigation telemetry'
    ]
  },
  {
    id: 'cruxon-d',
    name: 'Cruxon Model D',
    tagline: 'STEALTH CYBERNETIC COUPE',
    description: 'Engineered for dense urban environments and dark metropolitan roads. Features spokeless biometric-synchronous wheels and an integrated smart AI pathfinder system with real-time lidar.',
    year: '2026',
    price: 1850,
    image: '/images/cruxon_model_d_1780937038566.png',
    accentColor: '#06b6d4', // Cyan
    glowClass: 'blue-glow',
    specs: {
      speed: '110 km/h',
      range: '180 km',
      weight: '8.1 kg',
      charging: '20 min (80%)',
      power: '1200W Biometric Jet-Hub',
      frame: 'Stealth-grade Multilayer Carbon fiber'
    },
    keyFeatures: [
      'Spokeless magnetic levitation bearings',
      'Biometric heart-rate matching electric assist',
      '360° Real-time Lidar hazard telemetry',
      'Active night-vision adaptive micro-LED matrix'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Marcus Vance',
    role: 'Aero Dynamics Lead, F1 Team',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    comment: 'The frame rigidity of Cruxon Model A feels like absolute magic. The custom copper-mesh damping makes high-speed track riding and rapid downhills incredibly steady and smooth. A total game changer.'
  },
  {
    id: 't2',
    name: 'Elena Rostova',
    role: 'Futurism Architect',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    comment: 'Model S is architectural poetry. It merges pure minimalist visual structure with top-tier electronic gears. The silent belt-drive is like gliding on air.'
  },
  {
    id: 't3',
    name: 'Jaxon Thorne',
    role: 'Tech Prototyper & Cyber-enthusiast',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    comment: 'The spokeless wheel system on the Model D gets non-stop attention in the city, but its true power lies in the biometric assist. It aligns effortlessly with my rhythm.'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    category: 'Technology',
    question: 'How do the spokeless magnetic-levitation wheels work on Model D?',
    answer: 'The spokeless wheels utilize high-intensity rare-earth permanent magnets suspended in a sealed electromagnetic guide rail. This completely eliminates traditional bearing friction, resulting in zero-drag rotation and an exceptionally quiet ride.'
  },
  {
    id: 'f2',
    category: 'Battery & Charging',
    question: 'What is the lifespan of the solid-state batteries?',
    answer: 'Our state-of-the-art battery arrays are engineered to sustain over 3,000 complete charge-discharge cycles while retaining 92% of their original capacity (equivalent to roughly 350,000 kilometers of range).'
  },
  {
    id: 'f3',
    category: 'Customization',
    question: 'Can I swap the electronic firmware or upgrade specs after purchase?',
    answer: 'Yes! Every FTR Cruxon bicycle supports OTA (Over-The-Air) firmware upgrades. Specs like torque-vectoring parameters and electronic gear maps can be customized directly through the central companion app.'
  },
  {
    id: 'f4',
    category: 'Safety & Autonomy',
    question: 'How does the Lidar hazard telemetry system operate?',
    answer: 'The integrated micro-Lidar sensors scan thirty meters surrounding the cycle fifty times per second. If an obstacles or vehicle path intersects your trajectory, subtle haptic vibrations are delivered to the active-grip handlebars.'
  }
];

export const COMPARISON_METRICS = [
  { name: 'Top Speed', key: 'speed', a: '85 km/h', s: '95 km/h', d: '110 km/h' },
  { name: 'Max Range', key: 'range', a: '120 km', s: '140 km', d: '180 km' },
  { name: 'Total Weight', key: 'weight', a: '6.8 kg', s: '7.2 kg', d: '8.1 kg' },
  { name: 'Charge Duration', key: 'charging', a: '35 min (80%)', s: '45 min (100%)', d: '20 min (80%)' },
  { name: 'Motor Capacity', key: 'power', a: '750W Dual Motor', s: '900W High Torque', d: '1200W Biometric Jet-Hub' },
  { name: 'Structural Base', key: 'frame', a: 'Copper Carbon Grid', s: 'Titanium-White Carbon', d: 'Multilayer Stealth Carbon' }
];
