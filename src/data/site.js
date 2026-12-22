/**
 * ONE Studio — central content config.
 * Everything editable (projects, team, emails, socials) lives here.
 */

export const brand = {
  name: 'ONE Studio',
  short: 'ONE',
  suffix: 'studio',
  tagline: 'Creative digital agency',
  location: 'Kigali, Rwanda — working worldwide',
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'Contact', href: '/contact' },
];

export const marquee = {
  lines: [
    'ONE STUDIO',
    'CREATIVE AGENCY',
    'NOT JUST SEEN — REMEMBERED',
    'GOOD LOOKS INCLUDED',
  ],
  hero: 'LET’S MAKE IT MAKE SENSE • GOOD LOOKS INCLUDED •',
};

export const contact = {
  // PLACEHOLDER — replace with the real studio address once configured.
  email: 'one@studio.com',
  location: 'Kigali, Rwanda — working worldwide',
  socials: [
    // Add a real profile URL to enable each link (null keeps it as a disabled icon).
    { name: 'X', url: null, icon: 'x' },
    { name: 'Facebook', url: null, icon: 'facebook' },
    { name: 'Instagram', url: null, icon: 'instagram' },
  ],
};

export const about = {
  // Word-by-word scroll-read statement (two26 "a bit about us" style reveal).
  statement:
    'We are a creative design agency. We help brands and companies build creative online experiences that are not just seen, but remembered.',
  lines: [
    'We are a creative design agency.',
    'We help brands and companies',
    'build creative online experiences',
    'that are not just seen,',
    'but remembered.',
  ],
  // two26-style service rows: a two-word display label + one punchy line.
  services: [
    {
      a: 'Art',
      b: 'Direction',
      desc: 'We keep every piece pointing the same way — from the big idea down to the smallest detail.',
    },
    {
      a: 'Web',
      b: 'Design',
      desc: 'We turn brands into digital experiences that look sharp, feel right and are easy to use.',
    },
    {
      a: 'Motion',
      b: 'Design',
      desc: 'We make brands move — because standing still just isn’t enough.',
    },
    {
      a: 'Brand',
      b: 'Identity',
      desc: 'A distinctive look, feel and personality that feels unmistakably yours.',
    },
    {
      a: 'Creative',
      b: 'Development',
      desc: 'Fast, accessible front-end builds where the motion feels buttery smooth.',
    },
    {
      a: 'Site',
      b: 'Management',
      desc: 'Care plans, updates and content swaps — we keep what we build fast, safe and always current.',
    },
    {
      a: 'Business',
      b: 'Portfolio',
      desc: 'Company and portfolio sites that make established businesses look as sharp as they actually are.',
    },
    {
      a: 'Online',
      b: 'Shops',
      desc: 'E-commerce builds that turn browsers into buyers — quick, clear and easy to run.',
    },
    {
      a: 'Landing',
      b: 'Pages',
      desc: 'Campaign and launch pages with exactly one job: convert. One page, done right.',
    },
    {
      a: 'Design',
      b: 'Systems',
      desc: 'Component libraries and brand systems that keep everything consistent as you grow.',
    },
    {
      a: 'SEO',
      b: 'Strategy',
      desc: 'Get found by the people already searching — technical fixes, content and keywords that pull real traffic.',
    },
    {
      a: 'GEO',
      b: 'Optimization',
      desc: 'Get cited by the AI answers — structure your content so ChatGPT, AI Overviews and Perplexity quote you instead of your competitors.',
    },
  ],
};

// Sample praise — replace with real client words when they arrive.
export const testimonials = [
  {
    quote:
      'ONE Studio took our messy idea and gave it a shape we instantly believed in. A year later, the site still turns heads.',
    name: 'Maya K.',
    role: 'Founder, Terra Coffee',
    avatar: '/images/avatar-1.jpg',
  },
  {
    quote:
      'Sharp, fast and allergic to generic — exactly what we needed. They treated our launch like their own.',
    name: 'Leo T.',
    role: 'Creative Lead, Nocturne Records',
    avatar: '/images/avatar-2.jpg',
  },
  {
    quote:
      'The kind of team that makes hard decisions feel easy. Every detail was considered, nothing was accidental.',
    name: 'Sara M.',
    role: 'Director, Atelier Noir',
    avatar: '/images/avatar-3.jpg',
  },
  {
    quote:
      'We asked for a website and got a whole new way to talk about ourselves. Still bragging about the process.',
    name: 'Daniel O.',
    role: 'Co-founder, Flux Finance',
    avatar: '/images/avatar-4.jpg',
  },
];

export const faq = [
  {
    q: 'What kind of projects do you take on?',
    a: 'Branding, web design, motion and development — mostly for people who refuse to blend in. If there’s room to think and build something with character, we’re interested.',
  },
  {
    q: 'How much does a project cost?',
    a: 'It depends on scope, but we’ll always tell you straight. Send us the brief and you’ll get a clear number — no mystery invoices, no surprise line items.',
  },
  {
    q: 'Do you work with clients outside Rwanda?',
    a: 'All the time. The studio is in Kigali, the work is worldwide — time zones have never stopped a good idea.',
  },
  {
    q: 'How long does a project take?',
    a: 'Most engagements run six to twelve weeks. Tighter timelines are possible when the brief is clear and the coffee is good.',
  },
  {
    q: 'Do you build what you design?',
    a: 'Yes — design and development sit at the same table here. What you see in the mockups is what ships, pixel for pixel and frame for frame.',
  },
  {
    q: 'How soon can we start?',
    a: 'Yesterday, ideally. Send the message and we’ll tell you the next open slot within a day.',
  },
];

// Closing line between Selected Works and Services (two26 rhythm).
export const keepGoing =
  'We could show more, but there’s a whole page for that.';

export const projects = [
  {
    id: 'velvet-motion',
    title: 'Velvet Motion',
    category: 'Fashion E-commerce',
    year: '2025',
    tags: ['Art Direction', 'E-commerce'],
    description:
      'A high-fashion digital flagship built around movement. Editorial art direction meets a ruthless checkout flow, turning a seasonal campaign into a store that feels like a runway.',
    image: '/images/work-velvet.jpg',
    alt: 'Model in flowing orange silk against a white studio backdrop',
    video: '/videos/work-velvet.webm',
    url: null, // add the live project URL to enable the "Visit project" link
  },
  {
    id: 'brutal-form',
    title: 'Brutal Form',
    category: 'Architecture Identity',
    year: '2025',
    tags: ['Brand Identity', 'Web Design'],
    description:
      'Brand system and portfolio site for a concrete-obsessed architecture practice. Raw material photography, monumental typography and a grid as rigorous as the buildings it presents.',
    image: '/images/work-brutal.jpg',
    alt: 'Brutalist concrete staircase with hard geometric shadows',
    video: '/videos/work-brutal.webm',
    url: null,
  },
  {
    id: 'nocturne-records',
    title: 'Nocturne Records',
    category: 'Music Label Platform',
    year: '2024',
    tags: ['Web Design', 'Motion'],
    description:
      'A nocturnal home for an independent label. Releases unfold as immersive chapters, with a player that follows you through the catalogue and artwork that glows in the dark.',
    image: '/images/work-nocturne.jpg',
    alt: 'Concert crowd silhouetted against deep orange stage beams',
    video: '/videos/work-nocturne.webm',
    url: null,
  },
  {
    id: 'terra-coffee',
    title: 'Terra Coffee',
    category: 'Brand & Packaging',
    year: '2024',
    tags: ['Brand Identity', 'Packaging'],
    description:
      'From origin story to shelf presence. A warm, tactile identity spanning packaging, retail and a subscription experience that makes specialty coffee feel effortless.',
    image: '/images/work-terra.jpg',
    alt: 'Minimal coffee packaging with orange branding on dark stone',
    video: '/videos/work-terra.webm',
    url: null,
  },
  {
    id: 'flux-finance',
    title: 'Flux Finance',
    category: 'Product Design',
    year: '2026',
    tags: ['Product Design', 'Development'],
    description:
      'A fintech product reframed as a design object. Frosted-glass visuals, calm data density and motion that explains rather than decorates — trust built one interaction at a time.',
    image: '/images/work-flux.jpg',
    alt: 'Orange light refractions through frosted glass on charcoal',
    video: '/videos/work-flux.webm',
    url: null,
  },
  {
    id: 'atelier-noir',
    title: 'Atelier Noir',
    category: 'Gallery Platform',
    year: '2025',
    tags: ['Web Design', 'Art Direction'],
    description:
      'A digital white cube for a contemporary gallery. Exhibitions, artists and viewing rooms arranged with the same restraint as the space itself — the art does all the talking.',
    image: '/images/work-atelier.jpg',
    alt: 'White gallery interior with a large abstract orange painting',
    video: '/videos/work-atelier.webm',
    url: null,
  },
];

export const team = [
  {
    id: 'creative-director',
    name: 'Amara N.',
    role: 'Creative Director',
    bio: 'Amara shapes the vision behind every engagement — translating brand ambition into ideas with a pulse. A decade across editorial, fashion and culture, she leads concept, art direction and the pursuit of work people remember.',
    image: '/images/team-director.jpg',
    alt: 'Studio portrait of a creative director in dramatic chiaroscuro light',
    email: null, // e.g. 'amara@onestudio.com'
    socials: [], // e.g. [{ name: 'X', url: 'https://x.com/...' }]
  },
  {
    id: 'designer',
    name: 'Josh K.',
    role: 'Designer',
    bio: 'Josh turns strategy into interfaces with a typographic eye. From editorial layouts to design systems, he obsesses over rhythm, hierarchy and the small details that make a screen feel alive.',
    image: '/images/team-designer.jpg',
    alt: 'High-key studio portrait of a designer in a white shirt',
    email: null,
    socials: [],
  },
  {
    id: 'developer',
    name: 'Divin G.',
    role: 'Developer',
    bio: 'Divin builds the experiences Josh designs — performance-obsessed front-end engineering with a feel for motion. He makes sure the work ships fast, accessible and buttery smooth on every device.',
    image: '/images/team-developer.jpg',
    alt: 'Cinematic low-key portrait of a developer against an orange glow',
    email: null,
    socials: [],
  },
];
