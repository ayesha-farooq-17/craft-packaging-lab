// Curated packaging inspiration gallery items

export interface InspirationItem {
  slug: string;
  title: string;
  brand: string;
  industry: string;
  boxType: string;
  material: string;
  printing: string;
  finishes: string[];
  image: string;
  gallery: string[];
  description: string;
  height: 'sm' | 'md' | 'lg' | 'tall';
  color: string; // dominant color for hover overlay
}

const IMG = {
  L1: 'https://images.unsplash.com/photo-1709090844277-f737b3d6ffcf?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  L2: 'https://images.unsplash.com/photo-1716540103530-cc33cdd20cde?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  L3: 'https://images.unsplash.com/photo-1595246135406-803418233494?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  L4: 'https://images.unsplash.com/photo-1595246007497-15e0ed4b8d96?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  G1: 'https://images.unsplash.com/photo-1674620213535-9b2a2553ef40?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  G2: 'https://images.unsplash.com/photo-1592903297149-37fb25202dfa?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  G3: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  U1: 'https://images.unsplash.com/photo-1598538433732-109ce42f81c3?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  U2: 'https://images.unsplash.com/photo-1669292618143-8e0337388811?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  U3: 'https://images.unsplash.com/photo-1609840112990-4265448268d1?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  P1: 'https://images.unsplash.com/photo-1760804876166-aae5861ec7c1?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  P2: 'https://images.unsplash.com/photo-1760804876422-7efb73b58048?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  P3: 'https://images.unsplash.com/photo-1704118548781-43f5987e2300?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  P4: 'https://images.unsplash.com/photo-1759563871375-d5b140f6646e?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  R1: 'https://images.unsplash.com/photo-1698376621004-70ce754157d1?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  R2: 'https://images.unsplash.com/photo-1607166452427-7e4477079cb9?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  D1: 'https://images.unsplash.com/photo-1617825295690-28ae56c56135?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  C1: 'https://images.unsplash.com/photo-1667266543254-505cf5b16ec4?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  C2: 'https://images.unsplash.com/photo-1676570092589-a6c09ecbb373?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  C3: 'https://images.unsplash.com/photo-1583209814683-c023dd293cc6?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  C4: 'https://images.unsplash.com/photo-1631730486572-226d1f595b68?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  PR1: 'https://images.unsplash.com/photo-1577705998148-6da4f3963bc8?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  PR2: 'https://images.unsplash.com/photo-1656543802898-41c8c46683a7?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  PR3: 'https://images.unsplash.com/photo-1573376670774-4427757f7963?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  K1: 'https://images.unsplash.com/photo-1575833948662-cc99178abbb8?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  K2: 'https://images.unsplash.com/photo-1659167035363-8f2d55100659?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  K3: 'https://images.unsplash.com/photo-1575833947349-69324d765146?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  K4: 'https://images.unsplash.com/photo-1532630174493-69e1fe9fead2?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  F1: 'https://images.unsplash.com/photo-1618154589258-97d74f330ef1?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  F2: 'https://images.unsplash.com/photo-1559897888-1740aa4d9f49?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  F3: 'https://images.unsplash.com/photo-1618470341957-dc61f2aa50d1?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  F4: 'https://images.unsplash.com/photo-1598132521173-9023a3357da7?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  CG1: 'https://images.unsplash.com/photo-1517196084897-498e0abd7c2d?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  CG2: 'https://images.unsplash.com/photo-1640193698858-31565d448f90?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  EM1: 'https://images.unsplash.com/photo-1658652303200-171403578620?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
  M1: 'https://images.unsplash.com/photo-1617611313649-fbddfaa37b52?crop=entropy&cs=srgb&fm=jpg&w=1200&q=80',
};

export const IMAGES = IMG;

export const INSPIRATION: InspirationItem[] = [
  { slug: 'obsidian-magnetic', title: 'Obsidian Magnetic Rigid', brand: 'Maison N°9', industry: 'Luxury Retail', boxType: 'Magnetic Boxes', material: 'Rigid Board', printing: 'Pantone', finishes: ['Foil Stamping', 'Embossing', 'Soft Touch'], image: IMG.L1, gallery: [IMG.L1, IMG.L2, IMG.F1], description: 'A soft-touch black magnetic rigid box with two-tier gold foil stamping. Interior finished in flocked bordeaux.', height: 'tall', color: '#1A1210' },
  { slug: 'kraft-mailer-collection', title: 'Kraft Mailer Collection', brand: 'Field Notes Co.', industry: 'E-commerce', boxType: 'Mailer Boxes', material: 'Kraft', printing: 'Inside Printing', finishes: ['Debossing'], image: IMG.K1, gallery: [IMG.K1, IMG.K2, IMG.U3], description: 'Uncoated 24pt kraft mailer with printed interior liner and debossed logo mark. Zero-ink exterior.', height: 'md', color: '#B08A5C' },
  { slug: 'lumen-candle-cover', title: 'Lumen Candle Dust Cover', brand: 'Lumen Skin', industry: 'Cosmetics', boxType: 'Rigid Boxes', material: 'Rigid Board', printing: 'CMYK', finishes: ['Foil Stamping', 'Ribbon', 'Magnetic Closure'], image: IMG.L2, gallery: [IMG.L2, IMG.L3, IMG.F2], description: 'A tall rigid dust cover in maroon with gold foil crest and satin ribbon pull.', height: 'lg', color: '#5B1020' },
  { slug: 'aura-window-kraft', title: 'Aura Window-Cut Kraft', brand: 'Aura Botanica', industry: 'Bakery', boxType: 'Display Boxes', material: 'Kraft', printing: 'Outside Printing', finishes: ['Window Cut', 'Debossing'], image: IMG.K2, gallery: [IMG.K2, IMG.K3, IMG.D1], description: 'Arched die-cut window on uncoated kraft with a bio-film insert. Shelf-ready and 100% recyclable.', height: 'md', color: '#8B6A3F' },
  { slug: 'noir-perfume-drawer', title: 'Noir Perfume Drawer', brand: 'Palma', industry: 'Cosmetics', boxType: 'Drawer Boxes', material: 'Rigid Board', printing: 'Pantone', finishes: ['Foil Stamping', 'Spot UV', 'Soft Touch'], image: IMG.C1, gallery: [IMG.C1, IMG.C2, IMG.F3], description: 'Sculptural drawer construction with gold foil crest and soft-touch black wrap.', height: 'tall', color: '#3D0A15' },
  { slug: 'oro-gift-set', title: 'Oro Gift Set', brand: 'Oro', industry: 'Gift Packaging', boxType: 'Luxury Boxes', material: 'Premium Paper', printing: 'CMYK', finishes: ['Foil Stamping', 'Ribbon'], image: IMG.G1, gallery: [IMG.G1, IMG.G2, IMG.G3], description: 'A gift-worthy two-piece with gold ribbon closure and metallic foil trim.', height: 'md', color: '#C9A876' },
  { slug: 'northfolk-tumbler', title: 'Northfolk Tumbler Cover', brand: 'Northfolk Candle', industry: 'Retail', boxType: 'Two Piece Boxes', material: 'Coated Card', printing: 'Pantone', finishes: ['Matte Lamination', 'Spot UV'], image: IMG.L3, gallery: [IMG.L3, IMG.L4, IMG.C3], description: 'A matte-laminated coated card with spot UV logo on the front face.', height: 'md', color: '#71182A' },
  { slug: 'field-corrugated-ship', title: 'Field E-flute Shipping', brand: 'Field Notes Co.', industry: 'E-commerce', boxType: 'Shipping Boxes', material: 'Corrugated', printing: 'Outside Printing', finishes: ['Debossing'], image: IMG.CG1, gallery: [IMG.CG1, IMG.CG2, IMG.K4], description: '32-ECT corrugated with printed exterior graphic and stamped return card.', height: 'sm', color: '#8B7355' },
  { slug: 'blkwood-cbd', title: 'BLKWOOD CBD Compliant', brand: 'BLKWOOD', industry: 'CBD', boxType: 'Tuck End Boxes', material: 'Rigid Board', printing: 'Pantone', finishes: ['Embossing', 'Matte Lamination'], image: IMG.EM1, gallery: [IMG.EM1, IMG.F4, IMG.L4], description: 'Compliant CBD tuck-end box with embossed identity and matte finish.', height: 'lg', color: '#2E4A3D' },
  { slug: 'cantilever-tech', title: 'Cantilever Tech Sleeve', brand: 'Cantilever', industry: 'Electronics', boxType: 'Two Piece Boxes', material: 'Rigid Board', printing: 'Double Side Printing', finishes: ['Soft Touch', 'Foil Stamping'], image: IMG.P1, gallery: [IMG.P1, IMG.P2, IMG.P3], description: 'A precision-engineered rigid sleeve for high-end tech accessories.', height: 'md', color: '#1A1210' },
  { slug: 'studio-kin-cosmetic', title: 'Studio Kin Cosmetics', brand: 'Studio Kin', industry: 'Cosmetics', boxType: 'Rigid Boxes', material: 'Coated Card', printing: 'CMYK', finishes: ['Foil Stamping', 'Spot UV'], image: IMG.C2, gallery: [IMG.C2, IMG.C4, IMG.F1], description: 'Cosmetic rigid box with iridescent foil and glossy spot UV highlights.', height: 'lg', color: '#B7526A' },
  { slug: 'norda-fashion', title: 'Norda Apparel Rigid', brand: 'Norda', industry: 'Fashion', boxType: 'Rigid Boxes', material: 'Rigid Board', printing: 'CMYK', finishes: ['Debossing', 'Soft Touch'], image: IMG.R1, gallery: [IMG.R1, IMG.R2, IMG.L1], description: 'Signature debossed apparel box in soft-touch off-white.', height: 'md', color: '#EEEAE3' },
  { slug: 'hale-food', title: 'Hale & Co Food Box', brand: 'Hale & Co.', industry: 'Food', boxType: 'Corrugated Boxes', material: 'Corrugated', printing: 'Outside Printing', finishes: ['Matte Lamination'], image: IMG.CG2, gallery: [IMG.CG2, IMG.CG1, IMG.K1], description: 'Grease-proof, food-safe corrugated with printed exterior branding.', height: 'sm', color: '#8B7355' },
  { slug: 'palma-jewelry', title: 'Palma Jewelry Case', brand: 'Palma', industry: 'Jewelry', boxType: 'Magnetic Boxes', material: 'Rigid Board', printing: 'Pantone', finishes: ['Foil Stamping', 'Embossing', 'Ribbon'], image: IMG.L4, gallery: [IMG.L4, IMG.L1, IMG.F1], description: 'Compact jewelry magnetic box with velvet interior and dual foil crest.', height: 'sm', color: '#3D0A15' },
  { slug: 'ecom-mailer-serial', title: 'E-com Mailer Serial', brand: 'Multiple Brands', industry: 'E-commerce', boxType: 'Mailer Boxes', material: 'Corrugated', printing: 'Outside Printing', finishes: ['Matte Lamination'], image: IMG.U1, gallery: [IMG.U1, IMG.U2, IMG.U3], description: 'A high-volume mailer series in matte-laminated corrugated with numbered edition.', height: 'md', color: '#5C4A38' },
];

export const INDUSTRY_FILTERS = ['Cosmetics','Food','CBD','Electronics','Jewelry','Fashion','Bakery','Retail','E-commerce','Gift Packaging','Luxury Retail'];
export const BOXTYPE_FILTERS = ['Rigid Boxes','Mailer Boxes','Corrugated Boxes','Shipping Boxes','Luxury Boxes','Display Boxes','Drawer Boxes','Magnetic Boxes','Two Piece Boxes','Tuck End Boxes'];
export const MATERIAL_FILTERS = ['Kraft','Cardboard','Corrugated','Rigid Board','Eco Friendly Materials','Premium Paper','Coated Card'];
export const PRINTING_FILTERS = ['CMYK','Pantone','Inside Printing','Outside Printing','Double Side Printing'];
export const FINISH_FILTERS = ['Foil Stamping','Embossing','Debossing','Spot UV','Matte Lamination','Gloss Lamination','Soft Touch','Window Cut','Ribbon','Magnetic Closure'];
