import { createFileRoute, Link } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { formDataToFields, submitLeadEmail } from "@/lib/email-submit";
import { useCmsContent } from "@/lib/cms-store";

const mapUrl =
  "https://www.google.com/maps?ll=13.009078,77.703323&z=16&t=m&hl=en&gl=IN&mapclient=embed&q=Navadeep+English+High+School+1st+Cross+Rd+Manjunatha+Layout,+Krishnarajapuram+Bengaluru,+Karnataka+560036";

const mapEmbedUrl =
  "https://maps.google.com/maps?q=Navadeep%20English%20High%20School%201st%20Cross%20Rd%20Manjunatha%20Layout%2C%20Krishnarajapuram%20Bengaluru%2C%20Karnataka%20560036&t=m&z=16&output=embed";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact RJ Associates - Civil Construction Bangalore" },
      {
        name: "description",
        content:
          "Contact RJ Associates for civil engineering, construction, renovation, layout planning, and project consultation in Bangalore.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero />
      <ContactMain />
      <MapSection />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Nav() {
  const { global } = useCmsContent();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Projects", href: "/#projects" },
    { label: "Testimonials", href: "/#testimonials" },
    { label: "FAQ", href: "/#faq" },
  ];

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
          <span className="block font-serif text-3xl font-semibold md:text-4xl">
            {global.brandName}
          </span>
          <span className="mt-1 block text-sm font-semibold uppercase text-current/70">
            {global.tagline}
          </span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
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
          <Link
            to="/contact"
            className={`rounded-full border px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft ${
              scrolled
                ? "border-primary/15 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground"
                : "border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white/20"
            }`}
          >
            Contact
          </Link>
        </nav>
        <a
          href={`tel:${global.phone.replaceAll(" ", "")}`}
          className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe sm:inline-flex"
        >
          Call Now <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-forest-deep pt-36 text-white md:pt-44">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(216,195,165,0.16),transparent_34%),radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.08),transparent_30%)]" />
      <div className="relative container-luxe pb-20 text-center md:pb-24">
        <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-beige backdrop-blur">
          Contact RJ Associates
        </span>
        <h1 className="mx-auto mt-7 max-w-4xl font-serif text-5xl leading-tight md:text-7xl">
          Let’s Talk About Your <span className="italic text-beige">Project</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/78 md:text-lg">
          Reach us for civil engineering, construction, renovation, finishing, elevation, layout
          planning, and project consultation.
        </p>
      </div>
    </section>
  );
}

function ContactMain() {
  const { global } = useCmsContent();
  const contacts = [
    {
      icon: Phone,
      title: "Phone",
      lines: [global.phone, global.secondaryPhone],
    },
    {
      icon: Mail,
      title: "Email",
      lines: [global.email],
    },
    {
      icon: MapPin,
      title: "Address",
      lines: [global.address],
    },
    {
      icon: Clock,
      title: "Business Hours",
      lines: [global.hours, "Sunday: By Appointment"],
    },
  ];

  return (
    <section className="bg-background py-24 md:py-32">
      <div className="container-luxe grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="font-serif text-4xl text-foreground md:text-5xl">Get In Touch</h2>
          <div className="mt-10 space-y-7">
            {contacts.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-beige-soft text-primary">
                  <item.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  {item.lines.map((line) => (
                    <p key={line} className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 grid gap-3">
            <a
              href={`tel:${global.phone.replaceAll(" ", "")}`}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe"
            >
              <Phone className="h-4 w-4" /> Call Now: {global.phone}
            </a>
            <a
              href={global.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-5 py-4 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:bg-beige-soft hover:shadow-soft"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp Us
            </a>
          </div>
        </div>
        <MessageForm />
      </div>
    </section>
  );
}

function MessageForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      await submitLeadEmail({
        source: "Contact page - Send Us a Message",
        subject: "New website contact message - RJ Associates",
        fields: formDataToFields(form),
      });
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-border bg-card p-6 shadow-soft md:p-8"
    >
      <h2 className="font-serif text-4xl text-foreground">Send Us a Message</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <ContactInput label="Your Name *" name="name" placeholder="Enter your name" required />
        <ContactInput
          label="Phone Number *"
          name="phone"
          placeholder="Enter your phone number"
          required
        />
        <ContactInput
          className="md:col-span-2"
          label="Email Address"
          name="email"
          placeholder="Enter your email"
          type="email"
        />
        <ContactInput
          className="md:col-span-2"
          label="Subject *"
          name="subject"
          placeholder="e.g., New House Construction, 3D Elevation, etc."
          required
        />
        <label className="md:col-span-2">
          <span className="text-sm font-semibold text-foreground">Your Message *</span>
          <textarea
            name="message"
            rows={6}
            placeholder="Tell us about your project requirements..."
            required
            className="mt-2 w-full resize-none rounded-2xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe"
      >
        <Send className="h-4 w-4" /> {status === "sending" ? "Sending..." : "Send Message"}
      </button>
      {status === "sent" && (
        <p className="mt-4 text-center text-sm font-medium text-primary">
          Message sent. Our team will contact you shortly.
        </p>
      )}
      {status === "error" && (
        <p className="mt-4 text-center text-sm font-medium text-red-600">
          Message could not be sent. Please call or WhatsApp us directly.
        </p>
      )}
    </form>
  );
}

function ContactInput({
  label,
  name,
  placeholder,
  type = "text",
  className = "",
  required = false,
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
  className?: string;
  required?: boolean;
}) {
  return (
    <label className={className}>
      <span className="text-sm font-semibold text-foreground">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="mt-2 h-12 w-full rounded-2xl border border-border bg-background px-4 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
      />
    </label>
  );
}

function MapSection() {
  return (
    <section className="bg-background pb-24 md:pb-32">
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-soft">
          <iframe
            title="RJ Associates location map"
            src={mapEmbedUrl}
            loading="lazy"
            className="h-[420px] w-full pointer-events-none"
          />
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="Open RJ Associates location on Google Maps"
            className="absolute inset-0"
          />
        </div>
        <div className="mt-5 flex justify-center">
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-beige-soft"
          >
            <Navigation className="h-4 w-4 text-primary" /> Get Directions
          </a>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const { global } = useCmsContent();
  return (
    <section className="bg-forest-deep py-24 text-center text-white md:py-28">
      <div className="container-luxe">
        <h2 className="font-serif text-4xl md:text-5xl">Free Consultation Awaits</h2>
        <p className="mx-auto mt-5 max-w-2xl text-white/75">
          Ready to discuss your project? Our team is available to provide practical advice and
          accurate estimates.
        </p>
        <a
          href={`tel:${global.phone.replaceAll(" ", "")}`}
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-beige px-7 py-3.5 text-sm font-semibold text-forest-deep shadow-luxe transition-all hover:-translate-y-0.5 hover:bg-white"
        >
          <Phone className="h-4 w-4" /> Call: {global.phone}
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const { global } = useCmsContent();
  return (
    <footer className="border-t border-border bg-warm-gray py-12">
      <div className="container-luxe flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <span className="font-serif text-3xl font-semibold tracking-wide text-foreground">
            {global.brandName}
          </span>
          <span className="mt-0.5 block text-sm font-medium tracking-[0.08em] text-muted-foreground">
            {global.tagline}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{global.copyright}</p>
      </div>
    </footer>
  );
}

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
    </a>
  );
}
