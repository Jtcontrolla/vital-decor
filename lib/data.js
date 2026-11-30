// Content for the Vital Decor DC prototype.
// Photography: Unsplash (Unsplash License — free for commercial use). Images are referenced
// by Unsplash photo ID and resized/format-negotiated by Unsplash's CDN (see lib/imageLoader.js).
// Projects and testimonials below are SAMPLE DEMONSTRATION CONTENT until verified
// company projects and genuine client testimonials are supplied.

export const IMG = {
  livingWarm: "1600210492486-724fe5c67fb0",
  livingGlass: "1600210492493-0946911123ea",
  livingArched: "1600210491892-03d54c0aaf87",
  livingGrey: "1600121848594-d8644e57abab",
  livingOak: "1600566753104-685f4f24cb4d",
  livingPool: "1600566753151-384129cf4e3e",
  livingStair: "1600566753086-00f18fb6b3ea",
  livingTimber: "1600607687939-ce8a6c25118c",
  livingDark: "1599696848652-f0ff23bc911f",
  livingMinimal: "1513694203232-719a280e022f",
  livingSoft: "1598928506311-c55ded91a20c",
  stairLiving: "1600047508788-786f3865b4b9",
  glassInterior: "1600573472550-8090b5e0745e",
  kitchenOak: "1600585152220-90363fe7e115",
  kitchenGold: "1565538810643-b5bdb714032a",
  kitchenBright: "1600489000022-c2086d79f9d4",
  kitchenWhite: "1556912173-3bb406ef7e77",
  diningGlass: "1600607687920-4e2a09cf159d",
  diningApt: "1560185007-cde436f6a4d0",
  bedroomMinimal: "1600607687644-c7171b42498f",
  bedroomSoft: "1595526114035-0d45ed16cfbf",
  bedroomClassic: "1505693416388-ac5ce068fe85",
  bathMarble: "1600607688066-890987f18a86",
  bathDark: "1600566752355-35792bedcfea",
  bathGrey: "1604709177225-055f99402ea3",
  bathBright: "1584622650111-993a426fbf0a",
  officeMoody: "1593062096033-9a26b09da705",
  officeGreen: "1600494603989-9650cf6ddd3d",
  officeLoft: "1600508774634-4e11d34730e2",
  officeLounge: "1524758631624-e2822e304c36",
  officeConcrete: "1497366811353-6870744d04b2",
  pendant: "1524484485831-a92ffc0de03f",
  houseDusk: "1600585154340-be6161a56a0c",
  houseBlack: "1600585154363-67eb9e2e2099",
  houseFacade: "1600585154526-990dced4db0d",
  houseTimber: "1600566753190-17f0baa2a6c3",
  houseNight: "1600566753376-12c8ab7fb75b",
  houseTree: "1600607688969-a5bfcd646154",
  houseGable: "1600563438938-a9a27216b4f5",
  houseModern: "1600047509807-ba8f99d2cdde",
  housePerforated: "1600573472592-401b489a3cdc",
  mansionPool: "1613490493576-7fde63acd811",
  villaWhite: "1613977257363-707ba9348227",
  villaPool: "1600596542815-ffad4c1539a9",
  mansionModern: "1580587771525-78b9dba3b914",
  resortPool: "1571003123894-1f0594d2b5d9",
  housePool: "1512917774080-9991f1c4c750",
};

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Inspiration", href: "/inspiration" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES = [
  {
    slug: "residential-interior-design",
    no: "01",
    title: "Residential Interior Design",
    short: "Homes composed around the way you live — calm, personal and quietly luxurious.",
    body:
      "From a single room to a complete residence, we choreograph layout, materials, lighting and furnishings into one coherent atmosphere. Every decision is tested against how you actually live: morning light, evening rituals, the way family gathers.",
    image: IMG.livingWarm,
    deliverables: ["Concept & mood direction", "Full interior documentation", "FF&E specification", "Site supervision"],
  },
  {
    slug: "commercial-interior-design",
    no: "02",
    title: "Commercial Interior Design",
    short: "Workplaces, hospitality and retail spaces that carry a brand with conviction.",
    body:
      "We design offices, lounges, boutiques and hospitality venues that perform for the people using them and express the identity behind them — durable specification, acoustic comfort and a strong sense of arrival.",
    image: IMG.officeLoft,
    deliverables: ["Brand-led spatial concept", "Workplace strategy", "Code-aware detailing", "Phased delivery"],
  },
  {
    slug: "architectural-design",
    no: "03",
    title: "Architectural Design",
    short: "Extensions, façades and interior architecture with lasting proportion.",
    body:
      "Our architectural team shapes volumes, openings and structure so the interior begins with the building itself — ceiling heights, sightlines, apertures and the relationship between inside and out.",
    image: IMG.houseDusk,
    deliverables: ["Massing & façade studies", "Interior architecture", "Permit drawing coordination", "Consultant management"],
  },
  {
    slug: "space-planning",
    no: "04",
    title: "Space Planning",
    short: "Intelligent layouts that unlock flow, light and storage.",
    body:
      "Before colour or furniture, there is flow. We study circulation, zoning and proportion to make every square foot work harder — often discovering space our clients didn't know they had.",
    image: IMG.glassInterior,
    deliverables: ["Measured survey", "Zoning & circulation options", "Furniture layouts", "Storage strategy"],
  },
  {
    slug: "furniture-and-styling",
    no: "05",
    title: "Furniture & Styling",
    short: "Curated pieces, custom joinery and the final layer of art and objects.",
    body:
      "We source from independent makers and international ateliers, design bespoke pieces where nothing else will do, and style each room with art, textiles and objects that feel collected rather than purchased.",
    image: IMG.livingTimber,
    deliverables: ["Furniture curation", "Bespoke pieces", "Art & object sourcing", "Installation day styling"],
  },
  {
    slug: "renovation-and-remodelling",
    no: "06",
    title: "Renovation & Remodelling",
    short: "Transformations of existing homes, handled end to end.",
    body:
      "Kitchens, bathrooms, whole-floor remodels and historic restorations — we manage design, trades and programme so the process feels as considered as the result.",
    image: IMG.kitchenOak,
    deliverables: ["Condition assessment", "Design & specification", "Contractor tendering", "Project management"],
  },
  {
    slug: "lighting-design",
    no: "07",
    title: "Lighting Design",
    short: "Layered light that shapes mood from dawn to late evening.",
    body:
      "Light is the material we use most. We layer ambient, task and accent lighting with dimming scenes and warm colour temperatures so each space has a daytime clarity and an evening glow.",
    image: IMG.pendant,
    deliverables: ["Lighting concept", "Fixture specification", "Control scenes", "Decorative lighting curation"],
  },
  {
    slug: "interior-consultation",
    no: "08",
    title: "Interior Consultation",
    short: "Focused expert guidance for a room, a decision or a direction.",
    body:
      "Not every project needs a full commission. Our consultations offer a senior designer's eye on palette, layout, purchases or a renovation plan — clear advice you can act on immediately.",
    image: IMG.livingArched,
    deliverables: ["In-home or virtual session", "Written recommendations", "Palette & material board", "Shopping list"],
  },
];

export const PROJECT_CATEGORIES = ["All", "Residential", "Apartment", "Mansion", "Renovation", "Commercial"];

export const PROJECTS = [
  {
    slug: "the-horizon-residence",
    title: "The Horizon Residence",
    category: "Mansion",
    type: "Modern Mansion · Full Interior",
    location: "Potomac, Maryland",
    year: 2025,
    area: "9,400 sq ft",
    duration: "14 months",
    cover: IMG.houseDusk,
    excerpt: "A timber-and-glass family residence where every room is oriented toward the treeline at dusk.",
    concept:
      "The brief asked for a home that disappears into evening. We pulled the palette directly from the site — weathered oak, smoked bronze, mineral plaster — and organised the plan around a sequence of framed views that culminate in a double-height living room facing west.",
    overview:
      "Working alongside the project architect from schematic design, Vital Decor DC delivered the complete interior: interior architecture, joinery, lighting, furniture and art. Ceiling planes were lowered at thresholds and lifted in gathering spaces to give the plan a natural rhythm.",
    materials: ["Rift-sawn white oak", "Smoked bronze metalwork", "Lime-washed plaster", "Honed travertine", "Bouclé & raw linen"],
    palette: [
      { name: "Dusk Oak", hex: "#8A6A4F" },
      { name: "Mineral", hex: "#D9CFC2" },
      { name: "Bronze", hex: "#6E5236" },
      { name: "Charcoal", hex: "#2C2825" },
      { name: "Linen", hex: "#EEE7DC" },
    ],
    gallery: [IMG.houseDusk, IMG.livingOak, IMG.kitchenOak, IMG.bedroomMinimal, IMG.bathMarble, IMG.houseNight],
  },
  {
    slug: "maison-noir",
    title: "Maison Noir",
    category: "Apartment",
    type: "Penthouse · Interior Architecture",
    location: "Georgetown, Washington DC",
    year: 2024,
    area: "3,200 sq ft",
    duration: "9 months",
    cover: IMG.livingDark,
    excerpt: "A dark, enveloping penthouse of concrete, smoked timber and pools of warm light.",
    concept:
      "Maison Noir inverts the expected bright apartment. Deep tones absorb the city glare, while carefully placed light picks out texture — board-marked concrete, fluted walnut, brushed brass — making the rooms feel intimate at any hour.",
    overview:
      "We gutted the existing unit to its slab, re-planned the layout around a central gallery, and designed all joinery in-house. Lighting was conceived as a series of scenes that move from crisp daytime clarity to a low, golden evening mood.",
    materials: ["Board-marked concrete", "Fluted smoked walnut", "Nero Marquina marble", "Brushed brass", "Wool & mohair"],
    palette: [
      { name: "Noir", hex: "#1C1917" },
      { name: "Walnut", hex: "#4A3426" },
      { name: "Concrete", hex: "#8C8781" },
      { name: "Brass", hex: "#B08D57" },
      { name: "Smoke", hex: "#D2CCC4" },
    ],
    gallery: [IMG.livingDark, IMG.officeMoody, IMG.bathDark, IMG.bathGrey, IMG.houseFacade],
  },
  {
    slug: "the-solace-apartment",
    title: "The Solace Apartment",
    category: "Apartment",
    type: "Luxury Apartment · Furnishing & Styling",
    location: "Navy Yard, Washington DC",
    year: 2025,
    area: "1,850 sq ft",
    duration: "5 months",
    cover: IMG.livingGlass,
    excerpt: "A soft, sun-washed riverside apartment designed as a retreat from the working week.",
    concept:
      "Solace is about exhale. Rounded forms, layered neutrals and natural fibres quiet the open plan, while a single run of oak joinery ties kitchen, dining and living into one composed volume.",
    overview:
      "Delivered as a furnishing and styling commission with light-touch remodelling of the kitchen and primary suite. Most furniture was sourced from independent makers; the dining table and media wall were designed bespoke.",
    materials: ["European white oak", "Natural linen", "Travertine", "Hand-thrown ceramics", "Wool bouclé"],
    palette: [
      { name: "Shell", hex: "#F1EBE2" },
      { name: "Sand", hex: "#D4C3AB" },
      { name: "Oak", hex: "#A98863" },
      { name: "Olive", hex: "#6F6B4F" },
      { name: "Umber", hex: "#4B3B2E" },
    ],
    gallery: [IMG.livingGlass, IMG.livingWarm, IMG.diningApt, IMG.bedroomSoft, IMG.kitchenGold],
  },
  {
    slug: "villa-serenity",
    title: "Villa Serenity",
    category: "Mansion",
    type: "Modern Villa · Interior & Outdoor Living",
    location: "McLean, Virginia",
    year: 2023,
    area: "11,200 sq ft",
    duration: "18 months",
    cover: IMG.mansionPool,
    excerpt: "A luminous white villa where the pool terrace is treated as the principal living room.",
    concept:
      "Serenity dissolves the line between inside and out. Floor finishes run continuously from living room to terrace, pocketing glass walls open the ground floor entirely, and the outdoor rooms receive the same furniture and lighting care as the interiors.",
    overview:
      "A full interior and landscape-living commission: interiors, outdoor kitchen, pool pavilion, lighting and furnishing for a family that entertains year-round.",
    materials: ["Limestone paving", "White oak", "Venetian plaster", "Teak", "Performance linen"],
    palette: [
      { name: "Chalk", hex: "#F4F1EC" },
      { name: "Limestone", hex: "#DCD3C4" },
      { name: "Teak", hex: "#8B6544" },
      { name: "Pool", hex: "#8FB3B5" },
      { name: "Graphite", hex: "#3A3835" },
    ],
    gallery: [IMG.mansionPool, IMG.villaWhite, IMG.villaPool, IMG.livingPool, IMG.glassInterior],
  },
  {
    slug: "the-modern-retreat",
    title: "The Modern Retreat",
    category: "Commercial",
    type: "Hospitality · Wellness Retreat",
    location: "Middleburg, Virginia",
    year: 2024,
    area: "16,000 sq ft",
    duration: "12 months",
    cover: IMG.resortPool,
    excerpt: "A members' wellness retreat designed around stillness, water and slow evening light.",
    concept:
      "Every space in the Retreat lowers the heart rate: a restrained palette, acoustic softness, low warm light and long views toward water. Wayfinding happens through material shifts rather than signage.",
    overview:
      "Vital Decor DC led the interior design for lounges, treatment rooms, the pool pavilion and a members' work lounge — including custom furniture and a site-wide lighting strategy.",
    materials: ["Tadelakt plaster", "Charred cedar", "Honed limestone", "Raw silk", "Aged brass"],
    palette: [
      { name: "Mist", hex: "#E6E2DA" },
      { name: "Clay", hex: "#B79A80" },
      { name: "Cedar", hex: "#5A4030" },
      { name: "Sage", hex: "#9AA08C" },
      { name: "Ink", hex: "#232628" },
    ],
    gallery: [IMG.resortPool, IMG.officeLounge, IMG.pendant, IMG.bathMarble, IMG.officeLoft],
  },
  {
    slug: "the-contemporary-residence",
    title: "The Contemporary Residence",
    category: "Renovation",
    type: "Whole-House Renovation",
    location: "Chevy Chase, Maryland",
    year: 2024,
    area: "5,600 sq ft",
    duration: "11 months",
    cover: IMG.houseTimber,
    excerpt: "A 1960s house reworked into a warm, light-filled contemporary home for a growing family.",
    concept:
      "We kept the honest mid-century bones and added warmth: vertical timber cladding, an opened-up ground floor and a new glazed dining room that pulls the garden into daily life.",
    overview:
      "A complete renovation and remodel including new kitchen, bathrooms, joinery throughout and a re-planned upper floor. We managed the contractor programme from strip-out to final styling.",
    materials: ["Vertical cedar cladding", "Oiled oak flooring", "Microcement", "Terrazzo", "Blackened steel"],
    palette: [
      { name: "Cedar", hex: "#9C7350" },
      { name: "Paper", hex: "#F2EEE8" },
      { name: "Stone", hex: "#BDB4A8" },
      { name: "Moss", hex: "#5F6450" },
      { name: "Steel", hex: "#2E2E2E" },
    ],
    gallery: [IMG.houseTimber, IMG.livingTimber, IMG.diningGlass, IMG.livingStair, IMG.kitchenBright],
  },
];

export const CATEGORIES = [
  { key: "living", title: "Living Rooms", image: IMG.livingOak, count: 6 },
  { key: "bedroom", title: "Bedrooms", image: IMG.bedroomMinimal, count: 4 },
  { key: "kitchen", title: "Kitchens", image: IMG.kitchenOak, count: 5 },
  { key: "dining", title: "Dining Rooms", image: IMG.diningGlass, count: 3 },
  { key: "bathroom", title: "Bathrooms", image: IMG.bathMarble, count: 4 },
  { key: "office", title: "Home Offices", image: IMG.officeMoody, count: 3 },
  { key: "apartment", title: "Luxury Apartments", image: IMG.livingGlass, count: 4 },
  { key: "mansion", title: "Modern Mansions", image: IMG.mansionModern, count: 5 },
  { key: "outdoor", title: "Outdoor Spaces", image: IMG.resortPool, count: 4 },
];

export const ROOMS = CATEGORIES.map(({ key, title }) => ({ key, title }));
export const STYLES = ["Warm Minimal", "Organic Modern", "Dark Luxe", "Contemporary", "Classic"];

const ins = (id, title, room, style, w = 3, h = 4) => ({ id, title, room, style, w, h });

export const INSPIRATION = [
  ins(IMG.livingOak, "Oak-lined hearth lounge", "living", "Warm Minimal", 4, 3),
  ins(IMG.livingDark, "Concrete & timber evening lounge", "living", "Dark Luxe", 3, 4),
  ins(IMG.kitchenOak, "Oak island kitchen", "kitchen", "Warm Minimal", 4, 3),
  ins(IMG.bathMarble, "Marble wet room", "bathroom", "Contemporary", 3, 4),
  ins(IMG.livingWarm, "Botanical living with leather", "living", "Organic Modern", 4, 3),
  ins(IMG.bedroomMinimal, "Quiet primary suite", "bedroom", "Warm Minimal", 4, 3),
  ins(IMG.officeMoody, "Low-lit study desk", "office", "Dark Luxe", 3, 4),
  ins(IMG.mansionPool, "Infinity edge terrace", "mansion", "Contemporary", 4, 3),
  ins(IMG.diningGlass, "Glazed garden dining", "dining", "Contemporary", 4, 3),
  ins(IMG.livingGlass, "Riverside apartment living", "apartment", "Organic Modern", 4, 3),
  ins(IMG.bathDark, "Charcoal spa bathroom", "bathroom", "Dark Luxe", 3, 4),
  ins(IMG.resortPool, "Cabana pool at dusk", "outdoor", "Organic Modern", 4, 3),
  ins(IMG.livingArched, "Arched windows & fireplace", "living", "Classic", 4, 3),
  ins(IMG.kitchenGold, "Brass tap & marble counter", "kitchen", "Classic", 4, 3),
  ins(IMG.houseDusk, "Timber house at dusk", "mansion", "Warm Minimal", 4, 3),
  ins(IMG.bathGrey, "Round mirrors, stone basin", "bathroom", "Contemporary", 3, 4),
  ins(IMG.diningApt, "Apartment dining nook", "dining", "Classic", 4, 3),
  ins(IMG.livingTimber, "Timber-wrapped living", "living", "Organic Modern", 4, 3),
  ins(IMG.villaWhite, "White villa pool court", "outdoor", "Contemporary", 4, 3),
  ins(IMG.bedroomSoft, "Soft neutral bedroom", "bedroom", "Warm Minimal", 4, 3),
  ins(IMG.officeGreen, "Green study corner", "office", "Organic Modern", 4, 3),
  ins(IMG.livingPool, "Lounge facing the pool", "apartment", "Contemporary", 4, 3),
  ins(IMG.houseNight, "Lantern house", "mansion", "Dark Luxe", 4, 3),
  ins(IMG.pendant, "Single pendant study", "dining", "Warm Minimal", 4, 3),
  ins(IMG.glassInterior, "Glass pavilion living", "apartment", "Contemporary", 3, 4),
  ins(IMG.bedroomClassic, "Tufted classic bedroom", "bedroom", "Classic", 4, 3),
  ins(IMG.kitchenBright, "Bright family kitchen", "kitchen", "Contemporary", 4, 3),
  ins(IMG.villaPool, "Rooftop terrace villa", "outdoor", "Contemporary", 4, 3),
  ins(IMG.officeLounge, "Workspace lounge", "office", "Contemporary", 4, 3),
  ins(IMG.mansionModern, "Modern mansion façade", "mansion", "Contemporary", 4, 3),
];

export const PHILOSOPHY = [
  { k: "Functionality", t: "Rooms that work as beautifully on an ordinary Tuesday as they do in photographs." },
  { k: "Aesthetics", t: "Proportion, restraint and a single strong idea carried through every detail." },
  { k: "Materials", t: "Honest, tactile materials chosen to age gracefully and gain character with use." },
  { k: "Lighting", t: "Layered natural and artificial light designed for every hour of the day." },
  { k: "Spatial Harmony", t: "Flow, sightlines and scale tuned so each space feels effortlessly balanced." },
  { k: "Personalisation", t: "Your rituals, collections and history shape the design — never a template." },
];

export const PROCESS = [
  {
    no: "01",
    title: "Discovery",
    time: "Week 1–2",
    text: "We listen first — site visit, measured survey, lifestyle interview and budget alignment. You'll leave with a clear brief and scope.",
    points: ["Consultation & site visit", "Lifestyle & brief workshop", "Budget & programme framing"],
    image: IMG.livingArched,
  },
  {
    no: "02",
    title: "Concept Development",
    time: "Week 3–5",
    text: "Mood, palette and spatial ideas come together in a concept presentation with plans, references and an initial material story.",
    points: ["Mood & material direction", "Layout options", "Concept presentation"],
    image: IMG.livingOak,
  },
  {
    no: "03",
    title: "Design Development",
    time: "Week 6–10",
    text: "We refine the chosen concept into detailed drawings: joinery, lighting, elevations and furniture layouts, with photoreal-quality references.",
    points: ["Detailed drawings", "Joinery & lighting design", "Cost planning"],
    image: IMG.stairLiving,
  },
  {
    no: "04",
    title: "Material Selection",
    time: "Week 8–12",
    text: "Samples on the table — stone, timber, textiles, hardware. We curate, test in your light and finalise every specification.",
    points: ["Physical sample boards", "Furniture & lighting curation", "Final specification"],
    image: IMG.kitchenGold,
  },
  {
    no: "05",
    title: "Execution",
    time: "Programme-led",
    text: "We coordinate trades, suppliers and site visits, protecting the design intent and keeping you informed with weekly reports.",
    points: ["Contractor coordination", "Site supervision", "Procurement & logistics"],
    image: IMG.kitchenOak,
  },
  {
    no: "06",
    title: "Final Reveal",
    time: "Handover",
    text: "Installation, styling and the moment you walk in. We hand over a complete home — care guides, warranties and all.",
    points: ["Installation & styling", "Walkthrough & handover", "Aftercare"],
    image: IMG.livingGlass,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "They understood how we wanted to feel at home before we could put it into words. Every evening the house still surprises us.",
    name: "Sample Client A.",
    role: "Private residence · Potomac, MD",
    project: "the-horizon-residence",
  },
  {
    quote:
      "Calm, precise and genuinely collaborative. The process was as considered as the finished apartment.",
    name: "Sample Client B.",
    role: "Penthouse · Georgetown, DC",
    project: "maison-noir",
  },
  {
    quote:
      "Our members comment on the atmosphere the moment they arrive. The lighting alone changed the business.",
    name: "Sample Client C.",
    role: "Hospitality operator · Middleburg, VA",
    project: "the-modern-retreat",
  },
];

export const CONTACT = {
  email: "studio@vitaldecordc.com",
  phone: "+1 (202) 000-0000",
  address: "Studio address — to be confirmed, Washington, DC",
  hours: "Mon–Fri · 9:00–18:00 ET",
};
