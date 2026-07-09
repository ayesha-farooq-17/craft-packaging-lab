export type MaterialKey = 'kraft' | 'rigid' | 'corrugated' | 'coated';
export type PrintingKey = 'digital' | 'offset' | 'screen';

export interface ProductConfig {
  material: MaterialKey;
  size: string;
  quantity: number;
  printing: PrintingKey;
  windowCut: boolean;
  addons: string[];
}

export const DEFAULT_CONFIG: ProductConfig = {
  material: 'rigid',
  size: '4x4x6',
  quantity: 250,
  printing: 'digital',
  windowCut: false,
  addons: ['foil'],
};

export const MATERIALS: Record<MaterialKey, {
  key: MaterialKey; name: string; color: string; roughness: number; metalness: number; clearcoat: number;
  benefits: string[]; description: string; ecoScore: number; weight: string;
}> = {
  kraft: {
    key: 'kraft', name: 'Kraft',
    color: '#B08A5C', roughness: 0.95, metalness: 0.0, clearcoat: 0.0,
    benefits: ['100% recyclable', 'FSC certified fibers', 'Warm organic texture', 'Biodegradable'],
    description: 'Warm, uncoated kraft fiber — the most sustainable option, with a natural texture that pairs beautifully with foil accents.',
    ecoScore: 98, weight: '18–24 pt',
  },
  rigid: {
    key: 'rigid', name: 'Rigid Chipboard',
    color: '#5B1020', roughness: 0.32, metalness: 0.08, clearcoat: 0.75,
    benefits: ['Premium weight', 'Gift-worthy heft', 'Superior structural integrity', 'Full-color printing'],
    description: 'The heavyweight choice — dense chipboard wrapped in printed paper. The material of luxury gift and jewelry boxes.',
    ecoScore: 78, weight: '1200 gsm',
  },
  corrugated: {
    key: 'corrugated', name: 'E-flute Corrugated',
    color: '#8B7355', roughness: 0.88, metalness: 0.0, clearcoat: 0.05,
    benefits: ['Shock absorption', 'Lightweight strength', 'Recyclable', 'Cost-effective at scale'],
    description: 'Fluted corrugated board with a smooth print liner — protective, sustainable, ideal for shipping-ready candles.',
    ecoScore: 92, weight: '32 ECT',
  },
  coated: {
    key: 'coated', name: 'Coated Card (C1S)',
    color: '#FAF8F5', roughness: 0.18, metalness: 0.02, clearcoat: 0.95,
    benefits: ['Crisp offset printing', 'Vivid color reproduction', 'Smooth clay-coated surface', 'Retail-shelf ready'],
    description: 'Clay-coated card with a bright printable surface for the sharpest color and detail reproduction.',
    ecoScore: 82, weight: '14–24 pt',
  },
};

export const SIZES = [
  { key: '3x3x4', label: '3 × 3 × 4 in', use: 'Votive candles', priceMod: 0.85 },
  { key: '4x4x6', label: '4 × 4 × 6 in', use: 'Standard jar', priceMod: 1.0 },
  { key: '5x5x8', label: '5 × 5 × 8 in', use: 'Large tumbler', priceMod: 1.35 },
  { key: '6x6x10', label: '6 × 6 × 10 in', use: 'Pillar / tin', priceMod: 1.7 },
];

export const PRINTING = [
  { key: 'digital' as PrintingKey, label: 'Digital', desc: 'Best for short runs, photographic detail, and quick turnaround.', minQty: 100 },
  { key: 'offset' as PrintingKey, label: 'Offset', desc: 'Best for high-volume runs, vivid Pantone accuracy, and finest detail.', minQty: 1000 },
  { key: 'screen' as PrintingKey, label: 'Screen Print', desc: 'Best for tactile ink, single-color logos, and heritage finishes.', minQty: 500 },
];

export const QUANTITIES = [100, 250, 500, 1000, 2500, 5000];

export const ADDONS = [
  { key: 'foil', label: 'Foil Stamping', price: '$0.28/unit', desc: 'Real metallic foil in gold, silver, rose, or custom Pantone.' },
  { key: 'emboss', label: 'Embossing', price: '$0.22/unit', desc: 'Sculpted brass die presses logo into the material.' },
  { key: 'deboss', label: 'Debossing', price: '$0.20/unit', desc: 'Recessed impression — subtle, tactile, refined.' },
  { key: 'spotuv', label: 'Spot UV', price: '$0.18/unit', desc: 'High-gloss varnish on selected areas.' },
  { key: 'softtouch', label: 'Soft Touch', price: '$0.15/unit', desc: 'Velvet matte laminate finish.' },
  { key: 'ribbon', label: 'Ribbon Pull', price: '$0.35/unit', desc: 'Satin ribbon for gift-worthy opening.' },
  { key: 'inside', label: 'Inside Printing', price: '$0.25/unit', desc: 'Full-color print on the interior surface.' },
  { key: 'insert', label: 'Custom Insert', price: '$0.45/unit', desc: 'Die-cut foam or paperboard insert cradle.' },
];

export const FEATURES = [
  { icon: 'shield', title: 'Durable Construction', body: 'Multi-ply chipboard walls engineered to protect delicate candle vessels through transit.' },
  { icon: 'printer', title: 'Premium Printing', body: 'HP Indigo digital and Heidelberg offset presses with Pantone color matching.' },
  { icon: 'leaf', title: 'Eco Friendly', body: 'FSC-certified stocks, soy-based inks, and fully recyclable materials.' },
  { icon: 'utensils', title: 'Food-Safe Options', body: 'FDA-compliant coatings available for candles that share space with edibles.' },
  { icon: 'sparkles', title: 'Luxury Finishes', body: 'Foil, emboss, spot UV, and soft-touch laminate — hand-inspected.' },
  { icon: 'pen', title: 'Free Design Support', body: 'A dedicated packaging designer prepares dielines and 3D mockups — no charge.' },
  { icon: 'zap', title: 'Fast Turnaround', body: '8–12 business days from artwork approval, with 4-day rush available.' },
  { icon: 'truck', title: 'Free Shipping', body: 'Complimentary domestic shipping on orders of 500 units or more.' },
];

export const BESTSELLERS = [
  { slug: 'candle-rigid', name: 'Rigid Candle Boxes', tag: 'Best-seller', color: '#5B1020', gradient: 'from-maroon-700 to-maroon-900' },
  { slug: 'candle-kraft', name: 'Kraft Candle Sleeves', tag: 'Eco', color: '#B08A5C', gradient: 'from-[#B08A5C] to-[#8B6A3F]' },
  { slug: 'candle-window', name: 'Window-Cut Boxes', tag: 'Retail', color: '#2E4A3D', gradient: 'from-[#2E4A3D] to-[#1F3226]' },
  { slug: 'candle-tuck', name: 'Tuck-End Cartons', tag: 'Fast turnaround', color: '#1A1210', gradient: 'from-ink to-black' },
  { slug: 'candle-shrink', name: 'Shrink Sleeves', tag: 'Compact', color: '#E4B0BA', gradient: 'from-[#E4B0BA] to-[#B7526A]' },
  { slug: 'candle-magnetic', name: 'Magnetic Gift Boxes', tag: 'Luxury', color: '#C9A876', gradient: 'from-gold to-gold-dark' },
];

export const RELATED = [
  { slug: 'soap-boxes', name: 'Custom Soap Boxes', priceFrom: '$0.42' },
  { slug: 'cosmetic-boxes', name: 'Cosmetic Boxes', priceFrom: '$0.58' },
  { slug: 'perfume-boxes', name: 'Perfume Boxes', priceFrom: '$0.76' },
  { slug: 'lip-balm-boxes', name: 'Lip Balm Boxes', priceFrom: '$0.28' },
  { slug: 'bath-bomb-boxes', name: 'Bath Bomb Boxes', priceFrom: '$0.34' },
  { slug: 'diffuser-boxes', name: 'Diffuser Boxes', priceFrom: '$0.62' },
];

export const PROCESS = [
  { n: '01', k: 'Design', body: 'Send us your artwork or ideas. Our designer prepares a print-ready dieline and 3D mockup within 24 hours.' },
  { n: '02', k: 'Prototype', body: 'A physical, hand-finished prototype ships to your studio within 5 days for real-world evaluation.' },
  { n: '03', k: 'Approval', body: 'Approve digital proofs, prototype, and final artwork through our shared client portal.' },
  { n: '04', k: 'Production', body: 'HP Indigo and Heidelberg presses run the job with real-time color matching by our press operators.' },
  { n: '05', k: 'Quality Check', body: 'Every batch is hand-inspected against a signed control sample — nothing ships without approval.' },
  { n: '06', k: 'Shipping', body: 'Boxed on pallets, tracked door-to-door, insured, and duty-inclusive for international destinations.' },
];

export const REVIEWS = [
  { author: 'Amara O.', company: 'Lumen Skin & Home', rating: 5, verified: true, initials: 'AO', body: 'The gold foil on our rigid candle boxes is absolutely stunning — our unboxing videos went viral. Turnaround was 9 days flat.' },
  { author: 'David R.', company: 'Field Notes Co.', rating: 5, verified: true, initials: 'DR', body: 'We reorder every quarter. Consistent color, consistent quality, zero drama. The kraft with debossed logo is a signature.' },
  { author: 'Sofia K.', company: 'Maison N°9', rating: 5, verified: true, initials: 'SK', body: 'Their design team caught a structural issue with our first draft that would’ve caused damage in transit. Real experts.' },
  { author: 'Marcus T.', company: 'Northfolk Candle', rating: 4, verified: true, initials: 'MT', body: 'Beautiful print quality. Only reason it’s not a 5 is I wish they offered even faster rush turnaround.' },
  { author: 'Elena P.', company: 'Aura Botanica', rating: 5, verified: true, initials: 'EP', body: 'The window-cut variant lets our botanical candles shine on the shelf. Sales conversion up 18% since switching.' },
];

export const PRODUCT_FAQ = [
  { q: 'What is the minimum order quantity for candle dust cover boxes?', a: 'Our MOQ is 100 units for digitally printed candle dust covers and 500 units for offset-printed runs. There’s no upper limit — we regularly produce enterprise volumes.' },
  { q: 'Are your candle dust cover boxes food-safe?', a: 'Yes. We offer FDA-compliant coatings suitable for candles that may share packaging space with edibles or bath products. Ask your account manager for the food-safe spec sheet.' },
  { q: 'Can I add a window cut-out to see the candle inside?', a: 'Absolutely. We offer standard rectangular, arched, and custom-shape die-cut windows with optional PET film inserts to keep the interior dust-free.' },
  { q: 'How thick are the boxes?', a: 'Standard rigid chipboard is 1200 gsm (~2mm) wrapped in a printed 130 gsm text sheet. Kraft options are 18–24 pt. Custom weights available.' },
  { q: 'Do you provide the die-line for my designer?', a: 'Yes — within 24 hours of receiving your dimensions we’ll email a print-ready die-line in AI, PDF, and 3D preview formats.' },
  { q: 'What’s the turnaround from order to delivery?', a: 'Standard turnaround is 8–12 business days from artwork approval. Rush production is available in 4 business days for a 25% expedite fee.' },
];

export function estimatePrice(config: ProductConfig): { unit: number; total: number } {
  const base = 0.72; // base per-unit rigid 4x4x6
  const size = SIZES.find(s => s.key === config.size)?.priceMod || 1.0;
  const matMod: Record<MaterialKey, number> = { kraft: 0.82, rigid: 1.0, corrugated: 0.9, coated: 0.95 };
  const qtyBreaks = [
    { q: 100, mult: 1.6 }, { q: 250, mult: 1.25 }, { q: 500, mult: 1.0 },
    { q: 1000, mult: 0.85 }, { q: 2500, mult: 0.72 }, { q: 5000, mult: 0.62 },
  ];
  const qty = qtyBreaks.reduce((acc, b) => config.quantity >= b.q ? b : acc, qtyBreaks[0]);
  const printMod = config.printing === 'offset' ? 0.9 : config.printing === 'screen' ? 1.05 : 1.0;
  const addonCosts: Record<string, number> = { foil: 0.28, emboss: 0.22, deboss: 0.20, spotuv: 0.18, softtouch: 0.15, ribbon: 0.35, inside: 0.25, insert: 0.45 };
  const addonSum = config.addons.reduce((s, k) => s + (addonCosts[k] || 0), 0);
  const windowMod = config.windowCut ? 0.16 : 0;
  const unit = base * size * matMod[config.material] * qty.mult * printMod + addonSum + windowMod;
  const total = unit * config.quantity;
  return { unit, total };
}
