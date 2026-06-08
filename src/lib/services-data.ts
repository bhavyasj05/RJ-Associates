import sCustom from "@/assets/service-custom.jpg";
import sVilla from "@/assets/service-villa.jpg";
import sDuplex from "@/assets/service-duplex.jpg";
import sTurnkey from "@/assets/service-turnkey.jpg";
import sReno from "@/assets/service-renovation.jpg";
import p1 from "@/assets/project-1.jpg";
import p2 from "@/assets/project-2.jpg";
import p3 from "@/assets/project-3.jpg";
import p4 from "@/assets/project-4.jpg";

export type ServiceIconName =
  | "Compass"
  | "HardHat"
  | "Box"
  | "Hammer"
  | "Briefcase"
  | "Sofa"
  | "LayoutGrid"
  | "Wrench";

export type ServiceDetail = {
  slug: string;
  iconName: ServiceIconName;
  shortTitle: string;
  cardDesc: string;
  hero: {
    eyebrow: string;
    title: string;
    italic?: string;
    sub: string;
    image: string;
    badges: string[];
  };
  intro: { title: string; body: string; bullets: string[] };
  included: { title: string; desc: string }[];
  differentiators: { title: string; desc: string }[];
  process: { n: string; title: string; desc: string }[];
  materials: { title: string; body: string; points: string[] };
  gallery: { img: string; title: string; meta: string }[];
  testimonials: { name: string; role: string; text: string; avatar: string }[];
  faqs: { q: string; a: string }[];
  metrics: { k: string; v: string }[];
  philosophy: string;
  ctaPrimary: string;
  ctaSecondary: string;
};

const baseGallery = [
  { img: p1, title: "Cedar Ridge Residence", meta: "Modern Villa · 4,200 sqft" },
  { img: p2, title: "Linden House", meta: "Custom Build · 3,100 sqft" },
  { img: p3, title: "Palm Court Villa", meta: "Luxury Villa · 5,800 sqft" },
  { img: p4, title: "Elm Street Duplex", meta: "Duplex · 2,900 sqft" },
];

const baseTestimonials = [
  {
    name: "Aanya & Rohan Mehta",
    role: "Homeowners, Cedar Ridge",
    text: "RJ Associates handled every detail with precision. The site was clean, the team was respectful, and the home was delivered exactly as promised.",
    avatar: "https://i.pravatar.cc/120?img=47",
  },
  {
    name: "Daniel Okafor",
    role: "Plot Owner, Palm Court",
    text: "Transparent estimates, weekly progress reports and zero hidden costs. Their engineering discipline shows in every corner of the build.",
    avatar: "https://i.pravatar.cc/120?img=12",
  },
  {
    name: "Priya Nair",
    role: "Duplex Client, Elm Street",
    text: "From the first sketch to the final handover, the team listened and delivered. The finishing and execution feel genuinely premium.",
    avatar: "https://i.pravatar.cc/120?img=32",
  },
];

const baseMetrics = [
  { k: "100+", v: "Projects Delivered" },
  { k: "10+", v: "Years Experience" },
  { k: "98%", v: "Client Satisfaction" },
  { k: "A+", v: "Quality Standards" },
];

const fullProcess = [
  { n: "01", title: "Consultation", desc: "Understand your brief, plot and budget." },
  { n: "02", title: "Site Evaluation", desc: "Survey, soil check, orientation and zoning." },
  { n: "03", title: "Design & Drawings", desc: "Architecture, structure and approvals." },
  { n: "04", title: "Estimation", desc: "Transparent line-item BOQ, locked pricing." },
  { n: "05", title: "Execution", desc: "Senior site team, weekly progress reports." },
  { n: "06", title: "Quality Inspection", desc: "Multi-stage QA at every milestone." },
  { n: "07", title: "Handover", desc: "Snag-free delivery with warranty." },
];

export const SERVICES: ServiceDetail[] = [
  {
    slug: "architects",
    iconName: "Compass",
    shortTitle: "Architects",
    cardDesc:
      "Modern architectural planning and functional residential design solutions tailored for elegant living spaces.",
    hero: {
      eyebrow: "Architectural Planning",
      title: "Architects &",
      italic: "Residential Planning",
      sub: "Modern, functional and emotionally resonant home design — from concept sketches to full architectural drawings.",
      image: sCustom,
      badges: ["Senior Architects", "Vastu-Aware Planning", "Approval-Ready Drawings"],
    },
    intro: {
      title: "Designed for how you actually live",
      body: "Our architects translate your lifestyle, plot dimensions and aspirations into thoughtfully resolved homes. Every plan is tested for ventilation, daylight, circulation and future flexibility before a single brick is laid.",
      bullets: [
        "Concept design",
        "Floor plans & elevations",
        "Vastu-aware layouts",
        "Daylight & ventilation studies",
        "Approval drawings",
      ],
    },
    included: [
      { title: "Site & Brief Study", desc: "Plot analysis, family brief and lifestyle mapping." },
      { title: "Concept Design", desc: "Massing, zoning and conceptual elevations." },
      { title: "Floor Plans", desc: "Detailed plans for every level with dimensions." },
      { title: "Elevation Design", desc: "Modern, timeless street-facing elevations." },
      { title: "Working Drawings", desc: "Construction-ready architectural drawings." },
      { title: "Approval Support", desc: "Drawings prepared per local planning norms." },
    ],
    differentiators: [
      { title: "Site-Led Design", desc: "Every plan responds to your plot, sun path and view." },
      {
        title: "Functional Layouts",
        desc: "Storage, circulation and zoning planned, not assumed.",
      },
      { title: "Vastu Sensitivity", desc: "Modern design balanced with traditional principles." },
      { title: "Approval Confidence", desc: "Drawings calibrated for smooth municipal approvals." },
      {
        title: "Engineer Coordinated",
        desc: "Architecture handed-off cleanly to structural team.",
      },
      { title: "Future-Ready", desc: "Plans accommodate growing families and upgrades." },
    ],
    process: fullProcess,
    materials: {
      title: "Drawing standards you can build from",
      body: "We deliver coordinated drawing sets — architectural, structural and MEP — so your contractor builds from a single source of truth without costly rework.",
      points: [
        "AutoCAD working drawings",
        "Dimensioned floor plans",
        "Coordinated MEP routing",
        "Detailed elevations",
        "3D reference views",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Do you only design, or also build?",
        a: "Both. We are civil engineers and contractors as well — you can engage us for design only, or as a single team through to construction.",
      },
      {
        q: "How many design revisions are included?",
        a: "Three rounds of layout revisions and two rounds of elevation revisions are standard. Additional rounds are accommodated transparently.",
      },
      {
        q: "Can you design Vastu-compliant homes?",
        a: "Yes. We balance modern design with Vastu principles where requested, without compromising layout efficiency.",
      },
      {
        q: "Do you handle planning approvals?",
        a: "We prepare municipal-compliant drawings and coordinate with local approval consultants on your behalf.",
      },
      {
        q: "What is the typical design timeline?",
        a: "Concept to working drawings usually takes 4–8 weeks depending on home size and revision rounds.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "A good plan is invisible — you simply feel that the home works. We design for daily comfort, not for photographs.",
    ctaPrimary: "Book Architect Consultation",
    ctaSecondary: "Share Your Plot Details",
  },
  {
    slug: "civil-engineers",
    iconName: "HardHat",
    shortTitle: "Civil Engineers",
    cardDesc:
      "Professional civil engineering focused on structural durability, construction quality and efficient execution.",
    hero: {
      eyebrow: "Structural Engineering",
      title: "Civil",
      italic: "Engineering",
      sub: "Engineered foundations, RCC structures and load-tested designs that protect your home for generations.",
      image: sTurnkey,
      badges: ["Licensed Engineers", "IS Code Compliant", "Soil-Tested Foundations"],
    },
    intro: {
      title: "Structures designed to outlast trends",
      body: "Our in-house civil engineers handle structural design, soil analysis and execution supervision. Every column, beam and slab is calculated to IS codes — never copy-pasted from a previous project.",
      bullets: [
        "Soil testing",
        "Foundation design",
        "RCC structural design",
        "Load calculations",
        "Site supervision",
      ],
    },
    included: [
      { title: "Soil Investigation", desc: "Bearing capacity and soil-type analysis." },
      { title: "Structural Design", desc: "Foundation, columns, beams and slab design." },
      { title: "Steel Detailing", desc: "Reinforcement schedules and bar bending." },
      { title: "Site Supervision", desc: "Engineer-led inspection at every casting." },
      { title: "Quality Testing", desc: "Cube tests and rebar checks on site." },
      { title: "Structural Reports", desc: "Documented certificates for every milestone." },
    ],
    differentiators: [
      {
        title: "Per-Site Calculations",
        desc: "Designs based on your soil and loads — never templated.",
      },
      { title: "IS Code Compliance", desc: "Every member designed to current Indian Standards." },
      { title: "Earthquake Awareness", desc: "Seismic-zone-appropriate detailing and ductility." },
      { title: "Concrete Discipline", desc: "Mix design, slump tests and curing protocols." },
      { title: "Independent QA", desc: "Engineer inspection separate from execution team." },
      { title: "Documentation", desc: "Drawings and test reports archived for your records." },
    ],
    process: fullProcess,
    materials: {
      title: "Engineering rigor at every casting",
      body: "Strong homes start invisible. We test, measure and document every structural step — so what you cannot see is exactly what protects what you can.",
      points: [
        "Soil bearing reports",
        "Structural design drawings",
        "Cube test certificates",
        "Rebar inspection logs",
        "Concrete mix design sheets",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Do you provide soil testing?",
        a: "Yes. Soil investigation is the first step before any foundation is designed. We coordinate with NABL-accredited labs.",
      },
      {
        q: "Are designs earthquake-resistant?",
        a: "All our designs follow IS 1893 seismic codes appropriate to your project's seismic zone.",
      },
      {
        q: "Can you review an existing structural design?",
        a: "Yes. We offer third-party structural review and value-engineering for plans designed elsewhere.",
      },
      {
        q: "Will I get structural drawings?",
        a: "Yes — every project receives complete structural drawings and reinforcement schedules in your handover folder.",
      },
      {
        q: "Who supervises the construction?",
        a: "A senior site engineer leads execution, supported by a project manager and visiting design engineer.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "A home is only as good as its skeleton. We engineer for the next generation, not the next photograph.",
    ctaPrimary: "Get Engineering Quote",
    ctaSecondary: "Request Site Inspection",
  },
  {
    slug: "3d-elevation",
    iconName: "Box",
    shortTitle: "3D Elevation",
    cardDesc:
      "Modern 3D elevation and exterior visualization designs that bring architectural concepts to life.",
    hero: {
      eyebrow: "Visualisation",
      title: "3D Elevation",
      italic: "& Visualisation",
      sub: "See your home before it is built — photoreal exterior renders, material studies and walkthroughs.",
      image: sVilla,
      badges: ["Photoreal Renders", "Material Mockups", "Walkthrough Videos"],
    },
    intro: {
      title: "Decide with your eyes, not your imagination",
      body: "Our 3D team builds detailed exterior models of your home — accurate to dimensions, finishes and lighting — so you approve every elevation choice with full confidence before construction.",
      bullets: [
        "Front & side elevations",
        "Photoreal renders",
        "Material samples in 3D",
        "Day & night views",
        "Walkthrough videos",
      ],
    },
    included: [
      { title: "3D Modelling", desc: "Accurate exterior model from your floor plan." },
      { title: "Material Mockups", desc: "Stone, paint, cladding samples in 3D." },
      { title: "Lighting Studies", desc: "Day, dusk and night views of the elevation." },
      { title: "Multiple Angles", desc: "Front, side and 3-quarter render views." },
      { title: "Walkthrough Video", desc: "Smooth animated tour of the exterior." },
      { title: "Revisions Included", desc: "Multiple rounds until you are satisfied." },
    ],
    differentiators: [
      { title: "Built To Scale", desc: "Renders match construction drawings exactly." },
      { title: "Real Materials", desc: "Library of actual paint, stone and tile finishes." },
      { title: "Honest Lighting", desc: "Renders that match real Indian sunlight, not filters." },
      { title: "Construction Aware", desc: "We render only what we can actually build." },
      { title: "Fast Turnaround", desc: "First-pass renders typically within 7–10 days." },
      { title: "Brochure-Ready", desc: "High-resolution outputs suitable for print and web." },
    ],
    process: fullProcess.slice(0, 5),
    materials: {
      title: "Render quality that matches reality",
      body: "Our renders are produced in industry-standard tools with real material libraries — so what you approve on screen is what gets built on site.",
      points: [
        "4K render outputs",
        "Real material textures",
        "PBR lighting workflow",
        "Editable 3D source files",
        "Walkthrough animation",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Can you render only the elevation, without building?",
        a: "Yes. 3D elevation is offered as a standalone service for owners and architects.",
      },
      {
        q: "How accurate are the renders?",
        a: "Renders are built from your actual drawings and material selections, so the final home closely matches the visualisation.",
      },
      {
        q: "How many revisions are included?",
        a: "Three render revisions are standard. Additional rounds are accommodated transparently.",
      },
      {
        q: "Do you provide walkthrough videos?",
        a: "Yes — short animated walkthroughs of the exterior are available as an add-on.",
      },
      {
        q: "What is the delivery timeline?",
        a: "First renders typically arrive within 7–10 days of receiving final drawings and material choices.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "You should never approve an elevation from a flat drawing. We render the truth, so your decisions are made with confidence.",
    ctaPrimary: "Order 3D Elevation",
    ctaSecondary: "Share Your Floor Plan",
  },
  {
    slug: "construction",
    iconName: "Hammer",
    shortTitle: "Construction",
    cardDesc:
      "Complete residential construction including foundation work, RCC structure, brickwork, finishing and supervision.",
    hero: {
      eyebrow: "Our Primary Service",
      title: "Residential",
      italic: "Construction",
      sub: "End-to-end home construction — engineered structures, premium finishing and supervised execution from foundation to keys.",
      image: sDuplex,
      badges: ["Turnkey Capable", "Senior Site Team", "On-Time Delivery"],
    },
    intro: {
      title: "From first dig to final key — one accountable team",
      body: "Construction is what we do every day. From the first excavation to the final coat of paint, RJ Associates manages your build with disciplined site management, transparent reporting and uncompromised quality control.",
      bullets: [
        "Foundation works",
        "RCC structural construction",
        "Brickwork & plastering",
        "MEP execution",
        "Finishing & handover",
      ],
    },
    included: [
      { title: "Excavation & Foundation", desc: "Engineered footing and foundation works." },
      { title: "RCC Structure", desc: "Columns, beams, slabs cast to design specs." },
      { title: "Brickwork & Plaster", desc: "Walls, partitions and precision plastering." },
      { title: "Plumbing & Electrical", desc: "Concealed MEP installation and testing." },
      { title: "Flooring & Finishing", desc: "Tile, stone, paint and joinery works." },
      { title: "Final Handover", desc: "Snag-list, cleaning and key handover." },
    ],
    differentiators: [
      {
        title: "Single Accountability",
        desc: "One team owns design, structure, finishing and handover.",
      },
      { title: "Locked Estimates", desc: "Transparent BOQ with no hidden line items." },
      { title: "Weekly Reports", desc: "Photo updates and progress logs every week." },
      { title: "Senior Site Engineer", desc: "Dedicated engineer present daily on your site." },
      { title: "Material Discipline", desc: "Branded steel, cement and tested aggregates only." },
      { title: "On-Time Guarantee", desc: "Milestones tied to contract — delays trigger credits." },
    ],
    process: fullProcess,
    materials: {
      title: "Premium materials, audited every step",
      body: "We work only with branded, certified materials and audit every truck on arrival. Your home deserves nothing less than verified quality.",
      points: [
        "Branded TMT steel",
        "53-grade OPC cement",
        "M25+ design-mix concrete",
        "Tested aggregates",
        "Premium finishing materials",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Do you offer turnkey construction?",
        a: "Yes. Turnkey is our core offering — one contract, one timeline, one team from foundation to handover.",
      },
      {
        q: "How is pricing structured?",
        a: "We offer per-square-foot packages and full BOQ-based estimates. Both are transparent and locked at signing.",
      },
      {
        q: "How long does a typical home take?",
        a: "Most homes complete in 9–14 months depending on size, finishing level and approvals.",
      },
      {
        q: "Do you handle approvals?",
        a: "Yes. Planning, structural and statutory approvals are part of our scope.",
      },
      {
        q: "Will I receive progress updates?",
        a: "Yes — weekly photo updates, milestone reports and a single point of contact throughout.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "Construction is a craft of small disciplines — clean sites, honest materials and engineers who care. We do not compromise on any of them.",
    ctaPrimary: "Get Construction Estimate",
    ctaSecondary: "Schedule Site Visit",
  },
  {
    slug: "consulting",
    iconName: "Briefcase",
    shortTitle: "Consulting",
    cardDesc:
      "Expert construction consulting including budget planning, site guidance, material selection and project support.",
    hero: {
      eyebrow: "Advisory",
      title: "Construction",
      italic: "Consulting",
      sub: "Independent guidance on budgeting, materials, contracts and site quality — for owners building with another team.",
      image: sReno,
      badges: ["Owner-Side Advisor", "Independent Audits", "Transparent Reports"],
    },
    intro: {
      title: "An expert on your side of the table",
      body: "Building with someone else's contractor? We act as your owner-side consultant — reviewing estimates, auditing site work, validating materials and protecting your investment from start to finish.",
      bullets: [
        "Budget review",
        "Estimate validation",
        "Material selection",
        "Site quality audits",
        "Contract guidance",
      ],
    },
    included: [
      {
        title: "Initial Brief Review",
        desc: "Understanding your project, contractor and concerns.",
      },
      { title: "Estimate Audit", desc: "Line-by-line review of contractor BOQ." },
      { title: "Material Guidance", desc: "Curated material recommendations and supplier lists." },
      { title: "Site Inspections", desc: "Periodic visits with photo-documented reports." },
      { title: "Quality Audits", desc: "Independent QA at structural and finishing stages." },
      { title: "Closing Review", desc: "Snag-list and handover validation." },
    ],
    differentiators: [
      { title: "Owner-Side Loyalty", desc: "We work for you, never for the contractor." },
      { title: "Independent Reports", desc: "Site reports written without commercial bias." },
      { title: "Hidden-Cost Detection", desc: "We flag inflated rates and missing scope items." },
      { title: "Material Knowledge", desc: "Years of supplier intelligence at your service." },
      {
        title: "Dispute Mediation",
        desc: "Calm, technical mediation between owner and contractor.",
      },
      { title: "Documentation", desc: "Every visit and decision archived in writing." },
    ],
    process: fullProcess.slice(0, 5),
    materials: {
      title: "Reports you can act on",
      body: "Our consulting reports are written in plain language with photos, measurements and clear recommendations — not jargon.",
      points: [
        "Photo-documented site reports",
        "BOQ comparison sheets",
        "Material specification sheets",
        "Quality audit checklists",
        "Snag-list summaries",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Do you consult on projects you are not building?",
        a: "Yes. Owner-side consulting is offered specifically for homes built by other contractors.",
      },
      {
        q: "How often do you visit the site?",
        a: "Visits are scheduled by milestone — typically foundation, plinth, slab, finishing and handover, plus on-call visits as needed.",
      },
      {
        q: "Can you review my BOQ before signing?",
        a: "Absolutely. Pre-contract estimate review is one of our most requested services.",
      },
      {
        q: "Will my contractor cooperate?",
        a: "Most contractors welcome an organised owner-side consultant. We engage respectfully and professionally.",
      },
      {
        q: "How is consulting priced?",
        a: "We offer per-visit, monthly retainer and full-project consulting packages — tailored to your scope.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "An informed owner builds a better home. Our job is to make sure you are never the least-informed person on your own site.",
    ctaPrimary: "Book Consultation Call",
    ctaSecondary: "Send Project Details",
  },
  {
    slug: "renovation-finishing",
    iconName: "Wrench",
    shortTitle: "Renovation & Finishing",
    cardDesc:
      "Practical renovation, repair, finishing, painting, tile, plumbing and electrical works for homes and buildings.",
    hero: {
      eyebrow: "Finishing Works",
      title: "Renovation &",
      italic: "Finishing",
      sub: "Neat, durable finishing works — repairs, painting, tiles, electrical, plumbing and final touches — delivered by one accountable team.",
      image: sVilla,
      badges: ["Painting", "Tile Work", "Electrical & Plumbing"],
    },
    intro: {
      title: "Finishing that makes a space usable, clean and long-lasting",
      body: "Our finishing team handles the practical work that gives a building its final quality: smooth walls, reliable electrical and plumbing coordination, clean tile lines, waterproofing, painting and repair works.",
      bullets: [
        "Painting and wall finishing",
        "Tile and flooring works",
        "Electrical coordination",
        "Plumbing repairs",
        "Waterproofing and finishing",
      ],
    },
    included: [
      { title: "Repair Works", desc: "Civil repairs, patching and surface correction." },
      { title: "Painting", desc: "Wall and exterior painting with proper surface preparation." },
      { title: "Tile & Flooring", desc: "Flooring, wall tiles and skirting with clean alignment." },
      {
        title: "Electrical Works",
        desc: "Wiring coordination, switches, fixtures and safety checks.",
      },
      { title: "Plumbing", desc: "Leak repairs, fittings and coordinated plumbing support." },
      { title: "Final Handover", desc: "Clean completion with site review and finishing checks." },
    ],
    differentiators: [
      { title: "Clean Execution", desc: "Neat sequencing so finished surfaces stay protected." },
      { title: "Budget Control", desc: "Clear material choices and practical alternatives." },
      {
        title: "Reliable Trades",
        desc: "Experienced painters, masons, electricians and plumbers.",
      },
      { title: "Durable Materials", desc: "Materials chosen for daily use, not only appearance." },
      { title: "Site Coordination", desc: "One team coordinates multiple finishing trades." },
      { title: "Aftercare Support", desc: "Defect checks and support after handover." },
    ],
    process: fullProcess.slice(0, 6),
    materials: {
      title: "Materials selected for durability",
      body: "We recommend finishing materials by performance, maintenance needs and budget fit, so the output looks good and lasts longer.",
      points: [
        "Quality paints and primers",
        "Reliable electrical fittings",
        "Durable plumbing fixtures",
        "Proper waterproofing products",
        "Good-grade tiles and adhesives",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Do you take up small renovation jobs?",
        a: "Yes. We handle repairs, painting, tiles, plumbing, electrical and finishing works based on scope.",
      },
      {
        q: "Can you work within a lower budget?",
        a: "Yes. We suggest practical material choices that control cost while keeping the output neat and durable.",
      },
      {
        q: "How long do finishing works take?",
        a: "Timeline depends on the scope, but we share a clear schedule before work starts.",
      },
      {
        q: "Do you coordinate multiple trades?",
        a: "Yes. Our team coordinates civil, electrical, plumbing, painting and tile work together.",
      },
      {
        q: "Will I get a clear estimate?",
        a: "Yes. We provide a transparent scope and estimate before execution.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "Good finishing is practical, neat and durable. We focus on work that improves daily use without stretching the budget unnecessarily.",
    ctaPrimary: "Plan Renovation Work",
    ctaSecondary: "Book Site Visit",
  },
  {
    slug: "layouts",
    iconName: "LayoutGrid",
    shortTitle: "Layouts",
    cardDesc:
      "Smart layout planning solutions designed for efficient space utilisation, functionality and future expansion.",
    hero: {
      eyebrow: "Space Planning",
      title: "Smart",
      italic: "Layouts",
      sub: "Efficient, future-flexible layouts that get the most out of every square foot of your plot.",
      image: sDuplex,
      badges: ["Plot-Specific", "Vastu-Aware", "Future-Flexible"],
    },
    intro: {
      title: "The right plan changes everything",
      body: "Before structure, before finishes, before anything — there is the plan. Our layout team studies your plot, family and future to deliver a floor plan that respects light, movement, privacy and growth.",
      bullets: [
        "Plot evaluation",
        "Multiple layout options",
        "Vastu-aware planning",
        "Carpet area maximisation",
        "Expansion-ready design",
      ],
    },
    included: [
      { title: "Plot Study", desc: "Dimensions, orientation and surrounding context." },
      { title: "Brief Workshop", desc: "Family needs, lifestyle and future goals." },
      { title: "Layout Options", desc: "2–3 floor plan variations to compare." },
      { title: "Carpet Area Report", desc: "Built-up vs carpet calculations transparent." },
      { title: "Vastu Review", desc: "Optional Vastu-aligned layout adjustments." },
      { title: "Final Plan", desc: "Approved layout ready for elevation & structure." },
    ],
    differentiators: [
      { title: "Three Real Options", desc: "Genuine alternatives to compare, not minor variants." },
      { title: "Carpet-First Thinking", desc: "Maximise usable area before chasing built-up." },
      { title: "Privacy Zoning", desc: "Public, semi-private and private zones planned." },
      { title: "Light & Air", desc: "Cross ventilation and daylight built into every plan." },
      { title: "Future Phasing", desc: "Plans accommodate later additions cleanly." },
      { title: "Approval-Ready", desc: "Layouts respect FAR, setbacks and local norms." },
    ],
    process: fullProcess.slice(0, 4),
    materials: {
      title: "Drawings clear enough to live with",
      body: "Layout deliverables are clean, dimensioned drawings you can read, share and build from — not abstract bubble diagrams.",
      points: [
        "Dimensioned floor plans",
        "Furniture layout options",
        "Carpet area reports",
        "Setback & FAR compliance",
        "Print-ready PDFs",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Can I get layouts before signing for construction?",
        a: "Yes. Layout planning is available as a standalone service with a fixed fee.",
      },
      {
        q: "How many layout options do I receive?",
        a: "Two to three meaningfully different floor plans, plus revisions on the one you select.",
      },
      {
        q: "Do layouts respect local building rules?",
        a: "Yes. Setbacks, FAR and height limits are factored from the first sketch.",
      },
      {
        q: "Can layouts be Vastu-compliant?",
        a: "Yes. We offer Vastu-aware layouts where requested, balanced with modern functionality.",
      },
      {
        q: "How long does layout planning take?",
        a: "Typically 10–14 days from brief workshop to final approved plan.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "Square feet are easy. Usable, beautiful, breathing square feet — that is the real work of a good layout.",
    ctaPrimary: "Plan My Layout",
    ctaSecondary: "Share Plot Dimensions",
  },
  {
    slug: "civil-allied-works",
    iconName: "Wrench",
    shortTitle: "A-Z Civil Allied Works",
    cardDesc:
      "Comprehensive allied civil works including plumbing, electrical, waterproofing, painting, tile work and finishing.",
    hero: {
      eyebrow: "Allied Civil Services",
      title: "A–Z Civil",
      italic: "Allied Works",
      sub: "Plumbing, electricals, waterproofing, painting, tiling and finishing — every allied service under one accountable roof.",
      image: sReno,
      badges: ["All Trades In-House", "Single Accountability", "Workmanship Warranty"],
    },
    intro: {
      title: "One team for every allied trade",
      body: "Stop juggling five contractors. Our allied works division handles every finishing, MEP and remedial trade your home needs — coordinated, scheduled and warrantied as a single service.",
      bullets: [
        "Plumbing & sanitary",
        "Electrical works",
        "Waterproofing",
        "Painting & POP",
        "Tile & stone work",
      ],
    },
    included: [
      { title: "Plumbing & Sanitary", desc: "Concealed and exposed plumbing systems." },
      { title: "Electrical Works", desc: "Wiring, panels, switches and lighting." },
      { title: "Waterproofing", desc: "Roof, bathroom, balcony and basement systems." },
      { title: "Painting & POP", desc: "Premium wall and exterior paint, POP punning." },
      { title: "Tile & Stone Work", desc: "Floor, wall and façade tile and stone." },
      { title: "Repairs & Finishing", desc: "Crack repairs, snag-fixes and touch-ups." },
    ],
    differentiators: [
      { title: "All Trades In-House", desc: "No subcontractor blame games — one team owns it." },
      { title: "Coordinated Scheduling", desc: "Trades sequenced to avoid rework and damage." },
      {
        title: "Branded Materials",
        desc: "Trusted brands across pipes, paints and waterproofing.",
      },
      { title: "Workmanship Warranty", desc: "Documented warranty on every allied trade." },
      { title: "Clean Site Standard", desc: "Daily cleanup and protected finishes." },
      { title: "Single Invoice", desc: "One contract, one quote, one accountable team." },
    ],
    process: fullProcess.slice(0, 6),
    materials: {
      title: "Branded materials across every trade",
      body: "We standardise on trusted brands so quality is predictable across plumbing, paints, electricals and waterproofing — no surprises after handover.",
      points: [
        "Astral / Supreme plumbing",
        "Havells / Anchor electricals",
        "Dr. Fixit / Sika waterproofing",
        "Asian / Berger paints",
        "Premium tile & stone",
      ],
    },
    gallery: baseGallery,
    testimonials: baseTestimonials,
    faqs: [
      {
        q: "Can I hire only specific trades?",
        a: "Yes. Each allied service can be engaged independently or as a bundle.",
      },
      {
        q: "Is waterproofing warrantied?",
        a: "Yes — waterproofing carries a multi-year defect warranty depending on system used.",
      },
      {
        q: "Do you handle remedial works on existing homes?",
        a: "Absolutely. Repair, retrofitting and finishing upgrades are a major part of our allied works.",
      },
      {
        q: "How is scheduling coordinated?",
        a: "A single project manager sequences all trades so finishes are never damaged by later work.",
      },
      {
        q: "Are materials included in the quote?",
        a: "We offer both supply-and-install and labour-only quotes — your choice.",
      },
    ],
    metrics: baseMetrics,
    philosophy:
      "Allied work is where most homes quietly fail. We give it the same engineering attention we give to structure.",
    ctaPrimary: "Get Allied Works Quote",
    ctaSecondary: "Request Site Inspection",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}
