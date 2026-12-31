import { useEffect } from "react";

export const SITE_BASE_URL = "https://digvijayvaghela.vercel.app";
export const SITE_OG_IMAGE = `${SITE_BASE_URL}/og-image.png`;
export const SITE_NAME = "Digvijay Vaghela";

export interface SeoOptions {
  canonicalPath?: string;
  ogType?: "website" | "article" | "profile";
  robots?: string;
  jsonLd?: Record<string, unknown>;
}

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertStructuredData(payload?: Record<string, unknown>) {
  const existing = document.getElementById("page-structured-data");
  if (!payload) {
    existing?.remove();
    return;
  }

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement("script");
    script.id = "page-structured-data";
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export function useDocumentTitle(
  title: string,
  description?: string,
  options?: SeoOptions
) {
  const canonicalPath = options?.canonicalPath;
  const ogType = options?.ogType || "website";
  const robots = options?.robots || "index, follow, max-image-preview:large";
  const jsonLdKey = options?.jsonLd ? JSON.stringify(options.jsonLd) : "";

  useEffect(() => {
    document.title = title;

    const isNoIndex = robots.toLowerCase().includes("noindex");
    const resolvedPath =
      canonicalPath !== undefined
        ? canonicalPath
        : typeof window !== "undefined"
          ? window.location.pathname || "/"
          : "/";
    const normalizedPath = resolvedPath.startsWith("/") ? resolvedPath : `/${resolvedPath}`;
    const canonicalUrl =
      normalizedPath === "/" ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${normalizedPath}`;

    if (isNoIndex) {
      document.querySelector('link[rel="canonical"]')?.remove();
    } else {
      upsertCanonical(canonicalUrl);
    }

    upsertMeta("name", "robots", robots);

    if (description) {
      upsertMeta("name", "description", description);
      upsertMeta("property", "og:description", description);
      upsertMeta("name", "twitter:description", description);
    }

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:type", ogType);
    upsertMeta("property", "og:url", isNoIndex ? `${SITE_BASE_URL}/` : canonicalUrl);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:image", SITE_OG_IMAGE);
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:image", SITE_OG_IMAGE);

    upsertStructuredData(jsonLdKey ? (JSON.parse(jsonLdKey) as Record<string, unknown>) : undefined);
  }, [title, description, canonicalPath, ogType, robots, jsonLdKey]);
}
