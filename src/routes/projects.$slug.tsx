import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  ShieldCheck,
} from "lucide-react";

import projectCompleted1 from "@/assets/rj-project-completed-1.jpeg";
import projectCompleted3 from "@/assets/rj-project-completed-3.jpeg";
import projectCompleted4 from "@/assets/rj-project-completed-4.jpeg";
import { useCmsContent } from "@/lib/cms-store";

const projectDetails = {
  "completed-residential-building": {
    title: "Completed Residential Building",
    eyebrow: "Completed Residence",
    image: projectCompleted1,
    location: "Bangalore residential zone",
    type: "Residential construction and exterior finishing",
    status: "Completed",
    intro:
      "A finished residential project planned for family comfort, long-term durability, and clean exterior presentation.",
    desc: "This project highlights RJ Associates' approach to practical residential construction: clear structure, neat elevation work, durable exterior finish, and careful supervision from civil execution to handover.",
    highlights: [
      "Clean exterior finishing and elevation detailing",
      "Practical residential planning for daily use",
      "Durable materials selected for long-term performance",
      "Careful site supervision through completion",
    ],
    gallery: [projectCompleted1, projectCompleted4],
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
        desc: "A quieter upper floor with two bedrooms, family lounge, balcony, and dedicated stair access for comfortable private living.",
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
      {
        floor: "Terrace Floor",
        title: "Terrace Utility Layout",
        desc: "An open terrace plan with stair headroom, utility/wash zone, and usable outdoor space for future needs.",
        size: "Approx. 30 ft x 45 ft planning module",
        rooms: [
          { label: "Open Terrace", col: "1 / 6", row: "1 / 7", tone: "muted" },
          { label: "Stair Headroom", col: "6 / 9", row: "1 / 3", tone: "main" },
          { label: "Utility", col: "6 / 9", row: "3 / 5", tone: "soft" },
          { label: "Water Tank", col: "6 / 8", row: "5 / 7", tone: "muted" },
          { label: "Service Zone", col: "8 / 9", row: "5 / 7", tone: "muted" },
        ],
      },
    ],
  },
  "modern-home-elevation": {
    title: "Modern Home Elevation",
    eyebrow: "Modern Elevation",
    image: projectCompleted3,
    location: "Bangalore independent home",
    type: "Independent residence with modern frontage",
    status: "Completed",
    intro:
      "A modern residential elevation focused on attractive frontage, usable planning, and a polished final look.",
    desc: "The elevation uses simple massing, balanced color, and clean railing details to create a good-looking home without unnecessary expense. It reflects the RJ Associates focus on budget-conscious quality.",
    highlights: [
      "Modern front elevation with clean visual lines",
      "Balanced colors and practical exterior details",
      "Good-looking finish suited for family homes",
      "Budget-conscious execution with strong output quality",
    ],
    gallery: [projectCompleted3, projectCompleted4],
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
      {
        floor: "First Floor",
        title: "Upper Floor Bedroom Layout",
        desc: "A private upper-floor layout with balcony access, bedroom zoning, attached toilet, and a compact family sitting space.",
        size: "Approx. 24 ft x 40 ft planning module",
        rooms: [
          { label: "Balcony", col: "1 / 5", row: "1 / 2", tone: "muted" },
          { label: "Bedroom", col: "1 / 5", row: "2 / 5", tone: "main" },
          { label: "Family Sitout", col: "5 / 9", row: "1 / 4", tone: "soft" },
          { label: "Toilet", col: "5 / 7", row: "4 / 6", tone: "muted" },
          { label: "Dress", col: "7 / 9", row: "4 / 6", tone: "muted" },
          { label: "Staircase", col: "1 / 4", row: "5 / 7", tone: "main" },
          { label: "Utility", col: "4 / 9", row: "6 / 7", tone: "soft" },
        ],
      },
    ],
  },
} as const;

type ProjectSlug = keyof typeof projectDetails;
type ProjectDetail = (typeof projectDetails)[ProjectSlug];
type CmsProjectDetail = ReturnType<typeof useCmsContent>["projectDetails"]["completed"][number];

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projectDetails[params.slug as ProjectSlug];
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Project"} - RJ Associates` },
      {
        name: "description",
        content: loaderData?.project.intro ?? "RJ Associates project details.",
      },
    ],
  }),
  component: ProjectPage,
});

function ProjectPage() {
  const { project: fallbackProject } = Route.useLoaderData();
  const { slug } = Route.useParams();
  const cms = useCmsContent();
  const cmsProject = cms.projectDetails.completed.find((item) => item.slug === slug);
  const project =
    cmsProject?.status === "published"
      ? mergeProjectDetail(fallbackProject, cmsProject)
      : fallbackProject;

  return (
    <div className="bg-background text-foreground">
      <Nav />
      <Hero project={project} />
      <Details project={project} />
      <FinalCTA />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function mergeProjectDetail(
  fallbackProject: ProjectDetail,
  cmsProject: CmsProjectDetail,
): ProjectDetail {
  return {
    ...fallbackProject,
    title: cmsProject.title || fallbackProject.title,
    eyebrow: cmsProject.eyebrow || fallbackProject.eyebrow,
    image: cmsProject.image || fallbackProject.image,
    location: cmsProject.location || fallbackProject.location,
    type: cmsProject.type || fallbackProject.type,
    status: cmsProject.category || fallbackProject.status,
    intro: cmsProject.intro || fallbackProject.intro,
    desc: cmsProject.desc || fallbackProject.desc,
    gallery: cmsProject.gallery?.length ? cmsProject.gallery : fallbackProject.gallery,
    floorPlans: cmsProject.floorPlans?.length ? cmsProject.floorPlans : fallbackProject.floorPlans,
  };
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
        <Link
          to="/"
          hash="projects"
          className={`hidden items-center gap-2 rounded-full border border-transparent px-4 py-2 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft md:inline-flex ${
            scrolled
              ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
              : "text-white/85 hover:border-white/25 hover:bg-white/10 hover:text-white"
          }`}
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
      </div>
    </header>
  );
}

function Hero({ project }: { project: ProjectDetail }) {
  return (
    <section className="relative min-h-[86svh] overflow-hidden">
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 h-full w-full scale-105 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/80 via-forest-deep/45 to-forest-deep/90" />
      <div className="relative container-luxe flex min-h-[86svh] items-end pb-20 pt-36 md:pb-24">
        <div className="max-w-3xl animate-fade-up">
          <Link
            to="/"
            hash="projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-beige"
          >
            <ArrowLeft className="h-3 w-3" /> Back to Projects
          </Link>
          <span className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/90 backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-beige" /> {project.eyebrow}
          </span>
          <h1 className="mt-6 font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/82">{project.intro}</p>
        </div>
      </div>
    </section>
  );
}

function Details({ project }: { project: ProjectDetail }) {
  const [openFloorPlan, setOpenFloorPlan] = useState<number | null>(null);

  return (
    <section className="bg-warm-gray py-24 md:py-32">
      <div className="container-luxe">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-primary/80">
            Project Gallery
          </span>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-foreground md:text-5xl">
            Built With Practical Quality
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            A closer look at the finished work with the same clear project-photo and details format.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-6xl space-y-6">
          {project.gallery.map((img, i) => (
            <div key={`${project.title}-${i}`} className="space-y-4">
              <article
                className={`group grid overflow-hidden rounded-[1.5rem] border border-border/80 bg-card shadow-soft transition-all duration-500 hover:-translate-y-1 hover:border-primary/25 hover:shadow-luxe lg:grid-cols-[0.92fr_1fr] ${
                  i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[250px] overflow-hidden lg:min-h-[300px]">
                  <img
                    src={img}
                    alt={`${project.title} view ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent" />
                  <span className="absolute left-6 top-6 rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-white backdrop-blur">
                    View {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-6 md:p-8">
                  <span className="text-xs uppercase tracking-[0.25em] text-primary/80">
                    {i === 0 ? project.eyebrow : "Detail View"}
                  </span>
                  <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground">
                    {i === 0 ? project.title : "Finish and Elevation Details"}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {i === 0 ? project.desc : project.highlights.slice(0, 2).join(" ")}
                  </p>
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
                        <div>{project.type}</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 rounded-2xl bg-beige-soft p-3.5 sm:col-span-2">
                      <ShieldCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                        strokeWidth={1.5}
                      />
                      <div>
                        <div className="font-medium text-foreground">Status</div>
                        <div>{project.status}</div>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpenFloorPlan((value) => (value === i ? null : i))}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-luxe"
                  >
                    {openFloorPlan === i ? "Hide Floor Plan" : "View Floor Plan"}{" "}
                    <Ruler className="h-4 w-4" />
                  </button>
                </div>
              </article>
              {openFloorPlan === i && <FloorPlan project={project} viewNumber={i + 1} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FloorPlan({ project, viewNumber }: { project: ProjectDetail; viewNumber: number }) {
  const [activeFloor, setActiveFloor] = useState(0);
  const floorPlan = project.floorPlans[activeFloor];
  const toneClass = {
    main: "border-primary/35 bg-primary/10 text-foreground",
    soft: "border-beige bg-beige-soft text-foreground",
    muted: "border-border bg-background text-muted-foreground",
  } as const;

  return (
    <article className="overflow-hidden rounded-[1.5rem] border border-primary/20 bg-card shadow-luxe">
      <div className="grid gap-0 lg:grid-cols-[0.92fr_1fr]">
        <div className="bg-beige-soft p-6 md:p-8">
          <div className="grid aspect-[4/3] grid-cols-8 grid-rows-6 gap-2 rounded-[1.25rem] border-2 border-primary/35 bg-card p-3 shadow-soft">
            {floorPlan.rooms.map((room) => (
              <div
                key={room.label}
                style={{ gridColumn: room.col, gridRow: room.row }}
                className={`flex items-center justify-center rounded-xl border p-2 text-center text-xs font-semibold md:text-sm ${toneClass[room.tone]}`}
              >
                {room.label}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center p-6 md:p-8">
          <span className="text-xs uppercase tracking-[0.25em] text-primary/80">Floor Plan</span>
          <h3 className="mt-3 font-serif text-3xl leading-tight text-foreground md:text-4xl">
            {floorPlan.title}
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{floorPlan.desc}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.floorPlans.map((plan, index) => (
              <button
                key={plan.floor}
                type="button"
                onClick={() => setActiveFloor(index)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition-all ${
                  activeFloor === index
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:bg-beige-soft"
                }`}
              >
                {plan.floor}
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-2xl bg-beige-soft p-4">
            <div className="text-sm font-medium text-foreground">Planning Size</div>
            <div className="mt-1 text-sm text-muted-foreground">{floorPlan.size}</div>
          </div>
          <div className="mt-3 rounded-2xl bg-beige-soft p-4">
            <div className="text-sm font-medium text-foreground">Opened From</div>
            <div className="mt-1 text-sm text-muted-foreground">
              Project view {String(viewNumber).padStart(2, "0")}
            </div>
          </div>
          <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
            This is a presentation floor plan for website viewing. Exact dimensions and working
            drawings can be prepared after site measurements.
          </p>
        </div>
      </div>
    </article>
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
              Plan your project
            </span>
            <h2 className="mt-5 font-serif text-5xl leading-[1.05] text-white md:text-6xl">
              Want This Level of <span className="italic text-beige">Finish?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-white/78">
              RJ Associates can guide your construction, elevation, finishing, and budget planning
              with practical site experience.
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
