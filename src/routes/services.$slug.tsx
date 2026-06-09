import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Images,
  MessageCircle,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { useCmsContent } from "@/lib/cms-store";
import { formDataToFields, submitLeadEmail } from "@/lib/email-submit";
import { getServiceBySlug, SERVICES, type ServiceDetail } from "@/lib/services-data";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getServiceBySlug(params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const service = loaderData?.service;
    return {
      meta: [
        { title: service ? `${service.shortTitle} - RJ Associates` : "Service - RJ Associates" },
        { name: "description", content: service?.hero.sub ?? "RJ Associates service details." },
        {
          property: "og:title",
          content: service ? `${service.shortTitle} - RJ Associates` : "RJ Associates",
        },
        {
          property: "og:description",
          content: service?.hero.sub ?? "RJ Associates service details.",
        },
        { property: "og:image", content: service?.hero.image ?? "" },
      ],
    };
  },
  component: ServiceDetailPage,
  notFoundComponent: () => (
    <main className="grid min-h-screen place-items-center bg-background px-6 text-center">
      <div>
        <h1 className="font-serif text-5xl text-foreground">Service not found</h1>
        <p className="mt-4 text-muted-foreground">
          The service you're looking for is not available.
        </p>
        <Link
          to="/"
          hash="services"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all services
        </Link>
      </div>
    </main>
  ),
});

function ServiceDetailPage() {
  const { service: fallbackService } = Route.useLoaderData();
  const cms = useCmsContent();
  const cmsService = cms.serviceDetails.items.find((item) => item.slug === fallbackService.slug);
  const service = (
    cmsService?.status === "published" ? cmsService : fallbackService
  ) as ServiceDetail;

  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero service={service} />
      <Overview service={service} />
      <Included service={service} />
      <CaseStudies service={service} />
      <ProjectInquiry service={service} />
      <RelatedServices currentSlug={service.slug} />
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
          ? "border-b border-border/70 bg-background/90 py-3 shadow-soft backdrop-blur-xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container-luxe flex items-center justify-between gap-6">
        <Link to="/" className={`leading-tight ${scrolled ? "text-foreground" : "text-white"}`}>
          <span className="block font-serif text-3xl font-semibold md:text-4xl">RJ Associates</span>
          <span className="mt-1 block text-sm font-semibold uppercase text-current/70">
            Building on Perfection
          </span>
        </Link>

        <Link
          to="/"
          hash="services"
          className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 md:inline-flex ${
            scrolled
              ? "bg-beige-soft text-foreground hover:bg-beige"
              : "border border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/18"
          }`}
        >
          <ArrowLeft className="h-4 w-4" /> All services
        </Link>

        <a
          href="#project-inquiry"
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe sm:inline-flex"
        >
          Get Consultation <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero({ service }: { service: ServiceDetail }) {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-forest-deep">
      <img
        src={service.hero.image}
        alt={service.shortTitle}
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/78 to-forest-deep/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-transparent to-forest-deep/35" />

      <div className="relative container-luxe flex min-h-[100svh] items-end pb-20 pt-40 md:pb-28">
        <div className="max-w-4xl animate-fade-up">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-beige backdrop-blur">
            {service.hero.eyebrow}
          </span>
          <h1 className="mt-8 font-serif text-6xl leading-[0.98] text-white sm:text-7xl md:text-8xl">
            {service.hero.title}
            {service.hero.italic && (
              <span className="block italic text-beige">{service.hero.italic}</span>
            )}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/84 md:text-xl">
            {service.hero.sub}
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#project-inquiry"
              className="inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-semibold text-forest-deep shadow-luxe transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              {service.ctaPrimary} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/15"
            >
              {service.ctaSecondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Overview({ service }: { service: ServiceDetail }) {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-luxe grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <Eyebrow>Overview</Eyebrow>
          <h2 className="mt-5 max-w-xl font-serif text-4xl leading-tight text-foreground md:text-6xl">
            {service.intro.title}
          </h2>
        </div>
        <div className="lg:pt-10">
          <p className="text-lg leading-relaxed text-muted-foreground">{service.intro.body}</p>
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {service.intro.bullets.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Included({ service }: { service: ServiceDetail }) {
  const [active, setActive] = useState<(typeof service.included)[number] | null>(null);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <section className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="What's Included"
          title="A clear scope of work"
          sub="Tap any card to explore what is handled, what is delivered, and why it matters."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {service.included.map((item, index) => {
            const selected = active?.title === item.title;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActive(item)}
                className={`group min-h-[260px] rounded-[1.75rem] border p-7 text-left shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe ${
                  selected ? "border-primary/35 bg-beige-soft" : "border-border bg-card"
                }`}
              >
                <div className="flex items-start justify-between gap-5">
                  <span className="font-serif text-5xl text-beige">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-border bg-background text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-2xl text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                  Explore <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {active && <IncludedModal item={active} service={service} onClose={() => setActive(null)} />}
    </section>
  );
}

function IncludedModal({
  item,
  service,
  onClose,
}: {
  item: ServiceDetail["included"][number];
  service: ServiceDetail;
  onClose: () => void;
}) {
  const includes = [
    `${item.title} - scope definition`,
    "On-site measurement and assessment",
    "Documented findings and drawings",
    "Coordination with design team",
    "Client review and sign-off",
  ];

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-forest-deep/45 px-4 py-16 backdrop-blur-[6px] md:py-20"
      role="dialog"
      aria-modal="true"
      aria-labelledby="included-modal-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <article className="relative w-full max-w-3xl rounded-[1.5rem] border border-border bg-[#fbf7ef] px-6 py-16 text-center shadow-luxe md:px-14 md:py-20">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border-2 border-foreground bg-transparent text-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="text-xs font-semibold uppercase tracking-[0.45em] text-primary/75">
          {service.hero.eyebrow}
        </span>
        <h3
          id="included-modal-title"
          className="mt-7 font-serif text-4xl leading-tight text-primary md:text-5xl"
        >
          {item.title}
        </h3>
        <p className="mx-auto mt-7 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {item.desc}
        </p>
        <p className="mx-auto mt-14 max-w-2xl text-left text-base leading-loose text-foreground/80">
          {item.title} is a key part of a well-resolved {service.shortTitle.toLowerCase()}{" "}
          engagement. Our process focuses on understanding lifestyle needs, site conditions, spatial
          flow, and practical execution requirements to deliver balanced, functional, and enduring
          solutions tailored to your project.
        </p>

        <div className="mt-16">
          <ModalLabel>What This Includes</ModalLabel>
          <div className="mx-auto mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            {includes.map((include) => (
              <div
                key={include}
                className="flex items-start gap-4 rounded-2xl border border-border bg-beige-soft/70 p-5 text-left shadow-soft"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="text-sm leading-relaxed text-foreground/85">{include}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <ModalLabel>Why It Matters</ModalLabel>
          <p className="mx-auto mt-8 max-w-2xl text-center text-base leading-loose text-foreground/80">
            {item.title} removes guesswork, protects your timeline, and gives every downstream
            decision a reliable basis. A thoughtful approach here improves usability, clarity,
            coordination, and overall project quality while reducing avoidable rework.
          </p>
        </div>

        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <a
            href="#project-inquiry"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-deep"
          >
            Discuss Your Project <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="tel:+919980866080"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-transparent px-7 py-3.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-white"
          >
            Get Consultation
          </a>
        </div>
      </article>
    </div>
  );
}

function ModalLabel({ children }: { children: string }) {
  return (
    <div className="text-center">
      <span className="text-xs font-semibold uppercase tracking-[0.42em] text-primary/70">
        {children}
      </span>
      <span className="mx-auto mt-5 block h-px w-10 bg-beige" />
    </div>
  );
}

function CaseStudies({ service }: { service: ServiceDetail }) {
  const [expanded, setExpanded] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const active = service.gallery[activeIndex] ?? service.gallery[0];

  return (
    <section id="case-studies" className="bg-background py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Case Studies"
          title="Selected projects"
          sub="A glimpse into our service work. Open the gallery and switch between project photos."
        />

        <div className="mx-auto mt-14 max-w-6xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-luxe">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="flex w-full items-center justify-between gap-5 border-b border-border px-6 py-5 text-left transition-colors hover:bg-beige-soft md:px-8"
          >
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                <Images className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-serif text-2xl text-foreground">Projects</h3>
                <p className="text-sm text-muted-foreground">
                  {service.gallery.length} selected works - click to view gallery
                </p>
              </div>
            </div>
            <span className="grid h-10 w-10 place-items-center rounded-full border border-border bg-background">
              <ChevronDown
                className={`h-4 w-4 transition-transform ${expanded ? "rotate-180" : ""}`}
              />
            </span>
          </button>

          {expanded && active && (
            <div className="grid gap-0 lg:grid-cols-[1.08fr_0.92fr]">
              <div className="relative min-h-[320px] overflow-hidden lg:min-h-[540px]">
                <img
                  src={active.img}
                  alt={active.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/45 to-transparent" />
              </div>
              <div className="p-7 md:p-10 lg:p-12">
                <Eyebrow>{active.meta}</Eyebrow>
                <h3 className="mt-5 font-serif text-4xl leading-tight text-foreground md:text-5xl">
                  {active.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                  This project reflects the same RJ Associates approach: clear planning, practical
                  detailing, dependable site execution, and a finish that suits daily use.
                </p>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {service.hero.badges.slice(0, 4).map((badge) => (
                    <div key={badge} className="rounded-2xl bg-beige-soft p-4">
                      <Check className="mb-3 h-4 w-4 text-primary" />
                      <p className="text-sm font-semibold text-foreground">{badge}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {service.gallery.map((item, index) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      className={`overflow-hidden rounded-2xl border transition-all ${
                        activeIndex === index
                          ? "border-primary p-1"
                          : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={item.img}
                        alt={item.title}
                        className="aspect-square w-full rounded-xl object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ProjectInquiry({ service }: { service: ServiceDetail }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      await submitLeadEmail({
        source: `Service inquiry - ${service.shortTitle}`,
        subject: `New service inquiry - ${service.shortTitle}`,
        fields: {
          service: service.shortTitle,
          ...formDataToFields(form),
        },
      });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="project-inquiry" className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Project Inquiry"
          title="Tell Us About Your Project"
          sub={`Share your requirements and our team will contact you with the right ${service.shortTitle.toLowerCase()} solution.`}
        />

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-16 max-w-3xl rounded-[2rem] border border-border bg-card/70 p-6 shadow-luxe backdrop-blur md:p-12"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <InquiryInput label="Full Name" name="name" required />
            <InquiryInput label="Phone Number" name="phone" type="tel" required />
            <InquiryInput label="Email Address" name="email" type="email" />
            <InquiryInput label="Project Location" name="projectLocation" />
            <InquiryInput label="Plot Size (sq ft)" name="plotSize" />
            <InquirySelect
              label="Budget Range"
              name="budgetRange"
              options={[
                "Select an option",
                "Below 25 Lakhs",
                "25 - 50 Lakhs",
                "50 Lakhs - 1 Crore",
                "Above 1 Crore",
              ]}
            />
            <InquiryInput label="Preferred Start Date" name="preferredStartDate" type="date" />
            <InquirySelect
              label="Service Type"
              name="serviceType"
              options={[
                "Select an option",
                service.shortTitle,
                "Complete Construction",
                "Renovation / Finishing",
                "Layout / Elevation",
              ]}
            />
            <InquirySelect
              label="Consultation Mode"
              name="consultationMode"
              options={["Select an option", "Phone Call", "WhatsApp", "Office Visit", "Site Visit"]}
            />
          </div>

          <label className="mt-6 block">
            <span className="sr-only">Message / Requirements</span>
            <textarea
              name="message"
              rows={5}
              placeholder="Message / Requirements"
              className="w-full resize-none rounded-3xl border border-border bg-background/70 px-5 py-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            />
          </label>

          <div className="mt-10 text-center">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe"
            >
              {status === "sending" ? "Sending..." : "Submit Project Details"}{" "}
              <Send className="h-4 w-4" />
            </button>
            <p className="mt-4 text-xs text-muted-foreground">
              Your details are sent directly to our team. We typically reply within 24 hours.
            </p>
            {status === "sent" && (
              <p className="mt-4 text-sm font-medium text-primary">
                Project details sent. Our team will contact you shortly.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-sm font-medium text-red-600">
                Details could not be sent. Please call or WhatsApp us directly.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function InquiryInput({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="sr-only">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={label}
        required={required}
        className="h-14 w-full rounded-2xl border border-border bg-background/70 px-5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </label>
  );
}

function InquirySelect({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-1 block px-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary/75">
        {label}
      </span>
      <select
        name={name}
        className="h-14 w-full rounded-2xl border border-border bg-background/70 px-5 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const related = useMemo(
    () => SERVICES.filter((service) => service.slug !== currentSlug).slice(0, 3),
    [currentSlug],
  );

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-luxe">
        <SectionHeader eyebrow="More Services" title="Explore more ways we can help" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {related.map((service) => (
            <Link
              key={service.slug}
              to="/services/$slug"
              params={{ slug: service.slug }}
              className="group rounded-[1.75rem] border border-border bg-card p-7 shadow-soft transition-all duration-500 hover:-translate-y-1 hover:bg-beige-soft hover:shadow-luxe"
            >
              <p className="text-sm font-semibold text-primary">{service.hero.eyebrow}</p>
              <h3 className="mt-4 font-serif text-2xl text-foreground">{service.shortTitle}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.cardDesc}
              </p>
              <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3">
                Learn more <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  sub,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        className={`mt-5 font-serif text-4xl leading-tight md:text-6xl ${dark ? "text-white" : "text-foreground"}`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-5 text-base leading-relaxed ${dark ? "text-white/70" : "text-muted-foreground"}`}
        >
          {sub}
        </p>
      )}
    </div>
  );
}

function Eyebrow({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <span className={`text-sm font-semibold uppercase ${dark ? "text-beige" : "text-primary"}`}>
      {children}
    </span>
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
    </a>
  );
}
