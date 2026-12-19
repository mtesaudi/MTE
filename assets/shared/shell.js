/* Shared MTE Subpage Shell: Adaptive Glass Header, Mobile Drawer, Footer & Product Isometric Artwork */
(function () {
    const html = document.documentElement;
    const isEn = html.lang === 'en';
    const page = document.body.dataset.page || 'about';
    const base = isEn ? '../' : '';
    const altHref = isEn ? `../${page}.html` : `en/${page}.html`;

    const LOGO_PATHS = `
        <path class="a" d="M106 760H282C340 758 402 772 426 860C455 955 506 1089 506 1089L675 920Q760 840 862 838H968L802 1400H639L750 1040L440 1361L319 1014L207 1400H45L218 820Q196 785 106 760Z"/>
        <path class="a" d="M671 846C700 730 770 625 890 625H1385C1420 627 1515 618 1590 531C1575 630 1505 768 1340 770H1213L1088 1196C1060 1300 990 1395 864 1401L1055 771H840C770 771 708 796 671 846Z"/>
        <path class="a" d="M1553 757H1887C1820 905 1690 903 1675 902H1440Q1400 902 1394 935L1374 1005L1727 1007C1650 1155 1525 1149 1515 1149L1330 1148L1295 1257H1740C1660 1400 1555 1400 1545 1400H1022Q1045 1380 1083 1352C1125 1320 1170 1130 1183 1105C1200 1050 1230 850 1365 837Q1510 825 1553 757Z"/>
        <path class="b" d="M218 820C270 840 312 990 319 1014L207 1400H45Z"/>
        <path class="b" d="M750 1040Q830 955 928 975L802 1400H639Z"/>
        <path class="b" d="M1727 1007C1650 1155 1525 1149 1515 1149L1330 1148L1295 1257H1740C1660 1400 1555 1400 1545 1400H1022Q1045 1380 1083 1352Q1110 1332 1140 1244C1215 1090 1320 1062 1465 1070Q1620 1082 1720 1007Z"/>`;

    const NAV = isEn ? [
        { id: 'about', label: 'About', href: 'about.html' },
        { id: 'work', label: 'Work', href: 'work.html' },
        { id: 'products', label: 'Products', href: 'products.html' },
        { id: 'partners', label: 'Partners', href: 'partners.html' },
        { id: 'news', label: 'News', href: 'news.html' }
    ] : [
        { id: 'about', label: 'من نحن', href: 'about.html' },
        { id: 'work', label: 'أعمالنا', href: 'work.html' },
        { id: 'products', label: 'منتجاتنا', href: 'products.html' },
        { id: 'partners', label: 'شركاؤنا', href: 'partners.html' },
        { id: 'news', label: 'أخبارنا', href: 'news.html' }
    ];
    const FOOTER_NAV = [
        ...NAV.slice(0, 3),
        { id: 'how', label: isEn ? 'Process' : 'كيف نعمل', href: 'index.html#how' },
        ...NAV.slice(3)
    ];

    const navLinksHtml = NAV.map(n => `<a href="${n.href}"${n.id === page ? ' class="active" aria-current="page"' : ''}>${n.label}</a>`).join('');

    const hdrSlot = document.getElementById('mte-header');
    if (hdrSlot) {
        hdrSlot.outerHTML = `
        <header id="site-header" class="scrolled">
            <div class="bar">
                <a class="brand-link" href="index.html" aria-label="${isEn ? 'Modern Technologies Empowerment' : 'تمكين التقنيات الحديثة'}">
                    <svg class="logo" viewBox="45 525 1845 880" aria-hidden="true">${LOGO_PATHS}</svg>
                </a>
                <nav aria-label="${isEn ? 'Main Navigation' : 'التنقل الرئيسي'}">${navLinksHtml}</nav>
                <div class="bar-actions">
                    <a class="lang-switch" href="${altHref}" lang="${isEn ? 'ar' : 'en'}" aria-label="${isEn ? 'النسخة العربية' : 'English Version'}">${isEn ? 'عربي' : 'EN'}</a>
                    <a class="btn" href="index.html#contact">${isEn ? 'Contact Us' : 'تواصل معنا'}</a>
                    <button id="nav-toggle" type="button" aria-label="${isEn ? 'Open menu' : 'فتح القائمة'}" aria-expanded="false" aria-controls="mobile-nav">
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
                    </button>
                </div>
            </div>
            <div class="mobile-nav" id="mobile-nav" hidden>
                ${navLinksHtml}
                <a href="${altHref}" lang="${isEn ? 'ar' : 'en'}">${isEn ? 'النسخة العربية (AR)' : 'English (EN)'}</a>
                <a class="mobile-cta" href="index.html#contact">${isEn ? 'Contact Us' : 'تواصل معنا'}</a>
            </div>
        </header>`;
    }

    const footSlot = document.getElementById('mte-footer');
    if (footSlot) {
        const services = isEn
            ? ['Custom Software', 'IT Solutions', 'Tech Consulting', 'Cloud Services', 'Artificial Intelligence', 'Cyber Security']
            : ['تطوير البرمجيات', 'حلول تقنية المعلومات', 'الاستشارات التقنية', 'الخدمات السحابية', 'الذكاء الاصطناعي', 'الأمن السيبراني'];
        const quickLinks = FOOTER_NAV.map(n => `<li><a href="${n.href}">${n.label}</a></li>`).join('');
        const footLogoPaths = LOGO_PATHS.replace(/class="a"/g, 'class="la"').replace(/class="b"/g, 'class="lb"');
        footSlot.outerHTML = `
        <footer class="site-foot">
            <div class="foot-wrap">
                <div class="foot-top">
                    <div class="foot-brand">
                        <svg class="foot-mark" viewBox="45 525 1845 880" role="img" aria-label="MTE">${footLogoPaths}</svg>
                        <p class="foot-name">${isEn ? 'Modern Technologies Empowerment' : 'تمكين التقنيات الحديثة'}</p>
                        <p class="foot-about">${isEn ? 'End-to-end technology solutions, from consulting to operations.' : 'حلول وخدمات تقنية، من الاستشارة حتى التشغيل.'}</p>
                        <ul class="foot-social" aria-label="${isEn ? 'Social Media' : 'حساباتنا'}">
                            <li><a href="https://x.com/MTESaudi" target="_blank" rel="noopener noreferrer" data-social="x" aria-label="${isEn ? 'X' : 'إكس'}" title="${isEn ? 'X' : 'إكس'}"><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/></svg></a></li>
                            <li><a href="https://www.linkedin.com/company/modern-technologies-empowerment/" target="_blank" rel="noopener noreferrer" data-social="linkedin" aria-label="${isEn ? 'LinkedIn' : 'لينكدإن'}" title="${isEn ? 'LinkedIn' : 'لينكدإن'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"/></svg></a></li>
                            <li><a href="https://www.instagram.com/mtesaudi/" target="_blank" rel="noopener noreferrer" data-social="instagram" aria-label="${isEn ? 'Instagram' : 'إنستغرام'}" title="${isEn ? 'Instagram' : 'إنستغرام'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"/></svg></a></li>
                            <li><a href="#" data-social="tiktok" aria-label="${isEn ? 'TikTok' : 'تيك توك'}" title="${isEn ? 'TikTok' : 'تيك توك'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/></svg></a></li>
                            <li><a href="https://wa.me/966501457671" target="_blank" rel="noopener noreferrer" data-social="whatsapp" aria-label="${isEn ? 'WhatsApp' : 'واتساب'}" title="${isEn ? 'WhatsApp' : 'واتساب'}"><svg viewBox="0 0 448 512" aria-hidden="true"><path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/></svg></a></li>
                        </ul>
                        <a class="foot-email" href="mailto:info@mtesaudi.com" dir="ltr">info@mtesaudi.com</a>
                    </div>
                    <div class="foot-col" role="navigation" aria-label="${isEn ? 'Quick Links' : 'روابط سريعة'}">
                        <h2>${isEn ? 'Quick Links' : 'روابط سريعة'}</h2>
                        <ul>${quickLinks}</ul>
                    </div>
                    <div class="foot-col" role="navigation" aria-label="${isEn ? 'Services' : 'خدماتنا'}">
                        <h2>${isEn ? 'Services' : 'خدماتنا'}</h2>
                        <ul>${services.map(s => `<li><a href="index.html#contact">${s}</a></li>`).join('')}</ul>
                    </div>
                    <div class="foot-col foot-cta">
                        <h2>${isEn ? 'Start Your Project' : 'لنبدأ مشروعك'}</h2>
                        <p>${isEn ? 'Tell us what you need and our team will reach out.' : 'أخبرنا بما تحتاجه، وسيتواصل معك فريقنا.'}</p>
                        <a class="foot-btn" href="index.html#contact">${isEn ? 'Contact Us' : 'تواصل معنا'}</a>
                    </div>
                </div>
                <div class="foot-strip">
                    <div class="foot-badges">
                        <figure class="foot-badge"><img src="${base}assets/footer/vision-2030.svg" alt="${isEn ? 'Saudi Vision 2030' : 'رؤية السعودية 2030'}" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()"><figcaption>${isEn ? 'Saudi Vision 2030' : 'رؤية السعودية 2030'}</figcaption></figure>
                        <figure class="foot-badge"><img src="${base}assets/footer/year-of-ai.svg" alt="${isEn ? 'Year of AI 2026' : 'عام الذكاء الاصطناعي 2026'}" onload="this.parentNode.classList.add('has-logo')" onerror="this.remove()"><figcaption>${isEn ? 'Year of AI 2026' : 'عام الذكاء الاصطناعي 2026'}</figcaption></figure>
                    </div>
                    <div class="foot-creds" aria-label="${isEn ? 'Registrations & Verification' : 'التراخيص والتوثيق'}">
                        <div class="foot-cred"><span class="foot-cred-ico"><img src="${base}assets/footer/commercial-register.png" alt="${isEn ? 'Commercial Registration' : 'السجل التجاري'}" loading="lazy" decoding="async"></span><div class="foot-cred-txt"><small>${isEn ? 'Commercial Registration' : 'السجل التجاري'}</small><strong>7053292673</strong></div></div>
                        <div class="foot-cred"><span class="foot-cred-ico"><img src="${base}assets/footer/tax.png" alt="${isEn ? 'Tax Number (VAT)' : 'الرقم الضريبي'}" loading="lazy" decoding="async"></span><div class="foot-cred-txt"><small>${isEn ? 'Tax Number (VAT)' : 'الرقم الضريبي'}</small><strong>314544268700003</strong></div></div>
                        <div class="foot-cred" hidden><span class="foot-cred-ico"><img src="${base}assets/footer/sbc-logo.webp" alt="${isEn ? 'Verified by Saudi Business Center' : 'موثّق من مركز الأعمال'}" loading="lazy" decoding="async"></span><div class="foot-cred-txt"><small>${isEn ? 'Saudi Business Center' : 'موثّق من مركز الأعمال'}</small><strong>0000000000</strong></div></div>
                    </div>
                </div>
                <div class="foot-bottom">${isEn
                    ? '<span>All rights reserved to Modern Technologies Empowerment (MTE) © 2026</span>'
                    : '<span dir="rtl">جميع الحقوق محفوظة لتمكين التقنيات الحديثة (<bdi dir="ltr">MTE</bdi>) © 2026</span>'}</div>
            </div>
        </footer>`;
    }

    document.querySelectorAll('.foot-social a[href="#"], .social-pill[href="#"]').forEach(a => a.addEventListener('click', e => e.preventDefault()));

    const hdr = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const darkSections = [...document.querySelectorAll('.sub-hero, .cta-band, .social-band, .site-foot')];
    const updateHdr = () => {
        if (!hdr) return;
        const probeY = hdr.getBoundingClientRect().top + hdr.offsetHeight / 2;
        const overDark = darkSections.some(s => {
            const r = s.getBoundingClientRect();
            return r.top <= probeY && r.bottom >= probeY;
        });
        hdr.classList.toggle('scrolled', overDark);
    };
    window.addEventListener('scroll', updateHdr, { passive: true });
    window.addEventListener('resize', updateHdr, { passive: true });
    updateHdr();

    if (navToggle && mobileNav) {
        const closeMenu = () => { mobileNav.hidden = true; navToggle.setAttribute('aria-expanded', 'false'); };
        navToggle.addEventListener('click', () => {
            const open = mobileNav.hidden;
            mobileNav.hidden = !open;
            navToggle.setAttribute('aria-expanded', String(open));
        });
        mobileNav.addEventListener('click', e => { if (e.target.closest('a')) closeMenu(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
        document.addEventListener('click', e => { if (!mobileNav.hidden && !hdr.contains(e.target)) closeMenu(); });
    }

    /* Isometric Product SVG Scenes (shared with products.html) */
    const C = .866, NS = 'http://www.w3.org/2000/svg';
    const el = (tag, a, p) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
    const pts = a => a.map(p => p.join(',')).join(' ');
    const pCube = (p, x, y, w, d, h, cols = ['var(--top)', 'var(--sideL)', 'var(--sideR)']) => {
        const g = el('g', {}, p), P = (a, b, z = 0) => [x + (a - b) * C, y + (a + b) / 2 - z], u = w / 2, v = d / 2;
        [[cols[1], [P(-u, v), P(u, v), P(u, v, h), P(-u, v, h)]], [cols[2], [P(u, v), P(u, -v), P(u, -v, h), P(u, v, h)]], [cols[0], [P(-u, -v, h), P(u, -v, h), P(u, v, h), P(-u, v, h)]]]
            .forEach(([fill, q]) => el('polygon', { fill, stroke: 'var(--line)', 'stroke-width': 1, points: pts(q) }, g));
        return g;
    };
    const navy = ['#2c49bc', '#1c3282', '#12215c'];
    const cyanC = ['#67e8f9', '#22d3ee', '#0b7fae'];
    window.MTE_PROD_ART = {
        fleet(s) {
            pCube(s, 160, 142, 168, 118, 12);
            el('path', { d: 'M86 128 L138 98 L184 124 L234 94', fill: 'none', stroke: '#22d3ee', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '7 6' }, s);
            pCube(s, 128, 118, 42, 24, 18, navy);
            pCube(s, 146, 108, 18, 22, 22, cyanC);
            pCube(s, 206, 100, 32, 20, 14, navy);
            const pin = el('g', { transform: 'translate(234 72)' }, s);
            el('circle', { r: 16, fill: 'rgb(34 211 238/.22)' }, pin);
            el('path', { d: 'M0-14a10 10 0 0 1 10 10c0 7-10 16-10 16S-10 3-10-4a10 10 0 0 1 10-10z', fill: '#22d3ee' }, pin);
            el('circle', { cy: -4, r: 3.8, fill: '#06122e' }, pin);
        },
        umrah(s) {
            pCube(s, 160, 148, 170, 120, 12);
            el('path', { d: 'M98 118 L160 112 L224 118 M160 80 L160 144', fill: 'none', stroke: '#22d3ee', 'stroke-width': 2.5, opacity: .75 }, s);
            pCube(s, 96, 122, 34, 34, 14, cyanC);
            pCube(s, 224, 122, 34, 34, 14, cyanC);
            pCube(s, 160, 124, 52, 52, 54, ['#1b285c', '#101a42', '#0a112e']);
            const band = el('g', {}, s), P = (a, b, z) => [160 + (a - b) * C, 124 + (a + b) / 2 - z];
            el('polygon', { fill: '#22d3ee', points: pts([P(-26, 26, 36), P(26, 26, 36), P(26, 26, 43), P(-26, 26, 43)]) }, band);
            el('polygon', { fill: '#0b7fae', points: pts([P(26, 26, 36), P(26, -26, 36), P(26, -26, 43), P(26, 26, 43)]) }, band);
            el('circle', { cx: 160, cy: 50, r: 6, fill: '#22d3ee' }, s);
        },
        assistant(s) {
            pCube(s, 160, 146, 152, 108, 12);
            const scr = el('g', { transform: 'translate(148 122) skewY(-14)' }, s);
            el('rect', { x: -46, y: -74, width: 92, height: 74, rx: 10, fill: '#1c3282' }, scr);
            el('rect', { x: -39, y: -67, width: 78, height: 60, rx: 6, fill: '#0d1846' }, scr);
            el('rect', { x: -28, y: -54, width: 46, height: 12, rx: 6, fill: '#22d3ee' }, scr);
            el('rect', { x: -12, y: -36, width: 42, height: 12, rx: 6, fill: '#2f4dbb' }, scr);
            el('rect', { x: -28, y: -18, width: 32, height: 8, rx: 4, fill: '#67e8f9', opacity: .85 }, scr);
            const b = el('g', { transform: 'translate(220 74)' }, s);
            el('circle', { r: 24, fill: '#22d3ee' }, b);
            el('path', { d: 'M0-11l3 8 8 3-8 3-3 8-3-8-8-3 8-3z', fill: '#06122e' }, b);
        },
        qudurat(s) {
            pCube(s, 160, 148, 166, 114, 12);
            pCube(s, 112, 130, 26, 26, 24, navy);
            pCube(s, 146, 122, 26, 26, 42, navy);
            pCube(s, 180, 114, 26, 26, 62, cyanC);
            pCube(s, 214, 106, 26, 26, 80, cyanC);
            el('path', { d: 'M98 104 L144 82 L180 62 L218 36', fill: 'none', stroke: '#22d3ee', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, s);
            el('path', { d: 'M208 35 L220 35 L218 47', fill: 'none', stroke: '#22d3ee', 'stroke-width': 3.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
        },
        language(s) {
            pCube(s, 160, 148, 168, 116, 12);
            pCube(s, 142, 126, 64, 48, 16, navy);
            pCube(s, 180, 114, 64, 48, 16, ['#ffffff', '#dde5f8', '#c2cdee']);
            el('path', { d: 'M162 84 C162 56 218 56 218 84', fill: 'none', stroke: '#22d3ee', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, s);
            const t1 = el('g', { transform: 'translate(116 66)' }, s);
            el('rect', { x: -24, y: -15, width: 48, height: 30, rx: 10, fill: '#22d3ee' }, t1);
            el('path', { d: 'M-12 0h24M-6-6h12M-8 6h16', stroke: '#06122e', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, t1);
            const t2 = el('g', { transform: 'translate(216 64)' }, s);
            el('rect', { x: -22, y: -14, width: 44, height: 28, rx: 10, fill: '#1c3282' }, t2);
            el('path', { d: 'M-10 0h20M-6-5h12M-6 5h12', stroke: '#67e8f9', 'stroke-width': 2.5, 'stroke-linecap': 'round' }, t2);
        }
    };

    /* Isometric Service Artwork (matches the homepage hub graphic) */
    const svcBlue = ['#6690ff', '#416ae8', '#2c49bc'];
    const svcLight = ['#a5c0ff', '#7598f5', '#5274d8'];
    const svcBox = (p, cx, cy, w, d, h, c = ['var(--top)', 'var(--sideL)', 'var(--sideR)']) => {
        const P = (x, y, z = 0) => [cx + (x - y) * C, cy + (x + y) / 2 - z], a = w / 2, b = d / 2;
        el('polygon', { points: pts([P(-a, b), P(a, b), P(a, b, h), P(-a, b, h)]), fill: c[1] }, p);
        el('polygon', { points: pts([P(a, b), P(a, -b), P(a, -b, h), P(a, b, h)]), fill: c[2] }, p);
        return el('polygon', { points: pts([P(-a, -b, h), P(a, -b, h), P(a, b, h), P(-a, b, h)]), fill: c[0], stroke: c === svcBlue || c === svcLight ? '#67e8f9' : '#38bdf8', 'stroke-width': 1.5, 'stroke-linejoin': 'round' }, p);
    };
    const svcShadow = (g, x, y, rx) => el('ellipse', { cx: x, cy: y, rx, ry: rx * .55, fill: 'rgb(16 28 74/.14)' }, g);
    const svcSolid = (p, x, y, d, front, side, depth = 12) => {
        const g = el('g', {}, p);
        for (let i = depth; i >= 0; i--) el('path', { d, transform: `matrix(.866 -.5 0 1 ${x - i * .866} ${y - i * .5})`, fill: i ? side : front }, g);
        return el('g', { transform: `matrix(.866 -.5 0 1 ${x} ${y})` }, g);
    };
    const drawSvcArt = (svg, key, compact) => {
        const x = 115, y = 118;
        const g = el('g', {}, svg);
        svcBox(g, x, y + 14, 116, 116, 14);
        const depthScale = compact ? 0.55 : 1;
        if (key === 'software') {
            svcShadow(g, x, y + 4, 54);
            svcBox(g, x, y, 56, 36, 6, svcBlue);
            svcBox(g, x, y - 6, 12, 12, 16, svcBlue);
            const s = svcSolid(g, x, y - 20, 'M-48 -66h96v66h-96z', '#3b63e0', '#8fb0ff', Math.round(9 * depthScale));
            el('rect', { x: -42, y: -60, width: 84, height: 54, fill: '#13215c', stroke: '#67e8f9', 'stroke-width': 1.6 }, s);
            [[-34, -52, 40, '#22d3ee'], [-24, -40, 50, '#fff'], [-24, -28, 32, '#8fa4ee'], [-34, -16, 24, '#22d3ee']]
                .forEach(r => el('rect', { x: r[0], y: r[1], width: r[2], height: 5, rx: 2.5, fill: r[3] }, s));
        } else if (key === 'it') {
            svcShadow(g, x, y + 8, 60);
            for (let i = 0; i < 3; i++) {
                const z = y - i * 27;
                svcBox(g, x, z, 62, 56, 22, svcBlue);
                [0, 1].forEach(j => el('circle', { cx: x - 38 + j * 11, cy: z + 1 + j * 6, r: 3.6, fill: j === 0 ? '#22d3ee' : '#e0f2fe' }, g));
            }
        } else if (key === 'consulting') {
            svcShadow(g, x, y + 4, 60);
            el('ellipse', { cx: x, cy: y - 4, rx: 52, ry: 30, fill: '#2c49bc' }, g);
            el('ellipse', { cx: x, cy: y - 14, rx: 52, ry: 30, fill: '#5b84fa', stroke: '#67e8f9', 'stroke-width': 2 }, g);
            el('ellipse', { cx: x, cy: y - 14, rx: 40, ry: 23, fill: '#13215c' }, g);
            const s = el('g', { transform: `translate(${x} ${y - 14}) scale(1 .58) rotate(28)` }, g);
            el('polygon', { points: '0,-35 9,0 -9,0', fill: '#22d3ee' }, s);
            el('polygon', { points: '0,35 9,0 -9,0', fill: '#e0eaff' }, s);
            el('circle', { r: 4, fill: '#fff' }, s);
        } else if (key === 'cloud') {
            svcShadow(g, x, y + 4, 52);
            const s = svcSolid(g, x + 7, y - 20, 'M-44 0a23 23 0 0 1 3-45a31 31 0 0 1 58-9a27 27 0 0 1 27 54z', '#5b84fa', '#2c49bc', Math.round(16 * depthScale));
            el('path', { d: 'M0 -10v-36m-13 13l13-13l13 13', fill: 'none', stroke: '#fff', 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
            [-30, 24].forEach(dx => el('rect', { x: dx, y: -22, width: 9, height: 12, rx: 2, fill: '#22d3ee' }, s));
        } else if (key === 'ai') {
            svcShadow(g, x, y + 6, 62);
            [-1, 1].forEach(dir => [-18, 0, 18].forEach(o => el('path', { d: `M${x + o * C + dir * 26} ${y - 16 + o / 2 - dir * 15}l${dir * 26} ${-dir * 15}`, stroke: '#0b7fae', 'stroke-width': 3.6, 'stroke-linecap': 'round', fill: 'none' }, g)));
            svcBox(g, x, y, 72, 72, 16, svcBlue);
            svcBox(g, x, y - 16, 44, 44, 8, svcLight);
            const txt = el('text', { transform: `matrix(.866 .5 -.866 .5 ${x} ${y - 24})`, 'text-anchor': 'middle', y: 9, fill: '#fff', 'font-size': 26, 'font-weight': 700, direction: 'ltr' }, g);
            txt.textContent = 'AI';
        } else if (key === 'cyber') {
            svcShadow(g, x, y + 6, 58);
            svcBox(g, x, y, 64, 64, 10, svcBlue);
            const s = svcSolid(g, x, y - 14, 'M0 -70L38 -56V-28C38 -6 20 8 0 16C-20 8 -38 -6 -38 -28V-56Z', '#3b63e0', '#8fb0ff', Math.round(10 * depthScale));
            el('path', { d: 'M0 -60L28 -50V-30C28 -14 14 -4 0 3C-14 -4 -28 -14 -28 -30V-50Z', fill: '#13215c', stroke: '#67e8f9', 'stroke-width': 1.6 }, s);
            el('path', { d: 'M-11 -32l8 8l15 -17', fill: 'none', stroke: '#22d3ee', 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
        }
    };
    window.MTE_SVC_ART = drawSvcArt;

    /* Master-Detail (Desktop) + Exclusive Accordion (Mobile) for Services */
    window.MTE_RENDER_SERVICES = function (container, services, opts) {
        if (!container || !services || !services.length) return;
        const cfg = Object.assign({
            ctaLabel: isEn ? 'Request this service →' : 'اطلب هذه الخدمة ←',
            ctaHref: 'index.html#contact'
        }, opts);
        const checkSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-6.5"/></svg>';
        const chevSvg = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5.5 7.5L10 12l4.5-4.5"/></svg>';

        container.className = 'svc-explorer';
        container.style.setProperty('--svc-count', String(services.length));
        container.innerHTML = services.map((s, i) => {
            const open = i === 0;
            const key = s.id || ['software', 'it', 'consulting', 'cloud', 'ai', 'cyber'][i] || 'software';
            const btnId = `svc-trig-${i}`;
            const panelId = `svc-panel-${i}`;
            return `
            <div class="svc-item${open ? ' is-active' : ''}" data-index="${i}">
                <h3 class="svc-item-head" style="--svc-row:${i + 1}">
                    <button type="button" class="svc-trigger" id="${btnId}" aria-expanded="${open ? 'true' : 'false'}" aria-controls="${panelId}">
                        <span class="svc-trigger-ico" aria-hidden="true"><svg viewBox="10 -2 210 198" data-svc-art="${key}" data-compact="1"></svg></span>
                        <span class="svc-trigger-title">${s.title}</span>
                        <span class="svc-trigger-chev" aria-hidden="true">${chevSvg}</span>
                    </button>
                </h3>
                <div class="svc-panel" id="${panelId}" role="region" aria-labelledby="${btnId}"${open ? '' : ' hidden="until-found"'}>
                    <div class="svc-panel-inner">
                        <div class="svc-detail-top">
                            <div class="svc-detail-info">
                                <p class="svc-detail-title" aria-hidden="true">${s.title}</p>
                                <p class="svc-detail-desc">${s.desc}</p>
                            </div>
                            <div class="svc-detail-art" aria-hidden="true">
                                <svg viewBox="0 -4 230 202" data-svc-art="${key}"></svg>
                            </div>
                        </div>
                        <ul class="svc-points">${s.bullets.map(b => `<li><span class="svc-point-ico" aria-hidden="true">${checkSvg}</span><span>${b}</span></li>`).join('')}</ul>
                        <div class="svc-detail-foot">
                            <a class="btn" href="${cfg.ctaHref}">${cfg.ctaLabel}</a>
                        </div>
                    </div>
                </div>
            </div>`;
        }).join('');

        container.querySelectorAll('svg[data-svc-art]').forEach(svg => {
            drawSvcArt(svg, svg.dataset.svcArt, svg.dataset.compact === '1');
        });

        const items = [...container.querySelectorAll('.svc-item')];
        const triggers = items.map(it => it.querySelector('.svc-trigger'));
        const panels = items.map(it => it.querySelector('.svc-panel'));
        const mqDesktop = window.matchMedia('(min-width: 861px)');
        let activeIdx = 0;
        let lastActive = 0;

        function setActive(idx, opts2 = {}) {
            const { allowCollapse = false, focusTrigger = false } = opts2;
            const next = allowCollapse && idx === activeIdx ? -1 : idx;
            if (next === activeIdx) return;
            activeIdx = next;
            if (next >= 0) lastActive = next;
            items.forEach((it, j) => {
                const on = j === activeIdx;
                it.classList.toggle('is-active', on);
                triggers[j].setAttribute('aria-expanded', on ? 'true' : 'false');
                if (on) {
                    panels[j].removeAttribute('hidden');
                } else {
                    panels[j].hidden = 'until-found';
                }
            });
            if (focusTrigger && activeIdx >= 0) triggers[activeIdx].focus();
        }

        triggers.forEach((btn, i) => {
            btn.addEventListener('click', () => {
                setActive(i, { allowCollapse: !mqDesktop.matches });
            });
            btn.addEventListener('keydown', e => {
                if (!mqDesktop.matches) return;
                let target = -1;
                if (e.key === 'ArrowDown') target = (i + 1) % triggers.length;
                else if (e.key === 'ArrowUp') target = (i - 1 + triggers.length) % triggers.length;
                else if (e.key === 'Home') target = 0;
                else if (e.key === 'End') target = triggers.length - 1;
                if (target >= 0) {
                    e.preventDefault();
                    setActive(target, { focusTrigger: true });
                }
            });
        });

        panels.forEach((panel, i) => {
            panel.addEventListener('beforematch', () => {
                setActive(i, { allowCollapse: false });
            });
        });

        const ensureDesktopOpen = () => {
            if (mqDesktop.matches && activeIdx < 0) {
                setActive(lastActive >= 0 ? lastActive : 0, { allowCollapse: false });
            }
        };
        if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', ensureDesktopOpen);
        else if (mqDesktop.addListener) mqDesktop.addListener(ensureDesktopOpen);
    };
})();

