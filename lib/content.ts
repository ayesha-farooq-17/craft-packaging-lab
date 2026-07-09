// Central content data for blog, success stories, and product collections

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: 'Craft' | 'Strategy' | 'Trends' | 'Guides' | 'Materials';
  publishedAt: string;
  readMinutes: number;
  author: { name: string; role: string; initials: string };
  hero: { color1: string; color2: string; motif: 'foil' | 'fibers' | 'stripes' | 'grid' | 'radial' };
  featured?: boolean;
  content: BlogSection[];
  tags: string[];
}

export interface BlogSection { id: string; heading: string; body: string[]; kind?: 'text' | 'quote' | 'image' | 'compare'; }

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-premium-packaging-builds-better-brands',
    title: 'How Premium Packaging Builds Better Brands',
    excerpt: 'Packaging is your first, second, and third impression. Here’s how the world’s most considered brands use materials, finishes, and unboxing choreography to build category-defining loyalty.',
    category: 'Strategy',
    publishedAt: 'March 12, 2025', readMinutes: 9,
    author: { name: 'Amara Osei', role: 'Brand Strategist, CPL', initials: 'AO' },
    hero: { color1: '#5B1020', color2: '#2E0710', motif: 'foil' },
    featured: true,
    tags: ['Brand', 'Unboxing', 'Luxury', 'D2C'],
    content: [
      { id: 'the-shelf-moment', heading: 'The shelf moment lasts 3 seconds. The unboxing lasts forever.', body: [
        'Research from the Kellogg School of Management puts the average pack-to-purchase decision at 3.2 seconds. In that window, the customer isn’t reading your ingredients or scanning your certifications — they’re making a snap judgement about who your brand is.',
        'The finish of the paper, the weight of the box, the tactile response of a debossed logo — these are the details doing your entire brand narrative in one glance. The most successful D2C brands of the past five years — Glossier, Aesop, Lumen, Maison N°9 — have all built empires on this exact principle.',
      ]},
      { id: 'material-as-memory', heading: 'Material is memory. Choose it deliberately.', body: [
        'Kraft says honest, sustainable, warm. Rigid chipboard says heirloom, gift, forever. Coated card says precise, modern, brilliant. E-flute corrugated says protective, sensible, engineered.',
        'The material you select is a marketing decision, not an operational one. It should be chosen alongside your brand voice — not after. A common mistake we see is teams choosing packaging materials by cost first, then trying to layer branding on top. It never quite works.',
      ]},
      { id: 'the-finish-multiplier', heading: 'The finish multiplier: why a single upgrade returns 4–22%.', body: [
        'Independent studies (Mintel 2024, Package Insights 2023) consistently show that adding a single premium finish — foil, emboss, or spot UV — to standard packaging can increase perceived brand value by 22% and average order value by 18%.',
        'The math is straightforward: a $0.28/unit foil upgrade on a $45 SKU that lifts conversion by 4% pays for itself in the first re-order and compounds thereafter. This is why premium finish is almost always the highest-ROI packaging investment you can make.',
      ]},
      { id: 'the-unboxing-choreography', heading: 'Unboxing is choreography. Design the sequence.', body: [
        'Every touchpoint of the unboxing has a role: the outer box says hello, the interior tissue says welcome, the pull-tab says come in. The product itself is the destination, but the journey is the story.',
        'We advise clients to think of unboxing in three acts — anticipation (outer), reveal (inner), delight (details). Every physical object your customer touches should serve one of those three purposes, and nothing else.',
      ]},
      { id: 'measurement', heading: 'How to measure whether it’s working.', body: [
        'Track four things: unboxing videos submitted per 1,000 orders, review sentiment mentions of “packaging”, repeat purchase rate lift within 60 days of upgrade, and social share rate on order confirmation emails.',
        'Every metric should move within the first quarter. If none of them move, your packaging is not the problem — it’s a symptom. Usually of a positioning or product issue upstream.',
      ]},
    ],
  },
  {
    slug: 'luxury-packaging-trends-2025',
    title: 'Luxury Packaging Trends 2025',
    excerpt: 'From sculptural forms to responsibly-sourced foils, we surveyed 40 packaging directors across Europe and North America. Here are the eight trends that will define the next twelve months.',
    category: 'Trends',
    publishedAt: 'February 28, 2025', readMinutes: 7,
    author: { name: 'Sofia Klein', role: 'Creative Director, CPL', initials: 'SK' },
    hero: { color1: '#C9A876', color2: '#8B6A3F', motif: 'stripes' },
    featured: true,
    tags: ['Trends', 'Luxury', '2025', 'Design'],
    content: [
      { id: 'sculptural-form', heading: 'Sculptural form over decoration.', body: ['The most confident luxury brands of 2025 are pulling back on print and pushing structure. Custom die-cuts, unusual proportions, and asymmetric closures are replacing complex illustration.']},
      { id: 'sustainable-foil', heading: 'The rise of responsibly-sourced foils.', body: ['Foil has always been the ultimate luxury signifier. New bio-based and reclaimed metallic foils now offer the same visual richness with 40% less environmental cost.']},
      { id: 'monomaterial', heading: 'Monomaterial design becomes mainstream.', body: ['Regulatory pressure and consumer expectation are pushing brands toward single-material construction — all paper, all plastic, or all metal — for genuine recyclability at end-of-life.']},
      { id: 'tactile-layering', heading: 'Tactile layering: soft-touch under foil under emboss.', body: ['The most sophisticated finish combination of the year: a soft-touch base, foil-stamped identity mark, then an emboss layered over the foil. Depth you can feel.']},
    ],
  },
  {
    slug: 'choosing-the-right-packaging-material',
    title: 'Choosing the Right Packaging Material',
    excerpt: 'A field guide to kraft, rigid chipboard, coated card, and corrugated — with side-by-side use-case decisions and pricing tables.',
    category: 'Guides',
    publishedAt: 'February 14, 2025', readMinutes: 11,
    author: { name: 'David Reyes', role: 'Senior Packaging Engineer, CPL', initials: 'DR' },
    hero: { color1: '#B08A5C', color2: '#5C4A38', motif: 'fibers' },
    featured: true,
    tags: ['Guides', 'Materials', 'How-to'],
    content: [
      { id: 'quick-decision', heading: 'Start here: a quick decision matrix.', body: ['If the product is: hero shelf item → rigid chipboard. Ships direct-to-consumer → e-flute corrugated. Kids/eco positioning → uncoated kraft. Photographic printing hero → C1S coated card.']},
      { id: 'kraft-deep-dive', heading: 'Kraft: warm, honest, undervalued.', body: ['Kraft is the most misunderstood material in premium packaging. When paired with foil stamping or debossing, it becomes one of the most luxurious substrates available — while remaining fully recyclable and sustainable.']},
      { id: 'rigid-deep-dive', heading: 'Rigid chipboard: the heirloom material.', body: ['1200 gsm chipboard wrapped in printed paper. Heavy in the hand, precise on the shelf, and the only material that says “this is a gift” without needing to be stated.']},
    ],
  },
  {
    slug: 'custom-packaging-for-ecommerce',
    title: 'Custom Packaging for E-commerce',
    excerpt: 'Shipping-ready boxes that survive the last mile without compromising your brand experience. A practical guide from a manufacturer.',
    category: 'Guides',
    publishedAt: 'January 30, 2025', readMinutes: 8,
    author: { name: 'Marcus Tanaka', role: 'Head of Production, CPL', initials: 'MT' },
    hero: { color1: '#2E4A3D', color2: '#1F3226'  , motif: 'grid' },
    tags: ['E-commerce', 'Shipping', 'D2C'],
    content: [
      { id: 'the-last-mile-problem', heading: 'The last mile is where brands die.', body: ['Every crushed corner, every scuff mark, every torn edge is a review waiting to happen.']},
      { id: 'engineering-answers', heading: 'What actually solves it.', body: ['32 ECT corrugated as a minimum for outer, foam or paperboard cradle inserts for anything glass, and a signed courier handoff for premium tier.']},
    ],
  },
  {
    slug: 'rigid-box-vs-corrugated-box',
    title: 'Rigid Box vs Corrugated Box',
    excerpt: 'Two very different jobs. Two very different substrates. Here’s when to spec each — with case-study economics.',
    category: 'Materials',
    publishedAt: 'January 18, 2025', readMinutes: 6,
    author: { name: 'Elena Park', role: 'Materials Lead, CPL', initials: 'EP' },
    hero: { color1: '#1A1210', color2: '#000000', motif: 'radial' },
    tags: ['Materials', 'Comparison'],
    content: [
      { id: 'the-fundamentals', heading: 'Two totally different jobs.', body: ['Rigid is a shelf object. Corrugated is a shipping vessel.']},
      { id: 'case-economics', heading: 'The case-study economics.', body: ['A 500-unit rigid run at $2.85/unit vs a 500-unit corrugated at $0.94/unit — but the rigid version doubled AOV and cut return rate to 0.6%.']},
    ],
  },
  {
    slug: 'how-foil-stamping-improves-luxury-packaging',
    title: 'How Foil Stamping Improves Luxury Packaging',
    excerpt: 'Real gold, silver, and holographic foils — how they work, when to use them, and how to make them read as luxury rather than kitsch.',
    category: 'Craft',
    publishedAt: 'January 5, 2025', readMinutes: 8,
    author: { name: 'Sofia Klein', role: 'Creative Director, CPL', initials: 'SK' },
    hero: { color1: '#C9A876', color2: '#5B1020', motif: 'foil' },
    tags: ['Foil', 'Craft', 'Luxury'],
    content: [
      { id: 'how-foil-works', heading: 'What foil actually is.', body: ['Foil is a mylar film with a metal-vapor coating, heat-and-pressure-bonded to your substrate via a brass die. It’s not printed. It’s applied.']},
      { id: 'when-to-use', heading: 'When foil reads luxury, when it reads cheap.', body: ['The line is smaller than you think. Restraint, registration, and substrate are the three variables that decide.']},
    ],
  },
];

export interface SuccessStory {
  slug: string;
  company: string;
  industry: string;
  founder: string;
  founderInitials: string;
  hero: { c1: string; c2: string; };
  tagline: string;
  location: string;
  established: string;
  featured?: boolean;
  rating: 5;
  quote: string;
  overview: string;
  challenge: string;
  solution: string;
  materials: string[];
  finishes: string[];
  timeline: string;
  results: { label: string; value: string; delta?: string }[];
  productType: string;
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    slug: 'lumen-skin',
    company: 'Lumen Skin & Home', industry: 'Beauty & Cosmetics',
    founder: 'Amara Osei', founderInitials: 'AO',
    hero: { c1: '#5B1020', c2: '#2E0710' }, location: 'Brooklyn, NY', established: '2021',
    featured: true, rating: 5, productType: 'Rigid Boxes with Foil Stamping',
    tagline: 'From bootstrapped launch to Sephora shelf in eleven months.',
    quote: 'Custom Packaging Lane turned our unboxing into the single most photographed moment of our launch. The foil work is unreal.',
    overview: 'Lumen launched a five-SKU luxury candle-and-skincare collection targeting the sub-$85 gift market. They needed rigid packaging that felt indistinguishable from brands three times the price.',
    challenge: 'Sourcing a manufacturer that would run 500-unit batches at rigid-box quality without a five-figure minimum — and could deliver in under four weeks to hit their launch date.',
    solution: 'A custom magnetic rigid box wrapped in soft-touch black paper with two-tier gold foil stamping (logo + inner lid crest) and a ribbon pull. Insert cradle sized for both jar and dropper SKUs.',
    materials: ['1200 gsm rigid chipboard', '130 gsm soft-touch black wrap', 'Kraft paperboard insert'],
    finishes: ['Gold foil stamping (logo)', 'Gold foil (interior crest)', 'Satin black ribbon pull', 'Embossed serial number'],
    timeline: '12 business days',
    results: [
      { label: 'AOV lift', value: '+22%', delta: 'vs prior packaging' },
      { label: 'Unboxing UGC', value: '4,100+', delta: 'first 90 days' },
      { label: 'Return rate', value: '0.6%', delta: 'category avg 4.2%' },
      { label: 'Sephora inbound', value: 'M11', delta: 'from launch' },
    ],
  },
  {
    slug: 'field-notes-co',
    company: 'Field Notes Co.', industry: 'Subscription Boxes',
    founder: 'David Reyes', founderInitials: 'DR',
    hero: { c1: '#B08A5C', c2: '#5C4A38' }, location: 'Denver, CO', established: '2019',
    featured: true, rating: 5, productType: 'Kraft Mailer Boxes at Scale',
    tagline: 'Scaling from 400 to 40,000 monthly boxes without losing the craft.',
    quote: 'We shipped 40,000 subscription boxes on a five-week deadline. Not one issue. This team is a genuine partner.',
    overview: 'A monthly outdoor-goods subscription needed to 100x their packaging run overnight after a viral moment. They came to us at 04:00 on a Sunday.',
    challenge: 'Existing supplier couldn’t handle the volume. Field Notes needed 40,000 branded kraft mailers, engineered for USPS priority, delivered in five weeks with zero color drift.',
    solution: 'A tuck-end mailer in 24pt kraft, single-color debossed logo (no ink cost), and a printed interior liner in maroon for the surprise-and-delight moment. Batched in weekly production waves.',
    materials: ['24pt uncoated kraft', 'FSC-certified interior liner paper'],
    finishes: ['Debossed logo (no ink)', 'Printed interior liner', 'Custom die-cut tuck end'],
    timeline: '5 weeks (staged delivery)',
    results: [
      { label: 'Units delivered', value: '40,102', delta: 'on schedule' },
      { label: 'Quality issues', value: '0', delta: 'zero returns' },
      { label: 'Subscriber CSAT', value: '4.9/5', delta: 'post-shipment' },
      { label: 'Reorder cycle', value: 'Quarterly', delta: 'ongoing' },
    ],
  },
  {
    slug: 'maison-no-9',
    company: 'Maison N°9', industry: 'Luxury Retail',
    founder: 'Sofia Klein', founderInitials: 'SK',
    hero: { c1: '#1A1210', c2: '#000000' }, location: 'Paris, FR', established: '2015',
    featured: true, rating: 5, productType: 'Sculptural Rigid Gift Boxes',
    tagline: 'Rebranding a Parisian heritage house without losing the collectors.',
    quote: 'Their design team caught a structural issue with our first draft that would’ve caused damage in transit. Real experts.',
    overview: 'A Parisian perfumery in its fourth decade needed a rebrand that respected its heritage while feeling contemporary enough for a younger audience. Packaging led the redesign.',
    challenge: 'Sculptural rigid box with an unusual tapered form, executed in a coated black soft-touch, with foil on all four faces. Registration was the concern — four-side foil on a curved form.',
    solution: 'A five-piece rigid construction with individual foil dies for each face, hand-registered by our press master. Interior in Bordeaux velvet-lined tray.',
    materials: ['1400 gsm rigid chipboard', 'Soft-touch black wrap', 'Bordeaux flocked interior'],
    finishes: ['Foil stamping (4-side)', 'Emboss (front crest)', 'Custom magnetic closure', 'Interior flocking'],
    timeline: '18 business days',
    results: [
      { label: 'AOV', value: '+31%', delta: 'vs prior packaging' },
      { label: 'Instagram mentions', value: '+380%', delta: 'brand hashtag' },
      { label: 'Rebrand press', value: '14', delta: 'tier-1 features' },
      { label: 'Sell-through', value: '92%', delta: 'first season' },
    ],
  },
  {
    slug: 'aura-botanica',
    company: 'Aura Botanica', industry: 'Wellness',
    founder: 'Elena Park', founderInitials: 'EP',
    hero: { c1: '#2E4A3D', c2: '#1F3226' }, location: 'Portland, OR', established: '2020',
    rating: 5, productType: 'Window-cut Kraft Boxes',
    tagline: 'Shelf-ready boxes that let the botanicals shine — literally.',
    quote: 'The window-cut variant lets our botanical candles shine on the shelf. Sales conversion up 18% since switching.',
    overview: 'A botanical candle brand with visually distinctive product needed retail packaging that revealed the product without compromising protection.',
    challenge: 'A window die-cut on an uncoated kraft substrate that could withstand shelf handling, dust, and transit without a plastic PET insert.',
    solution: 'Custom arched window die-cut with an ultra-thin PLA (bio-plastic) film insert, kept dust-free and 100% recyclable.',
    materials: ['24pt uncoated kraft', 'PLA bio-film window insert'],
    finishes: ['Arched die-cut window', 'PLA film insert', 'Single-color print', 'Deboss logo'],
    timeline: '9 business days',
    results: [
      { label: 'Shelf conversion', value: '+18%', delta: 'A/B test' },
      { label: 'Retail placements', value: '340', delta: 'in first year' },
      { label: 'Sustainability', value: '100%', delta: 'recyclable' },
    ],
  },
  {
    slug: 'northfolk-candle',
    company: 'Northfolk Candle', industry: 'Home Fragrance',
    founder: 'Marcus Tanaka', founderInitials: 'MT',
    hero: { c1: '#3D0A15', c2: '#1B040A' }, location: 'Copenhagen, DK', established: '2018',
    rating: 4, productType: 'Candle Dust Cover Boxes',
    tagline: 'A Scandinavian home fragrance brand goes global.',
    quote: 'Beautiful print quality. Only reason it’s not a 5 is I wish they offered even faster rush turnaround.',
    overview: 'A Copenhagen candle brand expanding into the US needed dust cover boxes that could ship internationally without damage.',
    challenge: 'Small runs of 250-500 units per SKU across 12 SKUs, with per-SKU color foil, delivered to both Copenhagen and Newark warehouses simultaneously.',
    solution: 'Digital-print short runs with per-SKU pantone-matched foil, dual-warehouse dispatch, and consolidated shipping.',
    materials: ['Rigid chipboard', 'Coated card wrap'],
    finishes: ['Per-SKU foil (12 colors)', 'Soft-touch lamination', 'Interior print'],
    timeline: '10 business days',
    results: [
      { label: 'SKUs shipped', value: '12', delta: 'simultaneously' },
      { label: 'US market entry', value: 'Q3 2024', delta: 'on schedule' },
    ],
  },
];

// Product collection categories (10 total)
export const COLLECTIONS = [
  { slug: 'rigid-boxes', name: 'Rigid Boxes', desc: 'Heirloom-weight chipboard boxes wrapped in printed paper. The material of luxury gift and jewelry.', count: 42, c1: '#5B1020', c2: '#2E0710' },
  { slug: 'mailer-boxes', name: 'Mailer Boxes', desc: 'Signature D2C unboxing experience — tuck-end and self-locking constructions.', count: 38, c1: '#B08A5C', c2: '#8B6A3F' },
  { slug: 'corrugated-boxes', name: 'Corrugated Boxes', desc: 'E-flute and B-flute structural boxes engineered for last-mile delivery.', count: 24, c1: '#8B7355', c2: '#5C4A38' },
  { slug: 'luxury-boxes', name: 'Luxury Boxes', desc: 'Magnetic closure, ribbon-pull, and sculptural constructions for premium gifting.', count: 31, c1: '#1A1210', c2: '#000000' },
  { slug: 'cosmetic-boxes', name: 'Cosmetic Boxes', desc: 'Precision-engineered packaging for skincare, makeup, and beauty categories.', count: 47, c1: '#E4B0BA', c2: '#B7526A' },
  { slug: 'food-boxes', name: 'Food Boxes', desc: 'FDA-compliant, grease-proof, food-safe packaging for gourmet and CPG.', count: 29, c1: '#2E4A3D', c2: '#1F3226' },
  { slug: 'cbd-boxes', name: 'CBD Boxes', desc: 'State-compliant packaging with child-resistant options for cannabis and CBD.', count: 22, c1: '#3D4D2E', c2: '#232E1B' },
  { slug: 'retail-boxes', name: 'Retail Boxes', desc: 'Shelf-ready packaging with barcoded, POS-optimized structural design.', count: 35, c1: '#C9A876', c2: '#A6885A' },
  { slug: 'shipping-boxes', name: 'Shipping Boxes', desc: 'Custom-printed corrugated cartons for e-commerce fulfillment at scale.', count: 18, c1: '#71182A', c2: '#440B18' },
  { slug: 'gift-boxes', name: 'Gift Boxes', desc: 'Ribbon, magnetic, and drawer constructions for the seasonal gift shelf.', count: 26, c1: '#8B2338', c2: '#5B1020' },
];
