/**
 * MTE Static SEO, Asset & Architecture Validation Suite (Zero-Dependency Node ESM)
 * Run: node scripts/utilities/validate-seo.mjs
 *
 * Verifies all 28 generated HTML files (20 canonical indexable pages,
 * ar/index.html mirror, 4 legacy redirect bridges, 3 localized 404s),
 * CSS url() references, runtime JS syntax & behavior, sitemap.xml, robots.txt,
 * site.webmanifest, _headers, _redirects, JSON-LD graphs, reciprocal hreflang,
 * canonicals, OG/Twitter cards, heading hierarchy, image/video CWV dimensions,
 * and zero leftover references to removed legacy directories.
 */

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const ORIGIN = 'https://mtesaudi.com';

const PUBLIC_SLUGS = ['qimam-alharamain', 'zomala', 'qimam-academy', 'fleet', 'language'];
const SERVICE_SLUGS = ['software-development', 'it-solutions', 'technology-consulting', 'cloud-services', 'ai-solutions', 'cybersecurity'];

const PUBLIC_PAGES = [
    { rel: 'index.html', lang: 'ar', dir: 'rtl', route: '/', altRoute: '/en/', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'ItemList'] },
    { rel: 'en/index.html', lang: 'en', dir: 'ltr', route: '/en/', altRoute: '/', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'ItemList'] },
    { rel: 'ar/about.html', lang: 'ar', dir: 'rtl', route: '/ar/about', altRoute: '/en/about', schemaTypes: ['Organization', 'WebSite', 'AboutPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'en/about.html', lang: 'en', dir: 'ltr', route: '/en/about', altRoute: '/ar/about', schemaTypes: ['Organization', 'WebSite', 'AboutPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'ar/work.html', lang: 'ar', dir: 'rtl', route: '/ar/work', altRoute: '/en/work', schemaTypes: ['Organization', 'WebSite', 'CollectionPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'en/work.html', lang: 'en', dir: 'ltr', route: '/en/work', altRoute: '/ar/work', schemaTypes: ['Organization', 'WebSite', 'CollectionPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'ar/partners.html', lang: 'ar', dir: 'rtl', route: '/ar/partners', altRoute: '/en/partners', schemaTypes: ['Organization', 'WebSite', 'CollectionPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'en/partners.html', lang: 'en', dir: 'ltr', route: '/en/partners', altRoute: '/ar/partners', schemaTypes: ['Organization', 'WebSite', 'CollectionPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'ar/news.html', lang: 'ar', dir: 'rtl', route: '/ar/news', altRoute: '/en/news', schemaTypes: ['Organization', 'WebSite', 'CollectionPage', 'BreadcrumbList', 'ItemList'] },
    { rel: 'en/news.html', lang: 'en', dir: 'ltr', route: '/en/news', altRoute: '/ar/news', schemaTypes: ['Organization', 'WebSite', 'CollectionPage', 'BreadcrumbList', 'ItemList'] },
    ...PUBLIC_SLUGS.flatMap(slug => [
        { rel: `ar/projects/${slug}.html`, lang: 'ar', dir: 'rtl', route: `/ar/projects/${slug}`, altRoute: `/en/projects/${slug}`, schemaTypes: ['Organization', 'WebSite', 'ItemPage', 'BreadcrumbList', 'CreativeWork'] },
        { rel: `en/projects/${slug}.html`, lang: 'en', dir: 'ltr', route: `/en/projects/${slug}`, altRoute: `/ar/projects/${slug}`, schemaTypes: ['Organization', 'WebSite', 'ItemPage', 'BreadcrumbList', 'CreativeWork'] }
    ]),
    ...SERVICE_SLUGS.flatMap(slug => [
        { rel: `ar/services/${slug}.html`, lang: 'ar', dir: 'rtl', route: `/ar/services/${slug}`, altRoute: `/en/services/${slug}`, schemaTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'Service', 'FAQPage'] },
        { rel: `en/services/${slug}.html`, lang: 'en', dir: 'ltr', route: `/en/services/${slug}`, altRoute: `/ar/services/${slug}`, schemaTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'Service', 'FAQPage'] }
    ]),
    { rel: 'ar/products/ai-assistant.html', lang: 'ar', dir: 'rtl', route: '/ar/products/ai-assistant', altRoute: '/en/products/ai-assistant', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'SoftwareApplication', 'FAQPage'] },
    { rel: 'en/products/ai-assistant.html', lang: 'en', dir: 'ltr', route: '/en/products/ai-assistant', altRoute: '/ar/products/ai-assistant', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'SoftwareApplication', 'FAQPage'] },
    { rel: 'ar/privacy.html', lang: 'ar', dir: 'rtl', route: '/ar/privacy', altRoute: '/en/privacy', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList'] },
    { rel: 'en/privacy.html', lang: 'en', dir: 'ltr', route: '/en/privacy', altRoute: '/ar/privacy', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'BreadcrumbList'] }
];

const MIRROR_PAGES = [
    { rel: 'ar/index.html', lang: 'ar', dir: 'rtl', route: '/', altRoute: '/en/', schemaTypes: ['Organization', 'WebSite', 'WebPage', 'ItemList'] }
];

const BRIDGE_PAGES = [
    { rel: 'ar/project.html', lang: 'ar', dir: 'rtl', canonical: `${ORIGIN}/ar/work`, robots: 'noindex, follow' },
    { rel: 'en/project.html', lang: 'en', dir: 'ltr', canonical: `${ORIGIN}/en/work`, robots: 'noindex, follow' },
    { rel: 'ar/products.html', lang: 'ar', dir: 'rtl', canonical: `${ORIGIN}/ar/work`, robots: 'noindex, follow' },
    { rel: 'en/products.html', lang: 'en', dir: 'ltr', canonical: `${ORIGIN}/en/work`, robots: 'noindex, follow' }
];

const ERROR_PAGES = [
    { rel: '404.html', lang: 'ar', dir: 'rtl', robots: 'noindex, nofollow' },
    { rel: 'ar/404.html', lang: 'ar', dir: 'rtl', robots: 'noindex, nofollow' },
    { rel: 'en/404.html', lang: 'en', dir: 'ltr', robots: 'noindex, nofollow' }
];

let passed = 0;
const failures = [];

function check(cond, msg) {
    if (cond) {
        passed++;
    } else {
        failures.push(msg);
    }
}

function unescapeAttr(v = '') {
    return v
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>');
}

function stripNonDomBlocks(html) {
    return html
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
}

function getAttr(tag, name) {
    const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i');
    const m = tag.match(re);
    if (!m) return null;
    return unescapeAttr(m[1] ?? m[2] ?? m[3] ?? '');
}

function hasAttr(tag, name) {
    const re = new RegExp(`\\b${name}(?:\\s*=|[\\s/>])`, 'i');
    return re.test(tag);
}

const VALID_ROUTES = new Set([
    ...PUBLIC_PAGES.map(p => p.route),
    '/ar/project.html',
    '/en/project.html',
    '/ar/products.html',
    '/en/products.html',
    '/404.html',
    '/ar/404.html',
    '/en/404.html'
]);

function localTargetExists(urlStr, fromRel) {
    if (!urlStr) return false;
    if (/^(?:mailto:|tel:|https?:|data:|javascript:)/i.test(urlStr)) return true;
    const [noHash] = urlStr.split('#');
    const [cleanPath] = noHash.split('?');
    if (!cleanPath) return true; // pure hash link like #contact or #main-content
    if (VALID_ROUTES.has(cleanPath)) return true;

    const diskPath = cleanPath.startsWith('/')
        ? path.join(ROOT, cleanPath.slice(1))
        : path.resolve(path.dirname(path.join(ROOT, fromRel)), cleanPath);

    if (fs.existsSync(diskPath) && fs.statSync(diskPath).isFile()) return true;
    if (fs.existsSync(`${diskPath}.html`)) return true;
    if (fs.existsSync(path.join(diskPath, 'index.html'))) return true;
    return false;
}

/* 1. Required root/platform/asset/script files */
const REQUIRED_FILES = [
    'favicon.ico',
    'site.webmanifest',
    'robots.txt',
    'sitemap.xml',
    'llms.txt',
    'llms-full.txt',
    '_headers',
    '_redirects',
    'assets/icons/favicon.svg',
    'assets/icons/favicon-16x16.png',
    'assets/icons/favicon-32x32.png',
    'assets/icons/favicon-48x48.png',
    'assets/images/brand/apple-touch-icon.png',
    'assets/images/brand/mte-logo.svg',
    'assets/images/brand/icon-192.png',
    'assets/images/brand/icon-512.png',
    'assets/images/ar/og-cover-ar.png',
    'assets/images/en/og-cover-en.png',
    'assets/images/shared/iso-grid.svg',
    'assets/images/shared/skyline.svg',
    'assets/images/shared/footer-bg.jpg',
    'assets/images/shared/badge-vision-2030.svg',
    'assets/images/shared/badge-year-of-ai.svg',
    'assets/images/shared/cred-commercial-register.png',
    'assets/images/shared/cred-vat-tax.png',
    'assets/images/pages/about-workspace.jpg',
    'assets/images/pages/hero-about.jpg',
    'assets/images/pages/hero-work.jpg',
    'assets/images/pages/hero-partners.jpg',
    'assets/images/pages/hero-news.jpg',
    'assets/images/pages/news-platforms.jpg',
    'assets/images/pages/news-ai.jpg',
    'assets/images/pages/news-cloud.jpg',
    'assets/images/pages/news-consulting.jpg',
    'assets/images/pages/product-assistant.jpg',
    'assets/images/pages/vmv-mission.jpg',
    'assets/images/pages/vmv-values.jpg',
    'assets/images/pages/vmv-vision.jpg',
    'assets/videos/hero/hero-floating-screen.mp4',
    'assets/videos/hero/hero-holographic-towers.mp4',
    'assets/videos/hero/hero-makkah-aerial.mp4',
    'assets/videos/hero/hero-modern-plaza.mp4',
    'assets/videos/hero/hero-saudi-network.mp4',
    'assets/videos/hero/hero-poster.webp',
    'assets/fonts/ar/alexandria-mte-700-ar.woff2',
    'assets/fonts/ar/plex-mte-400-ar.woff2',
    'assets/fonts/ar/plex-mte-500-ar.woff2',
    'assets/fonts/ar/plex-mte-600-ar.woff2',
    'assets/fonts/en/alexandria-mte-700-latin.woff2',
    'assets/fonts/en/plex-mte-400-latin.woff2',
    'assets/fonts/en/plex-mte-500-latin.woff2',
    'assets/fonts/en/plex-mte-600-latin.woff2',
    'assets/styles/backgrounds.css',
    'assets/styles/footer.css',
    'assets/styles/page.css',
    'assets/styles/project.css',
    'scripts/shared/data.js',
    'scripts/shared/seo.js',
    'scripts/shared/shell.js',
    'scripts/utilities/build-seo.mjs',
    'scripts/utilities/validate-seo.mjs'
];

for (const f of REQUIRED_FILES) {
    check(fs.existsSync(path.join(ROOT, f)), `Missing required file: ${f}`);
}

/* 1b. Validate CSS url() references across all stylesheets */
for (const cssRel of ['assets/styles/backgrounds.css', 'assets/styles/footer.css', 'assets/styles/page.css', 'assets/styles/project.css']) {
    const cssPath = path.join(ROOT, cssRel);
    if (!fs.existsSync(cssPath)) continue;
    const cssText = fs.readFileSync(cssPath, 'utf8');
    const urls = [...cssText.matchAll(/url\(\s*(?:"([^"]+)"|'([^']+)'|([^)\s]+))\s*\)/gi)]
        .map(m => m[1] ?? m[2] ?? m[3] ?? '');
    for (const u of urls) {
        if (/^(?:data:|https?:|#)/i.test(u)) continue;
        check(localTargetExists(u, cssRel), `[${cssRel}] Broken CSS url("${u}")`);
    }
}

/* 2. Inspect all 28 HTML files */
const ALL_PAGES = [
    ...PUBLIC_PAGES.map(p => ({ ...p, kind: 'public' })),
    ...MIRROR_PAGES.map(p => ({ ...p, kind: 'mirror' })),
    ...BRIDGE_PAGES.map(p => ({ ...p, kind: 'bridge' })),
    ...ERROR_PAGES.map(p => ({ ...p, kind: 'error' }))
];

const seenTitles = new Map();
const seenDescriptions = new Map();
const hreflangByRoute = new Map();

const LEGACY_PATH_RE = /(?:\/AiVids\/|\/assets\/(?:bg|brand|footer|projects|shared)\/)/i;

for (const page of ALL_PAGES) {
    const absPath = path.join(ROOT, page.rel);
    check(fs.existsSync(absPath), `[${page.rel}] HTML file does not exist`);
    if (!fs.existsSync(absPath)) continue;

    const raw = fs.readFileSync(absPath, 'utf8');

    // Structural integrity & zero legacy paths
    const doctypes = raw.match(/<!doctype\s+html>/gi) || [];
    const htmlTags = raw.match(/<html\b[^>]*>/gi) || [];
    const headTags = raw.match(/<head\b[^>]*>/gi) || [];
    const bodyTags = raw.match(/<body\b[^>]*>/gi) || [];

    check(doctypes.length === 1, `[${page.rel}] Expected 1 <!doctype html>, found ${doctypes.length}`);
    check(htmlTags.length === 1, `[${page.rel}] Expected 1 <html>, found ${htmlTags.length}`);
    check(headTags.length === 1, `[${page.rel}] Expected 1 <head>, found ${headTags.length}`);
    check(bodyTags.length === 1, `[${page.rel}] Expected 1 <body>, found ${bodyTags.length}`);
    check(!/claude:/i.test(raw), `[${page.rel}] Found leftover claude:* artifact tag`);
    check(!/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(raw), `[${page.rel}] Found external Google Fonts dependency`);
    check(!LEGACY_PATH_RE.test(raw), `[${page.rel}] Contains reference to removed legacy asset directory`);

    if (htmlTags[0]) {
        check(getAttr(htmlTags[0], 'lang') === page.lang, `[${page.rel}] Expected html[lang="${page.lang}"], got "${getAttr(htmlTags[0], 'lang')}"`);
        check(getAttr(htmlTags[0], 'dir') === page.dir, `[${page.rel}] Expected html[dir="${page.dir}"], got "${getAttr(htmlTags[0], 'dir')}"`);
    }

    const headMatch = raw.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
    const head = headMatch ? headMatch[1] : '';
    const bodyMatch = raw.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
    const bodyContent = bodyMatch ? bodyMatch[1] : '';
    check(/<meta\s+charset=["']utf-8["']\s*\/?>/i.test(head), `[${page.rel}] Missing <meta charset="utf-8"> in <head>`);
    check(/<meta\s+name=["']viewport["']/i.test(head), `[${page.rel}] Missing <meta name="viewport"> in <head>`);

    // Microsoft Clarity verification: exact single async snippet inside <head>, zero duplicates in <body>
    const clarityIdMatchesAll = raw.match(/zwm3mydrnw/g) || [];
    const clarityIdMatchesHead = head.match(/zwm3mydrnw/g) || [];
    const clarityUrlMatchesAll = raw.match(/https:\/\/www\.clarity\.ms\/tag\//g) || [];
    check(clarityIdMatchesAll.length === 1 && clarityIdMatchesHead.length === 1,
        `[${page.rel}] Expected Clarity ID zwm3mydrnw exactly once inside <head> (all=${clarityIdMatchesAll.length}, head=${clarityIdMatchesHead.length})`);
    check(clarityUrlMatchesAll.length === 1 && /t\.async\s*=\s*1/.test(head),
        `[${page.rel}] Expected single async Clarity loader https://www.clarity.ms/tag/ inside <head>`);
    check(!/clarity\.ms|zwm3mydrnw/i.test(bodyContent),
        `[${page.rel}] Unexpected Clarity script or duplicate reference inside <body>`);
    if (page.rel === 'index.html' || page.rel === 'ar/index.html' || page.rel === 'en/index.html') {
        check(/<form\s+id="f"\s+data-clarity-mask="true"\s+novalidate>/i.test(bodyContent),
            `[${page.rel}] Contact form #f missing data-clarity-mask="true"`);
    }

    // Title & Description inside <head>
    const titleMatch = head.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? unescapeAttr(titleMatch[1].trim()) : '';
    check(Boolean(title), `[${page.rel}] Missing or empty <title> in <head>`);
    if (page.kind === 'public') {
        check(title.length <= 70, `[${page.rel}] <title> length ${title.length} exceeds 70 chars: "${title}"`);
    }

    const metaTags = head.match(/<meta\b[^>]*>/gi) || [];
    const metasByName = new Map();
    const metasByProp = new Map();
    for (const m of metaTags) {
        const n = getAttr(m, 'name');
        const p = getAttr(m, 'property');
        const c = getAttr(m, 'content') ?? '';
        if (n) {
            check(!metasByName.has(n), `[${page.rel}] Duplicate <meta name="${n}">`);
            metasByName.set(n, c);
        }
        if (p) {
            check(!metasByProp.has(p), `[${page.rel}] Duplicate <meta property="${p}">`);
            metasByProp.set(p, c);
        }
    }

    const desc = metasByName.get('description') || '';
    check(desc.length >= 40, `[${page.rel}] Missing or too-short meta description (${desc.length} chars)`);

    const robots = metasByName.get('robots') || '';
    check(Boolean(robots), `[${page.rel}] Missing <meta name="robots">`);

    const linkTags = head.match(/<link\b[^>]*>/gi) || [];
    const canonicalLinks = linkTags.filter(t => (getAttr(t, 'rel') || '').toLowerCase() === 'canonical');

    if (page.kind === 'public' || page.kind === 'mirror') {
        if (page.kind === 'public') {
            // Unique title & description across all 20 canonical public pages
            if (seenTitles.has(title)) {
                failures.push(`[${page.rel}] Duplicate title also used on ${seenTitles.get(title)}: "${title}"`);
            } else {
                seenTitles.set(title, page.rel);
                passed++;
            }

            if (seenDescriptions.has(desc)) {
                failures.push(`[${page.rel}] Duplicate description also used on ${seenDescriptions.get(desc)}`);
            } else {
                seenDescriptions.set(desc, page.rel);
                passed++;
            }
        }

        check(robots.startsWith('index, follow'), `[${page.rel}] Expected indexable robots meta, got "${robots}"`);

        const expectedCanonical = `${ORIGIN}${page.route}`;
        check(canonicalLinks.length === 1, `[${page.rel}] Expected 1 canonical link, found ${canonicalLinks.length}`);
        if (canonicalLinks[0]) {
            check(getAttr(canonicalLinks[0], 'href') === expectedCanonical, `[${page.rel}] Expected canonical "${expectedCanonical}", got "${getAttr(canonicalLinks[0], 'href')}"`);
        }

        // Hreflang
        const alternates = linkTags.filter(t => (getAttr(t, 'rel') || '').toLowerCase() === 'alternate' && getAttr(t, 'hreflang'));
        const hlMap = new Map(alternates.map(t => [getAttr(t, 'hreflang'), getAttr(t, 'href')]));
        const expectedAr = `${ORIGIN}${page.lang === 'ar' ? page.route : page.altRoute}`;
        const expectedEn = `${ORIGIN}${page.lang === 'en' ? page.route : page.altRoute}`;
        check(hlMap.get('ar') === expectedAr, `[${page.rel}] Expected hreflang="ar" -> "${expectedAr}", got "${hlMap.get('ar')}"`);
        check(hlMap.get('en') === expectedEn, `[${page.rel}] Expected hreflang="en" -> "${expectedEn}", got "${hlMap.get('en')}"`);
        check(hlMap.get('x-default') === expectedAr, `[${page.rel}] Expected hreflang="x-default" -> "${expectedAr}", got "${hlMap.get('x-default')}"`);
        if (page.kind === 'public') {
            hreflangByRoute.set(page.route, { ar: hlMap.get('ar'), en: hlMap.get('en'), xDefault: hlMap.get('x-default') });
        }

        // Open Graph & Twitter Card
        for (const prop of ['og:type', 'og:site_name', 'og:locale', 'og:locale:alternate', 'og:title', 'og:description', 'og:url', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt']) {
            check(Boolean(metasByProp.get(prop)), `[${page.rel}] Missing <meta property="${prop}">`);
        }
        check(metasByProp.get('og:url') === expectedCanonical, `[${page.rel}] og:url "${metasByProp.get('og:url')}" !== canonical "${expectedCanonical}"`);
        const ogImg = metasByProp.get('og:image') || '';
        check(ogImg.startsWith(`${ORIGIN}/`), `[${page.rel}] og:image must be absolute on ${ORIGIN}: "${ogImg}"`);
        if (ogImg.startsWith(`${ORIGIN}/`)) {
            const ogDisk = path.join(ROOT, ogImg.slice(ORIGIN.length + 1));
            check(fs.existsSync(ogDisk), `[${page.rel}] og:image file missing on disk: ${ogImg}`);
        }

        for (const tw of ['twitter:card', 'twitter:site', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
            check(Boolean(metasByName.get(tw)), `[${page.rel}] Missing <meta name="${tw}">`);
        }
        check(metasByName.get('twitter:card') === 'summary_large_image', `[${page.rel}] twitter:card should be summary_large_image`);
        check(metasByName.get('twitter:site') === '@MTESaudi', `[${page.rel}] twitter:site should be @MTESaudi`);

        // JSON-LD Structured Data
        const ldBlocks = [...head.matchAll(/<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi)];
        check(ldBlocks.length >= 1, `[${page.rel}] Missing JSON-LD script block`);
        for (const b of ldBlocks) {
            try {
                const parsed = JSON.parse(b[1]);
                check(parsed['@context'] === 'https://schema.org', `[${page.rel}] JSON-LD @context !== https://schema.org`);
                check(Array.isArray(parsed['@graph']) && parsed['@graph'].length >= 3, `[${page.rel}] JSON-LD @graph invalid`);
                const types = new Set(parsed['@graph'].flatMap(n => Array.isArray(n['@type']) ? n['@type'] : [n['@type']]));
                for (const expectedType of page.schemaTypes) {
                    check(types.has(expectedType), `[${page.rel}] JSON-LD @graph missing expected @type "${expectedType}"`);
                }
                const org = parsed['@graph'].find(n => n['@type'] === 'Organization');
                check(Boolean(org && org['@id'] === `${ORIGIN}/#organization`), `[${page.rel}] Organization node missing canonical @id`);
                check(Boolean(org && org.taxID === '314544268700003'), `[${page.rel}] Organization node missing taxID`);
            } catch (err) {
                failures.push(`[${page.rel}] Invalid JSON-LD syntax: ${err.message}`);
            }
        }
    } else if (page.kind === 'bridge') {
        check(robots === page.robots, `[${page.rel}] Expected robots="${page.robots}", got "${robots}"`);
        check(canonicalLinks.length === 1 && getAttr(canonicalLinks[0], 'href') === page.canonical, `[${page.rel}] Expected canonical="${page.canonical}"`);
    } else if (page.kind === 'error') {
        check(robots === page.robots, `[${page.rel}] Expected robots="${page.robots}", got "${robots}"`);
        check(canonicalLinks.length === 0, `[${page.rel}] 404 page should not emit a self-canonical`);
    }

    // Body / DOM checks on public, mirror & error pages
    const cleanDom = stripNonDomBlocks(raw);

    if (page.kind === 'public' || page.kind === 'mirror' || page.kind === 'error') {
        const mains = cleanDom.match(/<main\b[^>]*>/gi) || [];
        check(mains.length === 1 && getAttr(mains[0], 'id') === 'main-content', `[${page.rel}] Expected single <main id="main-content">`);
        check(/class=["'][^"']*skip-link[^"']*["'][^>]*href=["']#main-content["']|href=["']#main-content["'][^>]*class=["'][^"']*skip-link/i.test(cleanDom), `[${page.rel}] Missing skip-link to #main-content`);

        // Heading hierarchy: single H1, no skipped heading levels
        const headings = [...cleanDom.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map(m => ({
            level: Number(m[1]),
            text: m[2].replace(/<[^>]+>/g, '').trim()
        }));
        const h1s = headings.filter(h => h.level === 1);
        check(h1s.length === 1 && h1s[0].text.length > 0, `[${page.rel}] Expected exactly 1 non-empty <h1>, found ${h1s.length}`);

        let prevLevel = 0;
        for (const h of headings) {
            if (prevLevel > 0 && h.level > prevLevel + 1) {
                failures.push(`[${page.rel}] Skipped heading level H${prevLevel} -> H${h.level} ("${h.text.slice(0, 50)}")`);
            } else {
                passed++;
            }
            prevLevel = h.level;
        }
    }

    // Image & Video CWV + Asset resolution checks across all pages
    const imgTags = cleanDom.match(/<img\b[^>]*>/gi) || [];
    for (const img of imgTags) {
        const src = getAttr(img, 'src');
        const w = getAttr(img, 'width');
        const h = getAttr(img, 'height');
        const alt = getAttr(img, 'alt');
        check(Boolean(src), `[${page.rel}] <img> with missing or empty src: ${img}`);
        check(hasAttr(img, 'alt') && alt !== null && alt.trim().length > 0, `[${page.rel}] <img> missing non-empty alt attribute: ${img}`);
        check(/^\d+$/.test(w || '') && Number(w) > 0, `[${page.rel}] <img> missing numeric width: ${img}`);
        check(/^\d+$/.test(h || '') && Number(h) > 0, `[${page.rel}] <img> missing numeric height: ${img}`);
        if (src) {
            check(localTargetExists(src, page.rel), `[${page.rel}] Broken <img> src: "${src}"`);
        }
    }

    const videoTags = cleanDom.match(/<video\b[^>]*>/gi) || [];
    for (const vid of videoTags) {
        const w = getAttr(vid, 'width');
        const h = getAttr(vid, 'height');
        check(/^\d+$/.test(w || '') && Number(w) > 0, `[${page.rel}] <video> missing numeric width: ${vid}`);
        check(/^\d+$/.test(h || '') && Number(h) > 0, `[${page.rel}] <video> missing numeric height: ${vid}`);
        const src = getAttr(vid, 'src');
        const poster = getAttr(vid, 'poster');
        if (src) check(localTargetExists(src, page.rel), `[${page.rel}] Broken <video> src: "${src}"`);
        if (poster) check(localTargetExists(poster, page.rel), `[${page.rel}] Broken <video> poster: "${poster}"`);
    }

    // Check all <a href>, <link href>, and <script src>
    const anchors = cleanDom.match(/<a\b[^>]*>/gi) || [];
    for (const a of anchors) {
        const href = getAttr(a, 'href');
        check(href !== null && href !== '' && href !== '#', `[${page.rel}] Dead or empty anchor href="${href}": ${a}`);
        if (href && href !== '#') {
            check(localTargetExists(href, page.rel), `[${page.rel}] Broken internal anchor href="${href}"`);
        }
    }

    for (const l of linkTags) {
        const rel = (getAttr(l, 'rel') || '').toLowerCase();
        const href = getAttr(l, 'href');
        if (['stylesheet', 'preload', 'icon', 'apple-touch-icon', 'manifest'].includes(rel) && href) {
            check(localTargetExists(href, page.rel), `[${page.rel}] Broken <link rel="${rel}" href="${href}">`);
        }
    }

    const externalScripts = [...raw.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
    for (const s of externalScripts) {
        check(localTargetExists(s, page.rel), `[${page.rel}] Broken <script src="${s}">`);
    }

    // Parse every inline executable <script> block via node:vm to guarantee zero JS syntax errors
    const inlineJsBlocks = [...raw.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*application\/ld\+json)[^>]*>([\s\S]*?)<\/script>/gi)];
    for (let idx = 0; idx < inlineJsBlocks.length; idx++) {
        try {
            new vm.Script(inlineJsBlocks[idx][1], { filename: `${page.rel}#inline-${idx}` });
            passed++;
        } catch (err) {
            failures.push(`[${page.rel}] Inline <script> #${idx} syntax error: ${err.message}`);
        }
    }
}

/* 2b. Verify ar/index.html is byte-identical to root index.html */
if (fs.existsSync(path.join(ROOT, 'index.html')) && fs.existsSync(path.join(ROOT, 'ar/index.html'))) {
    const rootIdx = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const arIdx = fs.readFileSync(path.join(ROOT, 'ar/index.html'), 'utf8');
    check(rootIdx === arIdx, 'ar/index.html must be byte-identical to root index.html');
}

/* 2c. Parse all shared JS runtime files via node:vm and check zero legacy paths */
for (const jsRel of ['scripts/shared/data.js', 'scripts/shared/seo.js', 'scripts/shared/shell.js']) {
    const jsCode = fs.readFileSync(path.join(ROOT, jsRel), 'utf8');
    check(!LEGACY_PATH_RE.test(jsCode), `[${jsRel}] Contains reference to removed legacy asset directory`);
    try {
        new vm.Script(jsCode, { filename: jsRel });
        passed++;
    } catch (err) {
        failures.push(`[${jsRel}] JS syntax error: ${err.message}`);
    }
}

/* 3. Verify 100% reciprocal hreflang across all 10 AR/EN pairs */
for (const page of PUBLIC_PAGES) {
    const own = hreflangByRoute.get(page.route);
    const alt = hreflangByRoute.get(page.altRoute);
    check(Boolean(own && alt), `Missing hreflang pair for ${page.route} <-> ${page.altRoute}`);
    if (own && alt) {
        check(own.ar === alt.ar && own.en === alt.en && own.xDefault === alt.xDefault,
            `Non-reciprocal hreflang cluster between ${page.route} and ${page.altRoute}`);
    }
}

/* 4. Validate sitemap.xml */
const sitemapRaw = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
check(sitemapRaw.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'), 'sitemap.xml missing standard sitemaps namespace');
check(sitemapRaw.includes('xmlns:xhtml="http://www.w3.org/1999/xhtml"'), 'sitemap.xml missing xhtml namespace');
check(sitemapRaw.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'), 'sitemap.xml missing image sitemap namespace');
check(sitemapRaw.includes('<image:loc>'), 'sitemap.xml missing <image:loc> entries');

const urlBlocks = [...sitemapRaw.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(m => m[1]);
const expectedSitemapLocs = new Set(PUBLIC_PAGES.map(p => `${ORIGIN}${p.route}`));
check(urlBlocks.length === expectedSitemapLocs.size, `sitemap.xml expected ${expectedSitemapLocs.size} <url> entries, found ${urlBlocks.length}`);

const foundLocs = new Set();
for (const block of urlBlocks) {
    const locMatch = block.match(/<loc>([^<]+)<\/loc>/);
    const lastmodMatch = block.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/);
    const xhtmlAlts = [...block.matchAll(/<xhtml:link\s+rel="alternate"\s+hreflang="([^"]+)"\s+href="([^"]+)"\s*\/>/g)];
    const loc = locMatch ? locMatch[1] : '';
    foundLocs.add(loc);
    check(expectedSitemapLocs.has(loc), `sitemap.xml contains unexpected or non-canonical <loc>: "${loc}"`);
    check(Boolean(lastmodMatch), `sitemap.xml entry "${loc}" missing valid YYYY-MM-DD <lastmod>`);
    check(xhtmlAlts.length === 3, `sitemap.xml entry "${loc}" expected 3 xhtml:link alternates, found ${xhtmlAlts.length}`);
}
for (const expectedLoc of expectedSitemapLocs) {
    check(foundLocs.has(expectedLoc), `sitemap.xml missing public canonical URL: "${expectedLoc}"`);
}

/* 5. Validate robots.txt, site.webmanifest, _headers, _redirects */
const robotsRaw = fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8');
check(/User-agent:\s*\*/.test(robotsRaw), 'robots.txt missing User-agent: *');
check(/Sitemap:\s*https:\/\/mtesaudi\.com\/sitemap\.xml/.test(robotsRaw), 'robots.txt missing Sitemap directive');
for (const dis of ['/ar/project.html', '/en/project.html', '/ar/products.html', '/en/products.html']) {
    check(robotsRaw.includes(`Disallow: ${dis}`), `robots.txt missing Disallow: ${dis}`);
}
for (const aiBot of ['OAI-SearchBot', 'GPTBot', 'Google-Extended', 'PerplexityBot', 'ClaudeBot']) {
    check(robotsRaw.includes(`User-agent: ${aiBot}`), `robots.txt missing AI crawler allowance: ${aiBot}`);
}
const llmsTxt = fs.readFileSync(path.join(ROOT, 'llms.txt'), 'utf8');
const llmsFullTxt = fs.readFileSync(path.join(ROOT, 'llms-full.txt'), 'utf8');
check(llmsTxt.includes('https://mtesaudi.com/') && llmsTxt.includes('7053292673'), 'llms.txt missing canonical identity');
check(llmsFullTxt.includes('qimam-alharamain') && llmsFullTxt.includes('zomala'), 'llms-full.txt missing case study details');

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.webmanifest'), 'utf8'));
check(Array.isArray(manifest.icons) && manifest.icons.length >= 2, 'site.webmanifest missing icons array');
for (const icon of manifest.icons || []) {
    check(localTargetExists(icon.src, 'site.webmanifest'), `site.webmanifest broken icon src: ${icon.src}`);
}

const headersRaw = fs.readFileSync(path.join(ROOT, '_headers'), 'utf8');
const headersNoComments = headersRaw.replace(/^\s*#.*$/gm, '');
check(/X-Content-Type-Options:\s*nosniff/i.test(headersNoComments), '_headers missing X-Content-Type-Options: nosniff');
check(/Referrer-Policy:/i.test(headersNoComments), '_headers missing Referrer-Policy');
check(!/no-store/i.test(headersNoComments), '_headers must not set Cache-Control: no-store (breaks bfcache)');
check(/default-src\s+'self'/.test(headersNoComments), '_headers CSP must preserve default-src \'self\'');
check(/script-src\s+[^;]*https:\/\/\*\.clarity\.ms/.test(headersNoComments), '_headers CSP script-src missing https://*.clarity.ms');
check(/img-src\s+[^;]*https:\/\/\*\.clarity\.ms\s+https:\/\/c\.bing\.com/.test(headersNoComments), '_headers CSP img-src missing Clarity/Bing pixel domains');
check(/connect-src\s+[^;]*https:\/\/\*\.clarity\.ms\s+https:\/\/c\.bing\.com/.test(headersNoComments), '_headers CSP connect-src missing Clarity/Bing telemetry domains');
check(/frame-ancestors\s+'none'/.test(headersNoComments) && /object-src\s+'none'/.test(headersNoComments), '_headers CSP must preserve frame-ancestors and object-src restrictions');

const redirectsRaw = fs.readFileSync(path.join(ROOT, '_redirects'), 'utf8');
for (const rule of [
    '/ar / 301',
    '/ar/ / 301',
    '/about /ar/about 301',
    '/work /ar/work 301',
    '/partners /ar/partners 301',
    '/news /ar/news 301',
    '/projects/:slug /ar/projects/:slug 301',
    '/products /ar/work 301',
    '/en/products /en/work 301'
]) {
    check(redirectsRaw.includes(rule), `_redirects missing rule: "${rule}"`);
}
check(!/\/\*\s+\/index\.html\s+200/.test(redirectsRaw), '_redirects must not contain SPA catch-all /* /index.html 200 (causes soft-404s)');

/* 6. Unit-test MTE_SEO state machine & ar/en project.html redirect bridges */
{
    const seoCode = fs.readFileSync(path.join(ROOT, 'scripts/shared/seo.js'), 'utf8');
    const mkMeta = content => ({
        content,
        getAttribute(k) { return k === 'content' ? this.content : null; },
        setAttribute(k, v) { if (k === 'content') this.content = v; },
        remove() {}
    });
    const metas = new Map([
        ['name:description', mkMeta('Initial News Description')],
        ['property:og:title', mkMeta('Initial OG Title')],
        ['property:og:description', mkMeta('Initial OG Description')],
        ['property:og:image', mkMeta('https://mtesaudi.com/assets/images/ar/og-cover-ar.png')],
        ['property:og:url', mkMeta('https://mtesaudi.com/ar/news')],
        ['name:twitter:title', mkMeta('Initial Twitter Title')],
        ['name:twitter:description', mkMeta('Initial Twitter Description')],
        ['name:twitter:image', mkMeta('https://mtesaudi.com/assets/images/ar/og-cover-ar.png')]
    ]);
    const langAnchors = [
        { href: '/en/news', dataset: { baseHref: '/en/news' }, getAttribute(k) { return k === 'data-base-href' ? this.dataset.baseHref : this.href; }, setAttribute(k, v) { if (k === 'href') this.href = v; } }
    ];
    const mockDoc = {
        title: 'أخبارنا ومستجداتنا — تمكين التقنيات الحديثة (MTE)',
        documentElement: { lang: 'ar' },
        head: { appendChild() {}, querySelector(sel) { return mockDoc.querySelector(sel); } },
        createElement() { return mkMeta(''); },
        querySelector(sel) {
            const mName = sel.match(/meta\[name="([^"]+)"\]/);
            if (mName) return metas.get(`name:${mName[1]}`) || null;
            const mProp = sel.match(/meta\[property="([^"]+)"\]/);
            if (mProp) return metas.get(`property:${mProp[1]}`) || null;
            return null;
        },
        querySelectorAll(sel) {
            return sel.includes('data-base-href') ? langAnchors : [];
        }
    };
    const sandbox = { window: { location: { origin: ORIGIN, pathname: '/ar/news', search: '' } }, document: mockDoc, location: { origin: ORIGIN, pathname: '/ar/news', search: '' }, URL };
    sandbox.window.document = mockDoc;
    vm.runInNewContext(seoCode, sandbox);

    sandbox.window.MTE_SEO.pushState({
        title: 'إطلاق هوية MTE الرقمية الجديدة',
        description: 'ملخص الخبر التجريبي',
        image: '/assets/images/pages/news-ai.jpg',
        url: '/ar/news?id=news-2',
        query: '?id=news-2'
    });
    check(mockDoc.title.includes('إطلاق هوية MTE الرقمية الجديدة'), 'MTE_SEO.pushState should update document.title');
    check(langAnchors[0].href === '/en/news?id=news-2', 'MTE_SEO.pushState should sync lang-switcher ?id= query');
    check(metas.get('property:og:image').content === 'https://mtesaudi.com/assets/images/pages/news-ai.jpg', 'MTE_SEO.pushState should resolve og:image to absolute URL');

    sandbox.window.MTE_SEO.popState();
    check(mockDoc.title === 'أخبارنا ومستجداتنا — تمكين التقنيات الحديثة (MTE)', 'MTE_SEO.popState should restore document.title');
    check(langAnchors[0].href === '/en/news', 'MTE_SEO.popState should restore lang-switcher base href');

    for (const [bridgeRel, prefix, fallback] of [
        ['ar/project.html', '/ar/projects/', '/ar/work'],
        ['en/project.html', '/en/projects/', '/en/work']
    ]) {
        const projHtml = fs.readFileSync(path.join(ROOT, bridgeRel), 'utf8');
        const bridgeScript = projHtml.match(/<script>([\s\S]*?)<\/script>/)[1];
        const runBridge = (search, hash = '') => {
            let target = null;
            vm.runInNewContext(bridgeScript, { URLSearchParams, location: { search, hash, replace(t) { target = t; } } });
            return target;
        };
        check(runBridge('?id=zomala') === `${prefix}zomala`, `[${bridgeRel}] bridge should resolve ?id=zomala -> ${prefix}zomala`);
        check(runBridge('', '#qimam-academy') === `${prefix}qimam-academy`, `[${bridgeRel}] bridge should resolve #qimam-academy -> ${prefix}qimam-academy`);
        check(runBridge('?id=invalid-slug') === fallback, `[${bridgeRel}] bridge should resolve invalid slug -> ${fallback} without soft-404`);
    }
}

if (failures.length > 0) {
    console.error(`SEO Validation FAILED with ${failures.length} error(s) (and ${passed} passed checks):`);
    for (const f of failures) {
        console.error('  ✗', f);
    }
    process.exit(1);
} else {
    console.log(`SEO Validation PASSED: ${passed} checks verified with 0 errors across all 28 HTML files, CSS stylesheets, JS scripts, runtime SEO/redirect bridges, sitemap.xml, robots.txt, site.webmanifest, _headers, and _redirects.`);
}
