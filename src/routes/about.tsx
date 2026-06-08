import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  Heart,
  MessageCircle,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";

import rjLogo from "@/assets/rj-logo.png";
import founderVisual from "@/assets/rj-project-completed-4.jpeg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About RJ Associates - Building Dreams Since 2002" },
      {
        name: "description",
        content:
          "Learn about RJ Associates, founded by Dr. N. M. Raju, with 22+ years of civil engineering and construction experience in Bangalore.",
      },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { icon: Award, k: "22+", v: "Years Experience" },
  { icon: Building2, k: "500+", v: "Projects Completed" },
  { icon: Users, k: "1000+", v: "Happy Clients" },
  { icon: Heart, k: "100%", v: "Satisfaction Rate" },
];

const values = [
  {
    icon: CheckCircle2,
    title: "Quality First",
    desc: "We never compromise on quality. Every project uses fine materials and skilled craftsmanship.",
  },
  {
    icon: ShieldCheck,
    title: "Transparency",
    desc: "Clear communication, honest pricing, and regular updates throughout your project journey.",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    desc: "We respect your time. Projects are planned and executed to meet committed deadlines.",
  },
  {
    icon: Target,
    title: "Middle-Class Budget Friendly",
    desc: "Effective, good-looking construction for middle-class families using lower budgets while still delivering high-quality output.",
  },
];

const milestones = [
  {
    year: "2002",
    title: "Founded",
    desc: "RJ Associates established by Dr. N. M. Raju in Bangalore.",
  },
  {
    year: "2008",
    title: "100+ Projects",
    desc: "Completed the 100 residential projects milestone.",
  },
  {
    year: "2014",
    title: "Civil Team Growth",
    desc: "Expanded construction execution, supervision, and allied civil work capacity.",
  },
  {
    year: "2018",
    title: "Commercial Focus",
    desc: "Major commercial construction projects launched.",
  },
  { year: "2024", title: "22+ Years", desc: "Continuing legacy of excellence with 500+ projects." },
];

function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Intro />
      <Founder />
      <Stats />
      <Values />
      <Milestones />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Projects", href: "/#projects" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border/60 bg-background/85 py-3 backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-luxe flex items-center justify-between">
        <Link to="/" className="flex items-center">
          <span className={`leading-tight ${scrolled ? "text-foreground" : "text-white"}`}>
            <span className="block font-serif text-3xl font-semibold tracking-wide drop-shadow-sm md:text-4xl">
              RJ Associates
            </span>
            <span className="mt-0.5 block text-sm font-medium tracking-[0.08em] text-current/75">
              Building on Perfection
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          <Link
            to="/"
            className={`rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
              scrolled
                ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
            }`}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={`rounded-full border px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
              scrolled
                ? "border-primary/15 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                : "border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"
            }`}
          >
            About Us
          </Link>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
                scrolled
                  ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                  : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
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

function Intro() {
  return (
    <section className="relative min-h-[72svh] overflow-hidden">
      <img
        src={founderVisual}
        alt="RJ Associates completed construction project"
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/75 via-forest-deep/45 to-forest-deep/85" />
      <div className="relative container-luxe flex min-h-[72svh] items-end pb-20 pt-36 md:pb-24">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-beige" /> About RJ Associates
          </span>
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Building Dreams
            <span className="block italic text-beige">Since 2002</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
            For over 22 years, RJ Associates has been at the forefront of civil engineering and
            construction in Bangalore, building not just structures, but lasting relationships based
            on trust and quality.
          </p>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-beige/40" />
          <img
            src={founderVisual}
            alt="RJ Associates completed construction project"
            className="aspect-[5/4] w-full rounded-[1.75rem] object-cover shadow-luxe"
          />
        </div>
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-primary/80">Our Founder</span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Dr. N. M. Raju
          </h2>
          <p className="mt-5 text-xs uppercase tracking-[0.22em] text-primary/80">
            Civil Engineer | Social Worker | Farmer | Poet
          </p>
          <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
            <p>
              Dr. N. M. Raju founded RJ Associates with a vision to provide quality construction
              services that stand the test of time. With a deep passion for civil engineering and an
              unwavering commitment to excellence, he has led the company through two decades of
              growth and success.
            </p>
            <p>
              Beyond construction, Dr. Raju is known for his contributions to social service, his
              agricultural pursuits, and his poetry, reflecting a multifaceted personality that
              brings creativity and humanity to every project.
            </p>
            <p>
              Under his leadership, RJ Associates has completed over 500 projects, earning the trust
              of thousands of families and businesses across Bangalore and Karnataka.
            </p>
          </div>
          <a
            href="#values"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-primary-foreground"
          >
            Meet Our Team <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="bg-forest-deep py-16 text-white">
      <div className="container-luxe grid gap-10 text-center sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.v}>
            <s.icon className="mx-auto h-10 w-10 text-beige" strokeWidth={1.6} />
            <div className="mt-5 font-serif text-4xl text-beige">{s.k}</div>
            <div className="mt-1 text-xs uppercase tracking-widest text-white/70">{s.v}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Values() {
  return (
    <section id="values" className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Why Us?"
          title="What Drives Us"
          sub="Our core values shape every decision we make and every project we undertake."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <article
              key={v.title}
              className="group bg-card p-10 transition-colors duration-500 hover:bg-beige-soft"
            >
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-primary/20 text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <v.icon className="h-5 w-5" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 font-serif text-xl text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="text-xs uppercase tracking-[0.25em] text-primary/80">{eyebrow}</span>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {sub && <p className="mt-5 text-base leading-relaxed text-muted-foreground">{sub}</p>}
    </div>
  );
}

function Milestones() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Our Journey"
          title="Milestones That Define Us"
          sub="A look back at the key moments that have shaped RJ Associates over the years."
        />
        <div className="mx-auto mt-16 max-w-2xl space-y-8">
          {milestones.map((m, index) => (
            <div key={m.year} className="grid grid-cols-[88px_1fr] gap-6">
              <div className="flex flex-col items-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-primary font-serif text-sm text-primary-foreground">
                  {m.year}
                </div>
                {index < milestones.length - 1 && <div className="mt-4 h-14 w-px bg-border" />}
              </div>
              <div className="pt-3">
                <h3 className="font-serif text-2xl text-foreground">{m.title}</h3>
                <p className="mt-2 text-muted-foreground">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="bg-background pb-24 md:pb-32">
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep px-8 py-20 text-center text-white shadow-luxe md:px-16 md:py-28">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-beige/20 blur-3xl" />
          <div className="absolute -bottom-20 -right-10 h-80 w-80 rounded-full bg-beige/10 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] text-beige">Let's talk</span>
            <h2 className="mt-5 font-serif text-5xl leading-[1.05] text-white md:text-6xl">
              Ready to Build Your <span className="italic text-beige">Dream Project?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/80">
              Get in touch with us today for a free consultation. Let's discuss your vision and turn
              it into reality.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href="tel:+919980866080"
                className="inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-medium text-forest-deep shadow-luxe transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Get Free Consultation <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="mailto:nmraju44@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> Contact Our Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-warm-gray py-14">
      <div className="container-luxe grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src={rjLogo}
              alt="RJ Associates logo"
              className="h-12 w-20 rounded-xl bg-white object-contain p-1 shadow-soft"
            />
            <div>
              <span className="block font-serif text-3xl font-semibold tracking-wide text-foreground">
                RJ Associates
              </span>
              <span className="text-sm font-medium tracking-[0.08em] text-muted-foreground">
                Building on Perfection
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
            <li>Civil Engineering & Contracting</li>
            <li>Residential Construction</li>
            <li>Commercial Construction</li>
            <li>Renovation & Finishing</li>
            <li>3D Elevation</li>
            <li>Layout Planning</li>
          </ul>
        </div>
        <div>
          <h3 className="font-serif text-lg text-foreground">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="/#services" className="hover:text-primary">
                Our Services
              </a>
            </li>
            <li>
              <a href="/#process" className="hover:text-primary">
                Process
              </a>
            </li>
            <li>
              <a href="/#projects" className="hover:text-primary">
                Projects
              </a>
            </li>
            <li>
              <a href="/#testimonials" className="hover:text-primary">
                Testimonials
              </a>
            </li>
            <li>
              <a href="/#faq" className="hover:text-primary">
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
              <a href="tel:+919980866080" className="hover:text-primary">
                +91 99808 66080
              </a>
            </li>
            <li>
              <a href="tel:+918029904456" className="hover:text-primary">
                080 2990 4456
              </a>
            </li>
            <li>
              <a href="mailto:nmraju44@gmail.com" className="hover:text-primary">
                nmraju44@gmail.com
              </a>
            </li>
            <li>
              #4, Chinmayi, Behind Navadeep School, Basavanapura Main Road, Devesandra, K.R. Puram,
              Bangalore - 560036
            </li>
            <li>Mon - Sat: 9:00 AM - 7:00 PM</li>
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

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919980866080"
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
