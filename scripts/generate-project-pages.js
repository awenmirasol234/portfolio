import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { projects, getProjectImages } from '../src/data/projects.js';
import { faqs } from '../src/data/faqs.js';

const SITE_URL = 'https://alduanemirasol.vercel.app';
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function truncateDescription(text, maxLength = 160) {
  if (text.length <= maxLength) {
    return text;
  }
  const sliced = text.slice(0, maxLength - 3);
  const lastSpace = sliced.lastIndexOf(' ');
  if (lastSpace > 0) {
    return `${sliced.slice(0, lastSpace)}...`;
  }
  return `${sliced}...`;
}

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`generate-project-pages: could not find ${label} in dist/index.html`);
  }
  pattern.lastIndex = 0;
  return html.replace(pattern, () => replacement);
}

function setMeta(html, selectorPattern, contentValue, label) {
  const replacement = selectorPattern.startsWith('TAG:title')
    ? `<title>${escapeHtml(contentValue)}</title>`
    : null;
  if (replacement) {
    return replaceOnce(html, /<title>[^<]*<\/title>/, replacement, label);
  }
  const regex = new RegExp(`(<meta[^>]*(?:${selectorPattern})[^>]*content=")[^"]*(")`);
  if (!regex.test(html)) {
    throw new Error(`generate-project-pages: could not find ${label} in dist/index.html`);
  }
  return html.replace(regex, (full, before, after) => `${before}${escapeHtml(contentValue)}${after}`);
}

function applyProjectMeta(html, project, pageUrl, description, imageUrl) {
  let result = html;
  result = setMeta(result, 'TAG:title', `${project.title} | Al Duane Mirasol`, 'title');
  result = setMeta(result, 'name="description"', description, 'meta description');
  result = replaceOnce(result, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${pageUrl}" />`, 'canonical');
  result = setMeta(result, 'property="og:type"', 'article', 'og:type');
  result = setMeta(result, 'property="og:url"', pageUrl, 'og:url');
  result = setMeta(result, 'property="og:title"', `${project.title} | Al Duane Mirasol`, 'og:title');
  result = setMeta(result, 'property="og:description"', description, 'og:description');
  result = setMeta(result, 'property="og:image"', imageUrl, 'og:image');
  result = setMeta(result, 'property="og:image:alt"', `${project.title} by Al Duane Mirasol`, 'og:image:alt');
  result = setMeta(result, 'name="twitter:title"', `${project.title} | Al Duane Mirasol`, 'twitter:title');
  result = setMeta(result, 'name="twitter:description"', description, 'twitter:description');
  result = setMeta(result, 'name="twitter:image"', imageUrl, 'twitter:image');
  result = setMeta(result, 'name="twitter:image:alt"', `${project.title} by Al Duane Mirasol`, 'twitter:image:alt');
  // Homepage OG dimensions describe the avatar only; project thumbnails differ.
  result = result.replace(/<meta property="og:image:(?:width|height)"[^>]*>\n/g, '');
  return result;
}

function projectJsonLd(project, pageUrl, description, imageUrls) {
  const workId = `${pageUrl}#work`;
  const work = {
    '@type': 'CreativeWork',
    '@id': workId,
    name: project.title,
    url: pageUrl,
    description: project.description,
    image: imageUrls,
    author: { '@id': PERSON_ID },
    dateCreated: String(project.year),
    genre: project.type,
  };
  if (project.links?.github) {
    work.sameAs = [project.links.github];
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${project.title} | Al Duane Mirasol`,
        description,
        isPartOf: { '@id': WEBSITE_ID },
        mainEntity: { '@id': workId },
      },
      work,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/#projects` },
          { '@type': 'ListItem', position: 3, name: project.title, item: pageUrl },
        ],
      },
    ],
  };
}

function projectStaticMarkup(project, imageUrls) {
  const otherProjects = projects.filter((item) => item.slug !== project.slug);
  const images = imageUrls
    .map((src, index) => `        <img src="${escapeHtml(src)}" alt="${escapeHtml(`${project.title} — project screenshot ${index + 1}`)}" decoding="async" />`)
    .join('\n');
  const highlights = (project.highlights || [])
    .map((highlight) => `          <li>${escapeHtml(highlight)}</li>`)
    .join('\n');
  const technologies = (project.technologies || [])
    .map((tech) => `          <li>${escapeHtml(tech)}</li>`)
    .join('\n');
  const others = otherProjects
    .map((item) => `          <li><a href="/projects/${escapeHtml(item.slug)}/">${escapeHtml(item.title)}</a></li>`)
    .join('\n');
  const externalLinks = [];
  if (project.links?.github) {
    externalLinks.push(`<a href="${escapeHtml(project.links.github)}" rel="noopener noreferrer">View source code</a>`);
  }
  if (project.links?.demo) {
    externalLinks.push(`<a href="${escapeHtml(project.links.demo)}" rel="noopener noreferrer">Live demo</a>`);
  }

  return `<main>
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> / <a href="/#projects">Projects</a> / <span aria-current="page">${escapeHtml(project.title)}</span>
      </nav>
      <h1>${escapeHtml(project.title)}</h1>
      <p>${escapeHtml(project.type)} · ${project.year} · ${escapeHtml(project.status)} · Role: ${escapeHtml(project.role)}</p>
      <p>${escapeHtml(project.description)}</p>
${images}
      <h2>Features &amp; highlights</h2>
      <ul>
${highlights}
      </ul>
      <h2>Technologies</h2>
      <ul>
${technologies}
      </ul>
      <p>See the full <a href="/#skills">skills list</a> or <a href="/#contact">discuss a similar project</a>.</p>
      <p>${externalLinks.join(' · ') || 'Source code is not publicly available for this project.'}</p>
      <h2>More projects</h2>
      <ul>
${others}
      </ul>
    </main>`;
}

function injectJsonLd(html, data) {
  const script = `  <script type="application/ld+json">${JSON.stringify(data)}</script>\n`;
  return replaceOnce(html, /<\/head>/, `${script}</head>`, 'closing </head>');
}

function buildSitemap() {
  const urls = [`${SITE_URL}/`, ...projects.map((project) => `${SITE_URL}/projects/${project.slug}/`)];
  const entries = urls
    .map((url) => `  <url>\n    <loc>${escapeHtml(url)}</loc>\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
}

function buildNoscriptProjectList() {
  return projects
    .map((project) => `          <li><a href="/projects/${escapeHtml(project.slug)}/">${escapeHtml(project.title)}</a></li>`)
    .join('\n');
}

function homeExtraJsonLd() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#projects-list`,
      name: 'Projects by Al Duane Mirasol',
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: `${SITE_URL}/projects/${project.slug}/`,
      })),
    },
  ];
}

function assertProjectImagesExist() {
  const missing = [];
  for (const project of projects) {
    const paths = new Set([...getProjectImages(project), project.thumbnail].filter(Boolean));
    for (const assetPath of paths) {
      if (!fs.existsSync(path.join(publicDir, assetPath))) {
        missing.push(`${project.slug}: ${assetPath}`);
      }
    }
  }
  if (missing.length > 0) {
    throw new Error(`generate-project-pages: missing project image files:\n${missing.join('\n')}`);
  }
}

function main() {
  const distIndexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(distIndexPath)) {
    throw new Error('generate-project-pages: dist/index.html not found. Run vite build first.');
  }

  assertProjectImagesExist();

  const baseHtml = fs.readFileSync(distIndexPath, 'utf8');

  let homeHtml = replaceOnce(
    baseHtml,
    /(<noscript>[\s\S]*?<h2>Projects<\/h2>\s*<ul>\n)[\s\S]*?(\n\s*<\/ul>)/,
    `$1${buildNoscriptProjectList()}$2`,
    'noscript project list',
  );
  for (const data of homeExtraJsonLd()) {
    homeHtml = injectJsonLd(homeHtml, data);
  }
  fs.writeFileSync(distIndexPath, homeHtml);

  for (const project of projects) {
    const pageUrl = `${SITE_URL}/projects/${project.slug}/`;
    const description = truncateDescription(project.description);
    const imageUrls = getProjectImages(project).map((src) => `${SITE_URL}${src}`);
    const imageUrl = imageUrls[0] || `${SITE_URL}/images/avatar/avatar.webp`;

    let html = applyProjectMeta(baseHtml, project, pageUrl, description, imageUrl);
    html = injectJsonLd(html, projectJsonLd(project, pageUrl, description, imageUrls));
    html = replaceOnce(
      html,
      /<div id="app">[\s\S]*?<\/div>/,
      `<div id="app">\n    ${projectStaticMarkup(project, getProjectImages(project))}\n  </div>`,
      'app container',
    );

    const projectDir = path.join(distDir, 'projects', project.slug);
    fs.mkdirSync(projectDir, { recursive: true });
    fs.writeFileSync(path.join(projectDir, 'index.html'), html);
  }

  const sitemap = buildSitemap();
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap);

  console.log(`generate-project-pages: wrote ${projects.length} project pages and sitemap`);
}

main();
