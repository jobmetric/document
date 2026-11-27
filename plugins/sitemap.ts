import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import sitemapPlugin, {type PluginOptions} from '@docusaurus/plugin-sitemap';
import type {LoadContext, Plugin} from '@docusaurus/types';

const namespace = 'http://www.sitemaps.org/schemas/sitemap/0.9';
const indexName = 'sitemap_index.xml';
const groups = ['page', 'post', 'package'] as const;
type Group = (typeof groups)[number];
type Items = Awaited<ReturnType<NonNullable<PluginOptions['createSitemapItems']>>>;

const groupLabels: Record<Group, string> = {page: 'Pages', post: 'Blog', package: 'Package documentation'};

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
  const sections = [...itemsByGroup].map(([group, items]) => `
    <section>
      <h2>${groupLabels[group]}</h2>
      <ul>${items.map(({url, lastmod}) => `
        <li><a href="${escapeXml(url)}">${escapeXml(url)}</a>
          ${lastmod ? `<time datetime="${escapeXml(lastmod)}">${escapeXml(lastmod)}</time>` : ''}
        </li>`).join('')}
      </ul>
    </section>`);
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
  <main>
    <a class="brand" href="../">JobMetric</a>
    <header>
      <h1>Sitemap</h1>
      <p>Browse pages, blog posts, and package documentation. <a href="../sitemap_index.xml">View the XML index</a>.</p>
    </header>
    <div class="search" hidden>
      <label for="sitemap-filter">Filter by URL</label>
      <input id="sitemap-filter" type="search" placeholder="Enter part of an address">
    </div>
    <div id="sitemap-entries">${sections.join('')}</div>
    <p id="no-results" role="status" hidden>No URLs match your filter.</p>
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
      const locations: string[] = [];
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
        if (!itemsByGroup.has(group)) continue;

        const file = join(outDir, filename);
        const xml = await readFile(file, 'utf8');
        await writeFile(file, xml.replace(/^(<\?xml[^?]+\?>)/, `$1\n${stylesheet}\n`), 'utf8');
        locations.push(new URL(filename, base).href);
      }

      if (locations.length === 0) throw new Error('No indexable routes were found for the sitemap.');

      const entries = locations.map((loc) => `  <sitemap><loc>${escapeXml(loc)}</loc></sitemap>`);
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
