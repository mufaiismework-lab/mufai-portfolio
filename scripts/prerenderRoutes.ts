import fs from 'fs';
import path from 'path';
import { PROJECTS } from '../src/data/projects.ts';
import {
  DEFAULT_SOCIAL_ALT,
  DEFAULT_SOCIAL_HEIGHT,
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_SOCIAL_WIDTH,
  PRODUCTION_ORIGIN,
  resolveProjectSocialImage,
  STATIC_PAGE_SEO,
} from '../src/data/seo.ts';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function replaceTag(html: string, pattern: RegExp, replacement: string): string {
  if (!pattern.test(html)) {
    throw new Error(`Prerender template did not match pattern: ${pattern.source}`);
  }
  return html.replace(pattern, () => replacement);
}

interface RouteMetaPayload {
  routePath: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  imageUrl: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  extraJsonLd?: Record<string, unknown>;
}

function buildRouteHtml(baseHtml: string, payload: RouteMetaPayload): string {
  const canonicalUrl = `${PRODUCTION_ORIGIN}${payload.routePath}`;
  const titleEsc = escapeHtmlAttr(payload.title);
  const descEsc = escapeHtmlAttr(payload.description);
  const urlEsc = escapeHtmlAttr(canonicalUrl);
  const imgUrlEsc = escapeHtmlAttr(payload.imageUrl);
  const imgAltEsc = escapeHtmlAttr(payload.imageAlt);

  let html = baseHtml;
  html = replaceTag(html, /<title>[\s\S]*?<\/title>/, `<title>${titleEsc}</title>`);
  html = replaceTag(
    html,
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${descEsc}" />`
  );
  html = replaceTag(
    html,
    /<link\s+rel="canonical"[\s\S]*?\/>/,
    `<link rel="canonical" href="${urlEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${payload.ogType}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:url"[\s\S]*?\/>/,
    `<meta property="og:url" content="${urlEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${titleEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${descEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${imgUrlEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:width"[\s\S]*?\/>/,
    `<meta property="og:image:width" content="${payload.imageWidth}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:height"[\s\S]*?\/>/,
    `<meta property="og:image:height" content="${payload.imageHeight}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+property="og:image:alt"[\s\S]*?\/>/,
    `<meta property="og:image:alt" content="${imgAltEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${titleEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${descEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${imgUrlEsc}" />`
  );
  html = replaceTag(
    html,
    /<meta\s+name="twitter:image:alt"[\s\S]*?\/>/,
    `<meta name="twitter:image:alt" content="${imgAltEsc}" />`
  );

  if (payload.extraJsonLd) {
    const jsonText = JSON.stringify(payload.extraJsonLd).replace(/</g, '\\u003c');
    html = html.replace(
      '</head>',
      `  <script type="application/ld+json">${jsonText}</script>\n  </head>`
    );
  }

  return html;
}

export function prerenderStaticRoutes(distDir: string): number {
  const indexHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error(`Cannot prerender routes: ${indexHtmlPath} does not exist.`);
  }

  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');
  let generatedCount = 0;

  for (const page of STATIC_PAGE_SEO) {
    const html = buildRouteHtml(baseHtml, {
      routePath: page.path,
      title: page.title,
      description: page.description,
      ogType: 'website',
      imageUrl: DEFAULT_SOCIAL_IMAGE,
      imageWidth: DEFAULT_SOCIAL_WIDTH,
      imageHeight: DEFAULT_SOCIAL_HEIGHT,
      imageAlt: DEFAULT_SOCIAL_ALT,
    });
    const outDir = path.join(distDir, page.path.replace(/^\//, ''));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    generatedCount++;
  }

  for (const project of PROJECTS) {
    const socialImage = resolveProjectSocialImage(project, 'en');
    const routePath = `/work/${project.slug}`;
    const html = buildRouteHtml(baseHtml, {
      routePath,
      title: `${project.title} (${project.yearLabel}) — MUFAI`,
      description: `${project.shortDescription} Verified Role: ${project.role}.`,
      ogType: 'article',
      imageUrl: socialImage.url,
      imageWidth: socialImage.width,
      imageHeight: socialImage.height,
      imageAlt: socialImage.alt,
      extraJsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.title,
        description: project.shortDescription,
        url: `${PRODUCTION_ORIGIN}${routePath}`,
        image: socialImage.url,
        dateCreated: project.year !== null ? String(project.year) : project.yearLabel,
        genre: project.category,
        creator: {
          '@type': 'Person',
          name: 'Muhammad Fadilah Ikhwan',
          alternateName: 'MUFAI',
          url: `${PRODUCTION_ORIGIN}/`,
        },
        contributor: project.role,
      },
    });
    const outDir = path.join(distDir, 'work', project.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
    generatedCount++;
  }

  return generatedCount;
}
