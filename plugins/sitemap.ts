import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import sitemapPlugin, {type PluginOptions} from '@docusaurus/plugin-sitemap';
import type {LoadContext, Plugin} from '@docusaurus/types';

const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const urlset = `<urlset xmlns="${namespace}" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`;
const indexName = 'sitemap_index.xml';
const groups = ['page', 'post', 'package'] as const;
type Group = (typeof groups)[number];
type Items = Awaited<ReturnType<NonNullable<PluginOptions['createSitemapItems']>>>;

const groupLabels: Record<Group, string> = {page: 'Pages', post: 'Blog', package: 'Package documentation'};
const pageImages: Record<string, string> = {'team/': 'img/majid-mohammadian.png'};

function getGroup(pathname: string, baseUrl: string): Group {
  const section = pathname.slice(baseUrl.length).split('/')[0];
  if (section === 'blog') return 'post';
  if (section === 'packages') return 'package';
  return 'page';
}

function escapeXml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&apos;');
}

function renderBrowserSitemap(itemsByGroup: Map<Group, Items>): string {
  const rows = [...itemsByGroup].flatMap(([group, items]) => items.map(({url, lastmod}) => `
    <li class="sitemap-item" data-search="${escapeXml(url)}">
      <div class="sitemap-item__icon" aria-hidden="true">↗</div>
      <div class="sitemap-item__body">
        <span class="sitemap-item__label">${groupLabels[group]}</span>
        <a class="sitemap-item__link" href="${escapeXml(url)}">${escapeXml(url)}</a>
      </div>
      ${lastmod ? `<div class="sitemap-item__meta"><time class="sitemap-item__date" datetime="${escapeXml(lastmod)}">${escapeXml(lastmod)}</time></div>` : ''}
    </li>`));
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>JobMetric Sitemap</title>
  <link rel="stylesheet" href="../sitemap.css">
  <script src="../sitemap-filter.js" defer></script>
</head>
<body>
  <main class="sitemap-shell">
    <div class="sitemap-blob sitemap-blob--violet" aria-hidden="true"></div>
    <div class="sitemap-blob sitemap-blob--cyan" aria-hidden="true"></div>
    <div class="sitemap-blob sitemap-blob--rose" aria-hidden="true"></div>
    <div class="sitemap-wrap">
      <a class="sitemap-brand" href="../">Back to site</a>
      <div class="sitemap-top">
        <header class="sitemap-hero">
          <h1>XML Sitemap</h1>
          <p>Browse pages, blog posts, and package documentation. <a href="../sitemap_index.xml">View the XML index</a>.</p>
        </header>
        <div class="sitemap-stats"><span class="sitemap-stat"><strong>${rows.length}</strong> URLs</span></div>
      </div>
      <div class="sitemap-toolbar" hidden>
        <div class="sitemap-search">
          <input id="sitemap-filter" type="search" aria-label="Search URLs" placeholder="Search URLs..." autocomplete="off">
        </div>
      </div>
      <div class="sitemap-card">
        <ul class="sitemap-list" id="sitemap-list">${rows.join('')}</ul>
        <p class="sitemap-empty" id="sitemap-empty" role="status">No URLs match your search.</p>
      </div>
    </div>
  </main>
</body>
</html>
`;
}

export default function jobMetricSitemap(context: LoadContext): Plugin<void> {
  return {
    name: 'jobmetric-sitemap',
    async postBuild(args) {
      const {outDir, siteConfig} = args;
      if (siteConfig.noIndex) {
        await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nDisallow: /\n', 'utf8');
        return;
      }

      const base = new URL(siteConfig.baseUrl, siteConfig.url);
      const stylesheet = `<?xml-stylesheet type="text/xsl" href="${escapeXml(new URL('sitemap.xsl', base).pathname)}"?>`;
      const declaration = '<?xml version="1.0" encoding="UTF-8"?>';
      const entries: string[] = [];
      const seen = new Set<string>();
      const itemsByGroup = new Map<Group, Items>();
      let allItems: Promise<Items> | undefined;

      for (const group of groups) {
        const filename = `${group}-sitemap.xml`;
        const generator = sitemapPlugin(context, {
          filename,
          lastmod: 'date',
          changefreq: null,
          priority: null,
          ignorePatterns: ['404', 'markdown-page'].flatMap((path) => [
            `${siteConfig.baseUrl}${path}`,
            `${siteConfig.baseUrl}${path}/`,
          ]),
          async createSitemapItems({defaultCreateSitemapItems, ...params}) {
            allItems ??= defaultCreateSitemapItems(params);
            const items = (await allItems).filter(({url}) => {
              const path = new URL(url).pathname;
              if (getGroup(path, base.pathname) !== group || seen.has(url)) return false;
              seen.add(url);
              return true;
            });
            if (items.length > 0) itemsByGroup.set(group, items);
            return items;
          },
        });
        await generator?.postBuild?.(args);
        const items = itemsByGroup.get(group);
        if (!items) continue;

        const file = join(outDir, filename);
        const xml = await readFile(file, 'utf8');
        const styled = xml
          .replace(/^(<\?xml[^?]+\?>)/, `$1\n${stylesheet}\n`)
          .replace(/<urlset\b[^>]*>/, urlset);
        const withImages = group === 'page'
          ? styled.replace(/<url><loc>([^<]+)<\/loc>(.*?)<\/url>/gs, (entry, loc: string, rest: string) => {
            const page = new URL(loc).pathname.slice(base.pathname.length);
            const image = pageImages[page];
            return image
              ? `<url><loc>${loc}</loc>${rest}<image:image><image:loc>${escapeXml(new URL(image, base).href)}</image:loc></image:image></url>`
              : entry;
          })
          : styled;
        await writeFile(file, withImages, 'utf8');
        const lastmod = items.reduce<string | null>(
          (latest, item) => item.lastmod && (!latest || item.lastmod > latest) ? item.lastmod : latest,
          null,
        );
        const loc = escapeXml(new URL(filename, base).href);
        entries.push(`  <sitemap><loc>${loc}</loc>${lastmod ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : ''}</sitemap>`);
      }

      if (entries.length === 0) throw new Error('No indexable routes were found for the sitemap.');

      const index = [declaration, stylesheet, `<sitemapindex xmlns="${namespace}">`, ...entries, '</sitemapindex>', ''].join('\n');
      const browserDirectory = join(outDir, 'sitemap');
      await mkdir(browserDirectory, {recursive: true});
      await Promise.all([
        writeFile(join(outDir, indexName), index, 'utf8'),
        writeFile(join(outDir, 'sitemap.xml'), index, 'utf8'),
        writeFile(join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${new URL(indexName, base)}\n`, 'utf8'),
        writeFile(join(browserDirectory, 'index.html'), renderBrowserSitemap(itemsByGroup), 'utf8'),
      ]);
    },
  };
}
