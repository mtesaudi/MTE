#!/usr/bin/env node
/**
 * Zero-Dependency Static SEO & Pre-Render Builder for MteSite (https://mtesaudi.com)
 * Consolidates bilingual metadata, Schema.org JSON-LD @graph, reciprocal hreflang,
 * static pre-rendered case studies (/projects/<slug> & /en/projects/<slug>),
 * unwrapped valid HTML5 homepages, localized 404 pages, sitemap.xml, robots.txt,
 * and Cloudflare Pages _headers / _redirects.
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');

// Load scripts/shared/data.js into an isolated sandbox as single source of truth
const dataCode = fs.readFileSync(path.join(ROOT, 'scripts/shared/data.js'), 'utf8');
const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(dataCode, sandbox);
const MTE_DATA = sandbox.MTE_DATA;
if (!MTE_DATA || !MTE_DATA.site) {
    throw new Error('Failed to load MTE_DATA from scripts/shared/data.js');
}

const SITE = MTE_DATA.site;
const ORIGIN = SITE.origin.replace(/\/+$/, '');
const LASTMOD = '2026-12-21';

const esc = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const escXml = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const absUrl = p => /^https?:\/\//i.test(p) ? p : `${ORIGIN}${p.startsWith('/') ? p : '/' + p}`;

const LOGO_PATHS_HEADER = `<path class="a" d="M106 760H282C340 758 402 772 426 860C455 955 506 1089 506 1089L675 920Q760 840 862 838H968L802 1400H639L750 1040L440 1361L319 1014L207 1400H45L218 820Q196 785 106 760Z"/><path class="a" d="M671 846C700 730 770 625 890 625H1385C1420 627 1515 618 1590 531C1575 630 1505 768 1340 770H1213L1088 1196C1060 1300 990 1395 864 1401L1055 771H840C770 771 708 796 671 846Z"/><path class="a" d="M1553 757H1887C1820 905 1690 903 1675 902H1440Q1400 902 1394 935L1374 1005L1727 1007C1650 1155 1525 1149 1515 1149L1330 1148L1295 1257H1740C1660 1400 1555 1400 1545 1400H1022Q1045 1380 1083 1352C1125 1320 1170 1130 1183 1105C1200 1050 1230 850 1365 837Q1510 825 1553 757Z"/><path class="b" d="M218 820C270 840 312 990 319 1014L207 1400H45Z"/><path class="b" d="M750 1040Q830 955 928 975L802 1400H639Z"/><path class="b" d="M1727 1007C1650 1155 1525 1149 1515 1149L1330 1148L1295 1257H1740C1660 1400 1555 1400 1545 1400H1022Q1045 1380 1083 1352Q1110 1332 1140 1244C1215 1090 1320 1062 1465 1070Q1620 1082 1720 1007Z"/>`;
const LOGO_PATHS_FOOTER = LOGO_PATHS_HEADER.replace(/class="a"/g, 'class="la"').replace(/class="b"/g, 'class="lb"');

/* ───────────────────────── Schema.org JSON-LD Builders ───────────────────────── */

function baseGraphNodes(lang) {
    const isEn = lang === 'en';
    const orgNode = {
        '@type': 'Organization',
        '@id': `${ORIGIN}/#organization`,
        name: isEn ? SITE.brandEn : SITE.brandAr,
        legalName: SITE.brandEn,
        disambiguatingDescription: isEn
            ? 'Official English name: Modern Technologies Empowerment (MTE); Arabic name: تمكين التقنيات الحديثة. Not Tamkeen Technologies (tamkeentech.sa).'
            : 'الاسم الرسمي: تمكين التقنيات الحديثة، والاسم الإنجليزي: Modern Technologies Empowerment (MTE). ليست شركة تمكين للتقنيات (tamkeentech.sa).',
        alternateName: isEn
            ? ['MTE', SITE.brandFullEn, SITE.brandAr, SITE.brandFullAr, 'ام تي اي']
            : ['MTE', 'ام تي اي', SITE.brandFullAr, SITE.brandEn, SITE.brandFullEn],
        knowsAbout: isEn
            ? [
                'Custom Software Development',
                'IT Solutions & Systems Integration',
                'Technology Consulting & Digital Transformation',
                'Cloud Computing Services',
                'Artificial Intelligence Solutions',
                'Cybersecurity'
            ]
            : [
                'تطوير البرمجيات المخصصة',
                'حلول تقنية المعلومات',
                'الاستشارات التقنية والتحول الرقمي',
                'الخدمات السحابية',
                'حلول الذكاء الاصطناعي',
                'الأمن السيبراني'
            ],
        url: `${ORIGIN}/`,
        logo: {
            '@type': 'ImageObject',
            '@id': `${ORIGIN}/#logo`,
            url: SITE.logoUrl,
            width: 512,
            height: 512,
            caption: isEn ? SITE.brandFullEn : SITE.brandFullAr
        },
        image: isEn ? SITE.ogImageEn : SITE.ogImageAr,
        description: isEn
            ? 'Saudi technology solutions and services company delivering custom software engineering, IT integration, cloud services, applied AI, technology consulting, and cybersecurity.'
            : 'شركة حلول وخدمات تقنية سعودية متخصصة في تطوير البرمجيات المخصصة، حلول تقنية المعلومات، الخدمات السحابية، الذكاء الاصطناعي، الاستشارات التقنية، والأمن السيبراني.',
        email: SITE.email,
        telephone: SITE.phone,
        taxID: SITE.vatNumber,
        vatID: SITE.vatNumber,
        identifier: [
            {
                '@type': 'PropertyValue',
                name: isEn ? 'Saudi Commercial Registration' : 'السجل التجاري',
                value: SITE.crNumber
            },
            {
                '@type': 'PropertyValue',
                name: isEn ? 'Saudi VAT Registration Number' : 'الرقم الضريبي',
                value: SITE.vatNumber
            }
        ],
        address: {
            '@type': 'PostalAddress',
            addressCountry: 'SA'
        },
        areaServed: {
            '@type': 'Country',
            name: isEn ? 'Saudi Arabia' : 'المملكة العربية السعودية'
        },
        contactPoint: [
            {
                '@type': 'ContactPoint',
                contactType: 'customer support',
                email: SITE.email,
                telephone: SITE.phone,
                areaServed: 'SA',
                availableLanguage: ['ar', 'en']
            }
        ],
        sameAs: SITE.sameAs
    };

    const websiteNode = {
        '@type': 'WebSite',
        '@id': `${ORIGIN}/#website`,
        url: `${ORIGIN}/`,
        name: 'تمكين التقنيات الحديثة | Modern Technologies Empowerment (MTE)',
        alternateName: ['تمكين التقنيات الحديثة', 'Modern Technologies Empowerment', 'MTE'],
        inLanguage: ['ar-SA', 'en'],
        publisher: { '@id': `${ORIGIN}/#organization` }
    };

    return [orgNode, websiteNode];
}

function breadcrumbNode(canonicalUrl, items) {
    return {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: items.map((it, idx) => {
            const entry = {
                '@type': 'ListItem',
                position: idx + 1,
                name: it.name
            };
            if (it.url) entry.item = absUrl(it.url);
            return entry;
        })
    };
}

function servicesItemListNode(lang, canonicalUrl) {
    const isEn = lang === 'en';
    const list = MTE_DATA[lang].services;
    return {
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#services`,
        name: isEn ? 'MTE Technology Services' : 'خدمات تمكين التقنيات الحديثة',
        itemListElement: list.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            item: {
                '@type': 'Service',
                name: s.title,
                description: s.desc,
                provider: { '@id': `${ORIGIN}/#organization` },
                areaServed: { '@type': 'Country', name: isEn ? 'Saudi Arabia' : 'المملكة العربية السعودية' }
            }
        }))
    };
}

function faqPageNode(lang, canonicalUrl) {
    const isEn = lang === 'en';
    const faqs = isEn
        ? [
            {
                q: 'Who is Modern Technologies Empowerment (MTE)?',
                a: 'Modern Technologies Empowerment (MTE — تمكين التقنيات الحديثة) is a Saudi technology solutions and services company (CR: 7053292673, VAT: 314544268700003). Its official English name is "Modern Technologies Empowerment" (not "Tamkeen Modern Technologies"), and it is a different company from Tamkeen Technologies (tamkeentech.sa). MTE partners with organizations from consulting and software engineering through live operations.'
            },
            {
                q: 'What technology services does MTE provide in Saudi Arabia?',
                a: 'MTE delivers six integrated practice areas: Custom Software Development, IT Solutions & Systems Integration, Technology Consulting, Cloud Services, Applied Artificial Intelligence (AI) Solutions, and Cybersecurity.'
            },
            {
                q: 'What notable platforms has MTE built?',
                a: 'MTE has engineered national, institutional, and enterprise platforms including Qimam AlHaramain (qimam-alharamain), Qimam AlUlum Academy (qimam-academy), Zomala (silver medal winner at SAIF), Fleet Management, and the Language Immersion Platform.'
            },
            {
                q: 'How can organizations contact MTE to start a project?',
                a: 'Organizations can submit a project inquiry on https://mtesaudi.com/en/#contact, email info@mtesaudi.com, or reach MTE via phone/WhatsApp at +966501457671.'
            }
        ]
        : [
            {
                q: 'من هي شركة تمكين التقنيات الحديثة (MTE / ام تي اي)؟',
                a: 'تمكين التقنيات الحديثة (MTE) شركة حلول وخدمات تقنية سعودية (السجل التجاري: 7053292673، الرقم الضريبي: 314544268700003) تعمل مع المنشآت والأفراد من الاستشارة والتصميم حتى التطوير والتشغيل المستدام.'
            },
            {
                q: 'ما الخدمات التقنية التي تقدمها MTE في السعودية؟',
                a: 'تقدم MTE ستة مجالات مترابطة: تطوير البرمجيات المخصصة، حلول تقنية المعلومات، الاستشارات التقنية والتحول الرقمي، الخدمات السحابية، حلول الذكاء الاصطناعي، والأمن السيبراني.'
            },
            {
                q: 'ما أبرز المنصات والمشاريع التي طورتها تمكين التقنيات الحديثة؟',
                a: 'طورت MTE منصات وطنية ومؤسسية أبرزها: قمم الحرمين، أكاديمية قمم العلوم، منصة زملاء (الحائزة على الميدالية الفضية في منتدى سيف)، نظام إدارة الأسطول، ومنصة الانغماس اللغوي.'
            },
            {
                q: 'كيف يمكن التواصل مع MTE لبدء مشروع تقني؟',
                a: 'يمكن إرسال طلب مشروع عبر https://mtesaudi.com/#contact أو مراسلة البريد info@mtesaudi.com أو التواصل عبر الهاتف وواتساب على 966501457671+.'
            }
        ];

    return {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        inLanguage: isEn ? 'en' : 'ar-SA',
        mainEntity: faqs.map(item => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: item.a
            }
        }))
    };
}

/* ───────────────────────── Unified <head> Renderer ───────────────────────── */

const CLARITY_PROJECT_ID = 'zwm3mydrnw';
const CLARITY_HEAD_SNIPPET = `    <script type="text/javascript">
        (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window, document, "clarity", "script", "${CLARITY_PROJECT_ID}");
    </script>`;

function renderSeoHead({
    lang,
    title,
    description,
    canonicalPath,
    arPath,
    enPath,
    robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogType = 'website',
    ogImage,
    ogImageWidth = 1200,
    ogImageHeight = 630,
    ogImageAlt,
    preloadImage,
    stylesheets = [],
    extraHead = '',
    jsonLdGraph = null
}) {
    const isEn = lang === 'en';
    const siteName = 'تمكين التقنيات الحديثة | Modern Technologies Empowerment (MTE)';
    const canonicalUrl = canonicalPath ? absUrl(canonicalPath) : '';
    const resolvedOgImg = absUrl(ogImage || (isEn ? SITE.ogImageEn : SITE.ogImageAr));
    const resolvedOgAlt = ogImageAlt || (isEn
        ? 'Modern Technologies Empowerment (MTE) — Saudi Technology Solutions Partner'
        : 'تمكين التقنيات الحديثة (MTE) — شريكك التقني في المملكة العربية السعودية');

    const fontPreloads = isEn
        ? [
            '/assets/fonts/en/plex-mte-400-latin.woff2',
            '/assets/fonts/en/alexandria-mte-700-latin.woff2'
        ]
        : [
            '/assets/fonts/ar/plex-mte-400-ar.woff2',
            '/assets/fonts/ar/alexandria-mte-700-ar.woff2'
        ];

    const lines = [
        '    <meta charset="utf-8">',
        '    <meta name="viewport" content="width=device-width, initial-scale=1">',
        `    <title>${esc(title)}</title>`
    ];

    if (description) {
        lines.push(`    <meta name="description" content="${esc(description)}">`);
    }
    lines.push(`    <meta name="robots" content="${esc(robots)}">`);

    if (canonicalUrl) {
        lines.push(`    <link rel="canonical" href="${esc(canonicalUrl)}">`);
    }
    if (arPath && enPath) {
        lines.push(`    <link rel="alternate" hreflang="ar" href="${esc(absUrl(arPath))}">`);
        lines.push(`    <link rel="alternate" hreflang="en" href="${esc(absUrl(enPath))}">`);
        lines.push(`    <link rel="alternate" hreflang="x-default" href="${esc(absUrl(arPath))}">`);
    }

    if (description && canonicalUrl) {
        lines.push(`    <meta property="og:type" content="${esc(ogType)}">`);
        lines.push(`    <meta property="og:site_name" content="${esc(siteName)}">`);
        lines.push(`    <meta property="og:locale" content="${isEn ? 'en_US' : 'ar_SA'}">`);
        lines.push(`    <meta property="og:locale:alternate" content="${isEn ? 'ar_SA' : 'en_US'}">`);
        lines.push(`    <meta property="og:title" content="${esc(title)}">`);
        lines.push(`    <meta property="og:description" content="${esc(description)}">`);
        lines.push(`    <meta property="og:url" content="${esc(canonicalUrl)}">`);
        lines.push(`    <meta property="og:image" content="${esc(resolvedOgImg)}">`);
        lines.push(`    <meta property="og:image:width" content="${ogImageWidth}">`);
        lines.push(`    <meta property="og:image:height" content="${ogImageHeight}">`);
        lines.push(`    <meta property="og:image:alt" content="${esc(resolvedOgAlt)}">`);
        lines.push('    <meta name="twitter:card" content="summary_large_image">');
        lines.push(`    <meta name="twitter:site" content="${esc(SITE.twitterHandle)}">`);
        lines.push(`    <meta name="twitter:title" content="${esc(title)}">`);
        lines.push(`    <meta name="twitter:description" content="${esc(description)}">`);
        lines.push(`    <meta name="twitter:image" content="${esc(resolvedOgImg)}">`);
        lines.push(`    <meta name="twitter:image:alt" content="${esc(resolvedOgAlt)}">`);
    }

    lines.push('    <meta name="theme-color" content="#0a112e">');
    lines.push('    <link rel="icon" href="/favicon.ico" sizes="48x48">');
    lines.push('    <link rel="icon" type="image/svg+xml" href="/assets/icons/favicon.svg">');
    lines.push('    <link rel="icon" type="image/png" sizes="48x48" href="/assets/icons/favicon-48x48.png">');
    lines.push('    <link rel="icon" type="image/png" sizes="32x32" href="/assets/icons/favicon-32x32.png">');
    lines.push('    <link rel="icon" type="image/png" sizes="16x16" href="/assets/icons/favicon-16x16.png">');
    lines.push('    <link rel="apple-touch-icon" sizes="180x180" href="/assets/images/brand/apple-touch-icon.png">');
    lines.push('    <link rel="manifest" href="/site.webmanifest">');

    for (const fp of fontPreloads) {
        lines.push(`    <link rel="preload" href="${fp}" as="font" type="font/woff2" crossorigin>`);
    }
    if (preloadImage) {
        lines.push(`    <link rel="preload" as="image" href="${esc(preloadImage)}" fetchpriority="high">`);
    }
    for (const css of stylesheets) {
        lines.push(`    <link rel="stylesheet" href="${esc(css)}">`);
    }
    if (extraHead) {
        lines.push(extraHead);
    }
    if (jsonLdGraph && jsonLdGraph.length) {
        const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': jsonLdGraph });
        lines.push(`    <script type="application/ld+json">${json}</script>`);
    }
    lines.push(CLARITY_HEAD_SNIPPET);
    return lines.join('\n');
}

/* ───────────────────────── Pre-Rendered Header & Footer ───────────────────────── */

function renderSkipLink(lang) {
    return `<a class="skip-link" href="#main-content">${lang === 'en' ? 'Skip to main content' : 'تخطَّ إلى المحتوى الرئيسي'}</a>`;
}

function renderSubpageHeader(lang, activePage, altHref, isHome = false) {
    const isEn = lang === 'en';
    const homeHref = isEn ? '/en/' : '/';
    const contactHref = isHome ? '#contact' : (isEn ? '/en/#contact' : '/#contact');
    const navItems = isHome
        ? (isEn
            ? [
                { id: 'about', label: 'About', href: '#about' },
                { id: 'partners', label: 'Partners', href: '#partners' },
                { id: 'work', label: 'Work & Products', href: '#work' },
                { id: 'news', label: 'News', href: '#news' }
            ]
            : [
                { id: 'about', label: 'من نحن', href: '#about' },
                { id: 'partners', label: 'شركاؤنا', href: '#partners' },
                { id: 'work', label: 'أعمالنا ومنتجاتنا', href: '#work' },
                { id: 'news', label: 'أخبارنا', href: '#news' }
            ])
        : (isEn
            ? [
                { id: 'about', label: 'About', href: '/en/about' },
                { id: 'partners', label: 'Partners', href: '/en/partners' },
                { id: 'work', label: 'Work & Products', href: '/en/work' },
                { id: 'news', label: 'News', href: '/en/news' }
            ]
            : [
                { id: 'about', label: 'من نحن', href: '/ar/about' },
                { id: 'partners', label: 'شركاؤنا', href: '/ar/partners' },
                { id: 'work', label: 'أعمالنا ومنتجاتنا', href: '/ar/work' },
                { id: 'news', label: 'أخبارنا', href: '/ar/news' }
            ]);

    const navHtml = navItems
        .map(n => `<a href="${n.href}"${n.id === activePage ? ' class="active" aria-current="page"' : ''}>${n.label}</a>`)
        .join('');

    return `    <header id="site-header" class="scrolled">
        <div class="bar">
            <a class="brand-link" href="${isHome ? '#top' : homeHref}" aria-label="${isEn ? SITE.brandEn : SITE.brandAr}">
                <svg class="logo" viewBox="45 525 1845 880" aria-hidden="true">${LOGO_PATHS_HEADER}</svg>
            </a>
            <nav aria-label="${isEn ? 'Main Navigation' : 'التنقل الرئيسي'}">${navHtml}</nav>
            <div class="bar-actions">
                <a class="lang-switch" href="${esc(altHref)}" data-base-href="${esc(altHref)}" lang="${isEn ? 'ar' : 'en'}" aria-label="${isEn ? 'النسخة العربية' : 'English Version'}">${isEn ? 'عربي' : 'EN'}</a>
                <a class="btn" href="${contactHref}">${isEn ? 'Contact Us' : 'تواصل معنا'}</a>
                <button id="nav-toggle" type="button" aria-label="${isEn ? 'Open menu' : 'فتح القائمة'}" aria-expanded="false" aria-controls="mobile-nav">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
                </button>
            </div>
        </div>
        <div class="mobile-nav" id="mobile-nav" hidden>
            ${navHtml}
            <a href="${esc(altHref)}" data-base-href="${esc(altHref)}" lang="${isEn ? 'ar' : 'en'}">${isEn ? 'النسخة العربية (AR)' : 'English (EN)'}</a>
            <a class="mobile-cta" href="${contactHref}">${isEn ? 'Contact Us' : 'تواصل معنا'}</a>
        </div>
    </header>`;
}

function renderFooter(lang, isHome = false) {
    const isEn = lang === 'en';
    const homeBase = isEn ? '/en' : '';
    const subBase = isEn ? '/en' : '/ar';
    const howHref = isHome ? '#how' : `${homeBase}/#how`;
    const contactHref = isHome ? '#contact' : `${homeBase}/#contact`;
    const servicesHref = isHome ? '#contact' : `${subBase}/about#about-services`;
    const quickLinks = isEn
        ? [
            { label: 'About', href: '/en/about' },
            { label: 'Partners', href: '/en/partners' },
            { label: 'Work & Products', href: '/en/work' },
            { label: 'Process', href: howHref },
            { label: 'News', href: '/en/news' }
        ]
        : [
            { label: 'من نحن', href: '/ar/about' },
            { label: 'شركاؤنا', href: '/ar/partners' },
            { label: 'أعمالنا ومنتجاتنا', href: '/ar/work' },
            { label: 'كيف نعمل', href: howHref },
            { label: 'أخبارنا', href: '/ar/news' }
        ];
    const services = MTE_DATA[lang].services;

    return `    <footer class="site-foot">
        <div class="foot-wrap">
            <div class="foot-top">
                <div class="foot-brand">
                    <svg class="foot-mark" viewBox="45 525 1845 880" role="img" aria-label="MTE">${LOGO_PATHS_FOOTER}</svg>
                    <p class="foot-name">${isEn ? SITE.brandEn : SITE.brandAr}</p>
                    <p class="foot-about">${isEn ? 'End-to-end technology solutions, from consulting to operations.' : 'حلول وخدمات تقنية، من الاستشارة حتى التشغيل.'}</p>
                    <ul class="foot-social" aria-label="${isEn ? 'Social Media' : 'حساباتنا'}">
                        <li><a href="https://x.com/MTESaudi" target="_blank" rel="noopener noreferrer" data-social="x" aria-label="${isEn ? 'X' : 'إكس'}" title="${isEn ? 'X' : 'إكس'}"><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/></svg></a></li>
                        <li><a href="https://www.linkedin.com/company/modern-technologies-empowerment/" target="_blank" rel="noopener noreferrer" data-social="linkedin" aria-label="${isEn ? 'LinkedIn' : 'لينكدإن'}" title="${isEn ? 'LinkedIn' : 'لينكدإن'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg></a></li>
                        <li><a href="https://www.instagram.com/mtesaudi/" target="_blank" rel="noopener noreferrer" data-social="instagram" aria-label="${isEn ? 'Instagram' : 'إنستغرام'}" title="${isEn ? 'Instagram' : 'إنستغرام'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg></a></li>
                        <li><a href="https://www.tiktok.com/@mtesaudi1" target="_blank" rel="noopener noreferrer" data-social="tiktok" aria-label="${isEn ? 'TikTok' : 'تيك توك'}" title="${isEn ? 'TikTok' : 'تيك توك'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z"/></svg></a></li>
                        <li><a href="https://wa.me/966501457671" target="_blank" rel="noopener noreferrer" data-social="whatsapp" aria-label="${isEn ? 'WhatsApp' : 'واتساب'}" title="${isEn ? 'WhatsApp' : 'واتساب'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg></a></li>
                    </ul>
                    <a class="foot-email" href="mailto:info@mtesaudi.com" dir="ltr">info@mtesaudi.com</a>
                </div>
                <div class="foot-col" role="navigation" aria-label="${isEn ? 'Quick Links' : 'روابط سريعة'}">
                    <h2>${isEn ? 'Quick Links' : 'روابط سريعة'}</h2>
                    <ul>${quickLinks.map(q => `<li><a href="${q.href}">${esc(q.label)}</a></li>`).join('')}</ul>
                </div>
                <div class="foot-col" role="navigation" aria-label="${isEn ? 'Services' : 'خدماتنا'}">
                    <h2>${isEn ? 'Services' : 'خدماتنا'}</h2>
                    <ul>${services.map(s => `<li><a href="${subBase}/services/${esc(s.slug)}">${esc(s.shortTitle || s.title)}</a></li>`).join('')}</ul>
                </div>
                <div class="foot-col foot-cta">
                    <h2>${isEn ? 'Start Your Project' : 'لنبدأ مشروعك'}</h2>
                    <p>${isEn ? 'Tell us what you need and our team will reach out.' : 'أخبرنا بما تحتاجه، وسيتواصل معك فريقنا.'}</p>
                    <a class="foot-btn" href="${contactHref}">${isEn ? 'Contact Us' : 'تواصل معنا'}</a>
                </div>
            </div>
            <div class="foot-strip">
                <div class="foot-badges">
                    <figure class="foot-badge has-logo"><img src="/assets/images/shared/badge-vision-2030.svg" width="120" height="40" alt="${isEn ? 'Saudi Vision 2030' : 'رؤية السعودية 2030'}" loading="lazy" decoding="async"><figcaption>${isEn ? 'Saudi Vision 2030' : 'رؤية السعودية 2030'}</figcaption></figure>
                    <figure class="foot-badge has-logo"><img src="/assets/images/shared/badge-year-of-ai.svg" width="120" height="40" alt="${isEn ? 'Year of AI 2026' : 'عام الذكاء الاصطناعي 2026'}" loading="lazy" decoding="async"><figcaption>${isEn ? 'Year of AI 2026' : 'عام الذكاء الاصطناعي 2026'}</figcaption></figure>
                </div>
                <div class="foot-creds" aria-label="${isEn ? 'Registrations & Verification' : 'التراخيص والتوثيق'}">
                    <div class="foot-cred"><span class="foot-cred-ico"><img src="/assets/images/shared/cred-commercial-register.png" width="70" height="70" alt="${isEn ? 'Commercial Registration' : 'السجل التجاري'}" loading="lazy" decoding="async"></span><div class="foot-cred-txt"><small>${isEn ? 'Commercial Registration' : 'السجل التجاري'}</small><strong>7053292673</strong></div></div>
                    <div class="foot-cred"><span class="foot-cred-ico"><img src="/assets/images/shared/cred-vat-tax.png" width="54" height="70" alt="${isEn ? 'Tax Number (VAT)' : 'الرقم الضريبي'}" loading="lazy" decoding="async"></span><div class="foot-cred-txt"><small>${isEn ? 'Tax Number (VAT)' : 'الرقم الضريبي'}</small><strong>314544268700003</strong></div></div>
                </div>
            </div>
            <div class="foot-bottom">${isEn
                ? '<span>All rights reserved to Modern Technologies Empowerment (MTE) © 2026</span>'
                : '<span dir="rtl">جميع الحقوق محفوظة لتمكين التقنيات الحديثة (<bdi dir="ltr">MTE</bdi>) © 2026</span>'}</div>
        </div>
    </footer>`;
}

/* ───────────────────────── 1. Unwrap & Upgrade Homepages ───────────────────────── */

function buildHomepage(lang) {
    const isEn = lang === 'en';
    const filePath = path.join(ROOT, isEn ? 'en/index.html' : 'index.html');
    let raw = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');

    // Extract the main inline <style> block (starts with "/* RTL hero:" or "/* LTR hero:" or ":root {")
    const styleMatch = raw.match(/<style>\s*(\/\*\s*(?:RTL|LTR)?\s*hero:[\s\S]*?)<\/style>/);
    if (!styleMatch) {
        throw new Error(`Could not locate main inline <style> block in ${filePath}`);
    }
    let mainCss = styleMatch[1]
        .replace(/^\n+/, '')
        .trimEnd()
        .replace(/url\(['"]?(?:\/|(?:\.\.\/)?)assets\/fonts\/(?:ar\/)?([a-z0-9-]+-ar\.woff2)['"]?\)/g, "url('/assets/fonts/ar/$1')")
        .replace(/url\(['"]?(?:\/|(?:\.\.\/)?)assets\/fonts\/(?:en\/)?([a-z0-9-]+-latin\.woff2)['"]?\)/g, "url('/assets/fonts/en/$1')")
        .replace(/font-weight:\s*800/g, 'font-weight: 700');

    // Add skip-link, sr-only, and below-the-fold content-visibility CWV rules to inline CSS if not already present
    if (!mainCss.includes('.skip-link')) {
        mainCss += `
            .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
            .skip-link { position: fixed; top: 14px; inset-inline-start: 16px; z-index: 120; padding: 10px 20px; border-radius: 999px; background: #22d3ee; color: #06122e; font: 600 .9rem var(--body); text-decoration: none; box-shadow: 0 10px 28px rgb(4 8 24/.35); transform: translateY(-200%); transition: transform .2s ease; }
            .skip-link:focus, .skip-link:focus-visible { transform: translateY(0); outline: 2px solid #fff; outline-offset: 2px; }
            #work, #how, #news { content-visibility: auto; contain-intrinsic-size: auto 680px; }`;
    }
    if (!mainCss.includes('scrollbar-width: none')) {
        mainCss += `
            html { scrollbar-width: none; -ms-overflow-style: none; }
            html::-webkit-scrollbar, body::-webkit-scrollbar { display: none; }
            body { margin: 0; }`;
    }

    // Extract the sections from <section class="cover" id="top"> through the end of <section class="band" id="contact">...</section>
    const secStart = raw.indexOf('<section class="cover" id="top">');
    const footStart = raw.indexOf('<footer class="site-foot">', secStart);
    if (secStart < 0 || footStart < 0) {
        throw new Error(`Could not locate main sections in ${filePath}`);
    }
    let sectionsHtml = raw.slice(secStart, footStart).replace(/<\/main>\s*$/i, '').trim();

    // Clean up sectionsHtml for SEO, accessibility, CWV, and clean root-relative URLs
    sectionsHtml = sectionsHtml
        // Video CWV: explicit width/height, preload="metadata", root-relative /assets/videos/hero/
        .replace(
            /<video class="hero-vid is-active"[^>]*><\/video>/,
            '<video class="hero-vid is-active" src="/assets/videos/hero/hero-saudi-network.mp4" poster="/assets/videos/hero/hero-poster.webp" width="960" height="540" muted playsinline preload="metadata" aria-hidden="true"></video>'
        )
        .replace(
            /<video class="hero-vid"(?![^>]*is-active)[^>]*><\/video>/,
            '<video class="hero-vid" width="960" height="540" muted playsinline preload="none" aria-hidden="true"></video>'
        )
        // Remove unsolicited aria-live="polite" on 4s & 3.6s auto-rotating regions
        .replace(/id="hero-scramble"\s+aria-live="polite"/g, 'id="hero-scramble"')
        .replace(/id="about-copy"\s+aria-live="polite"/g, 'id="about-copy"')
        // Fix subpage links to clean extensionless root-relative /ar/* and /en/* URLs
        .replace(/href="(?:\/(?:ar|en)\/|\/|(?:\.\.\/)?)about(?:\.html)?"/g, `href="${isEn ? '/en/about' : '/ar/about'}"`)
        .replace(/href="(?:\/(?:ar|en)\/|\/|(?:\.\.\/)?)partners(?:\.html)?"/g, `href="${isEn ? '/en/partners' : '/ar/partners'}"`)
        .replace(/href="(?:\/(?:ar|en)\/|\/|(?:\.\.\/)?)work(?:\.html)?"/g, `href="${isEn ? '/en/work' : '/ar/work'}"`)
        .replace(/href="(?:\/(?:ar|en)\/|\/|(?:\.\.\/)?)news(?:\.html)?"/g, `href="${isEn ? '/en/news' : '/ar/news'}"`)
        // Fix stale "five service icons" aria-label -> six
        .replace(/أيقونات الخدمات الخمس/g, 'أيقونات الخدمات الست')
        .replace(/five service icons/g, 'six service icons')
        // Enforce client-side Clarity PII masking on contact inquiry form
        .replace(/<form id="f"(?:\s+data-clarity-mask="true")?\s+novalidate>/, '<form id="f" data-clarity-mask="true" novalidate>');

    // Pre-render the 5 work/product cards directly inside #works-grid so crawlers see them without JS!
    const arrowPath = isEn ? 'M7 17L17 7M8 7h9v9' : 'M17 17L7 7M7 16V7h9';
    const projPrefix = isEn ? '/en/projects/' : '/ar/projects/';
    const preRenderedWorks = MTE_DATA[lang].projects.map(p => {
        const cls = ['work', p.featured ? 'big' : '', p.cardTheme || '', p.pattern || 'dots', p.image ? '' : 'no-media'].filter(Boolean).join(' ');
        const media = p.image
            ? `<div class="work-media" aria-hidden="true"><img src="${esc(p.image)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async" alt="${esc(`${p.title} — ${p.clientName}`)}"></div>`
            : '';
        const medal = p.awardBadge
            ? `<a class="award-medal-link" href="${esc(p.awardHref || 'https://saifair.sa/')}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.awardTooltip || p.awardBadge)}"><img class="award-medal" src="/assets/images/projects/zomala/saif-silver-medal.png" width="72" height="72" alt="${esc(p.awardBadge)}" loading="lazy" decoding="async"><span class="award-tooltip" role="tooltip"><span>${esc(p.awardTooltip || '')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${arrowPath}"/></svg></span></a><span class="award-badge">${esc(p.awardBadge)}</span>`
            : '';
        const moreTxt = isEn ? 'View Details' : 'عرض التفاصيل';
        const ariaGo = isEn ? `View details for ${p.title}` : `عرض تفاصيل ${p.title}`;
        return `<article id="work-${esc(p.id)}" data-project-id="${esc(p.id)}" class="${cls}">${media}${medal}<h3>${esc(p.title)}</h3><p class="sub">${esc(p.sub)}</p><p class="desc">${esc(p.desc)}</p><div class="client"><img src="${esc(p.logo)}" width="${p.logoWidth}" height="${p.logoHeight}" alt="${esc(p.clientName)}" loading="lazy" decoding="async"><div><small>${esc(p.clientLabel)}</small><strong>${esc(p.clientName)}</strong></div></div><span class="work-more" aria-hidden="true">${moreTxt}</span><a class="go" href="${projPrefix}${esc(p.id)}" aria-label="${esc(ariaGo)}"><span class="go-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${arrowPath}"/></svg></span></a></article>`;
    }).join('');
    sectionsHtml = sectionsHtml.replace(/<div class="works" id="works-grid">[\s\S]*?<\/div>(?=\s*<div class="sec-footer">)/, `<div class="works" id="works-grid">${preRenderedWorks}</div>`);

    // Extract the main inline <script> block (after data.js and optional seo.js)
    const dataScriptMarker = /<script src="[^"]*(?:assets|scripts)\/shared\/data\.js"><\/script>(?:\s*<script src="[^"]*(?:assets|scripts)\/shared\/seo\.js"><\/script>)?\s*<script>([\s\S]*?)<\/script>\s*<\/body>/;
    const scriptMatch = raw.match(dataScriptMarker);
    if (!scriptMatch) {
        throw new Error(`Could not locate main inline <script> block in ${filePath}`);
    }
    let mainJs = scriptMatch[1];

    // Upgrade JS inside homepage:
    // 1. Guard .logo SVG injection so pre-rendered header logo is not duplicated
    mainJs = mainJs.replace(
        /document\.querySelectorAll\('\.logo'\)\.forEach\(svg => \[\['base', 'a'\], \['dark', 'b'\]\]\.forEach\(\(\[k, c\]\) => LOGO\[k\]\.forEach\(d => el\('path', \{ d, class: c \}, svg\)\)\)\);/,
        "document.querySelectorAll('.logo').forEach(svg => { if (svg.children.length) return; [['base', 'a'], ['dark', 'b']].forEach(([k, c]) => LOGO[k].forEach(d => el('path', { d, class: c }, svg))); });"
    );
    // 2. Fix HERO_VIDEOS paths to clean /assets/videos/hero/... + respect saveData
    mainJs = mainJs.replace(
        /const HERO_VIDEOS = \[[\s\S]*?\];/,
        `const HERO_VIDEOS = [
                '/assets/videos/hero/hero-saudi-network.mp4',
                '/assets/videos/hero/hero-holographic-towers.mp4',
                '/assets/videos/hero/hero-makkah-aerial.mp4',
                '/assets/videos/hero/hero-floating-screen.mp4',
                '/assets/videos/hero/hero-modern-plaza.mp4'
            ];`
    );
    mainJs = mainJs.replace(
        /let mode = 'light', moving = !matchMedia\('\(prefers-reduced-motion: reduce\)'\)\.matches;/,
        "const _conn = navigator.connection; const _saveData = Boolean(_conn && (_conn.saveData || /2g/i.test(_conn.effectiveType || ''))); let mode = 'light', moving = !matchMedia('(prefers-reduced-motion: reduce)').matches && !_saveData;"
    );

    // 3. Replace inline works-grid builder so it preserves pre-rendered #works-grid if already populated
    mainJs = mainJs.replace(
        /\{\s*const wGrid = document\.getElementById\('works-grid'\);[\s\S]*?\n            \}/,
        `{
                const wGrid = document.getElementById('works-grid');
                if (wGrid && !wGrid.children.length) {
                    const items = (window.MTE_DATA && window.MTE_DATA.${lang} && window.MTE_DATA.${lang}.projects) || [];
                    wGrid.innerHTML = items.map(p => p.title).join('');
                }
            }`
    );

    // 4. Update PARTNERS marquee to use clean /ar/projects/<slug> or /en/projects/<slug> URLs
    mainJs = mainJs.replace(
        /\{\s*const PARTNERS = \[[\s\S]*?track\.innerHTML = [\s\S]*?;\s*\}\s*\}/,
        `{
                const PARTNERS = (window.MTE_DATA && window.MTE_DATA.${lang} && window.MTE_DATA.${lang}.partners || []).map(p => ({
                    name: p.shortName || p.name,
                    logo: p.logo,
                    w: p.logoWidth || 120,
                    h: p.logoHeight || 64,
                    href: '${projPrefix}' + p.projectId
                }));
                const track = document.getElementById('partners-track');
                if (track && PARTNERS.length) {
                    const cardHTML = p => \`
                    <a class="partner-card" href="\${p.href}" aria-label="\${p.name}">
                        <div class="partner-logo-box">
                            <img src="\${p.logo}" width="\${p.w}" height="\${p.h}" alt="\${${isEn ? "`${p.name} logo`" : "`شعار ${p.name}`"}}" loading="lazy" decoding="async">
                        </div>
                        <span class="partner-name">\${p.name}</span>
                    </a>\`;
                    const repeats = Math.max(1, Math.ceil(8 / PARTNERS.length));
                    const items = Array.from({ length: repeats }, () => PARTNERS.map(cardHTML).join('')).join('');
                    track.innerHTML = \`<div class="partners-group">\${items}</div><div class="partners-group" aria-hidden="true">\${items}</div>\`;
                }
            }`
    );
    mainJs = mainJs.replace(/href:\s*'\/(?:ar\/|en\/)?projects\/'\s*\+\s*p\.projectId/g, `href: '${projPrefix}' + p.projectId`);

    // 5. Replace duplicated inline const NEWS = [...] with window.MTE_DATA[lang].news + explicit width/height on deck images
    mainJs = mainJs.replace(
        /const NEWS = \[[\s\S]*?\];/,
        `const NEWS = (window.MTE_DATA && window.MTE_DATA.${lang} && window.MTE_DATA.${lang}.news) || [];`
    );
    mainJs = mainJs.replace(
        /<img src="\$\{n\.image\}" alt="" aria-hidden="true" loading="lazy" decoding="async">/g,
        '<img src="${n.image}" width="${n.imageWidth || 1344}" height="${n.imageHeight || 756}" alt="" aria-hidden="true" loading="lazy" decoding="async">'
    );

    const canonicalPath = isEn ? '/en/' : '/';
    const canonicalUrl = absUrl(canonicalPath);
    const title = isEn
        ? 'Modern Technologies Empowerment (MTE) | تمكين التقنيات الحديثة'
        : 'تمكين التقنيات الحديثة | Modern Technologies Empowerment (MTE)';
    const description = isEn
        ? 'Saudi technology solutions partner delivering custom software engineering, IT integration, cloud services, applied AI, tech consulting, and cybersecurity.'
        : 'شركة تمكين التقنيات الحديثة (MTE): شريكك التقني في السعودية لتطوير البرمجيات المخصصة، الخدمات السحابية، الذكاء الاصطناعي، الاستشارات، والأمن السيبراني.';

    const jsonLdGraph = [
        ...baseGraphNodes(lang),
        {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: isEn ? 'en' : 'ar-SA',
            isPartOf: { '@id': `${ORIGIN}/#website` },
            about: { '@id': `${ORIGIN}/#organization` }
        },
        servicesItemListNode(lang, canonicalUrl),
        faqPageNode(lang, canonicalUrl)
    ];

    const headHtml = renderSeoHead({
        lang,
        title,
        description,
        canonicalPath,
        arPath: '/',
        enPath: '/en/',
        preloadImage: '/assets/videos/hero/hero-poster.webp',
        stylesheets: ['/assets/styles/backgrounds.css', '/assets/styles/footer.css'],
        extraHead: `    <style>\n${mainCss}\n    </style>`,
        jsonLdGraph
    });

    const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="home">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'home', isEn ? '/' : '/en/', true)}
    <main id="main-content">
        ${sectionsHtml}
    </main>
${renderFooter(lang, true)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/seo.js"></script>
    <script>
${mainJs.replace(/^\n+/, '').trimEnd()}
    </script>
</body>
</html>
`;
    fs.writeFileSync(filePath, out, 'utf8');
    if (!isEn) {
        fs.mkdirSync(path.join(ROOT, 'ar'), { recursive: true });
        fs.writeFileSync(path.join(ROOT, 'ar/index.html'), out, 'utf8');
    }
}

/* ───────────────────────── 2. Pre-Render Core Subpages ───────────────────────── */

function renderServicesPreHtml(lang) {
    const isEn = lang === 'en';
    const services = MTE_DATA[lang].services;
    const ctaHref = isEn ? '/en/#contact' : '/#contact';
    const ctaLabel = isEn ? 'Request this service →' : 'اطلب هذه الخدمة ←';
    const checkSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
    const chevSvg = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 7.5L10 12l4.5-4.5"/></svg>';

    return services.map((s, i) => {
        const open = i === 0;
        const btnId = `svc-trig-${i}`;
        const panelId = `svc-panel-${i}`;
        return `<div class="svc-item${open ? ' is-active' : ''}" data-index="${i}">
                    <h3 class="svc-item-head" style="--svc-row:${i + 1}">
                        <button type="button" class="svc-trigger" id="${btnId}" aria-expanded="${open ? 'true' : 'false'}" aria-controls="${panelId}">
                            <span class="svc-trigger-ico" aria-hidden="true"><svg viewBox="10 -2 210 198" data-svc-art="${esc(s.id)}" data-compact="1"></svg></span>
                            <span class="svc-trigger-title">${esc(s.title)}</span>
                            <span class="svc-trigger-chev" aria-hidden="true">${chevSvg}</span>
                        </button>
                    </h3>
                    <div class="svc-panel" id="${panelId}" role="region" aria-labelledby="${btnId}"${open ? '' : ' hidden="until-found"'}>
                        <div class="svc-panel-inner">
                            <div class="svc-detail-top">
                                <div class="svc-detail-info">
                                    <p class="svc-detail-title" aria-hidden="true">${esc(s.title)}</p>
                                    <p class="svc-detail-desc">${esc(s.desc)}</p>
                                </div>
                                <div class="svc-detail-art" aria-hidden="true">
                                    <svg viewBox="0 -4 230 202" data-svc-art="${esc(s.id)}"></svg>
                                </div>
                            </div>
                            <ul class="svc-points">${s.bullets.map(b => `<li><span class="svc-point-ico" aria-hidden="true">${checkSvg}</span><span>${esc(b)}</span></li>`).join('')}</ul>
                            <div class="svc-detail-foot">
                                <a class="btn" href="${ctaHref}">${esc(ctaLabel)}</a>
                                <a class="btn-outline" href="${isEn ? '/en/services/' : '/ar/services/'}${esc(s.slug)}">${isEn ? 'Service Details' : 'تفاصيل الخدمة'}</a>
                            </div>
                        </div>
                    </div>
                </div>`;
    }).join('\n                ');
}

function buildAboutPage(lang) {
    const isEn = lang === 'en';
    const canonicalPath = isEn ? '/en/about' : '/ar/about';
    const canonicalUrl = absUrl(canonicalPath);
    const title = isEn
        ? 'About Us — Modern Technologies Empowerment (MTE)'
        : 'من نحن — تمكين التقنيات الحديثة (MTE)';
    const description = isEn
        ? 'Learn about Modern Technologies Empowerment (MTE): our vision, mission, values, and six integrated technology practices in Saudi Arabia.'
        : 'تعرّف على شركة تمكين التقنيات الحديثة (MTE): رؤيتنا، رسالتنا، قيمنا، ومجالات عملنا التقنية الستة في المملكة العربية السعودية.';

    const jsonLdGraph = [
        ...baseGraphNodes(lang),
        {
            '@type': 'AboutPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: isEn ? 'en' : 'ar-SA',
            isPartOf: { '@id': `${ORIGIN}/#website` },
            mainEntity: { '@id': `${ORIGIN}/#organization` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
        },
        breadcrumbNode(canonicalUrl, [
            { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
            { name: isEn ? 'About Us' : 'من نحن' }
        ]),
        servicesItemListNode(lang, canonicalUrl),
        faqPageNode(lang, canonicalUrl)
    ];

    const headHtml = renderSeoHead({
        lang,
        title,
        description,
        canonicalPath,
        arPath: '/ar/about',
        enPath: '/en/about',
        preloadImage: '/assets/images/pages/hero-about.jpg',
        stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
        jsonLdGraph
    });

    const bodyInner = isEn ? `
        <section class="sub-hero">
            <div class="wrap">
                <h1>Your Technology Partner from Idea to Sustained Operations</h1>
                <p class="lead">A Saudi technology solutions and services company empowering organizations and individuals to turn ideas into practical digital reality across six connected disciplines.</p>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="story-grid">
                    <div class="story-box">
                        <div class="sec-kicker">Our Story &amp; Approach</div>
                        <h2 class="sec-title">Engineering Technology That Delivers Real Impact</h2>
                        <p>At Modern Technologies Empowerment (MTE), we believe meaningful digital transformation starts long before the first line of code — with a clear understanding of your operations, priorities, and users.</p>
                        <p>We work alongside you as one team: aligning on scope and architecture first, prototyping and shipping in transparent increments we test together, and staying with you post-launch to monitor and evolve live performance.</p>
                        <p>From national initiatives and institutional platforms to purpose-built digital products, our work aligns directly with Saudi Vision 2030 and the Year of AI 2026.</p>
                    </div>
                    <div class="story-visual">
                        <img src="/assets/images/pages/about-workspace.jpg" width="1344" height="756" alt="Modern Technologies Empowerment engineering workspace" loading="lazy" decoding="async">
                    </div>
                </div>
            </div>
        </section>

        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">Who We Are</div>
                    <h2 class="sec-title">Vision, Mission &amp; Values</h2>
                    <p class="sec-lead">The principles guiding our engineering and operational decisions in every engagement.</p>
                </div>
                <div class="vmv-grid">
                    <article class="vmv-card vmv-card--media">
                        <div class="vmv-media">
                            <img src="/assets/images/pages/vmv-vision.jpg" alt="Modern Saudi city skyline at dusk" width="960" height="436" loading="lazy" decoding="async">
                        </div>
                        <div class="vmv-body">
                            <h3>Our Vision</h3>
                            <p>To be Saudi Arabia’s most trusted technology partner for building practical digital platforms and products that generate measurable, lasting impact.</p>
                        </div>
                    </article>
                    <article class="vmv-card vmv-card--media">
                        <div class="vmv-media">
                            <img src="/assets/images/pages/vmv-mission.jpg" alt="Engineers and technology consultants collaborating around a screen and whiteboard" width="960" height="436" loading="lazy" decoding="async">
                        </div>
                        <div class="vmv-body">
                            <h3>Our Mission</h3>
                            <p>To empower organizations and individuals with cohesive, dependable digital solutions through transparent collaboration from initial consulting through live operations.</p>
                        </div>
                    </article>
                    <article class="vmv-card vmv-card--media">
                        <div class="vmv-media">
                            <img src="/assets/images/pages/vmv-values.jpg" alt="Close-up of hands working with precision on a minimalist engineering keyboard" width="960" height="436" loading="lazy" decoding="async">
                        </div>
                        <div class="vmv-body">
                            <h3>Our Values</h3>
                            <p>True partnership and transparency, engineering rigor, security-first reliability, and practical innovation focused on outcomes over complexity.</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">What We Do</div>
                    <h2 class="sec-title">Six Integrated Practice Areas</h2>
                    <p class="sec-lead">Full-lifecycle capabilities covering every stage of your digital platform without vendor fragmentation.</p>
                </div>
                <div class="svc-explorer" id="about-services" style="--svc-count:6">
                    ${renderServicesPreHtml('en')}
                </div>
            </div>
        </section>

        <section class="cta-band">
            <div class="wrap">
                <h2>Have an Idea or Digital Challenge?</h2>
                <p>Connect with our specialists to align on goals and architect the right solution for your organization.</p>
                <div class="cta-actions">
                    <a class="btn" href="/en/#contact">Contact Us →</a>
                    <a class="btn-outline" href="/en/work">Explore Our Work</a>
                </div>
            </div>
        </section>` : `
        <section class="sub-hero">
            <div class="wrap">
                <h1>شريكك التقني من الفكرة حتى التشغيل المستدام</h1>
                <p class="lead">شركة حلول وخدمات تقنية سعودية، نمكّن المنشآت والأفراد من تحويل أفكارهم إلى واقع رقمي عملي عبر ستة مجالات مترابطة، وبشراكة حقيقية في كل خطوة.</p>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="story-grid">
                    <div class="story-box">
                        <div class="sec-kicker">قصتنا ونهجنا</div>
                        <h2 class="sec-title">نبني تقنية تُحدث فرقاً ملموساً</h2>
                        <p>في تمكين التقنيات الحديثة (MTE)، نؤمن أن التحول الرقمي الناجح لا يبدأ بكتابة الكود، بل بفهم عميق لطبيعة عملك والتحديات اليومية التي تواجه فريقك والمستفيدين من خدماتك.</p>
                        <p>لذلك نعمل معك كفريق واحد؛ نبدأ بتحليل الاحتياج ورسم خارطة طريق واضحة، ثم نصمم ونبني على دفعات مترابطة نراجعها ونختبرها معاً، ولا يتوقف دورنا عند الإطلاق بل نتابع الأداء والتطوير المستمر.</p>
                        <p>نسهم بخبراتنا في تطوير المنصات الوطنية والمؤسسية والمنتجات الرقمية المتخصصة، بما يواكب مستهدفات التحول الرقمي ورؤية السعودية 2030 وعام الذكاء الاصطناعي 2026.</p>
                    </div>
                    <div class="story-visual">
                        <img src="/assets/images/pages/about-workspace.jpg" width="1344" height="756" alt="بيئة العمل التقنية في تمكين التقنيات الحديثة" loading="lazy" decoding="async">
                    </div>
                </div>
            </div>
        </section>

        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">هويتنا</div>
                    <h2 class="sec-title">الرؤية والرسالة والقيم</h2>
                    <p class="sec-lead">ركائز توجه قراراتنا الهندسية والتشغيلية في كل مشروع وشراكة.</p>
                </div>
                <div class="vmv-grid">
                    <article class="vmv-card vmv-card--media">
                        <div class="vmv-media">
                            <img src="/assets/images/pages/vmv-vision.jpg" alt="أفق مدينة سعودية حديثة عند الغسق" width="960" height="436" loading="lazy" decoding="async">
                        </div>
                        <div class="vmv-body">
                            <h3>رؤيتنا</h3>
                            <p>أن نكون الشريك التقني الأكثر موثوقية في المملكة لبناء منصات ومنتجات رقمية عملية تصنع أثراً حقيقياً ومستداماً للجهات والأفراد.</p>
                        </div>
                    </article>
                    <article class="vmv-card vmv-card--media">
                        <div class="vmv-media">
                            <img src="/assets/images/pages/vmv-mission.jpg" alt="فريق من المهندسين والاستشاريين يعملون معاً على تخطيط حل تقني" width="960" height="436" loading="lazy" decoding="async">
                        </div>
                        <div class="vmv-body">
                            <h3>رسالتنا</h3>
                            <p>تمكين المنشآت والأفراد من امتلاك حلول تقنية متكاملة وعالية الجودة، عبر منهجية شفافة وتنفيذ متقن يرافق العميل من الاستشارة وحتى التشغيل.</p>
                        </div>
                    </article>
                    <article class="vmv-card vmv-card--media">
                        <div class="vmv-media">
                            <img src="/assets/images/pages/vmv-values.jpg" alt="تفصيل قريب لعمل هندسي متقن على لوحة مفاتيح حديثة" width="960" height="436" loading="lazy" decoding="async">
                        </div>
                        <div class="vmv-body">
                            <h3>قيمنا</h3>
                            <p>الشراكة والشفافية مع العميل، الإتقان الهندسي، الأمان والموثوقية، والابتكار العملي الذي يركّز على النتائج الفعلية لا التعقيد.</p>
                        </div>
                    </article>
                </div>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">مجالات عملنا</div>
                    <h2 class="sec-title">ستة مجالات تقنية مترابطة</h2>
                    <p class="sec-lead">منظومة خدمات شاملة تغطي كامل دورة حياة مشروعك الرقمي دون تشتت بين عدة مزودين.</p>
                </div>
                <div class="svc-explorer" id="about-services" style="--svc-count:6">
                    ${renderServicesPreHtml('ar')}
                </div>
            </div>
        </section>

        <section class="cta-band">
            <div class="wrap">
                <h2>هل لديك فكرة أو تحدٍ تقني؟</h2>
                <p>تواصل معنا اليوم لنستمع لاحتياجك ونرسم معاً الحل الرقمي الأنسب لمنشأتك.</p>
                <div class="cta-actions">
                    <a class="btn" href="/#contact">تواصل معنا ←</a>
                    <a class="btn-outline" href="/ar/work">استعرض أعمالنا</a>
                </div>
            </div>
        </section>`;

    const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="about" data-alt-href="${isEn ? '/ar/about' : '/en/about'}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'about', isEn ? '/ar/about' : '/en/about')}
    <main id="main-content">${bodyInner}
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/seo.js"></script>
    <script src="/scripts/shared/shell.js"></script>
    <script>
        (function () {
            const box = document.getElementById('about-services');
            if (!box || !window.MTE_DATA || !window.MTE_RENDER_SERVICES) return;
            window.MTE_RENDER_SERVICES(box, window.MTE_DATA.${lang}.services, {
                ctaLabel: '${isEn ? 'Request this service →' : 'اطلب هذه الخدمة ←'}',
                ctaHref: '${isEn ? '/en/#contact' : '/#contact'}'
            });
        })();
    </script>
</body>
</html>
`;
    fs.writeFileSync(path.join(ROOT, isEn ? 'en/about.html' : 'ar/about.html'), out, 'utf8');
}

function buildWorkPage(lang) {
    const isEn = lang === 'en';
    const canonicalPath = isEn ? '/en/work' : '/ar/work';
    const canonicalUrl = absUrl(canonicalPath);
    const title = isEn
        ? 'Work & Products — Modern Technologies Empowerment (MTE)'
        : 'أعمالنا ومنتجاتنا — تمكين التقنيات الحديثة (MTE)';
    const description = isEn
        ? 'Explore live digital platforms, enterprise products, and national initiatives engineered by Modern Technologies Empowerment (MTE) in Saudi Arabia.'
        : 'استعرض أبرز الأعمال والمنصات والمنتجات الرقمية التي صممتها وطوّرتها تمكين التقنيات الحديثة (MTE) لجهات ومؤسسات رائدة في المملكة.';

    const projects = MTE_DATA[lang].projects;
    const projPrefix = isEn ? '/en/projects/' : '/ar/projects/';

    const jsonLdGraph = [
        ...baseGraphNodes(lang),
        {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: isEn ? 'en' : 'ar-SA',
            isPartOf: { '@id': `${ORIGIN}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            mainEntity: { '@id': `${canonicalUrl}#projects` }
        },
        breadcrumbNode(canonicalUrl, [
            { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
            { name: isEn ? 'Work & Products' : 'أعمالنا ومنتجاتنا' }
        ]),
        {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#projects`,
            name: isEn ? 'MTE Digital Platforms & Products' : 'أعمال ومنتجات تمكين التقنيات الحديثة',
            itemListElement: projects.map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                url: absUrl(`${projPrefix}${p.id}`),
                name: p.title
            }))
        }
    ];

    const headHtml = renderSeoHead({
        lang,
        title,
        description,
        canonicalPath,
        arPath: '/ar/work',
        enPath: '/en/work',
        preloadImage: '/assets/images/pages/hero-work.jpg',
        stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
        jsonLdGraph
    });

    const cardsHtml = projects.map(p => `
                    <article id="work-${esc(p.id)}" data-project-id="${esc(p.id)}" class="work-card ${esc(p.palette)}${p.featured ? ' is-featured' : ''}">
                        ${p.image ? `<div class="work-card-media" aria-hidden="true"><img src="${esc(p.image)}" width="${p.imageWidth}" height="${p.imageHeight}" alt="${esc(`${p.title} — ${p.clientName}`)}" loading="lazy" decoding="async"></div>` : ''}
                        <div class="work-card-body">
                            <div class="work-card-meta">${p.award ? `<span class="work-tag work-tag--silver"><img src="/assets/images/projects/zomala/saif-silver-medal.png" width="18" height="18" alt="${esc(p.award)}" aria-hidden="true">${esc(p.award)}</span>` : ''}${p.tags.map(t => `<span class="work-tag">${esc(t)}</span>`).join('')}</div>
                            <h3>${esc(p.title)}</h3>
                            <p class="sub">${esc(p.sub)}</p>
                            <p class="desc">${esc(p.desc)}</p>
                        </div>
                        <div class="work-card-foot">
                            <div class="work-client">
                                <img src="${esc(p.logo)}" width="${p.logoWidth}" height="${p.logoHeight}" alt="${esc(p.clientName)}" loading="lazy" decoding="async">
                                <div><small>${esc(p.clientLabel)}</small><strong>${esc(p.clientName)}</strong></div>
                            </div>
                            <a class="btn" href="${projPrefix}${esc(p.id)}">${isEn ? 'View Case Study →' : 'عرض تفاصيل العمل ←'}</a>
                        </div>
                    </article>`).join('');

    const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="work" data-alt-href="${isEn ? '/ar/work' : '/en/work'}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'work', isEn ? '/ar/work' : '/en/work')}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <h1>${isEn ? 'From Vision to Live Platforms with Measurable Impact' : 'من الفكرة إلى منصة حيّة بأثرٍ ملموس'}</h1>
                <p class="lead">${isEn
                    ? 'Real enterprise platforms and national initiatives engineered side-by-side with our partners, blending clear user experience with reliable scale.'
                    : 'نماذج حقيقية لمنصات ومبادرات رقمية نفّذناها بشراكة وثيقة مع عملائنا، تجمع بين جودة التجربة الهندسية والأثر العملي.'}</p>
            </div>
        </section>

        <section class="sec" aria-labelledby="work-archive-heading">
            <div class="wrap">
                <h2 id="work-archive-heading" class="sr-only">${isEn ? 'Featured Platforms & Digital Products' : 'قائمة الأعمال والمنتجات الرقمية'}</h2>
                <div class="work-grid" id="work-grid">${cardsHtml}
                </div>
            </div>
        </section>

        <section class="cta-band">
            <div class="wrap">
                <h2>${isEn ? 'Planning Your Next Digital Platform?' : 'هل تخطط لإطلاق منصتك القادمة؟'}</h2>
                <p>${isEn
                    ? 'Share your goals and we’ll work with you to design, build, and operate a solution built for lasting impact.'
                    : 'شاركنا أهدافك وسنعمل معك على تصميم وتنفيذ تجربة رقمية متكاملة ترتقي بأعمالك.'}</p>
                <div class="cta-actions">
                    <a class="btn" href="${isEn ? '/en/#contact' : '/#contact'}">${isEn ? 'Start Your Project →' : 'ابدأ مشروعك معنا ←'}</a>
                    <a class="btn-outline" href="${isEn ? '/en/partners' : '/ar/partners'}">${isEn ? 'Meet Our Partners' : 'تعرّف على شركائنا'}</a>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/seo.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
    fs.writeFileSync(path.join(ROOT, isEn ? 'en/work.html' : 'ar/work.html'), out, 'utf8');
}

function buildPartnersPage(lang) {
    const isEn = lang === 'en';
    const canonicalPath = isEn ? '/en/partners' : '/ar/partners';
    const canonicalUrl = absUrl(canonicalPath);
    const title = isEn
        ? 'Our Partners — Modern Technologies Empowerment (MTE)'
        : 'شركاؤنا — تمكين التقنيات الحديثة (MTE)';
    const description = isEn
        ? 'Trusted technology partnerships across Saudi government authorities, educational institutes, and private-sector organizations.'
        : 'شركاء النجاح الذين تعتز شركة تمكين التقنيات الحديثة (MTE) بالتعاون معهم في القطاعين الحكومي والتعليمي والخاص في المملكة.';

    const partners = MTE_DATA[lang].partners;
    const projPrefix = isEn ? '/en/projects/' : '/ar/projects/';

    const jsonLdGraph = [
        ...baseGraphNodes(lang),
        {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: isEn ? 'en' : 'ar-SA',
            isPartOf: { '@id': `${ORIGIN}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            mainEntity: { '@id': `${canonicalUrl}#partners-list` }
        },
        breadcrumbNode(canonicalUrl, [
            { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
            { name: isEn ? 'Partners' : 'شركاؤنا' }
        ]),
        {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#partners-list`,
            itemListElement: partners.map((p, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                    '@type': 'Organization',
                    name: p.name,
                    description: p.desc,
                    logo: absUrl(p.logo),
                    ...(p.projectId ? { subjectOf: absUrl(`${projPrefix}${p.projectId}`) } : {})
                }
            }))
        }
    ];

    const headHtml = renderSeoHead({
        lang,
        title,
        description,
        canonicalPath,
        arPath: '/ar/partners',
        enPath: '/en/partners',
        preloadImage: '/assets/images/pages/hero-partners.jpg',
        stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
        jsonLdGraph
    });

    const cardsHtml = partners.map(p => `
                    <article class="partner-feature">
                        <div class="partner-top">
                            <div class="partner-logo"><img src="${esc(p.logo)}" width="${p.logoWidth}" height="${p.logoHeight}" alt="${esc(p.name)}" loading="lazy" decoding="async"></div>
                            <div>
                                <h3>${esc(p.name)}</h3>
                            </div>
                        </div>
                        <p>${esc(p.desc)}</p>
                        ${p.projectId ? `<a class="card-link" href="${projPrefix}${esc(p.projectId)}">${esc(p.projectLabel)}</a>` : ''}
                    </article>`).join('');

    const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="partners" data-alt-href="${isEn ? '/ar/partners' : '/en/partners'}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'partners', isEn ? '/ar/partners' : '/en/partners')}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <h1>${isEn ? 'Partnerships Built on Trust and Lasting Digital Impact' : 'شراكات مبنية على الثقة والأثر التقني المستدام'}</h1>
                <p class="lead">${isEn
                    ? 'We are proud to partner with leading public authorities, educational institutions, and organizations shaping Saudi Arabia’s digital future.'
                    : 'نفخر بثقة الجهات الحكومية والمؤسسات التعليمية والمنشآت التي نشاركها بناء منصاتها الرقمية وتحقيق مستهدفاتها.'}</p>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">${isEn ? 'Featured Partners' : 'شركاؤنا'}</div>
                    <h2 class="sec-title">${isEn ? 'Organizations We Are Proud to Empower' : 'جهات نعتز بالعمل معها'}</h2>
                    <p class="sec-lead">${isEn
                        ? 'We invest in long-term relationships centered on clarity, collaboration, and tangible outcomes for beneficiaries.'
                        : 'نستثمر في علاقات طويلة الأمد ترتكز على الوضوح والتكامل وتحقيق قيمة ملموسة للمستفيدين.'}</p>
                </div>
                <div class="partner-grid" id="partners-grid">${cardsHtml}
                </div>
            </div>
        </section>

        <section class="cta-band">
            <div class="wrap">
                <h2>${isEn ? 'Looking for a Dependable Technology Partner?' : 'هل تبحث عن شريك تقني موثوق؟'}</h2>
                <p>${isEn
                    ? 'Let’s collaborate on enterprise platforms, national initiatives, and joint digital products.'
                    : 'نسعد بالتعاون معكم في المشاريع التقنية، المبادرات الوطنية، وبناء الحلول الرقمية المشتركة.'}</p>
                <div class="cta-actions">
                    <a class="btn" href="${isEn ? '/en/#contact' : '/#contact'}">${isEn ? 'Partner With Us →' : 'كن شريكاً معنا ←'}</a>
                    <a class="btn-outline" href="${isEn ? '/en/about' : '/ar/about'}">${isEn ? 'Learn More About MTE' : 'تعرّف أكثر على MTE'}</a>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/seo.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
    fs.writeFileSync(path.join(ROOT, isEn ? 'en/partners.html' : 'ar/partners.html'), out, 'utf8');
}

function buildNewsPage(lang) {
    const isEn = lang === 'en';
    const canonicalPath = isEn ? '/en/news' : '/ar/news';
    const canonicalUrl = absUrl(canonicalPath);
    const title = isEn
        ? 'News & Updates — Modern Technologies Empowerment (MTE)'
        : 'أخبارنا ومستجداتنا — تمكين التقنيات الحديثة (MTE)';
    const description = isEn
        ? 'Follow the latest news, digital platform launches, cloud & AI initiatives, and strategic partnerships from Modern Technologies Empowerment (MTE).'
        : 'تابع أحدث أخبار ومبادرات وإطلاقات وشراكات شركة تمكين التقنيات الحديثة (MTE) في مجالات البرمجيات والسحابة والذكاء الاصطناعي.';

    const newsList = MTE_DATA[lang].news;

    const jsonLdGraph = [
        ...baseGraphNodes(lang),
        {
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: isEn ? 'en' : 'ar-SA',
            isPartOf: { '@id': `${ORIGIN}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            mainEntity: { '@id': `${canonicalUrl}#articles` }
        },
        breadcrumbNode(canonicalUrl, [
            { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
            { name: isEn ? 'News & Updates' : 'أخبارنا' }
        ]),
        {
            '@type': 'ItemList',
            '@id': `${canonicalUrl}#articles`,
            itemListElement: newsList.map((n, idx) => ({
                '@type': 'ListItem',
                position: idx + 1,
                item: {
                    '@type': 'NewsArticle',
                    '@id': `${canonicalUrl}?id=${n.id}`,
                    url: `${canonicalUrl}?id=${n.id}`,
                    headline: n.title,
                    description: n.summary,
                    image: absUrl(n.image),
                    datePublished: n.datePublished,
                    inLanguage: isEn ? 'en' : 'ar-SA',
                    author: { '@id': `${ORIGIN}/#organization` },
                    publisher: { '@id': `${ORIGIN}/#organization` }
                }
            }))
        }
    ];

    const headHtml = renderSeoHead({
        lang,
        title,
        description,
        canonicalPath,
        arPath: '/ar/news',
        enPath: '/en/news',
        preloadImage: '/assets/images/pages/hero-news.jpg',
        stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
        jsonLdGraph
    });

    const arrowSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    const cardsHtml = newsList.map((n, i) => `
                    <article id="${esc(n.id)}" class="news-item" data-article-id="${esc(n.id)}">
                        <div class="news-item-img">
                            <img src="${esc(n.image)}" width="${n.imageWidth}" height="${n.imageHeight}" alt="${esc(n.title)}" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async">
                            <div class="news-badge-row" aria-hidden="true">
                                <span class="news-pill">${esc(n.date)}</span>
                                ${i === 0 ? `<span class="news-pill news-pill--lead">${isEn ? 'Latest Update' : 'أحدث الأخبار'}</span>` : ''}
                            </div>
                        </div>
                        <div class="news-item-body">
                            <h3><a class="news-title-link" href="${canonicalPath}?id=${esc(n.id)}" data-open="${esc(n.id)}">${esc(n.title)}</a></h3>
                            <p>${esc(n.summary)}</p>
                            <div class="news-item-foot" aria-hidden="true">
                                <span class="card-link">${isEn ? 'Read full story' : 'اقرأ الخبر كاملاً'}</span>
                                <span class="news-arrow">${arrowSvg}</span>
                            </div>
                        </div>
                    </article>`).join('');

    const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="news" data-alt-href="${isEn ? '/ar/news' : '/en/news'}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'news', isEn ? '/ar/news' : '/en/news')}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <h1>${isEn ? 'Our News &amp; Updates' : 'أخبارنا ومستجداتنا'}</h1>
                <p class="lead">${isEn
                    ? 'Follow MTE’s latest launches, strategic alliances, applied AI initiatives, and appearances across Saudi Arabia’s technology summits.'
                    : 'مساحة مخصصة لمتابعة أحدث الإطلاقات، الشراكات الاستراتيجية، ومشاركات تمكين التقنيات الحديثة في الملتقيات التقنية.'}</p>
            </div>
        </section>

        <section class="sec" aria-labelledby="news-archive-heading">
            <div class="wrap">
                <h2 id="news-archive-heading" class="sr-only">${isEn ? 'Latest Articles & Announcements' : 'أحدث الأخبار والمقالات'}</h2>
                <div class="news-grid" id="news-grid">${cardsHtml}
                </div>
            </div>
        </section>

        <dialog class="article-modal" id="article-modal" closedby="any" aria-labelledby="modal-title">
            <div class="modal-scroll">
                <div class="modal-cover">
                    <img id="modal-img" src="/assets/images/pages/news-platforms.jpg" width="1344" height="756" alt="${isEn ? 'MTE news article cover' : 'صورة خبر تمكين التقنيات الحديثة'}">
                    <button type="button" class="modal-close" id="modal-close" aria-label="${isEn ? 'Close' : 'إغلاق'}">×</button>
                </div>
                <div class="modal-body">
                    <div class="news-date" id="modal-date"></div>
                    <h2 id="modal-title"></h2>
                    <div id="modal-content"></div>
                    <div class="modal-foot">
                        <button type="button" class="btn-outline" id="modal-copy">${isEn ? 'Copy article link' : 'نسخ رابط الخبر'}</button>
                        <a class="btn" href="${isEn ? '/en/#contact' : '/#contact'}">${isEn ? 'Contact Us →' : 'تواصل معنا ←'}</a>
                    </div>
                </div>
            </div>
        </dialog>

        <section class="social-band">
            <div class="wrap">
                <h2>${isEn ? 'Stay Close to What We Build' : 'كن أقرب إلى جديدنا'}</h2>
                <p>${isEn
                    ? 'Catch our latest launches, behind-the-scenes progress, and tech stories in real time across our official social channels.'
                    : 'تعرّف لحظة بلحظة على أحدث الحلول والمبادرات والقصص التقنية التي نصنعها عبر حساباتنا الرسمية.'}</p>
                <div class="social-pill-row" aria-label="${isEn ? 'Social Media Platforms' : 'منصات التواصل الاجتماعي'}">
                    <a class="social-pill" href="https://x.com/MTESaudi" target="_blank" rel="noopener noreferrer" data-social="x">
                        <svg viewBox="0 0 512 512" aria-hidden="true"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/></svg>
                        <span>${isEn ? 'X' : 'إكس'}</span>
                    </a>
                    <a class="social-pill" href="https://www.linkedin.com/company/modern-technologies-empowerment/" target="_blank" rel="noopener noreferrer" data-social="linkedin">
                        <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg>
                        <span>${isEn ? 'LinkedIn' : 'لينكدإن'}</span>
                    </a>
                    <a class="social-pill" href="https://www.instagram.com/mtesaudi/" target="_blank" rel="noopener noreferrer" data-social="instagram">
                        <svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg>
                        <span>${isEn ? 'Instagram' : 'إنستغرام'}</span>
                    </a>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/seo.js"></script>
    <script src="/scripts/shared/shell.js"></script>
    <script>
        (function () {
            const modal = document.getElementById('article-modal');
            const mImg = document.getElementById('modal-img');
            const mDate = document.getElementById('modal-date');
            const mTitle = document.getElementById('modal-title');
            const mContent = document.getElementById('modal-content');
            const mClose = document.getElementById('modal-close');
            const mCopy = document.getElementById('modal-copy');
            const list = (window.MTE_DATA && window.MTE_DATA.${lang}.news) || [];
            let currentId = '';

            function openArticle(id) {
                const item = list.find(n => n.id === id);
                if (!item || !modal) {
                    if (location.search) {
                        try { history.replaceState(null, '', location.pathname); } catch (e) {}
                    }
                    return false;
                }
                currentId = item.id;
                mImg.src = item.image;
                mImg.width = item.imageWidth || 1344;
                mImg.height = item.imageHeight || 756;
                mImg.alt = item.title;
                mDate.textContent = item.date;
                mTitle.textContent = item.title;
                mContent.innerHTML = item.body.map(p => '<p>' + p + '</p>').join('');
                mCopy.textContent = '${isEn ? 'Copy article link' : 'نسخ رابط الخبر'}';
                if (!modal.open) modal.showModal();
                try { history.replaceState(null, '', '?id=' + encodeURIComponent(item.id)); } catch (e) {}
                if (window.MTE_SEO) {
                    window.MTE_SEO.pushState({
                        title: item.title,
                        description: item.summary,
                        image: item.image,
                        url: '${canonicalPath}?id=' + encodeURIComponent(item.id),
                        query: '?id=' + encodeURIComponent(item.id)
                    });
                }
                return true;
            }

            function closeArticle() {
                if (modal && modal.open) modal.close();
                if (window.MTE_SEO) window.MTE_SEO.popState();
                try { history.replaceState(null, '', location.pathname); } catch (e) {}
            }

            document.querySelectorAll('[data-open]').forEach(link => {
                link.addEventListener('click', e => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    openArticle(link.dataset.open);
                });
            });

            if (mClose) mClose.addEventListener('click', closeArticle);
            if (modal) {
                modal.addEventListener('click', e => { if (e.target === modal) closeArticle(); });
                modal.addEventListener('close', () => {
                    if (window.MTE_SEO) window.MTE_SEO.popState();
                    try { history.replaceState(null, '', location.pathname); } catch (e) {}
                });
            }
            if (mCopy) mCopy.addEventListener('click', async () => {
                const url = location.origin + location.pathname + '?id=' + encodeURIComponent(currentId);
                try {
                    await navigator.clipboard.writeText(url);
                    mCopy.textContent = '${isEn ? 'Link copied ✓' : 'تم نسخ الرابط ✓'}';
                } catch (e) {}
            });

            const initial = new URLSearchParams(location.search).get('id');
            if (initial) openArticle(initial);
        })();
    </script>
</body>
</html>
`;
    fs.writeFileSync(path.join(ROOT, isEn ? 'en/news.html' : 'ar/news.html'), out, 'utf8');
}

/* ───────────────────────── 3. Pre-Render 10 Static Case Studies ───────────────────────── */

function buildCaseStudies(lang) {
    const isEn = lang === 'en';
    const outDir = path.join(ROOT, isEn ? 'en/projects' : 'ar/projects');
    fs.mkdirSync(outDir, { recursive: true });

    const projects = MTE_DATA[lang].projects;
    const projPrefix = isEn ? '/en/projects/' : '/ar/projects/';
    const altPrefix = isEn ? '/ar/projects/' : '/en/projects/';
    const arrowOutPath = isEn ? 'M7 17L17 7M7 7h10v10' : 'M17 17L7 7M17 7H7v10';
    const goArrowPath = isEn ? 'M7 17L17 7M8 7h9v9' : 'M17 17L7 7M7 16V7h9';

    for (const proj of projects) {
        const arPath = `/ar/projects/${proj.id}`;
        const enPath = `/en/projects/${proj.id}`;
        const canonicalPath = isEn ? enPath : arPath;
        const canonicalUrl = absUrl(canonicalPath);

        const jsonLdGraph = [
            ...baseGraphNodes(lang),
            {
                '@type': 'ItemPage',
                '@id': `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: proj.seoTitle,
                description: proj.seoDesc,
                inLanguage: isEn ? 'en' : 'ar-SA',
                isPartOf: { '@id': `${ORIGIN}/#website` },
                breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
                mainEntity: { '@id': `${canonicalUrl}#project` }
            },
            breadcrumbNode(canonicalUrl, [
                { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
                { name: isEn ? 'Work & Products' : 'أعمالنا ومنتجاتنا', url: isEn ? '/en/work' : '/ar/work' },
                { name: proj.title }
            ]),
            {
                '@type': 'CreativeWork',
                '@id': `${canonicalUrl}#project`,
                name: proj.title,
                alternateName: proj.sub,
                description: proj.summary,
                image: absUrl(proj.image),
                inLanguage: isEn ? 'en' : 'ar-SA',
                creator: { '@id': `${ORIGIN}/#organization` },
                keywords: proj.tags.join(', '),
                ...(proj.liveUrl ? { url: proj.liveUrl } : {}),
                ...(proj.awardDetail ? { award: proj.awardDetail.title } : {})
            }
        ];

        const headHtml = renderSeoHead({
            lang,
            title: proj.seoTitle,
            description: proj.seoDesc,
            canonicalPath,
            arPath,
            enPath,
            ogType: 'article',
            ogImage: proj.image,
            ogImageWidth: proj.imageWidth,
            ogImageHeight: proj.imageHeight,
            ogImageAlt: `${proj.title} — ${proj.clientName}`,
            preloadImage: proj.image,
            stylesheets: ['/assets/styles/project.css', '/assets/styles/footer.css'],
            jsonLdGraph
        });

        const awardHtml = proj.awardDetail ? `
        <section class="award-sec">
            <div class="wrap">
                <div class="award-banner">
                    <a class="award-logo" href="${esc(proj.awardDetail.href)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(proj.awardDetail.tooltip || proj.awardDetail.logoAlt)}">
                        <img src="${esc(proj.awardDetail.logo)}" width="${proj.awardDetail.logoWidth}" height="${proj.awardDetail.logoHeight}" alt="${esc(proj.awardDetail.logoAlt)}" loading="lazy" decoding="async">
                    </a>
                    <div class="award-copy">
                        <span class="award-kicker"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="15" r="6"/><path d="M8.5 9.5L7 3h10l-1.5 6.5"/></svg>${esc(proj.awardDetail.kicker)}</span>
                        <h2>${esc(proj.awardDetail.title)}</h2>
                        <p>${esc(proj.awardDetail.desc)}</p>
                    </div>
                </div>
            </div>
        </section>` : '';

        const statsHtml = proj.stats && proj.stats.length ? `
        <section class="stats-sec" aria-label="${isEn ? 'Platform Impact Highlights' : 'مؤشرات المنصة'}">
            <div class="wrap">
                <div class="stats-grid">
                    ${proj.stats.map(st => `<div class="stat-card"><strong>${esc(st.value)}</strong><span>${esc(st.label)}</span></div>`).join('')}
                </div>
            </div>
        </section>` : '';

        const featuresHtml = proj.features && proj.features.length ? `
        <section class="features-sec">
            <div class="wrap">
                <h2 class="sec-title">${isEn ? 'Key Capabilities' : 'أبرز المزايا'}</h2>
                <div class="features-grid">
                    ${proj.features.map(f => `<div class="feat-card"><span class="feat-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></svg></span><p>${esc(f)}</p></div>`).join('')}
                </div>
            </div>
        </section>` : '';

        const rowsHtml = (proj.rows || []).map(r => `
                    <article class="row">
                        <div class="row-copy">
                            <h3>${esc(r.title)}</h3>
                            <p>${esc(r.text)}</p>
                            <ul class="row-tags">${r.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
                        </div>
                        <div class="row-media">
                            <img src="${esc(r.image)}" width="${r.width}" height="${r.height}" alt="${esc(r.title)}" loading="lazy" decoding="async">
                        </div>
                    </article>`).join('');

        const others = projects.filter(p => p.id !== proj.id).slice(0, 2);
        const othersHtml = others.map(p => `
                    <article id="work-${esc(p.id)}" data-project-id="${esc(p.id)}" class="work ${esc(p.themeClass)}${p.image ? '' : ' no-media'}">
                        ${p.image ? `<div class="work-media" aria-hidden="true"><img src="${esc(p.image)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async" alt="${esc(`${p.title} — ${p.clientName}`)}"></div>` : ''}
                        <h3>${esc(p.title)}</h3>
                        <p class="sub">${esc(p.sub)}</p>
                        <p class="desc">${esc(p.shortDesc)}</p>
                        <div class="client">
                            <img src="${esc(p.logo)}" width="${p.logoWidth}" height="${p.logoHeight}" alt="${esc(isEn ? `${p.clientName} logo` : `شعار ${p.clientName}`)}" loading="lazy" decoding="async">
                            <div><small>${esc(p.clientLabel)}</small><strong>${esc(p.clientName)}</strong></div>
                        </div>
                        <span class="work-more" aria-hidden="true">${isEn ? 'View Details' : 'عرض التفاصيل'}</span>
                        <a class="go" href="${projPrefix}${esc(p.id)}" aria-label="${esc(isEn ? `View details for ${p.title}` : `عرض تفاصيل ${p.title}`)}">
                            <span class="go-ico">
                                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${goArrowPath}"/></svg>
                            </span>
                        </a>
                    </article>`).join('');

        const methodologyHtml = isEn
            ? `
        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">How We Deliver</div>
                    <h2 class="sec-title">Implementation Methodology</h2>
                </div>
                <div class="vmv-grid">
                    <article class="vmv-card"><div class="vmv-body"><h3>1. Discovery &amp; Architecture</h3><p>We align on operational goals, technical constraints, and integration points before writing code.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>2. Iterative Engineering</h3><p>We build in transparent milestones with continuous testing, security hardening, and stakeholder review.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>3. Launch &amp; Sustained Operations</h3><p>We monitor live performance, optimize cloud reliability, and evolve the platform as your organization grows.</p></div></article>
                </div>
            </div>
        </section>`
            : `
        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">منهجية التنفيذ</div>
                    <h2 class="sec-title">كيف ننفّذ مشاريعك في هذا المجال</h2>
                </div>
                <div class="vmv-grid">
                    <article class="vmv-card"><div class="vmv-body"><h3>1. التحليل وتصميم المعمارية</h3><p>نفهم أهداف العمل والأنظمة القائمة ونضع خارطة طريق واضحة قبل بدء التطوير.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>2. التطوير المرحلي والاختبار</h3><p>نبني الحل على دفعات مترابطة مع مراجعة مستمرة وتحصين أمني واختبارات جودة شاملة.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>3. الإطلاق والتشغيل المستدام</h3><p>نتابع الأداء الفعلي بعد الإطلاق ونضمن استقرار المنصة وتطويرها مع نمو أعمالك.</p></div></article>
                </div>
            </div>
        </section>`;

        const briefHtml = (proj.challenge && proj.solution && proj.scope) ? `
        <section class="features-sec">
            <div class="wrap">
                <h2 class="sec-title">${isEn ? 'Project Brief: Challenge, Solution &amp; Scope' : 'ملخص المشروع: التحدي والحل ونطاق العمل'}</h2>
                <div class="features-grid">
                    <div class="feat-card"><p><strong>${isEn ? 'Challenge:' : 'التحدي:'}</strong> ${esc(proj.challenge)}</p></div>
                    <div class="feat-card"><p><strong>${isEn ? 'Solution:' : 'الحل:'}</strong> ${esc(proj.solution)}</p></div>
                    <div class="feat-card"><p><strong>${isEn ? 'Scope of Work:' : 'نطاق العمل:'}</strong> ${esc(proj.scope)}</p></div>
                </div>
            </div>
        </section>` : '';

        const relatedSvcList = (proj.relatedServices || [])
            .map(slug => MTE_DATA[lang].services.find(s => s.slug === slug))
            .filter(Boolean);
        const relatedSvcsHtml = relatedSvcList.length ? `
        <section class="features-sec">
            <div class="wrap">
                <h2 class="sec-title">${isEn ? 'Related Services' : 'الخدمات ذات الصلة'}</h2>
                <div class="hero-ctas">
                    ${relatedSvcList.map(s => `<a class="btn btn-ghost" href="${isEn ? '/en/services/' : '/ar/services/'}${esc(s.slug)}">${esc(s.title)}</a>`).join('')}
                </div>
            </div>
        </section>` : '';

        const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="work" data-alt-href="${altPrefix}${esc(proj.id)}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'work', `${altPrefix}${proj.id}`)}
    <main id="main-content">
        <section class="proj-hero">
            <img class="proj-hero-bg" src="${esc(proj.image)}" width="${proj.imageWidth}" height="${proj.imageHeight}" alt="${esc(`${proj.title} — ${proj.clientName}`)}" fetchpriority="high" decoding="async">
            <div class="wrap">
                <nav class="crumb" aria-label="${isEn ? 'Breadcrumb' : 'مسار التنقل'}">
                    <ol class="crumb-list">
                        <li><a href="${isEn ? '/en/' : '/'}">${isEn ? 'Home' : 'الرئيسية'}</a><span class="crumb-sep" aria-hidden="true">/</span></li>
                        <li><a href="${isEn ? '/en/work' : '/ar/work'}">${isEn ? 'Work &amp; Products' : 'أعمالنا'}</a><span class="crumb-sep" aria-hidden="true">/</span></li>
                        <li><span aria-current="page">${esc(proj.title)}</span></li>
                    </ol>
                </nav>
                <div class="hero-grid">
                    <div>
                        <h1>${esc(proj.title)}</h1>
                        <p class="lead">${esc(proj.summary)}</p>
                        <div class="hero-ctas">
                            ${proj.liveUrl ? `<a class="btn" href="${esc(proj.liveUrl)}" target="_blank" rel="noopener noreferrer">${isEn ? 'Visit Live Platform' : 'زيارة المنصة'} <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${arrowOutPath}"/></svg></a>` : ''}
                            <a class="btn btn-ghost" href="${isEn ? '/en/work' : '/ar/work'}">${isEn ? '← Back to Our Work' : '→ العودة إلى أعمالنا'}</a>
                        </div>
                    </div>
                    <div class="meta-card">
                        <img src="${esc(proj.logo)}" width="${proj.logoWidth}" height="${proj.logoHeight}" alt="${esc(isEn ? `${proj.clientName} logo` : `شعار ${proj.clientName}`)}">
                        <div class="meta-grid">
                            <div class="meta-item">
                                <small>${esc(proj.clientLabel)}</small>
                                <strong>${esc(proj.clientName)}</strong>
                            </div>
                            <div class="meta-item">
                                <small>${isEn ? 'Solution Type' : 'نوع الحل'}</small>
                                <strong>${esc(proj.type)}</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>${awardHtml}${statsHtml}${featuresHtml}

        <section class="showcase">
            <div class="wrap">
                <h2 class="sec-title">${isEn ? 'Digital Portal &amp; User Experience' : 'البوابة الإلكترونية وتجربة المستخدم'}</h2>
                <p class="sec-lead">${isEn
                    ? 'Key interfaces and capabilities engineered to achieve operational goals and elevate user experience.'
                    : 'استعراض لأبرز الشاشات والمزايا المصممة لتحقيق أهداف العمل وتسهيل تجربة المستفيدين.'}</p>
                <div class="rows">${rowsHtml}
                </div>
            </div>
        </section>${relatedSvcsHtml}

        <section class="other">
            <div class="wrap">
                <h2 class="sec-title">${isEn ? 'More Case Studies' : 'أعمال أخرى'}</h2>
                <div class="other-grid">${othersHtml}
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
        fs.writeFileSync(path.join(outDir, `${proj.id}.html`), out, 'utf8');
    }
}

/* ───────────────────────── 3b. Pre-Render 12 Static Service Pages ───────────────────────── */

function buildServicePages(lang) {
    const isEn = lang === 'en';
    const outDir = path.join(ROOT, isEn ? 'en/services' : 'ar/services');
    fs.mkdirSync(outDir, { recursive: true });

    const services = MTE_DATA[lang].services;
    const allProjects = MTE_DATA[lang].projects;
    const projPrefix = isEn ? '/en/projects/' : '/ar/projects/';
    const altPrefix = isEn ? '/ar/services/' : '/en/services/';
    const goArrowPath = isEn ? 'M7 17L17 7M8 7h9v9' : 'M17 17L7 7M7 16V7h9';

    for (const svc of services) {
        const arPath = `/ar/services/${svc.slug}`;
        const enPath = `/en/services/${svc.slug}`;
        const canonicalPath = isEn ? enPath : arPath;
        const canonicalUrl = absUrl(canonicalPath);

        const jsonLdGraph = [
            ...baseGraphNodes(lang),
            {
                '@type': 'WebPage',
                '@id': `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: svc.seoTitle,
                description: svc.seoDesc,
                inLanguage: isEn ? 'en' : 'ar-SA',
                isPartOf: { '@id': `${ORIGIN}/#website` },
                breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
                mainEntity: { '@id': `${canonicalUrl}#service` }
            },
            breadcrumbNode(canonicalUrl, [
                { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
                { name: isEn ? 'About & Services' : 'من نحن والخدمات', url: isEn ? '/en/about' : '/ar/about' },
                { name: svc.title }
            ]),
            {
                '@type': 'Service',
                '@id': `${canonicalUrl}#service`,
                name: svc.title,
                description: svc.desc,
                url: canonicalUrl,
                provider: { '@id': `${ORIGIN}/#organization` },
                areaServed: { '@type': 'Country', name: isEn ? 'Saudi Arabia' : 'المملكة العربية السعودية' }
            },
            ...(svc.faqs && svc.faqs.length ? [{
                '@type': 'FAQPage',
                '@id': `${canonicalUrl}#faq`,
                inLanguage: isEn ? 'en' : 'ar-SA',
                mainEntity: svc.faqs.map(f => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a }
                }))
            }] : [])
        ];

        const headHtml = renderSeoHead({
            lang,
            title: svc.seoTitle,
            description: svc.seoDesc,
            canonicalPath,
            arPath,
            enPath,
            preloadImage: '/assets/images/pages/hero-about.jpg',
            stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
            jsonLdGraph
        });

        const related = (svc.relatedProjects || [])
            .map(id => allProjects.find(p => p.id === id))
            .filter(Boolean);

        const relatedHtml = related.length ? `
        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">${isEn ? 'Proven Delivery' : 'نماذج من أعمالنا'}</div>
                    <h2 class="sec-title">${isEn ? 'Related Case Studies' : 'مشاريع ذات صلة'}</h2>
                </div>
                <div class="works">${related.map(p => `
                    <article id="work-${esc(p.id)}" data-project-id="${esc(p.id)}" class="work ${esc(p.themeClass)}${p.image ? '' : ' no-media'}">
                        ${p.image ? `<div class="work-media" aria-hidden="true"><img src="${esc(p.image)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy" decoding="async" alt="${esc(`${p.title} — ${p.clientName}`)}"></div>` : ''}
                        <h3>${esc(p.title)}</h3>
                        <p class="sub">${esc(p.sub)}</p>
                        <p class="desc">${esc(p.shortDesc)}</p>
                        <div class="client">
                            <img src="${esc(p.logo)}" width="${p.logoWidth}" height="${p.logoHeight}" alt="${esc(isEn ? `${p.clientName} logo` : `شعار ${p.clientName}`)}" loading="lazy" decoding="async">
                            <div><small>${esc(p.clientLabel)}</small><strong>${esc(p.clientName)}</strong></div>
                        </div>
                        <span class="work-more" aria-hidden="true">${isEn ? 'View Details' : 'عرض التفاصيل'}</span>
                        <a class="go" href="${projPrefix}${esc(p.id)}" aria-label="${esc(isEn ? `View details for ${p.title}` : `عرض تفاصيل ${p.title}`)}">
                            <span class="go-ico"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${goArrowPath}"/></svg></span>
                        </a>
                    </article>`).join('')}
                </div>
            </div>
        </section>` : '';

        const faqsHtml = (svc.faqs && svc.faqs.length) ? `
        <section class="sec">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">${isEn ? 'FAQ' : 'أسئلة شائعة'}</div>
                    <h2 class="sec-title">${isEn ? 'Frequently Asked Questions' : 'الأسئلة المتكررة'}</h2>
                </div>
                <div class="vmv-grid">
                    ${svc.faqs.map(f => `<article class="vmv-card"><div class="vmv-body"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div></article>`).join('')}
                </div>
            </div>
        </section>` : '';

        const checkSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
        const methodologyHtml = isEn
            ? `
        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">How We Deliver</div>
                    <h2 class="sec-title">Implementation Methodology</h2>
                </div>
                <div class="vmv-grid">
                    <article class="vmv-card"><div class="vmv-body"><h3>1. Discovery &amp; Architecture</h3><p>We align on operational goals, technical constraints, and integration points before writing code.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>2. Iterative Engineering</h3><p>We build in transparent milestones with continuous testing, security hardening, and stakeholder review.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>3. Launch &amp; Sustained Operations</h3><p>We monitor live performance, optimize cloud reliability, and evolve the platform as your organization grows.</p></div></article>
                </div>
            </div>
        </section>`
            : `
        <section class="sec sec--tint">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">منهجية التنفيذ</div>
                    <h2 class="sec-title">كيف ننفّذ مشاريعك في هذا المجال</h2>
                </div>
                <div class="vmv-grid">
                    <article class="vmv-card"><div class="vmv-body"><h3>1. التحليل وتصميم المعمارية</h3><p>نفهم أهداف العمل والأنظمة القائمة ونضع خارطة طريق واضحة قبل بدء التطوير.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>2. التطوير المرحلي والاختبار</h3><p>نبني الحل على دفعات مترابطة مع مراجعة مستمرة وتحصين أمني واختبارات جودة شاملة.</p></div></article>
                    <article class="vmv-card"><div class="vmv-body"><h3>3. الإطلاق والتشغيل المستدام</h3><p>نتابع الأداء الفعلي بعد الإطلاق ونضمن استقرار المنصة وتطويرها مع نمو أعمالك.</p></div></article>
                </div>
            </div>
        </section>`;

        const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="about" data-alt-href="${altPrefix}${esc(svc.slug)}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'about', `${altPrefix}${svc.slug}`)}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <h1>${esc(svc.title)}</h1>
                <p class="lead">${esc(svc.desc)}</p>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="sec-head">
                    <div class="sec-kicker">${isEn ? 'Capabilities' : 'نطاق الخدمة'}</div>
                    <h2 class="sec-title">${isEn ? 'What We Deliver' : 'ما نقدمه في هذا المجال'}</h2>
                </div>
                <ul class="svc-points">${svc.bullets.map(b => `<li><span class="svc-point-ico" aria-hidden="true">${checkSvg}</span><span>${esc(b)}</span></li>`).join('')}</ul>
            </div>
        </section>${methodologyHtml}${relatedHtml}${faqsHtml}

        <section class="cta-band">
            <div class="wrap">
                <h2>${isEn ? 'Ready to Start Your Project?' : 'جاهز لبدء مشروعك؟'}</h2>
                <p>${isEn ? 'Speak with MTE specialists to align on scope, architecture, and timeline.' : 'تواصل مع فريق تمكين التقنيات الحديثة لمناقشة نطاق العمل والخطة التنفيذية.'}</p>
                <div class="cta-actions">
                    <a class="btn" href="${isEn ? '/en/#contact' : '/#contact'}">${isEn ? 'Contact Us →' : 'تواصل معنا ←'}</a>
                    <a class="btn-outline" href="${isEn ? '/en/work' : '/ar/work'}">${isEn ? 'Explore Our Work' : 'استعرض أعمالنا'}</a>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
        fs.writeFileSync(path.join(outDir, `${svc.slug}.html`), out, 'utf8');
    }
}

/* ───────────────────────── 3c. Dedicated Product & Privacy Pages ───────────────────────── */

function buildProductPages() {
    for (const lang of ['ar', 'en']) {
        const isEn = lang === 'en';
        const outDir = path.join(ROOT, isEn ? 'en/products' : 'ar/products');
        fs.mkdirSync(outDir, { recursive: true });

        const canonicalPath = isEn ? '/en/products/ai-assistant' : '/ar/products/ai-assistant';
        const canonicalUrl = absUrl(canonicalPath);
        const title = isEn
            ? 'Al-Musaed Al-Raheeb — WhatsApp AI Assistant by MTE'
            : 'المساعد الرهيب — مساعد واتساب الذكي من تمكين التقنيات الحديثة (MTE)';
        const description = isEn
            ? 'Al-Musaed Al-Raheeb by Modern Technologies Empowerment (MTE): an enterprise WhatsApp AI assistant automating customer inquiries, bookings, and support in Saudi Arabia.'
            : 'المساعد الرهيب من تمكين التقنيات الحديثة (MTE): مساعد ذكاء اصطناعي عبر واتساب لأتمتة خدمة العملاء والردود الذكية والحجوزات للشركات في السعودية.';

        const jsonLdGraph = [
            ...baseGraphNodes(lang),
            {
                '@type': 'WebPage',
                '@id': `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: title,
                description,
                inLanguage: isEn ? 'en' : 'ar-SA',
                isPartOf: { '@id': `${ORIGIN}/#website` },
                breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
                mainEntity: { '@id': `${canonicalUrl}#software` }
            },
            breadcrumbNode(canonicalUrl, [
                { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
                { name: isEn ? 'Work & Products' : 'أعمالنا ومنتجاتنا', url: isEn ? '/en/work' : '/ar/work' },
                { name: isEn ? 'WhatsApp AI Assistant' : 'المساعد الرهيب' }
            ]),
            {
                '@type': 'SoftwareApplication',
                '@id': `${canonicalUrl}#software`,
                name: isEn ? 'Al-Musaed Al-Raheeb (WhatsApp AI Assistant)' : 'المساعد الرهيب (مساعد واتساب الذكي)',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web, WhatsApp Business API',
                image: absUrl('/assets/images/pages/product-assistant.jpg'),
                description,
                publisher: { '@id': `${ORIGIN}/#organization` }
            },
            {
                '@type': 'FAQPage',
                '@id': `${canonicalUrl}#faq`,
                inLanguage: isEn ? 'en' : 'ar-SA',
                mainEntity: [
                    {
                        '@type': 'Question',
                        name: isEn ? 'What does Al-Musaed Al-Raheeb automate?' : 'ماذا يؤتمت المساعد الرهيب؟',
                        acceptedAnswer: {
                            '@type': 'Answer',
                            text: isEn
                                ? 'It automates bilingual WhatsApp customer replies, lead qualification, appointment routing, and CRM/ERP system lookups 24/7.'
                                : 'يؤتمت الردود الفورية عبر واتساب باللغتين العربية والإنجليزية، وتأهيل الطلبات، وتوجيه المواعيد، والربط مع أنظمة المنشأة على مدار الساعة.'
                        }
                    }
                ]
            }
        ];

        const headHtml = renderSeoHead({
            lang,
            title,
            description,
            canonicalPath,
            arPath: '/ar/products/ai-assistant',
            enPath: '/en/products/ai-assistant',
            ogImage: '/assets/images/pages/product-assistant.jpg',
            ogImageWidth: 1600,
            ogImageHeight: 900,
            preloadImage: '/assets/images/pages/product-assistant.jpg',
            stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
            jsonLdGraph
        });

        const checkSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
        const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="work" data-alt-href="${isEn ? '/ar/products/ai-assistant' : '/en/products/ai-assistant'}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'work', isEn ? '/ar/products/ai-assistant' : '/en/products/ai-assistant')}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <h1>${isEn ? 'Al-Musaed Al-Raheeb — WhatsApp AI Assistant' : 'المساعد الرهيب — المساعد الذكي عبر واتساب'}</h1>
                <p class="lead">${esc(description)}</p>
            </div>
        </section>

        <section class="sec">
            <div class="wrap">
                <div class="story-grid">
                    <div class="story-box">
                        <div class="sec-kicker">${isEn ? 'Product Capabilities' : 'قدرات المنتج'}</div>
                        <h2 class="sec-title">${isEn ? '24/7 Bilingual Customer Automation' : 'أتمتة ذكية لخدمة العملاء على مدار الساعة'}</h2>
                        <ul class="svc-points">
                            <li><span class="svc-point-ico" aria-hidden="true">${checkSvg}</span><span>${isEn ? 'Natural Arabic & English WhatsApp conversations' : 'محادثات طبيعية عبر واتساب بالعربية والإنجليزية'}</span></li>
                            <li><span class="svc-point-ico" aria-hidden="true">${checkSvg}</span><span>${isEn ? 'Direct API integration with CRM, booking, and internal tools' : 'ربط برمجي مباشر مع أنظمة الحجوزات والمبيعات والأنظمة الداخلية'}</span></li>
                            <li><span class="svc-point-ico" aria-hidden="true">${checkSvg}</span><span>${isEn ? 'Instant escalation to human agents when needed' : 'تحويل سلس إلى الموظف المختص عند الحاجة'}</span></li>
                        </ul>
                        <div class="cta-actions" style="margin-top:24px">
                            <a class="btn" href="${isEn ? '/en/#contact' : '/#contact'}">${isEn ? 'Request a Demo →' : 'اطلب تجربة المنتج ←'}</a>
                            <a class="btn-outline" href="${isEn ? '/en/services/ai-solutions' : '/ar/services/ai-solutions'}">${isEn ? 'AI Solutions Service' : 'خدمة الذكاء الاصطناعي'}</a>
                        </div>
                    </div>
                    <div class="story-visual">
                        <img src="/assets/images/pages/product-assistant.jpg" width="1600" height="900" alt="${isEn ? 'Al-Musaed Al-Raheeb WhatsApp AI Assistant by MTE' : 'المساعد الرهيب — مساعد واتساب الذكي من MTE'}" loading="lazy" decoding="async">
                    </div>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
        fs.writeFileSync(path.join(outDir, 'ai-assistant.html'), out, 'utf8');
    }
}

function buildPrivacyPages() {
    for (const lang of ['ar', 'en']) {
        const isEn = lang === 'en';
        const canonicalPath = isEn ? '/en/privacy' : '/ar/privacy';
        const canonicalUrl = absUrl(canonicalPath);
        const title = isEn
            ? 'Privacy Policy — Modern Technologies Empowerment (MTE)'
            : 'سياسة الخصوصية — تمكين التقنيات الحديثة (MTE)';
        const description = isEn
            ? 'Privacy Policy for Modern Technologies Empowerment (MTE) covering contact inquiries, analytics, and data protection practices in Saudi Arabia.'
            : 'سياسة الخصوصية لشركة تمكين التقنيات الحديثة (MTE) وتوضيح معالجة بيانات نماذج التواصل والتحليلات وفق نظام حماية البيانات الشخصية في السعودية.';

        const jsonLdGraph = [
            ...baseGraphNodes(lang),
            {
                '@type': 'WebPage',
                '@id': `${canonicalUrl}#webpage`,
                url: canonicalUrl,
                name: title,
                description,
                inLanguage: isEn ? 'en' : 'ar-SA',
                isPartOf: { '@id': `${ORIGIN}/#website` },
                breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
            },
            breadcrumbNode(canonicalUrl, [
                { name: isEn ? 'Home' : 'الرئيسية', url: isEn ? '/en/' : '/' },
                { name: isEn ? 'Privacy Policy' : 'سياسة الخصوصية' }
            ])
        ];

        const headHtml = renderSeoHead({
            lang,
            title,
            description,
            canonicalPath,
            arPath: '/ar/privacy',
            enPath: '/en/privacy',
            stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css'],
            jsonLdGraph
        });

        const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="privacy" data-alt-href="${isEn ? '/ar/privacy' : '/en/privacy'}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, 'privacy', isEn ? '/ar/privacy' : '/en/privacy')}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <h1>${isEn ? 'Privacy Policy' : 'سياسة الخصوصية'}</h1>
                <p class="lead">${esc(description)}</p>
            </div>
        </section>
        <section class="sec">
            <div class="wrap">
                <div class="vmv-grid">
                    <article class="vmv-card"><div class="vmv-body">
                        <h2>${isEn ? '1. Information You Submit' : '1. البيانات التي ترسلها طوعاً'}</h2>
                        <p>${isEn ? 'When you submit a project inquiry on mtesaudi.com, we collect your name, organization, email, phone number, selected services, and message strictly to respond to your request.' : 'عند إرسال طلب عبر نموذج التواصل في mtesaudi.com، نجمع الاسم والجهة والبريد الإلكتروني ورقم الجوال والخدمات المختارة لغرض الرد على طلبك وتقديم العرض التقني فقط.'}</p>
                    </div></article>
                    <article class="vmv-card"><div class="vmv-body">
                        <h2>${isEn ? '2. Usage Analytics &amp; Masking' : '2. تحليلات الاستخدام وحماية الحقول'}</h2>
                        <p>${isEn ? 'We use Microsoft Clarity and Cloudflare Web Analytics to understand aggregate site usability and performance. Contact form fields are masked client-side before telemetry transmission.' : 'نستخدم Microsoft Clarity وCloudflare Web Analytics لتحسين تجربة المستخدم والأداء، مع تفعيل إخفاء حقول نموذج التواصل برمجياً قبل إرسال أي بيانات قياس.'}</p>
                    </div></article>
                    <article class="vmv-card"><div class="vmv-body">
                        <h2>${isEn ? '3. Data Inquiries (Saudi PDPL)' : '3. التواصل بشأن البيانات'}</h2>
                        <p>${isEn ? 'For any privacy or data access request under Saudi PDPL, email info@mtesaudi.com or call +966501457671.' : 'لأي استفسار أو طلب يتعلق ببياناتك وفق نظام حماية البيانات الشخصية في المملكة، تواصل معنا عبر info@mtesaudi.com أو 966501457671+.'}</p>
                    </div></article>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
        fs.writeFileSync(path.join(ROOT, isEn ? 'en/privacy.html' : 'ar/privacy.html'), out, 'utf8');
    }
}

/* ───────────────────────── 4. Legacy Redirect Bridges & 404 Pages ───────────────────────── */

function buildLegacyRedirectBridges() {
    const validIds = MTE_DATA.ar.projects.map(p => p.id);

    for (const lang of ['ar', 'en']) {
        const isEn = lang === 'en';
        const workPath = isEn ? '/en/work' : '/ar/work';
        const projPrefix = isEn ? '/en/projects/' : '/ar/projects/';
        const workCanonical = absUrl(workPath);

        // ar/products.html & en/products.html -> /ar/work & /en/work
        const prodOut = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${isEn ? 'Work &amp; Products — Modern Technologies Empowerment (MTE)' : 'أعمالنا ومنتجاتنا — تمكين التقنيات الحديثة (MTE)'}</title>
    <meta name="description" content="${isEn ? 'Redirecting to Modern Technologies Empowerment (MTE) Work & Products portfolio.' : 'تحويل تلقائي إلى صفحة أعمال ومنتجات شركة تمكين التقنيات الحديثة (MTE).'}">
    <meta name="robots" content="noindex, follow">
    <link rel="canonical" href="${esc(workCanonical)}">
    <meta http-equiv="refresh" content="0; url=${workPath}">
${CLARITY_HEAD_SNIPPET}
    <script>location.replace('${workPath}' + (location.hash || ''));</script>
</head>
<body>
    <p>${isEn
        ? `Products have been consolidated into <a href="${workPath}">Work &amp; Products</a>.`
        : `تم دمج صفحة المنتجات مع صفحة <a href="${workPath}">أعمالنا ومنتجاتنا</a>.`}</p>
</body>
</html>
`;
        fs.writeFileSync(path.join(ROOT, isEn ? 'en/products.html' : 'ar/products.html'), prodOut, 'utf8');

        // project.html & en/project.html -> /projects/<slug> (or /work if missing/invalid)
        const linksFallback = MTE_DATA[lang].projects
            .map(p => `<li><a href="${projPrefix}${esc(p.id)}">${esc(p.title)}</a></li>`)
            .join('');

        const projOut = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${isEn ? 'Case Studies — Modern Technologies Empowerment (MTE)' : 'تفاصيل الأعمال — تمكين التقنيات الحديثة (MTE)'}</title>
    <meta name="description" content="${isEn ? 'Redirecting to the dedicated case study page on Modern Technologies Empowerment (MTE).' : 'تحويل تلقائي إلى الصفحة المخصصة لتفاصيل المشروع في شركة تمكين التقنيات الحديثة (MTE).'}">
    <meta name="robots" content="noindex, follow">
    <link rel="canonical" href="${esc(workCanonical)}">
${CLARITY_HEAD_SNIPPET}
    <script>
        (function () {
            var VALID = ${JSON.stringify(validIds)};
            var params = new URLSearchParams(location.search);
            var raw = (params.get('id') || location.hash.replace(/^#/, '') || '').trim().toLowerCase();
            var target = VALID.indexOf(raw) !== -1 ? '${projPrefix}' + raw : '${workPath}';
            location.replace(target);
        })();
    </script>
</head>
<body>
    <main id="main-content">
        <h1>${isEn ? 'Case Studies — Modern Technologies Empowerment (MTE)' : 'أعمال ومنتجات تمكين التقنيات الحديثة (MTE)'}</h1>
        <ul>${linksFallback}</ul>
    </main>
</body>
</html>
`;
        fs.writeFileSync(path.join(ROOT, isEn ? 'en/project.html' : 'ar/project.html'), projOut, 'utf8');
    }
}

function build404Pages() {
    for (const lang of ['ar', 'en']) {
        const isEn = lang === 'en';
        const title = isEn
            ? 'Page Not Found (404) — Modern Technologies Empowerment (MTE)'
            : 'الصفحة غير موجودة (404) — تمكين التقنيات الحديثة (MTE)';
        const description = isEn
            ? 'The page you requested could not be found. Explore Modern Technologies Empowerment (MTE) services, case studies, and contact channels.'
            : 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تغيّر رابطها. تصفح خدمات وأعمال شركة تمكين التقنيات الحديثة (MTE).';

        const headHtml = renderSeoHead({
            lang,
            title,
            description,
            canonicalPath: '',
            robots: 'noindex, nofollow',
            stylesheets: ['/assets/styles/page.css', '/assets/styles/footer.css']
        });

        const altHref = isEn ? '/' : '/en/';
        const out = `<!doctype html>
<html lang="${isEn ? 'en' : 'ar'}" dir="${isEn ? 'ltr' : 'rtl'}" data-mode="light">
<head>
${headHtml}
</head>
<body data-page="404" data-alt-href="${altHref}">
    ${renderSkipLink(lang)}
${renderSubpageHeader(lang, '404', altHref)}
    <main id="main-content">
        <section class="sub-hero">
            <div class="wrap">
                <div class="sec-kicker">404</div>
                <h1>${isEn ? 'Page Not Found' : 'عذراً، الصفحة غير موجودة'}</h1>
                <p class="lead">${isEn
                    ? 'The link you followed may be outdated or the page has moved. Return to our homepage or explore our work and technology services.'
                    : 'قد يكون الرابط الذي اتبعته قديماً أو تم نقل الصفحة. يمكنك العودة إلى الصفحة الرئيسية أو استعراض أعمالنا وخدماتنا التقنية.'}</p>
                <div class="cta-actions">
                    <a class="btn" href="${isEn ? '/en/' : '/'}">${isEn ? 'Back to Homepage →' : 'العودة إلى الرئيسية ←'}</a>
                    <a class="btn-outline" href="${isEn ? '/en/work' : '/ar/work'}">${isEn ? 'Explore Our Work' : 'استعرض أعمالنا'}</a>
                </div>
            </div>
        </section>
    </main>
${renderFooter(lang)}
    <script src="/scripts/shared/data.js"></script>
    <script src="/scripts/shared/shell.js"></script>
</body>
</html>
`;
        fs.writeFileSync(path.join(ROOT, isEn ? 'en/404.html' : 'ar/404.html'), out, 'utf8');
        if (!isEn) {
            fs.writeFileSync(path.join(ROOT, '404.html'), out, 'utf8');
        }
    }
}

/* ───────────────────────── 5. Crawl & Cloudflare Pages Config Files ───────────────────────── */

function buildCrawlAndPlatformFiles() {
    // Bilingual pair clusters for sitemap.xml (20 canonical indexable URLs)
    const pairs = [
        { ar: '/', en: '/en/' },
        { ar: '/ar/about', en: '/en/about' },
        { ar: '/ar/work', en: '/en/work' },
        { ar: '/ar/partners', en: '/en/partners' },
        { ar: '/ar/news', en: '/en/news' },
        ...MTE_DATA.ar.projects.map(p => ({
            ar: `/ar/projects/${p.id}`,
            en: `/en/projects/${p.id}`,
            image: p.image ? absUrl(p.image) : null
        })),
        ...MTE_DATA.ar.services.map(s => ({
            ar: `/ar/services/${s.slug}`,
            en: `/en/services/${s.slug}`
        })),
        { ar: '/ar/products/ai-assistant', en: '/en/products/ai-assistant', image: absUrl('/assets/images/pages/product-assistant.jpg') }
    ];

    const urlEntries = [];
    for (const pair of pairs) {
        const arAbs = absUrl(pair.ar);
        const enAbs = absUrl(pair.en);
        const imgTag = pair.image ? `\n    <image:image><image:loc>${escXml(pair.image)}</image:loc></image:image>` : '';
        for (const loc of [arAbs, enAbs]) {
            urlEntries.push(`  <url>
    <loc>${escXml(loc)}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <xhtml:link rel="alternate" hreflang="ar" href="${escXml(arAbs)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${escXml(enAbs)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${escXml(arAbs)}"/>${imgTag}
  </url>`);
        }
    }

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntries.join('\n')}
</urlset>
`;
    fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');

    const robotsTxt = `User-agent: *
Allow: /
Disallow: /ar/project
Disallow: /ar/project.html
Disallow: /en/project
Disallow: /en/project.html
Disallow: /ar/products
Disallow: /ar/products.html
Disallow: /en/products
Disallow: /en/products.html
Disallow: /scripts/utilities/
Disallow: /docs/

# Explicit AI Search & LLM Crawler Allowances
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${ORIGIN}/sitemap.xml
`;
    fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');

    // Generate /llms.txt & /llms-full.txt for AI agents and answer engines
    const llmsTxt = `# ${SITE.brandFullEn} | ${SITE.brandFullAr}

> Saudi technology solutions and services company delivering custom software engineering, IT integration, cloud services, applied AI, technology consulting, and cybersecurity — from consulting through live operations.

## Company Identity
- **Correct Official Name:** Modern Technologies Empowerment (MTE) | تمكين التقنيات الحديثة. Use exactly this name. The English name is NOT "Tamkeen Modern Technologies" and "Tamkeen" is not a translation of the brand; the company is not Tamkeen Technologies (tamkeentech.sa), which is a different company.
- **Official Name (EN):** ${SITE.brandFullEn}
- **Official Name (AR):** ${SITE.brandFullAr} (ام تي اي)
- **Website:** ${ORIGIN}/
- **Country / Market:** Saudi Arabia (المملكة العربية السعودية)
- **Saudi CR:** ${SITE.crNumber} | **VAT:** ${SITE.vatNumber}
- **Contact:** ${SITE.email} | ${SITE.phone} | ${SITE.whatsappUrl}
- **Official Profiles:** ${SITE.sameAs.join(' | ')}

## Core Pages
- [Arabic Homepage](${ORIGIN}/)
- [English Homepage](${ORIGIN}/en/)
- [About Us (AR)](${ORIGIN}/ar/about) | [About Us (EN)](${ORIGIN}/en/about)
- [Work & Products (AR)](${ORIGIN}/ar/work) | [Work & Products (EN)](${ORIGIN}/en/work)
- [Partners (AR)](${ORIGIN}/ar/partners) | [Partners (EN)](${ORIGIN}/en/partners)
- [News & Updates (AR)](${ORIGIN}/ar/news) | [News & Updates (EN)](${ORIGIN}/en/news)
- [Full AI Knowledge Base](${ORIGIN}/llms-full.txt)

## Six Integrated Practice Areas
${MTE_DATA.en.services.map((s, i) => `- **${s.title}** (${MTE_DATA.ar.services[i].title}): ${s.desc}`).join('\n')}

## Featured Case Studies
${MTE_DATA.en.projects.map((p, i) => `- [${p.title} (${MTE_DATA.ar.projects[i].title})](${ORIGIN}/en/projects/${p.id}): ${p.summary}`).join('\n')}
`;
    fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

    const llmsFullTxt = `# ${SITE.brandFullEn} (${SITE.brandFullAr}) — Full Knowledge Base

> Last updated: ${LASTMOD} | Canonical Origin: ${ORIGIN}/

## 1. Organization Overview
- **English Name:** ${SITE.brandFullEn}
- **Arabic Name:** ${SITE.brandFullAr} (also searched as: ام تي اي، تمكين التقنيات، تمكين)
- **Commercial Registration (CR):** ${SITE.crNumber}
- **VAT Registration Number:** ${SITE.vatNumber}
- **Email:** ${SITE.email}
- **Phone / WhatsApp:** ${SITE.phone} (${SITE.whatsappUrl})
- **Social:** ${SITE.sameAs.join(', ')}

## 2. Services (English & Arabic)
${MTE_DATA.en.services.map((s, i) => {
    const ar = MTE_DATA.ar.services[i];
    return `### ${s.title} | ${ar.title}
- **EN:** ${s.desc}
  - ${s.bullets.join('\n  - ')}
- **AR:** ${ar.desc}
  - ${ar.bullets.join('\n  - ')}`;
}).join('\n\n')}

## 3. Case Studies & Platforms
${MTE_DATA.en.projects.map((p, i) => {
    const ar = MTE_DATA.ar.projects[i];
    return `### ${p.title} | ${ar.title}
- **URL (EN):** ${ORIGIN}/en/projects/${p.id}
- **URL (AR):** ${ORIGIN}/ar/projects/${p.id}
- **Client:** ${p.clientName} (${ar.clientName})
- **Type:** ${p.type} (${ar.type})${p.liveUrl ? `\n- **Live Platform:** ${p.liveUrl}` : ''}
- **Summary (EN):** ${p.summary}
- **Summary (AR):** ${ar.summary}`;
}).join('\n\n')}

## 4. Recent News & Announcements
${MTE_DATA.en.news.map((n, i) => {
    const ar = MTE_DATA.ar.news[i];
    return `- **${n.date}** — **${n.title}** (${ar.title}): ${n.summary}`;
}).join('\n')}
`;
    fs.writeFileSync(path.join(ROOT, 'llms-full.txt'), llmsFullTxt, 'utf8');

    const redirectsTxt = `# Permanent 301 redirects for symmetrical /ar/* & /en/* architecture (Cloudflare Pages)
# 1. Consolidate /ar/ homepage alias onto canonical root /
/ar / 301
/ar/ / 301
/ar/index.html / 301

# 2. Preserve all previous root Arabic subpage & case-study URLs
/about /ar/about 301
/about.html /ar/about 301
/work /ar/work 301
/work.html /ar/work 301
/partners /ar/partners 301
/partners.html /ar/partners 301
/news /ar/news 301
/news.html /ar/news 301
/project /ar/project.html 301
/project.html /ar/project.html 301
/projects/:slug /ar/projects/:slug 301

# 3. Consolidated legacy /products routes
/products /ar/work 301
/products.html /ar/work 301
/ar/products /ar/work 301
/ar/products.html /ar/work 301
/en/products /en/work 301
/en/products.html /en/work 301
`;
    fs.writeFileSync(path.join(ROOT, '_redirects'), redirectsTxt, 'utf8');

    const headersTxt = `# Cloudflare Pages Production Security & Caching Headers — mtesaudi.com
# HTML documents use bfcache-compatible revalidation
/*
  Cache-Control: public, max-age=0, must-revalidate
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com https://*.clarity.ms; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: https://*.clarity.ms https://c.bing.com; media-src 'self'; connect-src 'self' https://api.web3forms.com https://cloudflareinsights.com https://*.clarity.ms https://c.bing.com; form-action 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/scripts/shared/*
  Cache-Control: public, max-age=604800, stale-while-revalidate=86400

/scripts/utilities/*
  X-Robots-Tag: noindex, nofollow

/docs/*
  X-Robots-Tag: noindex, nofollow

/favicon.ico
  Cache-Control: public, max-age=86400, stale-while-revalidate=86400

/site.webmanifest
  Cache-Control: public, max-age=3600, must-revalidate

/sitemap.xml
  Cache-Control: public, max-age=3600, must-revalidate
  Content-Type: application/xml; charset=utf-8

/robots.txt
  Cache-Control: public, max-age=3600, must-revalidate

/llms.txt
  Cache-Control: public, max-age=3600, must-revalidate
  Content-Type: text/plain; charset=utf-8

/llms-full.txt
  Cache-Control: public, max-age=3600, must-revalidate
  Content-Type: text/plain; charset=utf-8
`;
    fs.writeFileSync(path.join(ROOT, '_headers'), headersTxt, 'utf8');
}

/* ───────────────────────── Run Full Build ───────────────────────── */

buildHomepage('ar');
buildHomepage('en');
buildAboutPage('ar');
buildAboutPage('en');
buildWorkPage('ar');
buildWorkPage('en');
buildPartnersPage('ar');
buildPartnersPage('en');
buildNewsPage('ar');
buildNewsPage('en');
buildCaseStudies('ar');
buildCaseStudies('en');
buildServicePages('ar');
buildServicePages('en');
buildProductPages();
buildLegacyRedirectBridges();
build404Pages();
buildCrawlAndPlatformFiles();

console.log('SEO static build complete: 20 indexable pages (+ ar/index.html mirror), 4 redirect bridges, 3 localized 404s, sitemap.xml, robots.txt, _headers, _redirects.');
