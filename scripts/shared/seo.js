/* Unified Runtime SEO & Language-Query Synchronizer for Interactive States (e.g. News Reader Modal)
   Consolidates QimamAlUlum's SiteSeo upsertMeta + useSeo rollback pattern without client race conditions. */
(function () {
    if (typeof document === 'undefined') return;

    const ORIGIN = (window.MTE_DATA && window.MTE_DATA.site && window.MTE_DATA.site.origin) || 'https://mtesaudi.com';
    const isEn = document.documentElement.lang === 'en';
    const BRAND = isEn
        ? 'Modern Technologies Empowerment (MTE)'
        : 'تمكين التقنيات الحديثة (MTE)';

    let activeUndo = null;

    function trimDesc(text) {
        if (!text) return '';
        const clean = String(text).replace(/\s+/g, ' ').trim();
        return clean.length > 160 ? clean.slice(0, 157).trimEnd() + '…' : clean;
    }

    function toAbsoluteUrl(pathOrUrl) {
        if (!pathOrUrl) return '';
        if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
        return ORIGIN + (pathOrUrl.startsWith('/') ? pathOrUrl : '/' + pathOrUrl);
    }

    function setMetaWithUndo(attr, key, value) {
        if (!value) return function () {};
        let el = document.head.querySelector(`meta[${attr}="${key}"]`);
        const existed = Boolean(el);
        const prev = el ? el.getAttribute('content') : null;
        if (!el) {
            el = document.createElement('meta');
            el.setAttribute(attr, key);
            document.head.appendChild(el);
        }
        el.setAttribute('content', value);
        return function () {
            if (!existed) el.remove();
            else if (prev !== null) el.setAttribute('content', prev);
        };
    }

    function syncLangSwitchQuery(queryStr) {
        const cleanQ = queryStr && queryStr.startsWith('?') ? queryStr : (queryStr ? '?' + queryStr : '');
        const restoreFns = [];
        document.querySelectorAll('a.lang-switch, #mobile-nav a[lang], a[data-base-href]').forEach(a => {
            const baseHref = a.dataset.baseHref || (a.getAttribute('href') || '').split('?')[0];
            a.dataset.baseHref = baseHref;
            const prevHref = a.getAttribute('href');
            a.setAttribute('href', baseHref + cleanQ);
            restoreFns.push(() => {
                if (prevHref !== null) a.setAttribute('href', baseHref);
            });
        });
        return function () {
            restoreFns.forEach(fn => fn());
        };
    }

    window.MTE_SEO = {
        origin: ORIGIN,
        pushState(opts) {
            if (!opts) return;
            if (activeUndo) {
                activeUndo();
                activeUndo = null;
            }
            const prevTitle = document.title;
            const fullTitle = opts.title
                ? (opts.title.includes('MTE') ? opts.title : `${opts.title} — ${BRAND}`)
                : prevTitle;
            const desc = trimDesc(opts.description);
            const absImage = toAbsoluteUrl(opts.image);
            const absUrl = opts.url ? toAbsoluteUrl(opts.url) : '';

            document.title = fullTitle;
            const undos = [
                () => { document.title = prevTitle; },
                setMetaWithUndo('name', 'description', desc),
                setMetaWithUndo('property', 'og:title', fullTitle),
                setMetaWithUndo('property', 'og:description', desc),
                setMetaWithUndo('property', 'og:image', absImage),
                setMetaWithUndo('property', 'og:url', absUrl),
                setMetaWithUndo('name', 'twitter:title', fullTitle),
                setMetaWithUndo('name', 'twitter:description', desc),
                setMetaWithUndo('name', 'twitter:image', absImage),
                syncLangSwitchQuery(opts.query || '')
            ];

            activeUndo = function () {
                for (let i = undos.length - 1; i >= 0; i--) undos[i]();
            };
        },
        popState() {
            if (activeUndo) {
                activeUndo();
                activeUndo = null;
            }
        },
        syncLangSwitchQuery
    };
})();

