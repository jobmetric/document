<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0"
    xmlns:html="http://www.w3.org/1999/xhtml"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
    xmlns:sitemap="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
<xsl:output method="html" version="1.0" encoding="UTF-8" indent="yes"/>

<xsl:template name="sitemap-type-label">
    <xsl:param name="loc"/>
    <xsl:choose>
        <xsl:when test="contains($loc, 'page-sitemap')">Pages</xsl:when>
        <xsl:when test="contains($loc, 'post-sitemap')">Posts</xsl:when>
        <xsl:when test="contains($loc, 'product-sitemap')">Products</xsl:when>
        <xsl:when test="contains($loc, 'category-sitemap')">Categories</xsl:when>
        <xsl:when test="contains($loc, 'post_tag-sitemap')">Tags</xsl:when>
        <xsl:when test="contains($loc, 'package-sitemap')">Package documentation</xsl:when>
        <xsl:otherwise>Link</xsl:otherwise>
    </xsl:choose>
</xsl:template>

<xsl:template match="/">
    <html lang="en" dir="ltr">
        <head>
            <meta charset="UTF-8"/>
            <meta name="viewport" content="width=device-width, initial-scale=1"/>
            <title>JobMetric XML Sitemap</title>
            <link rel="stylesheet" href="sitemap.css"/>
        </head>
        <body>
            <div class="sitemap-shell">
                <div class="sitemap-blob sitemap-blob--violet" aria-hidden="true"></div>
                <div class="sitemap-blob sitemap-blob--cyan" aria-hidden="true"></div>
                <div class="sitemap-blob sitemap-blob--rose" aria-hidden="true"></div>

                <div class="sitemap-wrap">
                    <a class="sitemap-brand" href="./">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M19 12H5M12 19l-7-7 7-7"/>
                        </svg>
                        Back to site
                    </a>

                    <div class="sitemap-top">
                        <div class="sitemap-hero">
                            <h1>XML Sitemap</h1>
                            <p>A human-readable list of URLs on this website. Search engines read the raw XML file directly. <a href="sitemap/">Open the HTML view</a>.</p>
                        </div>
                        <div class="sitemap-stats">
                            <xsl:choose>
                                <xsl:when test="sitemap:sitemapindex">
                                    <span class="sitemap-stat">
                                        <strong><xsl:value-of select="count(sitemap:sitemapindex/sitemap:sitemap)"/></strong>
                                        sitemap files
                                    </span>
                                </xsl:when>
                                <xsl:otherwise>
                                    <span class="sitemap-stat">
                                        <strong><xsl:value-of select="count(sitemap:urlset/sitemap:url)"/></strong>
                                        URLs
                                    </span>
                                </xsl:otherwise>
                            </xsl:choose>
                        </div>
                    </div>

                    <div class="sitemap-toolbar">
                        <div class="sitemap-search">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.3-4.3"/>
                            </svg>
                            <input type="search" id="sitemap-filter" aria-label="Search URLs" placeholder="Search URLs..." autocomplete="off"/>
                        </div>
                    </div>

                    <div class="sitemap-card">
                        <ul class="sitemap-list" id="sitemap-list">
                            <xsl:choose>
                                <xsl:when test="sitemap:sitemapindex">
                                    <xsl:for-each select="sitemap:sitemapindex/sitemap:sitemap">
                                        <li class="sitemap-item" data-search="{sitemap:loc}">
                                            <div class="sitemap-item__icon" aria-hidden="true">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/>
                                                    <polyline points="14 2 14 8 20 8"/>
                                                </svg>
                                            </div>
                                            <div class="sitemap-item__body">
                                                <span class="sitemap-item__label">
                                                    <xsl:call-template name="sitemap-type-label">
                                                        <xsl:with-param name="loc" select="sitemap:loc"/>
                                                    </xsl:call-template>
                                                </span>
                                                <a class="sitemap-item__link" href="{sitemap:loc}">
                                                    <xsl:value-of select="sitemap:loc"/>
                                                </a>
                                            </div>
                                            <div class="sitemap-item__meta">
                                                <span class="sitemap-item__date">
                                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                                                        <line x1="16" x2="16" y1="2" y2="6"/>
                                                        <line x1="8" x2="8" y1="2" y2="6"/>
                                                        <line x1="3" x2="21" y1="10" y2="10"/>
                                                    </svg>
                                                    <xsl:value-of select="sitemap:lastmod"/>
                                                </span>
                                            </div>
                                        </li>
                                    </xsl:for-each>
                                </xsl:when>
                                <xsl:otherwise>
                                    <xsl:for-each select="sitemap:urlset/sitemap:url">
                                        <li class="sitemap-item" data-search="{sitemap:loc}">
                                            <div class="sitemap-item__icon" aria-hidden="true">
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
                                                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
                                                </svg>
                                            </div>
                                            <div class="sitemap-item__body">
                                                <a class="sitemap-item__link" href="{sitemap:loc}">
                                                    <xsl:value-of select="sitemap:loc"/>
                                                </a>
                                            </div>
                                            <div class="sitemap-item__meta">
                                                <span class="sitemap-item__date">
                                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                                        <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
                                                        <line x1="16" x2="16" y1="2" y2="6"/>
                                                        <line x1="8" x2="8" y1="2" y2="6"/>
                                                        <line x1="3" x2="21" y1="10" y2="10"/>
                                                    </svg>
                                                    <xsl:value-of select="sitemap:lastmod"/>
                                                </span>
                                            </div>
                                        </li>
                                    </xsl:for-each>
                                </xsl:otherwise>
                            </xsl:choose>
                        </ul>
                        <div class="sitemap-empty" id="sitemap-empty">No URLs match your search.</div>
                    </div>

                    <footer class="sitemap-footer">
                        This page is rendered with <code>XML + XSL</code>. Search engine crawlers use the raw XML file.
                    </footer>
                </div>
            </div>

            <script>
                (function () {
                    var input = document.getElementById('sitemap-filter');
                    var list = document.getElementById('sitemap-list');
                    var empty = document.getElementById('sitemap-empty');
                    if (!input || !list) return;

                    input.addEventListener('input', function () {
                        var query = input.value.trim().toLowerCase();
                        var items = list.querySelectorAll('.sitemap-item');
                        var visible = 0;

                        for (var i = 0; i &lt; items.length; i++) {
                            var item = items[i];
                            var haystack = (item.getAttribute('data-search') || item.textContent || '').toLowerCase();
                            var match = query === '' || haystack.indexOf(query) !== -1;
                            item.hidden = !match;
                            if (match) visible++;
                        }

                        if (empty) {
                            empty.classList.toggle('is-visible', query !== '' &amp;&amp; visible === 0);
                        }
                    });
                })();
            </script>
        </body>
    </html>
</xsl:template>
</xsl:stylesheet>
