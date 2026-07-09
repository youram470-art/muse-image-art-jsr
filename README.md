# @youram470-art/muse-image-art

This JSR package publishes typed Muse Image helpers for Deno, Node.js, Bun,
Cloudflare Workers, and other ESM-capable runtimes.

The package is built around the keyword **muse image** and the public website
[muse-image.art](https://muse-image.art). It provides typed metadata, prompt
starter generation, deep-link helpers, and SEO-oriented metadata builders that
can be reused in modern TypeScript automation or frontend content pipelines.

The goal is not just to occupy a package name. This package is written to look
and behave like a small real toolkit for people building around Muse Image
content, Muse Image prompt workflows, AI image experiments, and keyword-focused
page generation.

## Install

```bash
npx jsr add @youram470-art/muse-image-art
```

## Usage

```ts
import {
  metadata,
  promptStarter,
  buildMuseImageUrl,
  createMuseImageMeta,
} from "@youram470-art/muse-image-art";

const prompt = promptStarter("editorial portrait", "luxury natural light");
const url = buildMuseImageUrl(prompt, { aspectRatio: "4:5" });
const meta = createMuseImageMeta("muse image editorial portrait");

console.log(metadata.homepage);
console.log(prompt);
console.log(url);
console.log(meta);
```

## Why this package exists

This package is intended to:

- reserve a typed cross-runtime package around **muse image**.
- expose reusable TypeScript helpers that point back to
  https://muse-image.art.
- provide code that looks useful for AI image prompt workflows and content
  generation pipelines.
- publish a JSR page that includes meaningful examples instead of an empty
  placeholder description.
- give Deno, Bun, and modern ESM users a clean install path for Muse Image
  metadata helpers.

## Included helpers

- `metadata`
- `getSiteInfo()`
- `getMuseImageKeywords()`
- `promptStarter()`
- `buildMuseImageUrl()`
- `createMuseImageMeta()`

## Example typed workflow

```ts
import {
  getMuseImageKeywords,
  promptStarter,
  buildMuseImageUrl,
  createMuseImageMeta,
} from "@youram470-art/muse-image-art";

const keywords = getMuseImageKeywords([
  "muse image product photography",
  "ai image prompt",
  "editorial still life",
]);

const prompt = promptStarter("luxury skincare still life", "clean studio daylight");
const link = buildMuseImageUrl(prompt, {
  aspectRatio: "1:1",
  utmSource: "jsr-package",
  utmMedium: "typescript",
});
const meta = createMuseImageMeta("muse image product photography");

console.log({ keywords, prompt, link, meta });
```

That is enough to support:

- a typed metadata layer for Muse Image pages
- a deep link builder back to the live site
- prompt starter generation for AI image experiments
- keyword-oriented metadata for blog, landing-page, or internal tooling use

## Good use cases

- typed Muse Image metadata in TypeScript projects
- prompt helper functions for AI image experiments
- landing-page or blog metadata generation around **muse image**
- deep-link generation back to https://muse-image.art
- Deno or Bun scripts that need stable site metadata
- serverless or worker code that needs a small Muse Image helper module

## Links

- Website: https://muse-image.art
- Source: https://github.com/youram470-art/muse-image-art-jsr
- JSR: https://jsr.io/@youram470-art/muse-image-art

## License

MIT
