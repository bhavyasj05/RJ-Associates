import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  Star,
  Phone,
  MessageCircle,
  ChevronDown,
  Award,
  Clock,
  ShieldCheck,
  Ruler,
  HardHat,
  Briefcase,
  Sofa,
  LayoutGrid,
  Wrench,
} from "lucide-react";

import rjLogo from "@/assets/rj-logo.png";
import projectSite1 from "@/assets/rj-project-site-1.jpeg";
import projectSite2 from "@/assets/rj-project-site-2.jpeg";
import projectSite3 from "@/assets/rj-project-site-3.jpeg";
import projectCompleted1 from "@/assets/rj-project-completed-1.jpeg";
import projectCompleted2 from "@/assets/rj-project-completed-2.jpeg";
import projectCompleted3 from "@/assets/rj-project-completed-3.jpeg";
import projectCompleted4 from "@/assets/rj-project-completed-4.jpeg";
import { useCmsContent } from "@/lib/cms-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "RJ Associates Builders - Civil Construction & Contracting" },
      {
        name: "description",
        content:
          "RJ Associates offers civil engineering, residential construction, commercial construction, 3D elevation, layout planning, and allied civil works across Bangalore.",
      },
      { property: "og:title", content: "RJ Associates Builders - Building on Perfection" },
      {
        property: "og:description",
        content: "22+ years of excellence in civil construction and contracting across Bangalore.",
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: HardHat,
    title: "Civil Engineering & Contracting",
    slug: "civil-engineers",
    desc: "Complete civil engineering solutions from foundation to finish with expert project management.",
  },
  {
    icon: Building2,
    title: "Residential Construction",
    slug: "construction",
    desc: "Building dream homes with quality materials and craftsmanship that stands the test of time.",
    featured: true,
  },
  {
    icon: Briefcase,
    title: "Commercial Construction",
    slug: "consulting",
    desc: "Modern commercial spaces designed for functionality, aesthetics, and business success.",
  },
  {
    icon: Sofa,
    title: "Renovation & Finishing",
    slug: "civil-allied-works",
    desc: "Upgrade existing spaces with practical finishing, repair, painting, tile, electrical, and plumbing works.",
  },
  {
    icon: Ruler,
    title: "3D Elevation",
    slug: "3d-elevation",
    desc: "Visualize your project before construction with stunning 3D architectural renderings.",
  },
  {
    icon: LayoutGrid,
    title: "Layout Planning",
    slug: "layouts",
    desc: "Optimized floor plans and layouts designed for maximum space utilization and comfort.",
  },
  {
    icon: Wrench,
    title: "A-Z Civil Allied Works",
    slug: "civil-allied-works",
    desc: "Plumbing, electrical work, waterproofing, painting, tile work, and finishing under one accountable team.",
  },
];

const steps = [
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
];

const why = [
  {
    icon: Award,
    title: "22+ Years Experience",
    desc: "Proven track record in construction since 2002.",
  },
  {
    icon: Check,
    title: "Quality Construction",
    desc: "Premium materials and a skilled workforce.",
  },
  { icon: Clock, title: "On-Time Delivery", desc: "Projects completed as scheduled." },
  { icon: ShieldCheck, title: "Transparent Pricing", desc: "No hidden costs, clear estimates." },
  {
    icon: Building2,
    title: "Middle-Class Budget Focus",
    desc: "Effective, good-looking construction for middle-class families with lower budgets and high-quality output.",
  },
  {
    icon: MessageCircle,
    title: "Personal Attention",
    desc: "Clear communication and project guidance from start to finish.",
  },
];

const projects = [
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
];

const testimonials = [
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
];

const faqs = [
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
];

const ICONS = {
  Award,
  Briefcase,
  Building2,
  Check,
  Clock,
  HardHat,
  LayoutGrid,
  MessageCircle,
  Ruler,
  ShieldCheck,
  Sofa,
  Wrench,
};

function ServicesPage() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <ServicesGrid />
      <Process />
      <WhyUs />
      <Showcase />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

/* ---------- NAV ---------- */
function Nav() {
  const cms = useCmsContent();
  const { global } = cms;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["Services", "Process", "Projects", "Testimonials", "FAQ"];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/60 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-luxe flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <span className={`leading-tight ${scrolled ? "text-foreground" : "text-white"}`}>
            <span className="block font-serif text-3xl font-semibold tracking-wide drop-shadow-sm md:text-4xl">
              {global.brandName}
            </span>
            <span className="mt-0.5 block text-sm font-medium tracking-[0.08em] text-current/75">
              {global.tagline}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          <Link
            to="/about"
            className={`rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
              scrolled
                ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
            }`}
          >
            About Us
          </Link>
          {links.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className={`rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
                scrolled
                  ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                  : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
              }`}
            >
              {l}
            </a>
          ))}
          <Link
            to="/contact"
            className={`rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
              scrolled
                ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
            }`}
          >
            Contact
          </Link>
        </nav>
        <a
          href="#cta"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe sm:inline-flex"
        >
          Get Free Consultation <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  const { home } = useCmsContent();
  const hero = home.hero;
  return (
    <section className="relative min-h-[100svh] w-full overflow-hidden bg-forest-deep">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,195,165,0.16),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.08),transparent_30%)]" />
      <div className="relative container-luxe flex min-h-[100svh] flex-col justify-end pb-20 pt-40 md:pb-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
          <div className="max-w-3xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-beige" /> {hero.eyebrow}
            </span>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
              {hero.title}
              <span className="block italic text-beige">{hero.italic}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85">{hero.description}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="#cta"
                className="inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-medium text-forest-deep shadow-luxe transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                {hero.primaryButton} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition-all hover:bg-white/15"
              >
                {hero.secondaryButton}
              </a>
            </div>
          </div>
          <div className="relative hidden justify-center lg:flex">
            <div className="absolute inset-8 rounded-full bg-beige/20 blur-3xl" />
            <div className="relative w-full max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-white p-8 shadow-luxe">
              <img
                src={hero.image}
                alt="RJ Associates brand logo"
                className="aspect-[4/3] w-full object-contain"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-6 border-t border-white/15 pt-8 md:max-w-2xl">
          {hero.stats.map((s) => (
            <div key={s.v}>
              <div className="font-serif text-3xl text-beige md:text-4xl">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-white/70">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES GRID ---------- */
function ServicesGrid() {
  const { home } = useCmsContent();
  const services = home.services.items;
  return (
    <section id="services" className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow={home.services.eyebrow}
          title={home.services.title}
          sub={home.services.sub}
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => {
            const featured = "featured" in s && s.featured;
            const ServiceIcon = ICONS[s.icon as keyof typeof ICONS] ?? Building2;
            return (
              <article
                key={s.title}
                className={`group relative overflow-hidden rounded-3xl border p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe ${
                  featured
                    ? "lg:col-span-2 lg:row-span-1 border-primary/30 bg-primary text-primary-foreground"
                    : "border-border bg-card"
                }`}
              >
                <div
                  className={`absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500 ${
                    featured
                      ? "bg-beige/30 opacity-100"
                      : "bg-beige/40 opacity-0 group-hover:opacity-100"
                  }`}
                />
                <div className="relative flex h-full flex-col">
                  <div
                    className={`grid h-14 w-14 place-items-center rounded-2xl transition-colors ${
                      featured
                        ? "bg-beige text-forest-deep"
                        : "bg-beige-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                    }`}
                  >
                    <ServiceIcon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  {featured && (
                    <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-beige/40 bg-beige/15 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-beige">
                      <Star className="h-3 w-3" /> Primary Service
                    </span>
                  )}
                  <h3
                    className={`mt-6 font-serif text-2xl ${
                      featured ? "text-primary-foreground" : "text-foreground"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      featured ? "text-primary-foreground/80" : "text-muted-foreground"
                    }`}
                  >
                    {s.desc}
                  </p>
                  <Link
                    to="/services/$slug"
                    params={{ slug: s.slug }}
                    className={`mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-medium transition-all group-hover:gap-3 ${
                      featured
                        ? "text-beige opacity-100"
                        : "text-primary opacity-70 group-hover:opacity-100"
                    }`}
                  >
                    Learn more <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- PROCESS ---------- */
function Process() {
  const { home } = useCmsContent();
  const process = home.process;
  return (
    <section id="process" className="relative bg-forest-deep py-24 text-white md:py-32">
      <div className="container-luxe">
        <SectionHeader eyebrow={process.eyebrow} title={process.title} sub={process.sub} dark />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {process.steps.map((s, i) => (
            <div
              key={s.n}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-5xl text-beige">{s.n}</span>
                <span className="text-xs uppercase tracking-widest text-white/50">
                  Step {i + 1}
                </span>
              </div>
              <h3 className="mt-6 font-serif text-2xl text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{s.desc}</p>
              <div className="mt-6 h-px w-full bg-gradient-to-r from-beige/60 via-beige/20 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY US ---------- */
function WhyUs() {
  const { home } = useCmsContent();
  const why = home.why.items;
  return (
    <section className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader eyebrow={home.why.eyebrow} title={home.why.title} sub={home.why.sub} />
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {why.map((w, i) => {
            const highlighted = w.title === "Middle-Class Budget Focus";
            const WhyIcon = ICONS[w.icon as keyof typeof ICONS] ?? Check;
            return (
              <article
                key={w.title}
                className={`group relative min-h-[270px] overflow-hidden rounded-[1.75rem] border p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-luxe ${
                  highlighted
                    ? "border-primary/30 bg-forest-deep text-white"
                    : "border-border/80 bg-card text-foreground hover:border-primary/25"
                }`}
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 transition-all duration-500 ${
                    highlighted
                      ? "bg-beige"
                      : "bg-gradient-to-r from-primary/70 via-beige to-transparent opacity-60 group-hover:opacity-100"
                  }`}
                />
                <div
                  className={`absolute -right-16 -top-16 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500 ${
                    highlighted
                      ? "bg-beige/20 opacity-100"
                      : "bg-beige/40 opacity-0 group-hover:opacity-100"
                  }`}
                />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`grid h-16 w-16 place-items-center rounded-2xl border transition-all duration-500 group-hover:scale-105 ${
                        highlighted
                          ? "border-beige/40 bg-beige text-forest-deep shadow-luxe"
                          : "border-primary/15 bg-beige-soft text-primary group-hover:border-primary/30 group-hover:bg-primary group-hover:text-primary-foreground"
                      }`}
                    >
                      <WhyIcon className="h-7 w-7" strokeWidth={1.5} />
                    </div>
                    <span
                      className={`font-serif text-4xl leading-none transition-colors duration-500 ${
                        highlighted
                          ? "text-white/12"
                          : "text-primary/10 group-hover:text-primary/20"
                      }`}
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <div className="mt-auto pt-10">
                    {highlighted && (
                      <span className="mb-4 inline-flex rounded-full border border-beige/30 bg-beige/10 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-beige">
                        Client Friendly
                      </span>
                    )}
                    <h3
                      className={`font-serif text-2xl leading-tight ${highlighted ? "text-white" : "text-foreground"}`}
                    >
                      {w.title}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${highlighted ? "text-white/74" : "text-muted-foreground"}`}
                    >
                      {w.desc}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- SHOWCASE ---------- */
function Showcase() {
  const { home } = useCmsContent();
  const projects = home.projects.items;
  return (
    <section id="projects" className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-beige-soft to-transparent" />
      <div className="container-luxe">
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <SectionHeader
            eyebrow={home.projects.eyebrow}
            title={home.projects.title}
            sub={home.projects.sub}
            align="left"
          />
          <Link
            to="/projects/ongoing"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-5 py-2.5 text-sm font-medium text-primary transition-all hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-soft"
          >
            View Ongoing Work <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="relative mt-14 grid gap-7 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Link key={p.title} to={p.to} className="group block h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:border-primary/30 hover:shadow-luxe">
                <div className="absolute inset-x-6 top-6 z-10 flex items-center justify-between gap-3">
                  <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.22em] text-white shadow-soft backdrop-blur">
                    {p.meta}
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-forest-deep/45 font-serif text-sm text-beige backdrop-blur">
                    0{i + 1}
                  </span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/28 to-transparent opacity-95" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <div className="mb-5 flex flex-wrap gap-2">
                      <span className="rounded-full bg-beige px-3 py-1 text-[11px] font-medium text-forest-deep">
                        {p.status}
                      </span>
                      <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] text-white/82 backdrop-blur">
                        {p.location}
                      </span>
                    </div>
                    <h3 className="font-serif text-3xl leading-tight text-white">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/76">{p.desc}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-border/70 bg-card px-7 py-5">
                  <span className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                    Project Details
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft transition-all group-hover:gap-3 group-hover:bg-forest-deep">
                    {p.to === "/projects/ongoing"
                      ? "View progress details"
                      : "View project details"}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const { home } = useCmsContent();
  const testimonials = home.testimonials.items;
  return (
    <section id="testimonials" className="bg-beige-soft py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow={home.testimonials.eyebrow}
          title={home.testimonials.title}
          sub={home.testimonials.sub}
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <article
              key={t.name}
              className="rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe"
            >
              <div className="flex gap-1 text-beige">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 font-serif text-lg leading-relaxed text-foreground">"{t.text}"</p>
              <div className="mt-8 flex items-center gap-3 border-t border-border pt-6">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  className="h-12 w-16 rounded-xl bg-white object-contain p-1 shadow-soft"
                />
                <div>
                  <div className="text-sm font-medium text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const { home } = useCmsContent();
  const faqs = home.faq.items;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-background py-24 md:py-32">
      <div className="container-luxe grid gap-16 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-primary/80">
            {home.faq.eyebrow}
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
            {home.faq.title}
          </h2>
          <p className="mt-5 text-muted-foreground">{home.faq.sub}</p>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <button
                key={f.q}
                onClick={() => setOpen(isOpen ? null : i)}
                className="block w-full py-6 text-left"
              >
                <div className="flex items-center justify-between gap-6">
                  <span className="font-serif text-lg text-foreground md:text-xl">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <div
                  className={`grid overflow-hidden transition-all duration-500 ${
                    isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="min-h-0 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCTA() {
  const { home, global } = useCmsContent();
  const cta = home.cta;
  return (
    <section id="cta" className="bg-background pb-24 md:pb-32">
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep px-8 py-20 text-center text-white shadow-luxe md:px-16 md:py-28">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-beige/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 h-80 w-80 rounded-full bg-beige/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] text-beige">{cta.eyebrow}</span>
            <h2 className="mt-5 font-serif text-5xl leading-[1.05] text-white md:text-6xl">
              {cta.title} <span className="italic text-beige">{cta.italic}</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/80">{cta.description}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href={`tel:${global.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-medium text-forest-deep shadow-luxe transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                {cta.primaryButton} <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${global.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                <Phone className="h-4 w-4" /> {cta.secondaryButton}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FOOTER ---------- */
function Footer() {
  const { global, home } = useCmsContent();
  return (
    <footer className="border-t border-border bg-warm-gray py-14">
      <div className="container-luxe grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={global.logo}
              alt="RJ Associates logo"
              className="h-12 w-20 rounded-xl bg-white object-contain p-1 shadow-soft"
            />
            <div>
              <span className="block font-serif text-3xl font-semibold tracking-wide text-foreground">
                {global.brandName}
              </span>
              <span className="text-sm font-medium tracking-[0.08em] text-muted-foreground">
                {global.tagline}
              </span>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            With 22+ years of excellence in civil engineering, construction, and contracting, RJ
            Associates has been building trust and quality structures across Bangalore.
          </p>
        </div>
        <div>
          <h3 className="font-serif text-lg text-foreground">Our Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {home.services.items.slice(0, 6).map((service) => (
              <li key={service.title}>{service.title}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-lg text-foreground">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="#services" className="hover:text-primary">
                Our Services
              </a>
            </li>
            <li>
              <a href="#process" className="hover:text-primary">
                Process
              </a>
            </li>
            <li>
              <a href="#projects" className="hover:text-primary">
                Projects
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-primary">
                Testimonials
              </a>
            </li>
            <li>
              <a href="#faq" className="hover:text-primary">
                FAQ
              </a>
            </li>
            <li>
              <Link to="/contact" className="hover:text-primary">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-lg text-foreground">Contact Us</h3>
          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <li>
              <a href={`tel:${global.phone.replace(/\s/g, "")}`} className="hover:text-primary">
                {global.phone}
              </a>
            </li>
            <li>
              <a
                href={`tel:${global.secondaryPhone.replace(/\s/g, "")}`}
                className="hover:text-primary"
              >
                {global.secondaryPhone}
              </a>
            </li>
            <li>
              <a href={`mailto:${global.email}`} className="hover:text-primary">
                {global.email}
              </a>
            </li>
            <li>{global.address}</li>
            <li>{global.hours}</li>
          </ul>
        </div>
      </div>
      <div className="container-luxe mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} RJ Associates - Civil Engineers, Contractors & Allied Works.
        Building on Perfection.
      </div>
    </footer>
  );
}

/* ---------- WHATSAPP FLOAT ---------- */
function WhatsAppFloat() {
  const { global } = useCmsContent();
  return (
    <a
      href={global.whatsapp}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-luxe transition-transform hover:scale-110"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
    </a>
  );
}

/* ---------- HEADER ---------- */
function SectionHeader({
  eyebrow,
  title,
  sub,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span
        className={`text-xs uppercase tracking-[0.25em] ${dark ? "text-beige" : "text-primary/80"}`}
      >
        {eyebrow}
      </span>
      <h2
        className={`mt-4 font-serif text-4xl leading-tight md:text-5xl ${
          dark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-5 text-base leading-relaxed ${
            dark ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
