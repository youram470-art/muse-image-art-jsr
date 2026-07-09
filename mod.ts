/** Metadata and helper utilities for muse-image.art.
 *
 * The package focuses on the muse image keyword family, SEO metadata helpers,
 * prompt starter text, and deep links back to the public website.
 *
 * @module
 */
export interface SiteInfo {
  name: string;
  domain: string;
  homepage: string;
  documentation: string;
  packageName: string;
  repository: string;
  localPackagePath: string;
  focus: string;
  keywords: string[];
}

export interface MetaInfo {
  title: string;
  description: string;
  canonical: string;
  keywords: string[];
}

export const metadata: SiteInfo = {
  name: "Muse Image",
  domain: "muse-image.art",
  homepage: "https://muse-image.art",
  documentation: "https://muse-image.art",
  packageName: "@youram470-art/muse-image-art",
  repository: "https://github.com/youram470-art/muse-image-art-jsr",
  localPackagePath: "/Users/mac/Documents/code/outlink/codepack/muse-image-art-jsr",
  focus:
    "Muse image workflows for AI image generation, prompt ideation, style references, creative direction, and visual storytelling",
  keywords: [
    "muse image",
    "muse image prompt",
    "muse image ai",
    "ai image generator",
    "visual prompt workflow",
    "image inspiration",
  ],
};

function normalizeText(value: string): string {
  return String(value || "").trim().replace(/\s+/g, " ");
}

export function hello(): string {
  return "hello from muse-image.art";
}

export function getSiteInfo(): SiteInfo {
  return { ...metadata, keywords: [...metadata.keywords] };
}

export function getMuseImageKeywords(extra: string[] = []): string[] {
  return [...new Set([...metadata.keywords, ...extra].map(normalizeText).filter(Boolean))];
}

export function promptStarter(
  subject = "portrait",
  style = "cinematic editorial",
): string {
  return [
    `muse image prompt for ${normalizeText(subject) || "portrait"}`,
    normalizeText(style) || "cinematic editorial",
    "high detail",
    "clean lighting",
    "strong composition",
    "professional color balance",
  ].join(", ");
}

export function buildMuseImageUrl(
  prompt: string,
  options: {
    style?: string;
    aspectRatio?: string;
    referenceImage?: string;
    utmSource?: string;
    utmMedium?: string;
  } = {},
): string {
  const url = new URL(metadata.homepage);
  if (normalizeText(prompt)) {
    url.searchParams.set("prompt", normalizeText(prompt));
  }
  if (options.style) {
    url.searchParams.set("style", normalizeText(options.style));
  }
  if (options.aspectRatio) {
    url.searchParams.set("aspect_ratio", normalizeText(options.aspectRatio));
  }
  if (options.referenceImage) {
    url.searchParams.set("reference_image", options.referenceImage.trim());
  }
  url.searchParams.set("utm_source", options.utmSource || "muse-image-art-package");
  url.searchParams.set("utm_medium", options.utmMedium || "jsr");
  return url.toString();
}

export function createMuseImageMeta(query: string): MetaInfo {
  const safeQuery = normalizeText(query) || "muse image";
  return {
    title: `${safeQuery} | Muse Image prompt ideas and AI image workflow`,
    description:
      `Explore ${safeQuery} ideas with Muse Image style prompts, SEO-ready metadata, visual workflow helpers, and direct links back to https://muse-image.art for AI image generation.`,
    canonical: metadata.homepage,
    keywords: getMuseImageKeywords([safeQuery]),
  };
}
