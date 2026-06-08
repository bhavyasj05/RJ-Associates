import { useEffect, useState } from "react";
import { defaultWebsiteContent, type WebsiteContent } from "./cms-content";

const CONTENT_KEY = "rj-associates-cms-content";
const SESSION_KEY = "rj-associates-admin-session";

function browserContent(): WebsiteContent {
  if (typeof window === "undefined") return defaultWebsiteContent;
  const raw = window.localStorage.getItem(CONTENT_KEY);
  if (!raw) return defaultWebsiteContent;
  try {
    return deepMerge(defaultWebsiteContent, JSON.parse(raw));
  } catch {
    return defaultWebsiteContent;
  }
}

function deepMerge<T>(base: T, saved: unknown): T {
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
  const merged: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(saved)) {
    const baseValue = merged[key];
    if (
      baseValue &&
      typeof baseValue === "object" &&
      !Array.isArray(baseValue) &&
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      merged[key] = deepMerge(baseValue, value);
    } else {
      merged[key] = value;
    }
  }
  return merged as T;
}

export function getCmsContent() {
  return browserContent();
}

export function saveCmsContent(content: WebsiteContent) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  window.dispatchEvent(new CustomEvent("rj-cms-updated", { detail: content }));
}

export function resetCmsContent() {
  saveCmsContent(defaultWebsiteContent);
}

export function useCmsContent() {
  const [content, setContent] = useState<WebsiteContent>(defaultWebsiteContent);

  useEffect(() => {
    setContent(browserContent());
    const sync = () => setContent(browserContent());
    window.addEventListener("storage", sync);
    window.addEventListener("rj-cms-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("rj-cms-updated", sync);
    };
  }, []);

  return content;
}

export function isAdminAuthenticated() {
  if (typeof window === "undefined") return false;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return false;
  try {
    const session = JSON.parse(raw) as { expiresAt: number };
    return session.expiresAt > Date.now();
  } catch {
    return false;
  }
}

export function loginAdmin(email: string, password: string) {
  const auth = browserContent().auth;
  if (email !== auth.email || password !== auth.password) return false;
  const expiresAt = Date.now() + 1000 * 60 * 60 * 8;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify({ email, role: auth.role, expiresAt }));
  return true;
}

export function logoutAdmin() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}
