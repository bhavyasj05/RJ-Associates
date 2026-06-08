import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  HardHat,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
} from "lucide-react";

import projectSite1 from "@/assets/rj-project-site-1.jpeg";
import projectSite2 from "@/assets/rj-project-site-2.jpeg";
import projectSite3 from "@/assets/rj-project-site-3.jpeg";

export const Route = createFileRoute("/projects/ongoing")({
  head: () => ({
    meta: [
      { title: "Ongoing Construction Projects - RJ Associates" },
      {
        name: "description",
        content:
          "View RJ Associates ongoing construction progress photos with location notes, site details, and building information.",
      },
    ],
  }),
  component: OngoingProjectsPage,
});

const ongoingProjects = [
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
];

function OngoingProjectsPage() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <ProjectDetails />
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
            hash="projects"
            className={`rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
              scrolled
                ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
            }`}
          >
            Projects
          </Link>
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
        </nav>
        <a
          href="#cta"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe sm:inline-flex"
        >
          Get Consultation <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-deep pt-36 text-white md:pt-44">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,195,165,0.18),transparent_34%),radial-gradient(circle_at_85%_5%,rgba(255,255,255,0.08),transparent_32%)]" />
      <div className="relative container-luxe pb-20 md:pb-28">
        <Link
          to="/"
          hash="projects"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-beige"
        >
          <ArrowLeft className="h-3 w-3" /> Back to Projects
        </Link>
        <div className="mt-10 grid items-end gap-10 lg:grid-cols-[1fr_0.75fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-beige" /> On-Site Construction Progress
            </span>
            <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
              Current Work,
              <span className="block italic text-beige">Clearly Documented</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/78">
              A closer look at ongoing RJ Associates construction work with site photos, progress
              stages, location notes, and practical building information.
            </p>
          </div>
          <div className="grid gap-4 rounded-[1.75rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
            {[
              { icon: HardHat, label: "Active civil execution" },
              { icon: Building2, label: "Residential building focus" },
              { icon: CalendarDays, label: "Updated progress view" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 text-sm text-white/78">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-beige text-forest-deep">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectDetails() {
  return (
    <section className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-primary/80">
            Progress Gallery
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Ongoing Construction Photos
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Each project card pairs a site photo with simple details so visitors can understand the
            stage, location, and type of work being handled.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-6xl space-y-6">
          {ongoingProjects.map((project, i) => (
            <article
              key={project.title}
              className={`group grid overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-luxe lg:grid-cols-[0.92fr_1fr] ${
                i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
              }`}
            >
              <div className="relative min-h-[250px] overflow-hidden lg:min-h-[300px]">
                <img
                  src={project.img}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                <span className="absolute left-6 top-6 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
                  Site {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-col justify-center p-6 md:p-8">
                <span className="text-xs uppercase tracking-[0.25em] text-primary/80">
                  {project.stage}
                </span>
                <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.desc}</p>
                <div className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl bg-beige-soft p-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
                    <div>
                      <div className="font-medium text-foreground">Location</div>
                      <div>{project.location}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-2xl bg-beige-soft p-3.5">
                    <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} />
                    <div>
                      <div className="font-medium text-foreground">Building Type</div>
                      <div>{project.size}</div>
                    </div>
                  </div>
                </div>
              </div>
            </article>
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
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep px-8 py-20 text-center text-white shadow-luxe md:px-16">
          <div className="absolute -left-20 -top-20 h-72 w-72 rounded-full bg-beige/20 blur-3xl" />
          <div className="relative mx-auto max-w-3xl">
            <span className="text-xs uppercase tracking-[0.25em] text-beige">
              Start your site visit
            </span>
            <h2 className="mt-5 font-serif text-5xl leading-[1.05] text-white md:text-6xl">
              Want to Discuss a <span className="italic text-beige">Similar Project?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/78">
              Share your location, budget, and construction stage. RJ Associates can guide the next
              steps with practical planning and transparent execution.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a
                href="tel:+919980866080"
                className="inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-medium text-forest-deep shadow-luxe transition-all hover:-translate-y-0.5 hover:bg-white"
              >
                Call RJ Associates <Phone className="h-4 w-4" />
              </a>
              <Link
                to="/"
                hash="projects"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Back to Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-warm-gray py-12">
      <div className="container-luxe flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <span className="font-serif text-3xl font-semibold tracking-wide text-foreground">
            RJ Associates
          </span>
          <span className="mt-0.5 block text-sm font-medium tracking-[0.08em] text-muted-foreground">
            Building on Perfection
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          RJ Associates - Civil Engineers, Contractors & Allied Works.
        </p>
      </div>
    </footer>
  );
}

function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/10000000000"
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
