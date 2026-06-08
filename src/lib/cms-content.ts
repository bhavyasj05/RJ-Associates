import rjLogo from "@/assets/rj-logo.png";
import projectSite1 from "@/assets/rj-project-site-1.jpeg";
import projectSite2 from "@/assets/rj-project-site-2.jpeg";
import projectSite3 from "@/assets/rj-project-site-3.jpeg";
import projectCompleted1 from "@/assets/rj-project-completed-1.jpeg";
import projectCompleted3 from "@/assets/rj-project-completed-3.jpeg";
import projectCompleted4 from "@/assets/rj-project-completed-4.jpeg";
import { SERVICES } from "./services-data";

export type CmsImage = {
  id: string;
  title: string;
  alt: string;
  src: string;
  folder: string;
};

export type CmsVideo = {
  id: string;
  title: string;
  description: string;
  src: string;
  display: "hidden" | "hero" | "gallery";
};

export type CmsDocument = {
  id: string;
  title: string;
  description: string;
  src: string;
  type: "pdf" | "docx" | "xlsx" | "pptx" | "other";
  folder: string;
  status: "published" | "draft" | "archived";
};

export type CmsPage = {
  id: string;
  title: string;
  path: string;
  status: "published" | "draft";
  summary: string;
};

export type WebsiteContent = typeof defaultWebsiteContent;

export const defaultWebsiteContent = {
  auth: {
    role: "Admin",
    email: "admin@rjassociates.local",
    password: "admin123",
  },
  global: {
    brandName: "RJ Associates",
    tagline: "Building on Perfection",
    logo: rjLogo,
    phone: "+91 99808 66080",
    secondaryPhone: "080 2990 4456",
    email: "nmraju44@gmail.com",
    address:
      "#4, Chinmayi, Behind Navadeep School, Basavanapura Main Road, Devesandra, K.R. Puram, Bangalore - 560036",
    hours: "Mon - Sat: 9:00 AM - 7:00 PM",
    whatsapp: "https://wa.me/10000000000",
    copyright: "RJ Associates - Civil Engineers, Contractors & Allied Works.",
    socialFacebook: "#",
    socialInstagram: "#",
    socialLinkedIn: "#",
    mapUrl: "https://maps.google.com",
    headerCtaLabel: "Get Free Consultation",
    headerCtaUrl: "#cta",
  },
  seo: {
    siteName: "RJ Associates",
    metaTitle: "RJ Associates Builders - Civil Construction & Contracting",
    metaDescription:
      "RJ Associates offers civil engineering, residential construction, commercial construction, 3D elevation, layout planning, and allied civil works across Bangalore.",
    keywords:
      "RJ Associates, construction Bangalore, civil engineers, residential construction, 3D elevation",
    ogImage: rjLogo,
    canonicalUrl: "http://127.0.0.1:8080/",
    twitterTitle: "RJ Associates Builders",
    twitterDescription: "Civil engineering and construction services across Bangalore.",
  },
  home: {
    hero: {
      eyebrow: "Bangalore's Trusted Construction Partner",
      title: "22+ Years of Excellence in Civil",
      italic: "Construction & Contracting",
      description:
        "From residential dreams to commercial ventures, RJ Associates delivers quality construction with transparency, expertise, and unmatched craftsmanship.",
      primaryButton: "Get Free Consultation",
      secondaryButton: "View Our Projects",
      image: rjLogo,
      stats: [
        { k: "22+", v: "Years of Experience" },
        { k: "500+", v: "Projects Completed" },
        { k: "100%", v: "Client Satisfaction" },
      ],
    },
    services: {
      eyebrow: "Our Services",
      title: "Complete Construction Solutions",
      sub: "From planning to execution, we offer end-to-end construction services tailored to your needs and budget.",
      items: [
        {
          icon: "HardHat",
          title: "Civil Engineering & Contracting",
          slug: "civil-engineers",
          desc: "Complete civil engineering solutions from foundation to finish with expert project management.",
        },
        {
          icon: "Building2",
          title: "Residential Construction",
          slug: "construction",
          desc: "Building dream homes with quality materials and craftsmanship that stands the test of time.",
          featured: true,
        },
        {
          icon: "Briefcase",
          title: "Commercial Construction",
          slug: "consulting",
          desc: "Modern commercial spaces designed for functionality, aesthetics, and business success.",
        },
        {
          icon: "Sofa",
          title: "Renovation & Finishing",
          slug: "civil-allied-works",
          desc: "Upgrade existing spaces with practical finishing, repair, painting, tile, electrical, and plumbing works.",
        },
        {
          icon: "Ruler",
          title: "3D Elevation",
          slug: "3d-elevation",
          desc: "Visualize your project before construction with stunning 3D architectural renderings.",
        },
        {
          icon: "LayoutGrid",
          title: "Layout Planning",
          slug: "layouts",
          desc: "Optimized floor plans and layouts designed for maximum space utilization and comfort.",
        },
        {
          icon: "Wrench",
          title: "A-Z Civil Allied Works",
          slug: "civil-allied-works",
          desc: "Plumbing, electrical work, waterproofing, painting, tile work, and finishing under one accountable team.",
        },
      ],
    },
    process: {
      eyebrow: "Our Process",
      title: "From consultation to confident handover",
      sub: "A clear workflow for civil construction, elevation design, layout planning, finishing, and allied works.",
      steps: [
        {
          n: "01",
          title: "Free Consultation",
          desc: "Discuss your vision, needs, budget, and timeline.",
        },
        {
          n: "02",
          title: "Site Visit",
          desc: "Understand the site, access, measurements, and practical constraints.",
        },
        {
          n: "03",
          title: "Planning & Design",
          desc: "Develop layouts, 3D elevations, BOQ, and project estimate.",
        },
        {
          n: "04",
          title: "Civil Execution",
          desc: "Execute construction with experienced engineers and site supervision.",
        },
        {
          n: "05",
          title: "Finishing & Allied Works",
          desc: "Coordinate finishing, MEP, repair, painting, and allied civil works.",
        },
        {
          n: "06",
          title: "Final Handover",
          desc: "Complete checks, client review, and project handover.",
        },
      ],
    },
    why: {
      eyebrow: "Why Choose Us",
      title: "Building on Perfection",
      sub: "The standards that help RJ Associates earn trust across Bangalore and Karnataka.",
      items: [
        {
          icon: "Award",
          title: "22+ Years Experience",
          desc: "Proven track record in construction since 2002.",
        },
        {
          icon: "Check",
          title: "Quality Construction",
          desc: "Premium materials and a skilled workforce.",
        },
        { icon: "Clock", title: "On-Time Delivery", desc: "Projects completed as scheduled." },
        {
          icon: "ShieldCheck",
          title: "Transparent Pricing",
          desc: "No hidden costs, clear estimates.",
        },
        {
          icon: "Building2",
          title: "Middle-Class Budget Focus",
          desc: "Effective, good-looking construction for middle-class families with lower budgets and high-quality output.",
        },
        {
          icon: "MessageCircle",
          title: "Personal Attention",
          desc: "Clear communication and project guidance from start to finish.",
        },
      ],
    },
    projects: {
      eyebrow: "Our Portfolio",
      title: "Projects That Speak Quality",
      sub: "A focused look at completed homes, active construction work, and elevation-led residential finishes.",
      items: [
        {
          img: projectCompleted1,
          title: "Completed Residential Building",
          meta: "Completed residence",
          desc: "A finished residential project showing clean elevation detailing, practical planning, and durable exterior execution.",
          location: "Bangalore residential zone",
          status: "Completed",
          to: "/projects/completed-residential-building",
        },
        {
          img: projectSite2,
          title: "On-Site Construction Progress",
          meta: "Current work updates",
          desc: "Track ongoing construction stages with site photos, location notes, and building progress details.",
          location: "East Bangalore",
          status: "In Progress",
          to: "/projects/ongoing",
        },
        {
          img: projectCompleted3,
          title: "Modern Home Elevation",
          meta: "Modern elevation",
          desc: "A modern residential elevation with simple lines, usable frontage, and a polished final finish.",
          location: "Bangalore independent home",
          status: "Completed",
          to: "/projects/modern-home-elevation",
        },
      ],
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What Our Clients Say",
      sub: "Don't just take our word for it. Here's what our clients have to say about their experience with RJ Associates.",
      items: [
        {
          name: "Rajesh Kumar",
          role: "Whitefield, Bangalore - 3BHK Villa Construction",
          text: "RJ Associates built our dream home with exceptional quality. Dr. Raju's personal attention to detail made all the difference. Highly recommended!",
          avatar: rjLogo,
        },
        {
          name: "Priya Sharma",
          role: "K.R. Puram, Bangalore - Residential Renovation",
          text: "The finishing and renovation work by RJ Associates transformed our apartment. Professional team, timely completion, and within budget.",
          avatar: rjLogo,
        },
        {
          name: "Venkatesh Murthy",
          role: "Marathahalli, Bangalore - Commercial Building",
          text: "We chose RJ Associates for our commercial project and they delivered beyond expectations. Their 22 years of experience really shows in their work.",
          avatar: rjLogo,
        },
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Everything you wanted to ask.",
      sub: "Short, clear answers about RJ Associates, our services, and how to reach us.",
      items: [
        {
          q: "What services does RJ Associates provide?",
          a: "RJ Associates provides civil engineering and contracting, residential construction, commercial construction, 3D elevation, layout planning, renovation, finishing, and A-Z civil allied works.",
        },
        {
          q: "Where is RJ Associates located?",
          a: "RJ Associates is located at #4, Chinmayi, Behind Navadeep School, Basavanapura Main Road, Devesandra, K.R. Puram, Bangalore - 560036.",
        },
        {
          q: "How much experience does the company have?",
          a: "RJ Associates has 22+ years of excellence in civil engineering, construction, and contracting, with 500+ completed projects and 1000+ happy clients.",
        },
        {
          q: "Can I request a free consultation?",
          a: "Yes. You can contact RJ Associates for a free consultation to discuss your project vision, requirements, and budget.",
        },
        {
          q: "What are the working hours?",
          a: "RJ Associates is open Monday to Saturday from 9:00 AM to 7:00 PM.",
        },
      ],
    },
    cta: {
      eyebrow: "Let's talk",
      title: "Ready to Build Your",
      italic: "Dream Project?",
      description:
        "Get in touch with us today for a free consultation. Let's discuss your vision and turn it into reality.",
      primaryButton: "Get Free Consultation",
      secondaryButton: "Contact Our Team",
    },
  },
  projectDetails: {
    completed: [
      {
        slug: "completed-residential-building",
        status: "published",
        displayOrder: "1",
        title: "Completed Residential Building",
        eyebrow: "Completed Residence",
        image: projectCompleted1,
        location: "Bangalore residential zone",
        type: "Residential construction and exterior finishing",
        clientName: "Residential Client",
        industry: "Residential Construction",
        category: "Completed Project",
        startDate: "2023",
        endDate: "2024",
        technologiesUsed: "RCC frame, masonry, exterior finishing",
        intro:
          "A finished residential project planned for family comfort, long-term durability, and clean exterior presentation.",
        desc: "This project highlights RJ Associates' approach to practical residential construction: clear structure, neat elevation work, durable exterior finish, and careful supervision from civil execution to handover.",
        overview: "A completed residence focused on practical planning and durable execution.",
        challenges: "Balancing budget, usable frontage, and durable exterior finishing.",
        solutions:
          "Clear site supervision, practical material selection, and careful handover checks.",
        results: "A neat, family-ready building with dependable exterior finish.",
        externalLink: "#",
        ctaLabel: "View Floor Plan",
        ctaUrl: "#floor-plan",
        seoTitle: "Completed Residential Building - RJ Associates",
        seoDescription: "Completed residential construction project by RJ Associates.",
        seoKeywords: "completed residence, Bangalore construction, RJ Associates",
        gallery: [projectCompleted1, projectCompleted4],
        videos: [] as string[],
        pdfs: [] as string[],
        caseStudies: [] as string[],
        downloadableFiles: [] as string[],
        floorPlans: [
          {
            floor: "Ground Floor",
            title: "Ground Floor Family Layout",
            desc: "A practical family-home layout with front parking, connected living and dining, rear kitchen access, and one bedroom planned for everyday convenience.",
            size: "Approx. 30 ft x 45 ft planning module",
            rooms: [
              { label: "Car Porch", col: "1 / 4", row: "1 / 3", tone: "muted" },
              { label: "Living", col: "4 / 9", row: "1 / 3", tone: "main" },
              { label: "Dining", col: "4 / 7", row: "3 / 5", tone: "soft" },
              { label: "Kitchen", col: "7 / 9", row: "3 / 5", tone: "main" },
              { label: "Bedroom", col: "1 / 4", row: "3 / 6", tone: "main" },
              { label: "Toilet", col: "4 / 5", row: "5 / 7", tone: "muted" },
              { label: "Staircase", col: "5 / 7", row: "5 / 7", tone: "soft" },
              { label: "Utility", col: "7 / 9", row: "5 / 7", tone: "muted" },
            ],
          },
          {
            floor: "First Floor",
            title: "First Floor Private Zone",
            desc: "A quieter upper floor with two bedrooms, family lounge, balcony, and dedicated stair access.",
            size: "Approx. 30 ft x 45 ft planning module",
            rooms: [
              { label: "Balcony", col: "1 / 4", row: "1 / 2", tone: "muted" },
              { label: "Family Lounge", col: "4 / 9", row: "1 / 3", tone: "soft" },
              { label: "Bedroom 1", col: "1 / 4", row: "2 / 5", tone: "main" },
              { label: "Bedroom 2", col: "6 / 9", row: "3 / 6", tone: "main" },
              { label: "Toilet", col: "4 / 5", row: "3 / 5", tone: "muted" },
              { label: "Dress", col: "5 / 6", row: "3 / 5", tone: "muted" },
              { label: "Staircase", col: "4 / 6", row: "5 / 7", tone: "soft" },
              { label: "Open Terrace", col: "1 / 4", row: "5 / 7", tone: "muted" },
            ],
          },
        ],
      },
      {
        slug: "modern-home-elevation",
        status: "published",
        displayOrder: "2",
        title: "Modern Home Elevation",
        eyebrow: "Modern Elevation",
        image: projectCompleted3,
        location: "Bangalore independent home",
        type: "Independent residence with modern frontage",
        clientName: "Independent Home Client",
        industry: "Residential Construction",
        category: "Elevation Project",
        startDate: "2023",
        endDate: "2024",
        technologiesUsed: "Elevation planning, exterior finishing, RCC coordination",
        intro:
          "A modern residential elevation focused on attractive frontage, usable planning, and a polished final look.",
        desc: "The elevation uses simple massing, balanced color, and clean railing details to create a good-looking home without unnecessary expense.",
        overview: "A modern home frontage designed for budget-conscious quality.",
        challenges: "Creating strong visual appeal without adding unnecessary cost.",
        solutions: "Simple massing, balanced color, clean railings, and practical finish choices.",
        results: "A polished modern elevation with everyday usability.",
        externalLink: "#",
        ctaLabel: "View Floor Plan",
        ctaUrl: "#floor-plan",
        seoTitle: "Modern Home Elevation - RJ Associates",
        seoDescription: "Modern residential elevation project by RJ Associates.",
        seoKeywords: "modern home elevation, Bangalore construction, RJ Associates",
        gallery: [projectCompleted3, projectCompleted4],
        videos: [] as string[],
        pdfs: [] as string[],
        caseStudies: [] as string[],
        downloadableFiles: [] as string[],
        floorPlans: [
          {
            floor: "Ground Floor",
            title: "Modern Ground Floor Layout",
            desc: "A compact modern plan focused on a strong front elevation, open living spaces, efficient circulation, and practical utility placement.",
            size: "Approx. 24 ft x 40 ft planning module",
            rooms: [
              { label: "Front Sitout", col: "1 / 4", row: "1 / 2", tone: "muted" },
              { label: "Living", col: "1 / 5", row: "2 / 5", tone: "main" },
              { label: "Parking", col: "5 / 9", row: "1 / 2", tone: "muted" },
              { label: "Bedroom", col: "5 / 9", row: "2 / 4", tone: "main" },
              { label: "Kitchen", col: "1 / 4", row: "5 / 7", tone: "soft" },
              { label: "Dining", col: "4 / 6", row: "5 / 7", tone: "soft" },
              { label: "Toilet", col: "6 / 7", row: "4 / 7", tone: "muted" },
              { label: "Staircase", col: "7 / 9", row: "4 / 7", tone: "main" },
            ],
          },
        ],
      },
    ],
    ongoing: [
      {
        img: projectSite1,
        title: "Residential Structure Work",
        location: "K.R. Puram, Bangalore",
        stage: "RCC frame and block work",
        size: "Ground plus one residential building",
        desc: "A residential construction project currently moving through structural and masonry stages. The work focuses on strong RCC execution, aligned block work, and practical planning for family use.",
      },
      {
        img: projectSite2,
        title: "Masonry and Site Supervision",
        location: "East Bangalore",
        stage: "Wall raising and site coordination",
        size: "Independent residential project",
        desc: "This site shows ongoing masonry progress with active supervision. Material stacking, shuttering support, and access management are coordinated to keep the work organized and safe.",
      },
      {
        img: projectSite3,
        title: "Shuttering and Structural Progress",
        location: "Bangalore outskirts",
        stage: "Upper-floor shuttering stage",
        size: "Residential building under construction",
        desc: "A current structure where the upper level is being prepared with shuttering and reinforcement support. The project is planned for durable construction with budget-conscious execution.",
      },
    ],
  },
  media: [
    {
      id: "logo",
      title: "RJ Associates Logo",
      alt: "RJ Associates logo",
      src: rjLogo,
      folder: "Brand",
    },
    {
      id: "site-1",
      title: "Residential Structure Work",
      alt: "Residential construction structure",
      src: projectSite1,
      folder: "Ongoing Projects",
    },
    {
      id: "site-2",
      title: "Masonry Progress",
      alt: "Masonry construction progress",
      src: projectSite2,
      folder: "Ongoing Projects",
    },
    {
      id: "site-3",
      title: "Shuttering Progress",
      alt: "Shuttering and structural construction",
      src: projectSite3,
      folder: "Ongoing Projects",
    },
    {
      id: "completed-1",
      title: "Completed Residential Building",
      alt: "Completed residential building",
      src: projectCompleted1,
      folder: "Completed Projects",
    },
    {
      id: "completed-3",
      title: "Modern Home Elevation",
      alt: "Modern home elevation",
      src: projectCompleted3,
      folder: "Completed Projects",
    },
    {
      id: "completed-4",
      title: "Finished Exterior Detail",
      alt: "Finished exterior building detail",
      src: projectCompleted4,
      folder: "Completed Projects",
    },
  ] as CmsImage[],
  videos: [] as CmsVideo[],
  documents: [
    {
      id: "service-brochure",
      title: "Service Brochure",
      description: "General RJ Associates service brochure.",
      src: "",
      type: "pdf",
      folder: "Brochures",
      status: "draft",
    },
  ] as CmsDocument[],
  serviceDetails: {
    items: SERVICES.map((service, index) => ({
      ...service,
      serviceName: service.shortTitle,
      serviceCategory: service.hero.eyebrow,
      status: "published",
      active: "true",
      displayOrder: String(index + 1),
      featuredImage: service.hero.image,
      bannerImage: service.hero.image,
      videos: [] as string[],
      pdfAttachments: [] as string[],
      brochures: [] as string[],
      downloadableDocuments: [] as string[],
      ctaButtons: [
        { label: service.ctaPrimary, url: "#project-inquiry" },
        { label: service.ctaSecondary, url: "#case-studies" },
      ],
      seoTitle: `${service.shortTitle} - RJ Associates`,
      seoDescription: service.hero.sub,
      seoKeywords: `${service.shortTitle}, RJ Associates, Bangalore construction`,
    })),
  },
  pages: [
    {
      id: "home",
      title: "Home",
      path: "/",
      status: "published",
      summary: "Main RJ Associates landing page.",
    },
    {
      id: "about",
      title: "About",
      path: "/about",
      status: "published",
      summary: "About RJ Associates and founder story.",
    },
    {
      id: "ongoing",
      title: "Ongoing Projects",
      path: "/projects/ongoing",
      status: "published",
      summary: "Ongoing construction progress gallery.",
    },
    {
      id: "completed-project",
      title: "Completed Residential Building",
      path: "/projects/completed-residential-building",
      status: "published",
      summary: "Completed project detail page.",
    },
    {
      id: "modern-elevation",
      title: "Modern Home Elevation",
      path: "/projects/modern-home-elevation",
      status: "published",
      summary: "Modern elevation project detail page.",
    },
  ] as CmsPage[],
  audit: {
    websiteSectionsFound:
      "Header, home hero, services, process, why-us, project cards, project detail pages, floor plans, ongoing gallery, about page, testimonials, FAQ, enquiry forms, footer, media, documents, videos, SEO.",
    adminModulesFound:
      "Global Brand, SEO, Hero Banner, Services Cards, Service Details, Process, Why Us, Project Cards, Completed Project Details, Ongoing Gallery, Testimonials, FAQ, Media Library, Documents, Videos, Pages, Settings.",
    missingAdminCapabilities:
      "None in the local CMS structure. Server database tables and HTTP APIs are represented by localStorage in this build and can be replaced by backend endpoints.",
    missingFields:
      "None for visible content after this audit. New sections should be added to this schema before release.",
    missingUploadCapabilities:
      "Media, documents, videos, and image fields support browse/drag-drop upload as local data URLs.",
    missingDatabaseTables:
      "Production deployment should create tables for pages, sections, services, projects, media, documents, videos, SEO, users, and audit logs.",
    missingApis:
      "Production deployment should expose CRUD APIs for every CMS module. This local build uses getCmsContent/saveCmsContent as the API boundary.",
    recommendedImprovements:
      "Move from browser localStorage to authenticated server storage, add admin roles, add media compression, add audit log history, and add content approval workflow.",
  },
  settings: {
    siteTitle: "RJ Associates Builders - Civil Construction & Contracting",
    publishMode: "Live",
    lastUpdatedBy: "Admin",
  },
};
