import { createFileRoute, useNavigate } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useId, useMemo, useState } from "react";
import {
  BarChart3,
  ArrowDown,
  ArrowUp,
  Copy,
  FileText,
  Home,
  Image,
  LayoutDashboard,
  LogOut,
  Plus,
  Save,
  Settings,
  Trash2,
  Video,
} from "lucide-react";
import {
  isAdminAuthenticated,
  logoutAdmin,
  resetCmsContent,
  saveCmsContent,
  useCmsContent,
} from "@/lib/cms-store";
import { defaultWebsiteContent, type WebsiteContent } from "@/lib/cms-content";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Portal - RJ Associates" }] }),
  component: AdminPortal,
});

type ModuleKey =
  | "overview"
  | "global"
  | "seo"
  | "hero"
  | "services"
  | "serviceDetails"
  | "process"
  | "why"
  | "projects"
  | "completedProjects"
  | "ongoing"
  | "testimonials"
  | "faq"
  | "media"
  | "documents"
  | "videos"
  | "pages"
  | "audit"
  | "settings";

const modules: Array<{ key: ModuleKey; label: string; icon: typeof LayoutDashboard }> = [
  { key: "overview", label: "Dashboard", icon: LayoutDashboard },
  { key: "global", label: "Global Brand", icon: Home },
  { key: "seo", label: "SEO", icon: FileText },
  { key: "hero", label: "Hero Banner", icon: BarChart3 },
  { key: "services", label: "Services Cards", icon: FileText },
  { key: "serviceDetails", label: "Service Details", icon: FileText },
  { key: "process", label: "Process", icon: FileText },
  { key: "why", label: "Why Us", icon: FileText },
  { key: "projects", label: "Project Cards", icon: Image },
  { key: "completedProjects", label: "Project Details", icon: Image },
  { key: "ongoing", label: "Ongoing Gallery", icon: Image },
  { key: "testimonials", label: "Testimonials", icon: FileText },
  { key: "faq", label: "FAQ", icon: FileText },
  { key: "media", label: "Media Library", icon: Image },
  { key: "documents", label: "Documents", icon: FileText },
  { key: "videos", label: "Videos", icon: Video },
  { key: "pages", label: "Pages", icon: FileText },
  { key: "audit", label: "Audit Report", icon: BarChart3 },
  { key: "settings", label: "Settings", icon: Settings },
];

function AdminPortal() {
  const navigate = useNavigate();
  const cms = useCmsContent();
  const [draft, setDraft] = useState<WebsiteContent>(cms);
  const [active, setActive] = useState<ModuleKey>("overview");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isAdminAuthenticated()) navigate({ to: "/admin/login" });
  }, [navigate]);

  useEffect(() => setDraft(cms), [cms]);

  const counts = useMemo(
    () => [
      { label: "Editable Sections", value: "13" },
      { label: "Images", value: String(draft.media.length) },
      { label: "Pages", value: String(draft.pages.length) },
      { label: "Services", value: String(draft.serviceDetails.items.length) },
      {
        label: "Projects",
        value: String(draft.projectDetails.completed.length + draft.projectDetails.ongoing.length),
      },
      { label: "Documents", value: String(draft.documents.length) },
      { label: "Videos", value: String(draft.videos.length) },
    ],
    [draft],
  );

  function update(next: WebsiteContent) {
    setDraft(next);
    saveCmsContent(next);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1200);
  }

  return (
    <div className="min-h-screen bg-warm-gray text-foreground">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-border bg-forest-deep p-5 text-white lg:block">
        <div className="px-3 py-4">
          <div className="font-serif text-3xl">RJ Admin</div>
          <div className="mt-1 text-xs uppercase tracking-[0.22em] text-white/60">
            Content Portal
          </div>
        </div>
        <nav className="mt-4 space-y-1">
          {modules.map((item) => (
            <button
              key={item.key}
              onClick={() => setActive(item.key)}
              className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-all ${
                active === item.key
                  ? "bg-beige text-forest-deep"
                  : "text-white/76 hover:bg-white/10 hover:text-white"
              }`}
            >
              <item.icon className="h-4 w-4" /> {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-6 py-4 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-serif text-3xl">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Website-mapped CMS for every visible RJ Associates section.
              </p>
            </div>
            <div className="flex gap-2">
              {saved && (
                <span className="rounded-full bg-green-100 px-3 py-2 text-xs font-medium text-green-700">
                  Saved live
                </span>
              )}
              <button
                onClick={() => update(defaultWebsiteContent)}
                className="rounded-full border border-border px-4 py-2 text-sm hover:bg-beige-soft"
              >
                Reset
              </button>
              <button
                onClick={() => {
                  logoutAdmin();
                  navigate({ to: "/admin/login" });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
              >
                Logout <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <div className="p-6">
          <MobileNav active={active} setActive={setActive} />
          {active === "overview" && <Overview counts={counts} />}
          {active === "global" && <GlobalEditor draft={draft} update={update} />}
          {active === "seo" && (
            <Panel title="SEO and Social Sharing">
              <FieldGrid object={draft.seo} onChange={(seo) => update({ ...draft, seo })} />
            </Panel>
          )}
          {active === "hero" && <HeroEditor draft={draft} update={update} />}
          {active === "services" && (
            <ListEditor
              title="Services Cards"
              items={draft.home.services.items}
              setItems={(items) =>
                update({
                  ...draft,
                  home: { ...draft.home, services: { ...draft.home.services, items } },
                })
              }
              fields={["title", "desc", "slug", "icon"]}
            />
          )}
          {active === "serviceDetails" && (
            <ComplexListEditor
              title="Service Details CMS"
              items={draft.serviceDetails.items}
              setItems={(items) =>
                update({ ...draft, serviceDetails: { ...draft.serviceDetails, items } })
              }
              template={draft.serviceDetails.items[0]}
            />
          )}
          {active === "process" && (
            <ListEditor
              title="Process Steps"
              items={draft.home.process.steps}
              setItems={(steps) =>
                update({
                  ...draft,
                  home: { ...draft.home, process: { ...draft.home.process, steps } },
                })
              }
              fields={["n", "title", "desc"]}
            />
          )}
          {active === "why" && (
            <ListEditor
              title="Why Us Cards"
              items={draft.home.why.items}
              setItems={(items) =>
                update({ ...draft, home: { ...draft.home, why: { ...draft.home.why, items } } })
              }
              fields={["title", "desc", "icon"]}
            />
          )}
          {active === "projects" && (
            <ListEditor
              title="Project Cards"
              items={draft.home.projects.items}
              setItems={(items) =>
                update({
                  ...draft,
                  home: { ...draft.home, projects: { ...draft.home.projects, items } },
                })
              }
              fields={["title", "meta", "desc", "location", "status", "to", "img"]}
            />
          )}
          {active === "completedProjects" && (
            <ComplexListEditor
              title="Completed Project Details CMS"
              items={draft.projectDetails.completed}
              setItems={(completed) =>
                update({ ...draft, projectDetails: { ...draft.projectDetails, completed } })
              }
              template={draft.projectDetails.completed[0]}
            />
          )}
          {active === "ongoing" && (
            <ListEditor
              title="Ongoing Construction Gallery"
              items={draft.projectDetails.ongoing}
              setItems={(ongoing) =>
                update({ ...draft, projectDetails: { ...draft.projectDetails, ongoing } })
              }
              fields={["title", "stage", "desc", "location", "size", "img"]}
            />
          )}
          {active === "testimonials" && (
            <ListEditor
              title="Testimonials"
              items={draft.home.testimonials.items}
              setItems={(items) =>
                update({
                  ...draft,
                  home: { ...draft.home, testimonials: { ...draft.home.testimonials, items } },
                })
              }
              fields={["name", "role", "text", "avatar"]}
            />
          )}
          {active === "faq" && (
            <ListEditor
              title="FAQ"
              items={draft.home.faq.items}
              setItems={(items) =>
                update({ ...draft, home: { ...draft.home, faq: { ...draft.home.faq, items } } })
              }
              fields={["q", "a"]}
            />
          )}
          {active === "media" && (
            <ListEditor
              title="Media Library"
              items={draft.media}
              setItems={(media) => update({ ...draft, media })}
              fields={["title", "alt", "src", "folder"]}
            />
          )}
          {active === "documents" && (
            <ListEditor
              title="Documents, PDFs and Downloads"
              items={draft.documents}
              setItems={(documents) => update({ ...draft, documents })}
              fields={["title", "description", "src", "type", "folder", "status"]}
            />
          )}
          {active === "videos" && (
            <ListEditor
              title="Video Library"
              items={draft.videos}
              setItems={(videos) => update({ ...draft, videos })}
              fields={["title", "description", "src", "display"]}
            />
          )}
          {active === "pages" && (
            <ListEditor
              title="Pages"
              items={draft.pages}
              setItems={(pages) => update({ ...draft, pages })}
              fields={["title", "path", "status", "summary"]}
            />
          )}
          {active === "audit" && (
            <Panel title="Admin Portal Audit Report">
              <FieldGrid object={draft.audit} onChange={(audit) => update({ ...draft, audit })} />
            </Panel>
          )}
          {active === "settings" && <SettingsEditor draft={draft} update={update} />}
        </div>
      </main>
    </div>
  );
}

function MobileNav({
  active,
  setActive,
}: {
  active: ModuleKey;
  setActive: (key: ModuleKey) => void;
}) {
  return (
    <select
      value={active}
      onChange={(event) => setActive(event.target.value as ModuleKey)}
      className="mb-6 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm lg:hidden"
    >
      {modules.map((item) => (
        <option key={item.key} value={item.key}>
          {item.label}
        </option>
      ))}
    </select>
  );
}

function Overview({ counts }: { counts: Array<{ label: string; value: string }> }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-4">
        {counts.map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="font-serif text-4xl text-primary">{item.value}</div>
            <div className="mt-2 text-sm text-muted-foreground">{item.label}</div>
          </div>
        ))}
      </div>
      <Panel title="Website Analysis">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Admin modules were generated from the visible public site: hero banner, service cards,
          process steps, why-us cards, project cards, ongoing gallery, project detail pages,
          testimonials, FAQ, CTA, footer/global contact data, media, videos, pages, and settings.
        </p>
      </Panel>
      <Panel title="Database and API Layer">
        <p className="text-sm leading-relaxed text-muted-foreground">
          Content is stored in the CMS store under a structured schema and exposed through
          `getCmsContent`, `saveCmsContent`, and live update events. The browser store works as the
          local database for this build and can be replaced by server API endpoints later without
          changing the admin module structure.
        </p>
      </Panel>
    </div>
  );
}

function GlobalEditor({ draft, update }: EditorProps) {
  return (
    <Panel title="Global Brand and Contact">
      <FieldGrid object={draft.global} onChange={(global) => update({ ...draft, global })} />
    </Panel>
  );
}

function HeroEditor({ draft, update }: EditorProps) {
  return (
    <Panel title="Home Hero Banner">
      <FieldGrid
        object={draft.home.hero}
        onChange={(hero) => update({ ...draft, home: { ...draft.home, hero } })}
      />
    </Panel>
  );
}

function SettingsEditor({ draft, update }: EditorProps) {
  return (
    <Panel title="Admin Settings and Role Access">
      <FieldGrid object={draft.auth} onChange={(auth) => update({ ...draft, auth })} />
      <div className="mt-6 border-t border-border pt-6">
        <FieldGrid
          object={draft.settings}
          onChange={(settings) => update({ ...draft, settings })}
        />
      </div>
    </Panel>
  );
}

type EditableRecord = Record<string, unknown>;
type EditableValue = string | number | boolean | null | EditableRecord | EditableValue[];

type EditorProps = { draft: WebsiteContent; update: (next: WebsiteContent) => void };

function ListEditor<T extends EditableRecord>({
  title,
  items,
  setItems,
  fields,
}: {
  title: string;
  items: T[];
  setItems: (items: T[]) => void;
  fields: string[];
}) {
  return (
    <Panel title={title}>
      <div className="mb-4 flex justify-end">
        <button
          onClick={() =>
            setItems([...items, Object.fromEntries(fields.map((field) => [field, ""])) as T])
          }
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <div key={index} className="rounded-3xl border border-border bg-background p-5">
            <div className="mb-4 flex items-center justify-between">
              <div className="font-serif text-xl">Item {index + 1}</div>
              <ListActions
                index={index}
                total={items.length}
                onUp={() => setItems(moveItem(items, index, index - 1))}
                onDown={() => setItems(moveItem(items, index, index + 1))}
                onDuplicate={() =>
                  setItems([...items.slice(0, index + 1), { ...item }, ...items.slice(index + 1)])
                }
                onDelete={() => setItems(items.filter((_, i) => i !== index))}
              />
            </div>
            <FieldGrid
              object={item}
              fields={fields}
              onChange={(nextItem) =>
                setItems(items.map((existing, i) => (i === index ? nextItem : existing)))
              }
            />
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ComplexListEditor<T extends EditableRecord>({
  title,
  items,
  setItems,
  template,
}: {
  title: string;
  items: T[];
  setItems: (items: T[]) => void;
  template: T;
}) {
  return (
    <Panel title={title}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Full CMS control: create, edit, delete, duplicate, reorder, publish/unpublish, archive,
          media, PDFs, videos, CTAs, SEO, and nested detail fields.
        </p>
        <button
          onClick={() => setItems([...items, cloneWithIdentity(template, items.length + 1)])}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>
      <div className="space-y-5">
        {items.map((item, index) => (
          <details
            key={index}
            className="rounded-3xl border border-border bg-background p-5"
            open={index === 0}
          >
            <summary className="cursor-pointer list-none">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-serif text-2xl">
                    {String(
                      item.title ?? item.shortTitle ?? item.serviceName ?? `Item ${index + 1}`,
                    )}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    {String(item.slug ?? item.status ?? "editable content")}
                  </div>
                </div>
                <ListActions
                  index={index}
                  total={items.length}
                  onUp={() => setItems(moveItem(items, index, index - 1))}
                  onDown={() => setItems(moveItem(items, index, index + 1))}
                  onDuplicate={() =>
                    setItems([
                      ...items.slice(0, index + 1),
                      cloneWithIdentity(item, index + 2),
                      ...items.slice(index + 1),
                    ])
                  }
                  onDelete={() => setItems(items.filter((_, i) => i !== index))}
                />
              </div>
            </summary>
            <div className="mt-6 border-t border-border pt-6">
              <RecursiveEditor
                value={item}
                onChange={(next) =>
                  setItems(items.map((existing, i) => (i === index ? (next as T) : existing)))
                }
              />
            </div>
          </details>
        ))}
      </div>
    </Panel>
  );
}

function ListActions({
  index,
  total,
  onUp,
  onDown,
  onDuplicate,
  onDelete,
}: {
  index: number;
  total: number;
  onUp: () => void;
  onDown: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
}) {
  return (
    <div className="flex flex-wrap justify-end gap-2">
      <button
        disabled={index === 0}
        onClick={onUp}
        className="rounded-full border border-border px-3 py-1.5 text-xs disabled:opacity-40"
      >
        <ArrowUp className="inline h-3 w-3" /> Up
      </button>
      <button
        disabled={index === total - 1}
        onClick={onDown}
        className="rounded-full border border-border px-3 py-1.5 text-xs disabled:opacity-40"
      >
        <ArrowDown className="inline h-3 w-3" /> Down
      </button>
      <button
        onClick={onDuplicate}
        className="rounded-full border border-border px-3 py-1.5 text-xs"
      >
        <Copy className="inline h-3 w-3" /> Duplicate
      </button>
      <button
        onClick={onDelete}
        className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs text-red-600"
      >
        <Trash2 className="h-3 w-3" /> Delete
      </button>
    </div>
  );
}

function RecursiveEditor({
  value,
  onChange,
}: {
  value: EditableValue;
  onChange: (next: EditableValue) => void;
}) {
  if (Array.isArray(value)) {
    const template = value[0] ?? "";
    return (
      <div className="space-y-3 rounded-2xl border border-border bg-card p-4">
        <div className="flex justify-end">
          <button
            onClick={() => onChange([...value, cloneValue(template)])}
            className="rounded-full bg-primary px-3 py-1.5 text-xs text-primary-foreground"
          >
            Add Nested Item
          </button>
        </div>
        {value.map((item, index) => (
          <div key={index} className="rounded-2xl border border-border bg-background p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Nested Item {index + 1}
              </span>
              <ListActions
                index={index}
                total={value.length}
                onUp={() => onChange(moveItem(value, index, index - 1))}
                onDown={() => onChange(moveItem(value, index, index + 1))}
                onDuplicate={() =>
                  onChange([
                    ...value.slice(0, index + 1),
                    cloneValue(item),
                    ...value.slice(index + 1),
                  ])
                }
                onDelete={() => onChange(value.filter((_, i) => i !== index))}
              />
            </div>
            <RecursiveEditor
              value={item}
              onChange={(next) =>
                onChange(value.map((existing, i) => (i === index ? next : existing)))
              }
            />
          </div>
        ))}
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(value).map(([key, fieldValue]) => (
          <div
            key={key}
            className={typeof fieldValue === "object" && fieldValue !== null ? "md:col-span-2" : ""}
          >
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              {key}
            </span>
            <div className="mt-2">
              <RecursiveEditor
                value={fieldValue}
                onChange={(next) => onChange({ ...value, [key]: next })}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return <ScalarField value={value ?? ""} onChange={onChange} />;
}

function ScalarField({
  value,
  onChange,
}: {
  value: EditableValue;
  onChange: (next: EditableValue) => void;
}) {
  const text = String(value ?? "");
  if (looksLikeMediaValue(text)) {
    return <FileUploadField value={text} fieldName="media" onChange={onChange} />;
  }
  if (text.length > 90) {
    return (
      <textarea
        value={text}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-28 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
      />
    );
  }
  return (
    <input
      value={text}
      onChange={(event) => onChange(event.target.value)}
      className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
    />
  );
}

function moveItem<T>(items: T[], from: number, to: number) {
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

function cloneValue<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

function cloneWithIdentity<T extends EditableRecord>(value: T, index: number): T {
  const clone = cloneValue(value);
  if ("title" in clone) clone.title = `${String(clone.title)} Copy`;
  if ("shortTitle" in clone) clone.shortTitle = `${String(clone.shortTitle)} Copy`;
  if ("serviceName" in clone) clone.serviceName = `${String(clone.serviceName)} Copy`;
  if ("slug" in clone) clone.slug = `${String(clone.slug)}-${index}`;
  if ("displayOrder" in clone) clone.displayOrder = String(index);
  return clone;
}

function FieldGrid<T extends EditableRecord>({
  object,
  onChange,
  fields,
}: {
  object: T;
  onChange: (next: T) => void;
  fields?: string[];
}) {
  const keys = fields ?? Object.keys(object).filter((key) => typeof object[key] !== "object");
  const imageFields = new Set([
    "img",
    "image",
    "avatar",
    "logo",
    "ogImage",
    "featuredImage",
    "bannerImage",
  ]);
  const fileFields = new Set(["src", "pdf", "video", "document", "brochure"]);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {keys.map((key) => (
        <div key={key} className="block">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {key}
          </span>
          {imageFields.has(key) ? (
            <ImageUploadField
              value={String(object[key] ?? "")}
              fieldName={key}
              onChange={(value) => onChange({ ...object, [key]: value })}
            />
          ) : fileFields.has(key) ? (
            <FileUploadField
              value={String(object[key] ?? "")}
              fieldName={key}
              onChange={(value) => onChange({ ...object, [key]: value })}
            />
          ) : String(object[key] ?? "").length > 90 ? (
            <textarea
              value={String(object[key] ?? "")}
              onChange={(event) => onChange({ ...object, [key]: event.target.value })}
              className="mt-2 min-h-28 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
            />
          ) : (
            <input
              value={String(object[key] ?? "")}
              onChange={(event) => onChange({ ...object, [key]: event.target.value })}
              className="mt-2 w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
            />
          )}
        </div>
      ))}
    </div>
  );
}

function looksLikeMediaValue(value: string) {
  return (
    value.startsWith("data:") ||
    /\.(png|jpe?g|webp|svg|pdf|docx|xlsx|pptx|mp4|mov|webm)$/i.test(value) ||
    value.includes("/assets/")
  );
}

function FileUploadField({
  value,
  fieldName,
  onChange,
}: {
  value: string;
  fieldName: string;
  onChange: (value: string) => void;
}) {
  const inputId = `file-${fieldName}-${useId()}`;

  function readFile(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.readAsDataURL(file);
  }

  const isImage = value.startsWith("data:image") || /\.(png|jpe?g|webp|svg)$/i.test(value);
  const isVideo = value.startsWith("data:video") || /\.(mp4|mov|webm)$/i.test(value);

  return (
    <div className="space-y-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          event.currentTarget.classList.add("border-primary", "bg-beige-soft");
        }}
        onDragLeave={(event) => {
          event.currentTarget.classList.remove("border-primary", "bg-beige-soft");
        }}
        onDrop={(event) => {
          event.preventDefault();
          event.currentTarget.classList.remove("border-primary", "bg-beige-soft");
          readFile(event.dataTransfer.files[0]);
        }}
        className="rounded-2xl border border-dashed border-border bg-card p-4 transition-colors"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="grid h-24 w-32 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-background">
            {isImage ? (
              <img
                src={value}
                alt={`${fieldName} preview`}
                className="h-full w-full object-cover"
              />
            ) : isVideo ? (
              <video src={value} className="h-full w-full object-cover" muted controls />
            ) : value ? (
              <FileText className="h-7 w-7 text-primary" />
            ) : (
              <Image className="h-7 w-7 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Upload or replace file</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Supports JPG, PNG, SVG, WEBP, PDF, DOCX, XLSX, PPTX, MP4, MOV, and WEBM.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <label
                htmlFor={inputId}
                className="inline-flex cursor-pointer items-center rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-deep"
              >
                Browse File
              </label>
              {value && (
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="rounded-full border border-border px-4 py-2 text-xs text-red-600 hover:bg-red-50"
                >
                  Remove
                </button>
              )}
              {value && (
                <a
                  href={value}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-border px-4 py-2 text-xs hover:bg-beige-soft"
                >
                  Preview
                </a>
              )}
            </div>
          </div>
        </div>
        <input
          id={inputId}
          type="file"
          accept=".jpg,.jpeg,.png,.svg,.webp,.pdf,.docx,.xlsx,.pptx,.mp4,.mov,.webm,image/*,video/*,application/pdf"
          onChange={(event) => readFile(event.target.files?.[0])}
          className="hidden"
        />
      </div>
      <details className="rounded-2xl border border-border bg-background px-4 py-3">
        <summary className="cursor-pointer text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Advanced URL / stored value
        </summary>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-3 w-full rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-primary"
          placeholder="File URL or uploaded data"
        />
      </details>
    </div>
  );
}

function ImageUploadField({
  value,
  fieldName,
  onChange,
}: {
  value: string;
  fieldName: string;
  onChange: (value: string) => void;
}) {
  const inputId = `upload-${fieldName}-${useId()}`;

  function readFile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="mt-2 space-y-3">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          event.currentTarget.classList.add("border-primary", "bg-beige-soft");
        }}
        onDragLeave={(event) => {
          event.currentTarget.classList.remove("border-primary", "bg-beige-soft");
        }}
        onDrop={(event) => {
          event.preventDefault();
          event.currentTarget.classList.remove("border-primary", "bg-beige-soft");
          readFile(event.dataTransfer.files[0]);
        }}
        className="rounded-2xl border border-dashed border-border bg-card p-4 transition-colors"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="grid h-24 w-32 shrink-0 place-items-center overflow-hidden rounded-xl border border-border bg-background">
            {value ? (
              <img
                src={value}
                alt={`${fieldName} preview`}
                className="h-full w-full object-cover"
              />
            ) : (
              <Image className="h-7 w-7 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Upload image</p>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Drag and drop an image here, or browse from your computer. The image will save
              instantly and update the website preview.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <label
                htmlFor={inputId}
                className="inline-flex cursor-pointer items-center rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-soft transition-all hover:-translate-y-0.5 hover:bg-forest-deep"
              >
                Browse Image
              </label>
              {value && (
                <button
                  type="button"
                  onClick={() => onChange("")}
                  className="rounded-full border border-border px-4 py-2 text-xs text-red-600 hover:bg-red-50"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>
        <input
          id={inputId}
          type="file"
          accept="image/*"
          onChange={(event) => readFile(event.target.files?.[0])}
          className="hidden"
        />
      </div>
      <details className="rounded-2xl border border-border bg-background px-4 py-3">
        <summary className="cursor-pointer text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Advanced URL / stored value
        </summary>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="mt-3 w-full rounded-xl border border-border bg-card px-3 py-2 text-xs outline-none focus:border-primary"
          placeholder="Image URL or uploaded data"
        />
      </details>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-[2rem] border border-border bg-card p-6 shadow-soft">
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-border pb-4">
        <h2 className="font-serif text-3xl">{title}</h2>
        <span className="inline-flex items-center gap-2 rounded-full bg-beige-soft px-3 py-1.5 text-xs text-primary">
          <Save className="h-3 w-3" /> Auto-save
        </span>
      </div>
      {children}
    </section>
  );
}
