/* Shared Bilingual Data Store for MTE (Browser + Node Static SEO Builder)
   Edit here to add/update services, case studies, partners, news, and organization metadata across AR & EN. */
(function (root) {
    const SITE = {
        origin: 'https://mtesaudi.com',
        email: 'info@mtesaudi.com',
        phone: '+966501457671',
        whatsappUrl: 'https://wa.me/966501457671',
        twitterHandle: '@MTESaudi',
        crNumber: '7053292673',
        vatNumber: '314544268700003',
        country: 'SA',
        logoUrl: 'https://mtesaudi.com/assets/images/brand/icon-512.png',
        ogImageAr: 'https://mtesaudi.com/assets/images/ar/og-cover-ar.png',
        ogImageEn: 'https://mtesaudi.com/assets/images/en/og-cover-en.png',
        sameAs: [
            'https://x.com/MTESaudi',
            'https://www.linkedin.com/company/modern-technologies-empowerment/',
            'https://www.instagram.com/mtesaudi/'
        ],
        brandAr: 'تمكين التقنيات الحديثة',
        brandFullAr: 'تمكين التقنيات الحديثة (MTE)',
        brandEn: 'Modern Technologies Empowerment',
        brandFullEn: 'Modern Technologies Empowerment (MTE)'
    };

    const DATA = {
        site: SITE,
        ar: {
            services: [
                {
                    id: 'software',
                    title: 'تطوير البرمجيات المخصصة',
                    shortTitle: 'تطوير البرمجيات',
                    desc: 'نصمم ونبني منصات ويب وتطبيقات أعمال مخصصة تناسب طبيعة عملياتك وتتكامل مع أنظمتك الحالية.',
                    bullets: ['منصات مؤسسية وتطبيقات ويب متكاملة', 'بوابات مستفيدين ولوحات تحكم لحظية', 'تجربة مستخدم مصممة للوضوح والسرعة', 'قابلية توسع وصيانة طويلة الأمد']
                },
                {
                    id: 'it',
                    title: 'حلول ومنتجات تقنية المعلومات',
                    shortTitle: 'حلول تقنية المعلومات',
                    desc: 'نوفّر البنية التحتية الرقمية ونربط أنظمتك المتفرقة لتعمل كمنظومة واحدة آمنة ومستقرة.',
                    bullets: ['تكامل الأنظمة وواجهات الربط البرمجي (APIs)', 'تجهيز البنية التحتية والشبكات المؤسسية', 'أتمتة تدفق البيانات بين الإدارات', 'دعم تشغيلي ومراقبة استمرارية الأعمال']
                },
                {
                    id: 'consulting',
                    title: 'الاستشارات التقنية والتحول الرقمي',
                    shortTitle: 'الاستشارات التقنية',
                    desc: 'نشاركك التخطيط قبل التنفيذ لتحويل التحديات والأفكار إلى خارطة طريق عملية وميزانية واضحة.',
                    bullets: ['تحليل الوضع الراهن وتحديد الفجوات التقنية', 'تصميم المعمارية الرقمية واختيار الحل الأنسب', 'إعداد نطاق العمل وخطة الإطلاق المرحلي', 'حوكمة المشاريع وضمان جودة التنفيذ']
                },
                {
                    id: 'cloud',
                    title: 'الخدمات السحابية',
                    shortTitle: 'الخدمات السحابية',
                    desc: 'ننقل أنظمتك إلى بيئة سحابية مرنة تتحمل ذروات الطلب وتخفض تكاليف التشغيل والتوقف.',
                    bullets: ['ترحيل الأنظمة والبيانات إلى السحابة بأمان', 'معمارية مرنة تتوسع تلقائياً مع النمو', 'نسخ احتياطي واستعادة سريعة للكوارث', 'تحسين الأداء وإدارة التكلفة السحابية']
                },
                {
                    id: 'ai',
                    title: 'الذكاء الاصطناعي والأتمتة',
                    shortTitle: 'الذكاء الاصطناعي',
                    desc: 'نطبّق حلول الذكاء الاصطناعي العملية لأتمتة المهام اليومية واستخلاص رؤى فورية من بياناتك.',
                    bullets: ['مساعدون أذكياء عبر واتساب والقنوات الرقمية', 'أتمتة المهام المتكررة وتقارير الأداء الذكية', 'تحليل البيانات لدعم اتخاذ القرار', 'دمج نماذج الذكاء الاصطناعي داخل أنظمتك']
                },
                {
                    id: 'cyber',
                    title: 'الأمن السيبراني',
                    shortTitle: 'الأمن السيبراني',
                    desc: 'نقيّم أنظمتك ونحصّنها ونراقبها باستمرار لحماية بياناتك وموثوقية منصاتك أمام التهديدات المتجددة.',
                    bullets: ['تقييم الثغرات وتحصين التطبيقات والخوادم', 'حماية البيانات وإدارة الصلاحيات والوصول', 'مراقبة أمنية واستجابة سريعة للحوادث', 'المواءمة مع ضوابط الأمن السيبراني الوطنية']
                }
            ],
            projects: [
                {
                    id: 'qimam-alharamain',
                    palette: 'w-star',
                    cardTheme: 'star',
                    pattern: 'star',
                    themeClass: 'star',
                    featured: true,
                    title: 'منصة قمم الحرمين',
                    sub: 'مبادرة بلسان مبين',
                    type: 'منصة تدريب لغوي متكاملة',
                    shortDesc: 'منصة تدريب لغوي متكاملة للعاملين في الهيئة، بتدريبات تفاعلية تشمل النصوص والمحادثات والمقاطع الصوتية والمرئية.',
                    desc: 'منصة تدريب لغوي متكاملة للعاملين في الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي، بتدريبات تفاعلية تشمل النصوص والمحادثات والمقاطع الصوتية والمرئية لرفع جودة التواصل مع ضيوف الرحمن.',
                    summary: 'منصة تدريب لغوي متكاملة للعاملين في الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي، تقدم تدريبات تفاعلية تشمل النصوص والمحادثات والمقاطع الصوتية والمرئية لتحسين المهارة اللغوية والارتقاء بتجربة ضيوف الرحمن.',
                    seoTitle: 'منصة قمم الحرمين (مبادرة بلسان مبين) — أعمال تمكين التقنيات الحديثة (MTE)',
                    seoDesc: 'دراسة حالة منصة قمم الحرمين للتدريب اللغوي التفاعلي بـ 10 لغات لمنسوبي الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي، بتطوير MTE.',
                    liveUrl: 'https://qimamalharamain.com/',
                    clientLabel: 'العميل',
                    clientName: 'الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي',
                    logo: '/assets/images/projects/qimam-alharamain/logo.png',
                    logoWidth: 260,
                    logoHeight: 137,
                    image: '/assets/images/projects/qimam-alharamain/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 848,
                    tags: ['منصة تدريب لغوي', 'محتوى تفاعلي متعدد اللغات', 'لوحات تقارير وتحليلات'],
                    rows: [
                        {
                            title: 'الواجهة الرئيسية لمبادرة بلسان مبين',
                            text: 'تجربة دخول واضحة ومنظمة تضع المتدرب مباشرة أمام مسار التعلم الخاص به، مع وصول سريع للتدريبات، الاختبار الشامل، الاختبارات القصيرة، وغرف التدريب.',
                            image: '/assets/images/projects/qimam-alharamain/cover.jpg',
                            width: 1600,
                            height: 848,
                            tags: ['واجهة عربية RTL', 'وصول سريع للمسارات', 'نظام إشعارات فوري']
                        },
                        {
                            title: 'كل ما تحتاجه لتعلم اللغات ومؤشرات الأداء',
                            text: 'تجمع البوابة بين تحسين النطق، التدريبات الذكية، دعم 10 لغات، مؤشرات الأداء، النقاط والمكافآت، ولوحة المنافسة لتحفيز العاملين على التطور المستمر.',
                            image: '/assets/images/projects/qimam-alharamain/features.jpg',
                            width: 1600,
                            height: 1060,
                            tags: ['تحسين النطق', 'تدريبات ذكية', 'نقاط ومكافآت', 'لوحة منافسة']
                        },
                        {
                            title: 'نشاط المتدربين وإحصاءات آخر 30 يوم',
                            text: 'لوحة متابعة حيّة تعرض نشاط المتدربين في تدريبات النطق وجلسات المحادثة وتطور الأداء اليومي عبر رسوم بيانية تفاعلية لمتخذي القرار.',
                            image: '/assets/images/projects/qimam-alharamain/analytics.jpg',
                            width: 1600,
                            height: 1225,
                            tags: ['إحصاءات 30 يوم', 'تتبع تدريبات النطق', 'رسوم بيانية تفاعلية']
                        },
                        {
                            title: 'دعم 10 لغات عالمية لخدمة ضيوف الرحمن',
                            text: 'تتيح المنصة تعلم 10 لغات مختلفة عبر تدريبات عملية مخصصة لمواقف التواصل اليومية في المسجد الحرام والمسجد النبوي.',
                            image: '/assets/images/projects/qimam-alharamain/languages.jpg',
                            width: 1600,
                            height: 848,
                            tags: ['10 لغات عالمية', 'تصفح الدروس', 'تجربة ضيوف الرحمن']
                        }
                    ]
                },
                {
                    id: 'qimam-academy',
                    palette: 'w-sky',
                    cardTheme: 'sky',
                    pattern: 'net',
                    themeClass: 'sky net',
                    title: 'منصة قمم العلوم',
                    sub: 'معهد قمم العلوم للغات',
                    type: 'منصة معهد وبرامج تدريبية',
                    shortDesc: 'منصة معهد لغات تعرض برامجه ودفعاته القادمة وتتيح التسجيل فيها، حضورياً أو عن بُعد.',
                    desc: 'منصة معهد لغات متكاملة تعرض البرامج والدفعات القادمة وتتيح التسجيل الإلكتروني السلس حضورياً أو عن بُعد، مع إدارة المسارات والمستويات.',
                    summary: 'منصة رقمية متكاملة لمعهد قمم العلوم للغات تتيح للمتعلمين استعراض البرامج التدريبية والدفعات القادمة والتسجيل بسهولة، حضورياً في الفروع أو عن بُعد، ضمن مسار تعليمي واضح يمتد من التأسيس وحتى اختبارات IELTS وSTEP.',
                    seoTitle: 'منصة معهد قمم العلوم للغات — أعمال تمكين التقنيات الحديثة (MTE)',
                    seoDesc: 'دراسة حالة تطوير منصة معهد قمم العلوم للغات ونظام إدارة التعلم وحجز الدفعات الحضورية وعن بُعد واختبارات تحديد المستوى الإلكتروني.',
                    liveUrl: 'https://qimam.academy/',
                    clientLabel: 'العميل',
                    clientName: 'معهد قمم العلوم للغات',
                    logo: '/assets/images/projects/qimam-academy/logo.png',
                    logoWidth: 63,
                    logoHeight: 63,
                    image: '/assets/images/projects/qimam-academy/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 816,
                    tags: ['التسجيل الإلكتروني', 'إدارة الدفعات والمسارات', 'التعليم المدمج'],
                    rows: [
                        {
                            title: 'واجهة تعريفية تبرز البرامج والدفعات',
                            text: 'تصميم حديث يجمع بين الهوية التعليمية للمعهد والوصول الفوري إلى استعراض الدفعات القادمة وتصفح البرامج، مع دعم التسجيل الإلكتروني وسلة البرامج.',
                            image: '/assets/images/projects/qimam-academy/cover.jpg',
                            width: 1600,
                            height: 816,
                            tags: ['استعراض الدفعات', 'تسجيل حضوري وعن بُعد', 'سلة وبوابة دخول']
                        },
                        {
                            title: 'بيئة تعلّم متكاملة توصلك إلى هدفك',
                            text: 'استعراض شامل لمزايا المعهد التعليمية، القاعات المجهزة، المدربين المتخصصين، وخيارات التعلم المرنة داخل الفروع أو عن بُعد.',
                            image: '/assets/images/projects/qimam-academy/environment.jpg',
                            width: 1600,
                            height: 875,
                            tags: ['فصول تفاعلية', 'مدربون متخصصون', 'تعلم مرن']
                        },
                        {
                            title: 'خريطة مستويات تفاعلية حتى القمة',
                            text: 'مسار بصري واضح يوضح تدرّج المتعلم عبر المستويات اللغوية خطوة بخطوة، مما يعزز الالتزام ويُظهر التقدم المحقق.',
                            image: '/assets/images/projects/qimam-academy/levels.jpg',
                            width: 1600,
                            height: 836,
                            tags: ['تدرّج المستويات', 'متابعة التقدم', 'خطة واضحة']
                        },
                        {
                            title: 'اختيار المسار والدفعات القادمة واختبار تحديد المستوى',
                            text: 'عرض مباشر لبرامج اللغة الإنجليزية والاستعداد لاختبار STEP وIELTS مع جدول الدفعات المتاحة واختبار تحديد المستوى الإلكتروني.',
                            image: '/assets/images/projects/qimam-academy/cohorts.jpg',
                            width: 1600,
                            height: 1119,
                            tags: ['برامج STEP وIELTS', 'حجز الدفعات', 'تحديد المستوى']
                        },
                        {
                            title: 'مبادرة التواصل بطلاقة مع ضيوف الرحمن',
                            text: 'قسم خاص يبرز برامج التمكين والتواصل اللغوي الموجهة لخدمة ضيوف الرحمن وتطوير مهارات التخاطب العملي.',
                            image: '/assets/images/projects/qimam-academy/guests.jpg',
                            width: 1600,
                            height: 737,
                            tags: ['مبادرة التمكين', 'التواصل العملي', 'خدمة ضيوف الرحمن']
                        }
                    ]
                },
                {
                    id: 'zomala',
                    palette: 'w-indigo',
                    cardTheme: 'indigo',
                    pattern: 'dots',
                    themeClass: 'indigo dots',
                    title: 'زملاء',
                    sub: 'مجتمع معرفي تفاعلي',
                    type: 'منصة مجتمع تعليمي',
                    shortDesc: 'منصة تعليمية تربط الزملاء ببعضهم لمشاركة المعرفة وطلب الدعم وصناعة أثر تعليمي داخل مجتمع آمن ومنظم.',
                    desc: 'منصة تعليمية تربط الزملاء ببعضهم لمشاركة المعرفة وطلب الدعم الأكاديمي وصناعة أثر تعليمي إيجابي داخل مجتمع رقمي آمن ومنظم.',
                    summary: 'منصة تعليمية تربط الزملاء ببعضهم لمشاركة المعرفة والملخصات وطلب الدعم وصناعة أثر تعليمي حقيقي داخل مجتمع آمن ومنظم يضم مسابقات وفرصاً وقصص نجاح.',
                    seoTitle: 'منصة زملاء التعليمية (الميدالية الفضية في مسابقة سيف) — أعمال MTE',
                    seoDesc: 'تعرّف على منصة زملاء للمجتمع المعرفي التفاعلي والحاصلة على المركز الثاني والميدالية الفضية في مسابقة سيف العالمية للأمن والابتكار.',
                    liveUrl: 'https://zomala.net/',
                    clientLabel: 'المنصة',
                    clientName: 'زملاء',
                    logo: '/assets/images/projects/zomala/logo.png',
                    logoWidth: 62,
                    logoHeight: 70,
                    image: '/assets/images/projects/zomala/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 1002,
                    tags: ['مجتمع تفاعلي', 'مشاركة المعرفة', 'تصميم وتجربة مستخدم'],
                    award: 'الميدالية الفضية · مسابقة سيف',
                    awardBadge: 'المركز الثاني · الميدالية الفضية — سيف العالمية',
                    awardHref: 'https://saifair.sa/',
                    awardTooltip: 'زيارة موقع مسابقة سيف',
                    awardDetail: {
                        kicker: 'تتويج وإنجاز عالمي',
                        title: 'المركز الثاني والميدالية الفضية في مسابقة سيف العالمية (SAIF)',
                        desc: 'حققت منصة «زملاء» المركز الثاني ونالت الميدالية الفضية في معرض ومسابقة الأمن والابتكار العالمية «سيف»، التي تنظمها وزارة الداخلية بالتعاون مع أكاديمية طويق وبشراكة إستراتيجية مع وزارة التعليم ضمن القمة العالمية للأمن والتقنية (GSTS)، بمشاركة أكثر من 1,200 فريق متأهل من 55 دولة.',
                        logo: '/assets/images/projects/zomala/saif-silver-medal.png',
                        logoWidth: 144,
                        logoHeight: 144,
                        logoAlt: 'الميدالية الفضية — معرض ومسابقة سيف العالمية (SAIF)',
                        href: 'https://saifair.sa/',
                        tooltip: 'زيارة موقع مسابقة سيف'
                    },
                    rows: [
                        {
                            title: 'معاً نتعلم.. المعرفة تصبح أقرب',
                            text: 'واجهة ترحيبية حيوية تعرّف الزائر برسالة مجتمع زملاء، مع أزرار واضحة للانضمام الفوري ومناقشة الأسئلة ومشاركة الملخصات.',
                            image: '/assets/images/projects/zomala/cover.jpg',
                            width: 1600,
                            height: 1002,
                            tags: ['انضمام سريع', 'مناقشة سؤال', 'مشاركة ملخص']
                        },
                        {
                            title: 'منصة تعلم تشاركي لتبادل المعرفة',
                            text: 'بطاقات تفاعلية تشرح محاور المنصة الأساسية في مساعدة الزملاء على تبادل الخبرات وطلب الدعم وبناء محتوى تعليمي موثوق.',
                            image: '/assets/images/projects/zomala/collaboration.jpg',
                            width: 1600,
                            height: 1215,
                            tags: ['تعلم تشاركي', 'تبادل المعرفة', 'دعم الزملاء']
                        },
                        {
                            title: 'منظومة تجمع كل الأطراف التعليمية',
                            text: 'تصور بصري متكامل يربط الطلاب والمعلمين والأطراف التعليمية ضمن بيئة واحدة منظمة تصنع أثراً تعليمياً مستداماً.',
                            image: '/assets/images/projects/zomala/ecosystem.jpg',
                            width: 1600,
                            height: 1443,
                            tags: ['منظومة متكاملة', 'بيئة آمنة ومنظمة', 'أثر تعليمي']
                        },
                        {
                            title: 'خريطة تفاعلية لمسابقات وفرص المملكة',
                            text: 'استكشاف المسابقات والفرص التعليمية على مستوى مناطق المملكة عبر خريطة تفاعلية وفلاتر بحث سريعة.',
                            image: '/assets/images/projects/zomala/competitions-map.jpg',
                            width: 1600,
                            height: 1169,
                            tags: ['خريطة المملكة', 'مسابقات وفرص', 'بحث وتصفية']
                        },
                        {
                            title: 'قصص نجاح من مجتمع زملاء',
                            text: 'قسم ملهم يستعرض تجارب حقيقية وآراء المستفيدين من مجتمع زملاء والأثر الذي حققته المنصة في رحلتهم الدراسية.',
                            image: '/assets/images/projects/zomala/stories.jpg',
                            width: 1600,
                            height: 911,
                            tags: ['قصص النجاح', 'تجارب الطلاب', 'مجتمع داعم']
                        }
                    ]
                },
                {
                    id: 'fleet',
                    palette: 'w-ice',
                    cardTheme: 'ice',
                    pattern: 'route',
                    themeClass: 'ice route',
                    title: 'نظام إدارة الأسطول المتكامل',
                    sub: 'منظومة تشغيل وتتبع ميداني',
                    type: 'نظام تشغيل وإدارة أساطيل',
                    shortDesc: 'منظومة شاملة لتتبع المركبات وإدارة السائقين وجداول الصيانة والتشغيل الميداني لحظياً.',
                    desc: 'منظومة رقمية شاملة تمنحك رؤية لحظية كاملة لمركباتك وسائقيك وعملياتك الميدانية، لرفع الكفاءة وتقليل التكاليف التشغيلية وتفادي الأعطال المفاجئة.',
                    summary: 'منظومة رقمية شاملة لإدارة الأساطيل والعمليات الميدانية في مكان واحد؛ تجمع بين لوحة القيادة اللحظية، الخريطة التفاعلية للمركبات، إدارة السائقين والصيانة والوقود، والعملاء ومحرك الخطابات الرسمية.',
                    seoTitle: 'نظام إدارة الأسطول المتكامل والتتبع الميداني — منتجات MTE',
                    seoDesc: 'منظومة إدارة الأسطول المتكاملة من MTE: لوحة قيادة لحظية، تتبع المركبات، إدارة السائقين والصيانة والوقود، ومحرك الخطابات والتفويضات الرسمية.',
                    liveUrl: '',
                    clientLabel: 'النظام',
                    clientName: 'نظام إدارة الأسطول',
                    logo: '/assets/images/projects/fleet/logo.png',
                    logoWidth: 144,
                    logoHeight: 144,
                    image: '/assets/images/projects/fleet/dashboard.jpg',
                    imageWidth: 1600,
                    imageHeight: 726,
                    tags: ['تتبع لحظي', 'إدارة السائقين', 'صيانة وتقارير'],
                    features: [
                        'تتبع لحظي للمركبات والمسارات والتنبيهات الفورية',
                        'إدارة ملفات السائقين والورديات والأداء الميداني',
                        'جدولة الصيانة الدورية وتنبيهات انتهاء الوثائق',
                        'تقارير استهلاك الوقود والتكلفة التشغيلية التفصيلية'
                    ],
                    rows: [
                        {
                            title: 'لوحة القيادة التنفيذية والخريطة المباشرة',
                            text: 'رؤية لحظية متكاملة لحالة الأسطول تشمل إجمالي المركبات، الرحلات اليومية، الإيرادات والمصروفات، مؤشرات السلامة والحوادث، وخريطة تفاعلية مباشرة لمتابعة توزّع المركبات عبر مناطق المملكة.',
                            image: '/assets/images/projects/fleet/dashboard.jpg',
                            width: 1600,
                            height: 726,
                            tags: ['خريطة مباشرة', 'مؤشرات مالية', 'رصد فوري']
                        },
                        {
                            title: 'إدارة المركبات والسائقين والصيانة الشاملة',
                            text: 'مركز تشغيلي موحّد يربط ملفات المركبات وجاهزية السائقين ورخصهم، مع وحدات مخصصة للوقود والتفويضات ووثائق التأمين وجداول الصيانة الدورية وتنبيهات انتهاء الوثائق قبل موعدها.',
                            image: '/assets/images/projects/fleet/vehicles.jpg',
                            width: 1600,
                            height: 717,
                            tags: ['المركبات والسائقون', 'الوقود والتأمين', 'الصيانة الدورية']
                        },
                        {
                            title: 'منظومة العملاء والطلبات والدعم',
                            text: 'إدارة منظّمة لقواعد بيانات عملاء الشركات والأفراد، وفرز الطلبات الواردة ومتابعتها حتى الإغلاق، مع سجل واضح للتواصل ومعالجة الملاحظات لتعزيز رضا العملاء وسرعة الاستجابة.',
                            image: '/assets/images/projects/fleet/clients.jpg',
                            width: 1600,
                            height: 728,
                            tags: ['إدارة العملاء', 'فرز الطلبات', 'الدعم والتواصل']
                        },
                        {
                            title: 'محرك الخطابات والتفويضات الرسمية',
                            text: 'نظام ذكي لإصدار الخطابات والتفويضات الرسمية خلال ثوانٍ عبر قوالب ديناميكية قابلة للتخصيص، مع أرشفة إلكترونية شاملة وسجل بحث وتصفية متقدمة لكل خطاب صادر أو ملغى.',
                            image: '/assets/images/projects/fleet/letters.jpg',
                            width: 1600,
                            height: 715,
                            tags: ['قوالب ديناميكية', 'إصدار فوري', 'أرشفة وبحث']
                        }
                    ]
                },
                {
                    id: 'language',
                    palette: 'w-mint',
                    cardTheme: 'mint',
                    pattern: 'waves',
                    themeClass: 'mint waves',
                    title: 'مبادرة التمكين اللغوي',
                    sub: 'برنامج تدريبي رقمي تفاعلي',
                    type: 'منصة تدريب وتمكين لغوي',
                    shortDesc: 'برنامج رقمي متخصص لتطوير المهارات اللغوية والتواصل العملي عبر مسارات تفاعلية مرنة.',
                    desc: 'برنامج ومنصة رقمية متخصصة لتطوير المهارات اللغوية والتواصل العملي للجهات والأفراد، عبر مسارات تدريبية تفاعلية مرنة وتقييم مستمر للأثر.',
                    summary: 'مبادرة ومنصة رقمية متكاملة لرفع كفاءة التواصل اللغوي للعاملين في خدمة ضيوف الرحمن، تضم محتوى تفاعلياً متنوّعاً من نصوص وصوتيات وفيديو، وتحليل نطق ذكي ومؤشرات أداء حية لقياس الأثر.',
                    seoTitle: 'منصة مبادرة التمكين اللغوي — أعمال تمكين التقنيات الحديثة (MTE)',
                    seoDesc: 'دراسة حالة منصة مبادرة التمكين اللغوي لتطوير مهارات التواصل العملي وتحليل النطق بالذكاء الاصطناعي وقياس الأثر التدريبي لخدمة ضيوف الرحمن.',
                    liveUrl: 'https://1tamkeen.qimam.academy/',
                    clientLabel: 'المنصة',
                    clientName: 'مبادرة التمكين اللغوي',
                    logo: '/assets/images/projects/language/logo.png',
                    logoWidth: 144,
                    logoHeight: 144,
                    image: '/assets/images/projects/language/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 778,
                    tags: ['مسارات لغوية عملية', 'تدريب تفاعلي', 'تقييم الأثر'],
                    features: [
                        'مسارات لغوية عملية مصممة لبيئات العمل والضيافة',
                        'تدريبات تفاعلية صوتية ومرئية ونصية متدرجة',
                        'تقييمات قبلية وبعدية لقياس تطور المستوى بدقة',
                        'شهادات وتقارير إنجاز للجهات والمستفيدين'
                    ],
                    stats: [
                        { value: '153', label: 'متدرب مسجّل' },
                        { value: '70', label: 'تدريب متاح' },
                        { value: '798', label: 'تدريب مكتمل' },
                        { value: '4.5K', label: 'إجمالي تدريبات النطق' }
                    ],
                    rows: [
                        {
                            title: 'واجهة ترحيبية واضحة ومسارات تعلم متنوّعة',
                            text: 'تصميم هادئ ومباشر يعرّف الزائر برسالة المبادرة ويتيح الدخول السريع إلى ثلاثة أنماط تعلم متكاملة: النصوص الواقعية، الصوتيات لتحسين الاستماع، ومقاطع الفيديو التفاعلية.',
                            image: '/assets/images/projects/language/cover.jpg',
                            width: 1600,
                            height: 778,
                            tags: ['نصوص واقعية', 'صوتيات تفاعلية', 'فيديو تعليمي']
                        },
                        {
                            title: 'منظومة ذكية لتعلّم اللغات وتحليل النطق',
                            text: 'مجموعة مترابطة من الأدوات تشمل التقييم الفوري لصحة النطق، التدريبات الذكية المولّدة بالذكاء الاصطناعي، مسار اللغة الإنجليزية لخدمة ضيوف الرحمن، مؤشرات الأداء، ونظام النقاط ولوحة المنافسة.',
                            image: '/assets/images/projects/language/features.jpg',
                            width: 1600,
                            height: 805,
                            tags: ['تحليل النطق', 'تدريبات ذكية', 'تحفيز ومنافسة']
                        },
                        {
                            title: 'إحصائيات حيّة لقياس التقدم والأثر',
                            text: 'لوحة مؤشرات فورية تستعرض عدد المتدربين المسجّلين، التدريبات المتاحة والمكتملة، ساعات التعلم، ونشاط المتدربين في تدريبات النطق بما يعكس أثر المبادرة بشفافية.',
                            image: '/assets/images/projects/language/stats.jpg',
                            width: 1600,
                            height: 685,
                            tags: ['مؤشرات حيّة', 'ساعات التعلم', 'تتبع النطق']
                        },
                        {
                            title: 'أخبار المبادرة وتوثيق الأثر الميداني',
                            text: 'قسم متجدد يسلّط الضوء على إطلاق البرامج والشراكات المجتمعية وتكريم المتدربين، ما يعزّز حضور المبادرة وموثوقيتها لدى الجهات والمستفيدين.',
                            image: '/assets/images/projects/language/news.jpg',
                            width: 1600,
                            height: 657,
                            tags: ['أخبار المبادرة', 'شراكات مجتمعية', 'توثيق الأثر']
                        }
                    ]
                }
            ],
            partners: [
                {
                    name: 'الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي',
                    shortName: 'الهيئة العامة للعناية بشؤون الحرمين',
                    sector: 'القطاع الحكومي والمبادرات الوطنية',
                    logo: '/assets/images/projects/qimam-alharamain/logo.png',
                    logoWidth: 260,
                    logoHeight: 137,
                    desc: 'شراكة تقنية مشرّفة في بناء وتشغيل «منصة قمم الحرمين — مبادرة بلسان مبين» للتدريب اللغوي التفاعلي للعاملين في خدمة ضيوف الرحمن، بما يعزز جودة التواصل والارتقاء بتجربة الزوار والمعتمرين.',
                    projectId: 'qimam-alharamain',
                    projectLabel: 'استعرض عمل منصة قمم الحرمين ←'
                },
                {
                    name: 'معهد قمم العلوم للغات',
                    shortName: 'معهد قمم العلوم للغات',
                    sector: 'التعليم والتدريب المتخصص',
                    logo: '/assets/images/projects/qimam-academy/logo.png',
                    logoWidth: 63,
                    logoHeight: 63,
                    desc: 'تعاون مستمر لتطوير المنصة الرقمية للمعهد وتسهيل رحلة المتدرب من استعراض البرامج والدفعات حتى التسجيل الإلكتروني والمتابعة التعليمية حضورياً وعن بُعد.',
                    projectId: 'qimam-academy',
                    projectLabel: 'استعرض عمل منصة قمم العلوم ←'
                }
            ],
            news: [
                {
                    id: 'news-1',
                    date: '2026',
                    datePublished: '2026-01-15',
                    tab: 'المنصات الرقمية',
                    badge: 'أخبار تقنية • 01',
                    tags: ['التحول الرقمي', 'تطوير البرمجيات', 'تجربة المستخدم'],
                    title: 'تطوير منظومات ومنصات رقمية متكاملة لتمكين الجهات',
                    summary: 'تواصل تمكين التقنيات الحديثة بناء منصات ويب وبوابات مؤسسية مخصصة تربط العمليات اليومية بلوحات متابعة لحظية وتجربة مستخدم عالية الكفاءة.',
                    body: [
                        'تواصل شركة تمكين التقنيات الحديثة (MTE) تطوير منصات وبوابات رقمية مصممة خصيصاً لطبيعة عمل الجهات الحكومية وشركات القطاع الخاص، بما يتيح أتمتة الإجراءات ورفع جودة الخدمات المقدمة للمستفيدين.',
                        'وتعتمد منهجيتنا الهندسية على فهم سير العمل الفعلي قبل كتابة السطر الأول من الكود، مع بناء واجهات واضحة ولوحات تقارير لحظية وتكامل سلس مع الأنظمة القائمة عبر واجهات برمجية آمنة.',
                        'وتعكس مشاريعنا القائمة في قطاعات التعليم والتدريب وخدمة ضيوف الرحمن وإدارة العمليات التزامنا بتقديم حلول عملية قابلة للتوسع ومستدامة التشغيل.'
                    ],
                    image: '/assets/images/pages/news-platforms.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                },
                {
                    id: 'news-2',
                    date: '2026',
                    datePublished: '2026-02-10',
                    tab: 'الحلول السحابية',
                    badge: 'البنية التحتية • 02',
                    tags: ['الحوسبة السحابية', 'تكامل الأنظمة', 'البنية التحتية'],
                    title: 'توسيع قدرات البنية السحابية والتكامل التقني للمنشآت',
                    summary: 'حلول سحابية مرنة وبنية تحتية مترابطة تمنح المنشآت جاهزية عالية في أوقات الذروة، مع نسخ احتياطي مستمر وكفاءة أفضل في تكاليف التشغيل.',
                    body: [
                        'مع تسارع التحول الرقمي وتزايد الاعتماد على الخدمات الإلكترونية على مدار الساعة، توسّع تمكين التقنيات الحديثة خدماتها في الترحيل السحابي وبناء المعماريات المرنة القادرة على التوسع التلقائي عند ذروات الاستخدام.',
                        'وتشمل المنظومة ربط الأنظمة المتفرقة عبر بوابات تكامل موثوقة، وتطبيق سياسات النسخ الاحتياطي والاستعادة السريعة للكوارث، إلى جانب تحسين الأداء وإدارة التكلفة السحابية بكفاءة واضحة.',
                        'ويعمل فريقنا جنباً إلى جنب مع فرق تقنية المعلومات لدى العملاء لضمان انتقال آمن ومستقر دون تعطيل استمرارية الأعمال.'
                    ],
                    image: '/assets/images/pages/news-cloud.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                },
                {
                    id: 'news-3',
                    date: '2026',
                    datePublished: '2026-03-05',
                    tab: 'الذكاء الاصطناعي',
                    badge: 'ابتكار • 03',
                    tags: ['الذكاء الاصطناعي', 'أتمتة العمليات', 'تحليل البيانات'],
                    title: 'توظيف الذكاء الاصطناعي والأتمتة الذكية في خدمة الأعمال والأفراد',
                    summary: 'تزامناً مع عام الذكاء الاصطناعي 2026، نطوّر مساعدين أذكياء عبر واتساب والقنوات الرقمية وأدوات أتمتة عملية تسرّع الإنجاز وتدعم اتخاذ القرار.',
                    body: [
                        'مواكبةً لعام الذكاء الاصطناعي 2026، تركّز تمكين التقنيات الحديثة على تحويل تقنيات الذكاء الاصطناعي من مفاهيم نظرية إلى أدوات عملية ملموسة ترفع كفاءة الفرق وتختصر الوقت في المهام المتكررة.',
                        'ويبرز ضمن منتجاتنا «المساعد الرهيب» الذي يقدّم تجربة محادثة طبيعية باللغة العربية مباشرة عبر واتساب، إلى جانب حلول أتمتة التقارير وتحليل البيانات ودمج نماذج الذكاء الاصطناعي داخل أنظمة المنشآت.',
                        'ونحرص في كل تطبيق ذكي على موثوقية المخرجات وحماية خصوصية البيانات ومواءمة الحلول مع الاحتياج التشغيلي الحقيقي للعميل.'
                    ],
                    image: '/assets/images/pages/news-ai.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                },
                {
                    id: 'news-4',
                    date: '2026',
                    datePublished: '2026-04-01',
                    tab: 'الاستشارات والأمن',
                    badge: 'حوكمة وأمان • 04',
                    tags: ['الأمن السيبراني', 'الاستشارات التقنية', 'حوكمة الأنظمة'],
                    title: 'منهجية متكاملة للاستشارات التقنية والأمن السيبراني منذ اليوم الأول',
                    summary: 'نرافق الجهات من تحليل الوضع الراهن ورسم خارطة الطريق الرقمية حتى تحصين الأنظمة ومواءمتها مع ضوابط الأمن السيبراني الوطنية.',
                    body: [
                        'يبدأ نجاح أي مشروع رقمي بقرارات معمارية وأمنية سليمة قبل بدء التنفيذ؛ لذلك توفّر تمكين التقنيات الحديثة جلسات استشارية عملية لتحليل الوضع الراهن وتحديد الفجوات وبناء خارطة طريق مرحلية واضحة.',
                        'وبالتوازي مع التخطيط والتطوير، يطبّق فريق الأمن السيبراني اختبارات تقييم الثغرات وتحصين التطبيقات والخوادم وإدارة الصلاحيات، بما يضمن موثوقية المنصات ومواءمتها مع الضوابط الوطنية المعتمدة.',
                        'ويمنح هذا التكامل بين الاستشارة والتنفيذ والحماية عملاءنا شريكاً تقنياً واحداً يواكب نموهم بثقة واستدامة.'
                    ],
                    image: '/assets/images/pages/news-consulting.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                }
            ]
        },
        en: {
            services: [
                {
                    id: 'software',
                    title: 'Custom Software Engineering',
                    shortTitle: 'Custom Software',
                    desc: 'We architect and build tailored web platforms and business applications engineered around your workflows.',
                    bullets: ['Enterprise web platforms and operational portals', 'Real-time management dashboards and reporting', 'Clean UX engineered for clarity and speed', 'Maintainable, scalable long-term architecture']
                },
                {
                    id: 'it',
                    title: 'IT Solutions & Integration',
                    shortTitle: 'IT Solutions',
                    desc: 'We connect fragmented tools and supply dependable digital infrastructure so your systems work as one.',
                    bullets: ['System integration and reliable API gateways', 'Enterprise infrastructure and network setup', 'Automated cross-department data flow', 'Ongoing operations and reliability support']
                },
                {
                    id: 'consulting',
                    title: 'Technology Consulting',
                    shortTitle: 'Tech Consulting',
                    desc: 'We partner with you before a single line of code is written to turn goals into a clear, practical roadmap.',
                    bullets: ['Current-state assessment and gap analysis', 'Solution architecture and technology selection', 'Clear scope definition and phased delivery plans', 'Technical governance and quality assurance']
                },
                {
                    id: 'cloud',
                    title: 'Cloud Services',
                    shortTitle: 'Cloud Services',
                    desc: 'We migrate and operate your platforms on elastic cloud infrastructure built to handle growth smoothly.',
                    bullets: ['Secure cloud migration with minimal downtime', 'Auto-scaling architecture for peak traffic', 'Automated backups and disaster recovery', 'Performance tuning and cloud cost optimization']
                },
                {
                    id: 'ai',
                    title: 'Artificial Intelligence & Automation',
                    shortTitle: 'Artificial Intelligence',
                    desc: 'We deploy practical AI capabilities to automate repetitive workflows and turn data into instant insight.',
                    bullets: ['Intelligent WhatsApp and digital assistants', 'Workflow automation and smart reporting', 'Actionable analytics for faster decisions', 'Seamless AI integration inside existing tools']
                },
                {
                    id: 'cyber',
                    title: 'Cyber Security',
                    shortTitle: 'Cyber Security',
                    desc: 'We assess, harden, and monitor your systems continuously to safeguard data and platform uptime.',
                    bullets: ['Vulnerability assessments and application hardening', 'Data protection and access control governance', 'Security monitoring and rapid incident response', 'Alignment with national cybersecurity standards']
                }
            ],
            projects: [
                {
                    id: 'qimam-alharamain',
                    palette: 'w-star',
                    cardTheme: 'star',
                    pattern: 'star',
                    themeClass: 'star',
                    featured: true,
                    title: 'Qimam Al-Haramain Platform',
                    sub: 'Bilisān Mubīn Initiative',
                    type: 'Enterprise Language Training Platform',
                    shortDesc: 'A comprehensive language-training platform for Authority staff, featuring interactive text, conversation, audio, and video modules.',
                    desc: 'An integrated language-training platform for staff at the General Authority for the Care of the Affairs of the Grand Mosque and the Prophet’s Mosque, featuring interactive text, dialogue, audio, and video lessons to elevate service to pilgrims.',
                    summary: 'An integrated language-training platform built for staff at the General Authority for the Care of the Affairs of the Grand Mosque and the Prophet’s Mosque, delivering interactive text, dialogue, audio, and video lessons to elevate service to pilgrims.',
                    seoTitle: 'Qimam Al-Haramain Platform (Bilisān Mubīn) — MTE Case Study',
                    seoDesc: 'Case study: how MTE engineered the 10-language Qimam Al-Haramain interactive language training platform for the General Authority for the Care of the Two Holy Mosques.',
                    liveUrl: 'https://qimamalharamain.com/',
                    clientLabel: 'Client',
                    clientName: 'General Authority for the Care of the Two Holy Mosques',
                    logo: '/assets/images/projects/qimam-alharamain/logo.png',
                    logoWidth: 260,
                    logoHeight: 137,
                    image: '/assets/images/projects/qimam-alharamain/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 848,
                    tags: ['Language Training Platform', 'Interactive Multimedia', 'Analytics & Reporting'],
                    rows: [
                        {
                            title: 'Main Learner Portal for Bilisān Mubīn',
                            text: 'A clear, structured workspace placing trainees directly in front of their learning path with rapid access to exercises, comprehensive exams, quizzes, and live practice rooms.',
                            image: '/assets/images/projects/qimam-alharamain/cover.jpg',
                            width: 1600,
                            height: 848,
                            tags: ['RTL Arabic Experience', 'Fast Track Access', 'Real-Time Notifications']
                        },
                        {
                            title: 'Complete Language Toolkit & Performance KPIs',
                            text: 'Combines pronunciation coaching, smart drills, 10-language support, KPI tracking, points and rewards, and leaderboards to sustain learner engagement.',
                            image: '/assets/images/projects/qimam-alharamain/features.jpg',
                            width: 1600,
                            height: 1060,
                            tags: ['Pronunciation Coaching', 'Smart Exercises', 'Points & Rewards', 'Leaderboard']
                        },
                        {
                            title: 'Trainee Activity & 30-Day Analytics',
                            text: 'A live management dashboard tracking pronunciation drills, conversation sessions, and daily progress through interactive charts for decision-makers.',
                            image: '/assets/images/projects/qimam-alharamain/analytics.jpg',
                            width: 1600,
                            height: 1225,
                            tags: ['30-Day Analytics', 'Pronunciation Tracking', 'Interactive Charts']
                        },
                        {
                            title: '10 Global Languages Serving Pilgrims',
                            text: 'Equips staff with practical communication skills across 10 world languages tailored to everyday hospitality scenarios in the Two Holy Mosques.',
                            image: '/assets/images/projects/qimam-alharamain/languages.jpg',
                            width: 1600,
                            height: 848,
                            tags: ['10 Global Languages', 'Structured Lessons', 'Pilgrim Hospitality']
                        }
                    ]
                },
                {
                    id: 'qimam-academy',
                    palette: 'w-sky',
                    cardTheme: 'sky',
                    pattern: 'net',
                    themeClass: 'sky net',
                    title: 'Qimam Al-Ulum Platform',
                    sub: 'Qimam Al-Ulum Languages Institute',
                    type: 'Educational Institute & Cohort Platform',
                    shortDesc: 'An institute platform showcasing programs and upcoming cohorts with online registration for in-person and remote tracks.',
                    desc: 'A comprehensive language institute platform showcasing courses, upcoming cohorts, and seamless online registration for both in-person and remote learning tracks.',
                    summary: 'An end-to-end digital platform for Qimam Al-Ulum Languages Institute enabling learners to explore programs, upcoming cohorts, and register effortlessly for on-campus or online learning—from foundations through STEP and IELTS prep.',
                    seoTitle: 'Qimam Al-Ulum Languages Institute Platform — MTE Case Study',
                    seoDesc: 'Case study: end-to-end LMS, cohort booking, and placement assessment platform built by MTE for Qimam Al-Ulum Languages Institute.',
                    liveUrl: 'https://qimam.academy/',
                    clientLabel: 'Client',
                    clientName: 'Qimam Al-Ulum Languages Institute',
                    logo: '/assets/images/projects/qimam-academy/logo.png',
                    logoWidth: 63,
                    logoHeight: 63,
                    image: '/assets/images/projects/qimam-academy/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 816,
                    tags: ['Online Registration', 'Cohort Management', 'Blended Learning'],
                    rows: [
                        {
                            title: 'Program & Cohort Discovery Experience',
                            text: 'A modern educational storefront uniting institute identity with instant browsing of upcoming cohorts, program details, cart checkout, and learner login.',
                            image: '/assets/images/projects/qimam-academy/cover.jpg',
                            width: 1600,
                            height: 816,
                            tags: ['Cohort Browsing', 'In-Person & Remote', 'Enrollment Portal']
                        },
                        {
                            title: 'Complete Learning Environment Built for Results',
                            text: 'Highlights the institute’s equipped classrooms, specialized instructors, and flexible hybrid learning options.',
                            image: '/assets/images/projects/qimam-academy/environment.jpg',
                            width: 1600,
                            height: 875,
                            tags: ['Interactive Classes', 'Specialized Instructors', 'Flexible Learning']
                        },
                        {
                            title: 'Interactive Proficiency Roadmap',
                            text: 'A visual level progression map guiding learners step-by-step from foundation to mastery while keeping milestones visible.',
                            image: '/assets/images/projects/qimam-academy/levels.jpg',
                            width: 1600,
                            height: 836,
                            tags: ['Level Progression', 'Progress Tracking', 'Clear Roadmap']
                        },
                        {
                            title: 'Track Selection, Cohorts & Placement Test',
                            text: 'Direct access to English, STEP, and IELTS preparation cohorts paired with an automated online placement assessment.',
                            image: '/assets/images/projects/qimam-academy/cohorts.jpg',
                            width: 1600,
                            height: 1119,
                            tags: ['STEP & IELTS', 'Cohort Booking', 'Placement Test']
                        },
                        {
                            title: 'Fluent Communication for Pilgrim Services',
                            text: 'Dedicated showcase for practical language empowerment tracks serving hospitality and pilgrim-facing teams.',
                            image: '/assets/images/projects/qimam-academy/guests.jpg',
                            width: 1600,
                            height: 737,
                            tags: ['Empowerment Initiative', 'Practical Communication', 'Pilgrim Services']
                        }
                    ]
                },
                {
                    id: 'zomala',
                    palette: 'w-indigo',
                    cardTheme: 'indigo',
                    pattern: 'dots',
                    themeClass: 'indigo dots',
                    title: 'Zomala',
                    sub: 'Interactive Peer Learning Community',
                    type: 'Peer Learning Community Platform',
                    shortDesc: 'A collaborative peer learning platform connecting students to share notes, request help, and grow inside a safe community.',
                    desc: 'An educational platform connecting peers to share knowledge, request support, and build measurable learning impact inside a safe, well-structured community.',
                    summary: 'A peer-to-peer educational community connecting students to exchange knowledge, study summaries, competitions, opportunities, and success stories inside a safe, structured environment.',
                    seoTitle: 'Zomala Peer Learning Platform (SAIF Silver Medalist) — MTE Case Study',
                    seoDesc: 'Explore Zomala, the interactive peer learning community engineered by MTE and awarded 2nd Place & Silver Medal at the global SAIF Innovation Fair.',
                    liveUrl: 'https://zomala.net/',
                    clientLabel: 'Platform',
                    clientName: 'Zomala',
                    logo: '/assets/images/projects/zomala/logo.png',
                    logoWidth: 62,
                    logoHeight: 70,
                    image: '/assets/images/projects/zomala/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 1002,
                    tags: ['Peer Community', 'Knowledge Sharing', 'Product & UX Design'],
                    award: 'Silver Medal · SAIF',
                    awardBadge: '2nd Place · Silver Medal — SAIF Fair',
                    awardHref: 'https://saifair.sa/',
                    awardTooltip: 'Visit SAIF Fair website',
                    awardDetail: {
                        kicker: 'Global Recognition',
                        title: '2nd Place & Silver Medal at the SAIF Security & Innovation Fair',
                        desc: 'Zomala earned 2nd place and the Silver Medal at the SAIF Security & Innovation Fair—a global competition organized by the Saudi Ministry of Interior with Tuwaiq Academy, in strategic partnership with the Ministry of Education under GSTS, bringing together 1,200+ qualified teams from 55 countries.',
                        logo: '/assets/images/projects/zomala/saif-silver-medal.png',
                        logoWidth: 144,
                        logoHeight: 144,
                        logoAlt: 'Silver Medal — SAIF Security & Innovation Fair',
                        href: 'https://saifair.sa/',
                        tooltip: 'Visit SAIF Fair website'
                    },
                    rows: [
                        {
                            title: 'Learning Together — Knowledge Made Closer',
                            text: 'A welcoming hero introducing Zomala’s mission with clear actions to join, discuss questions, and publish study summaries.',
                            image: '/assets/images/projects/zomala/cover.jpg',
                            width: 1600,
                            height: 1002,
                            tags: ['Quick Onboarding', 'Q&A Discussions', 'Study Summaries']
                        },
                        {
                            title: 'Collaborative Peer Knowledge Exchange',
                            text: 'Interactive pillars illustrating how peers share expertise, request support, and build trusted educational content together.',
                            image: '/assets/images/projects/zomala/collaboration.jpg',
                            width: 1600,
                            height: 1215,
                            tags: ['Peer Learning', 'Knowledge Sharing', 'Community Support']
                        },
                        {
                            title: 'Unified Educational Ecosystem',
                            text: 'Connects students, educators, and academic partners within one structured environment designed for lasting learning impact.',
                            image: '/assets/images/projects/zomala/ecosystem.jpg',
                            width: 1600,
                            height: 1443,
                            tags: ['Unified Ecosystem', 'Safe Environment', 'Educational Impact']
                        },
                        {
                            title: 'Interactive Map of Competitions & Opportunities',
                            text: 'Explore nationwide academic competitions and opportunities across Saudi regions with fast filtering and search.',
                            image: '/assets/images/projects/zomala/competitions-map.jpg',
                            width: 1600,
                            height: 1169,
                            tags: ['Saudi Regions Map', 'Competitions', 'Smart Filtering']
                        },
                        {
                            title: 'Success Stories from the Zomala Community',
                            text: 'Showcases authentic student journeys and real testimonials highlighting the platform’s impact on academic growth.',
                            image: '/assets/images/projects/zomala/stories.jpg',
                            width: 1600,
                            height: 911,
                            tags: ['Success Stories', 'Student Voices', 'Supportive Community']
                        }
                    ]
                },
                {
                    id: 'fleet',
                    palette: 'w-ice',
                    cardTheme: 'ice',
                    pattern: 'route',
                    themeClass: 'ice route',
                    title: 'Integrated Fleet Management System',
                    sub: 'Operations & Field Tracking Suite',
                    type: 'Fleet Operations Platform',
                    shortDesc: 'Real-time vehicle tracking, driver operations, preventive maintenance scheduling, and field dispatch in one platform.',
                    desc: 'An end-to-end operational platform giving you real-time visibility over vehicles, drivers, routes, and maintenance schedules to raise efficiency and cut operating costs.',
                    summary: 'An end-to-end digital operations suite bringing fleet management together in one place—combining an executive live dashboard, real-time vehicle map, driver, fuel, insurance & maintenance modules, client requests, and a smart official letters engine.',
                    seoTitle: 'Integrated Fleet Management & Field Operations System — MTE Products',
                    seoDesc: 'MTE Integrated Fleet Management System: live vehicle tracking map, driver & fuel operations, preventive maintenance alerts, and automated official letters.',
                    liveUrl: '',
                    clientLabel: 'System',
                    clientName: 'Fleet Management',
                    logo: '/assets/images/projects/fleet/logo.png',
                    logoWidth: 144,
                    logoHeight: 144,
                    image: '/assets/images/projects/fleet/dashboard.jpg',
                    imageWidth: 1600,
                    imageHeight: 726,
                    tags: ['Live Tracking', 'Driver Operations', 'Maintenance & Reports'],
                    features: [
                        'Live vehicle tracking, route visibility, and instant alerts',
                        'Driver profiles, shift assignments, and field performance',
                        'Preventive maintenance schedules and document reminders',
                        'Detailed fuel, utilization, and operating cost reports'
                    ],
                    rows: [
                        {
                            title: 'Executive Dashboard & Live Fleet Map',
                            text: 'Real-time operational visibility across total vehicles, daily trips, monthly revenue and expenses, safety alerts, and an interactive live map tracking fleet distribution across Saudi Arabia.',
                            image: '/assets/images/projects/fleet/dashboard.jpg',
                            width: 1600,
                            height: 726,
                            tags: ['Live Fleet Map', 'Financial KPIs', 'Real-Time Monitoring']
                        },
                        {
                            title: 'Vehicles, Drivers & Preventive Maintenance',
                            text: 'A unified hub connecting vehicle records, driver readiness and licensing, fuel cards, driving authorizations, insurance policies, and scheduled maintenance with proactive expiry alerts.',
                            image: '/assets/images/projects/fleet/vehicles.jpg',
                            width: 1600,
                            height: 717,
                            tags: ['Vehicles & Drivers', 'Fuel & Insurance', 'Preventive Maintenance']
                        },
                        {
                            title: 'Clients, Requests & Support Operations',
                            text: 'Structured CRM for corporate and individual clients, intake and triage of incoming requests through completion, and a full communication log to accelerate response times.',
                            image: '/assets/images/projects/fleet/clients.jpg',
                            width: 1600,
                            height: 728,
                            tags: ['Client Database', 'Request Triage', 'Support Log']
                        },
                        {
                            title: 'Smart Official Letters & Authorization Engine',
                            text: 'Generate official company letters and driving authorizations in seconds using customizable dynamic templates, backed by a searchable electronic archive for issued and cancelled records.',
                            image: '/assets/images/projects/fleet/letters.jpg',
                            width: 1600,
                            height: 715,
                            tags: ['Dynamic Templates', 'Instant Issuance', 'Searchable Archive']
                        }
                    ]
                },
                {
                    id: 'language',
                    palette: 'w-mint',
                    cardTheme: 'mint',
                    pattern: 'waves',
                    themeClass: 'mint waves',
                    title: 'Linguistic Empowerment Initiative',
                    sub: 'Interactive Digital Language Program',
                    type: 'Language Empowerment Platform',
                    shortDesc: 'A specialized digital program building practical language and communication mastery through flexible interactive tracks.',
                    desc: 'A specialized digital program designed to elevate practical language and communication skills for organizations and individuals through flexible interactive tracks.',
                    summary: 'An integrated digital initiative elevating practical communication skills for frontline staff serving pilgrims—combining interactive text, audio, and video lessons with AI pronunciation analysis and live impact tracking.',
                    seoTitle: 'Linguistic Empowerment Initiative Platform — MTE Case Study',
                    seoDesc: 'Case study: interactive digital language training platform with AI pronunciation coaching and real-time impact analytics built by MTE.',
                    liveUrl: 'https://1tamkeen.qimam.academy/',
                    clientLabel: 'Platform',
                    clientName: 'Tamkeen Language',
                    logo: '/assets/images/projects/language/logo.png',
                    logoWidth: 144,
                    logoHeight: 144,
                    image: '/assets/images/projects/language/cover.jpg',
                    imageWidth: 1600,
                    imageHeight: 778,
                    tags: ['Practical Language Tracks', 'Interactive Drills', 'Impact Measurement'],
                    features: [
                        'Practical language curricula tailored to service & workplace settings',
                        'Interactive audio, video, and dialogue-based drills',
                        'Pre- and post-assessments measuring tangible progress',
                        'Completion certificates and institutional impact reports'
                    ],
                    stats: [
                        { value: '153', label: 'Registered Trainees' },
                        { value: '70', label: 'Available Drills' },
                        { value: '798', label: 'Completed Drills' },
                        { value: '4.5K', label: 'Pronunciation Drills' }
                    ],
                    rows: [
                        {
                            title: 'Welcoming Portal & Multimodal Learning Paths',
                            text: 'A calm, accessible landing experience introducing the initiative with immediate access to three core learning modes: practical reading texts, audio listening drills, and interactive video lessons.',
                            image: '/assets/images/projects/language/cover.jpg',
                            width: 1600,
                            height: 778,
                            tags: ['Practical Texts', 'Audio Listening', 'Video Lessons']
                        },
                        {
                            title: 'Smart Language Toolkit & Pronunciation Analysis',
                            text: 'An interconnected suite featuring instant pronunciation feedback, AI-generated practice drills, hospitality-focused English tracks, performance charts, points, and optional leaderboards.',
                            image: '/assets/images/projects/language/features.jpg',
                            width: 1600,
                            height: 805,
                            tags: ['Pronunciation AI', 'Smart Drills', 'Rewards & Leaderboards']
                        },
                        {
                            title: 'Live Progress & Impact Analytics',
                            text: 'Real-time metrics tracking registered trainees, available and completed exercises, total learning hours, and pronunciation drill activity to measure real program impact transparently.',
                            image: '/assets/images/projects/language/stats.jpg',
                            width: 1600,
                            height: 685,
                            tags: ['Live Metrics', 'Learning Hours', 'Pronunciation Tracking']
                        },
                        {
                            title: 'Initiative News & Field Impact Stories',
                            text: 'A curated news stream documenting program launches, community partnerships, and trainee graduations—reinforcing credibility and visibility with stakeholders.',
                            image: '/assets/images/projects/language/news.jpg',
                            width: 1600,
                            height: 657,
                            tags: ['Initiative News', 'Community Partners', 'Impact Stories']
                        }
                    ]
                }
            ],
            partners: [
                {
                    name: 'General Authority for the Care of the Two Holy Mosques',
                    shortName: 'General Authority for the Two Holy Mosques',
                    sector: 'Public Sector & National Initiatives',
                    logo: '/assets/images/projects/qimam-alharamain/logo.png',
                    logoWidth: 260,
                    logoHeight: 137,
                    desc: 'A proud technology partnership delivering and operating the Qimam Al-Haramain Platform (Bilisān Mubīn Initiative) to empower frontline staff with interactive multilingual training in service of pilgrims.',
                    projectId: 'qimam-alharamain',
                    projectLabel: 'View Qimam Al-Haramain Case Study →'
                },
                {
                    name: 'Qimam Al-Ulum Languages Institute',
                    shortName: 'Qimam Al-Ulum Languages Institute',
                    sector: 'Specialized Education & Training',
                    logo: '/assets/images/projects/qimam-academy/logo.png',
                    logoWidth: 63,
                    logoHeight: 63,
                    desc: 'An ongoing collaboration powering the institute’s digital platform—streamlining program discovery, cohort scheduling, and online registration for in-person and remote learners.',
                    projectId: 'qimam-academy',
                    projectLabel: 'View Qimam Al-Ulum Case Study →'
                }
            ],
            news: [
                {
                    id: 'news-1',
                    date: '2026',
                    datePublished: '2026-01-15',
                    tab: 'Digital Platforms',
                    badge: 'Tech News • 01',
                    tags: ['Digital Transformation', 'Custom Software', 'User Experience'],
                    title: 'Building Integrated Digital Platforms for Modern Organizations',
                    summary: 'MTE continues to engineer tailored web platforms and operational portals that unify everyday workflows with real-time dashboards and seamless user experiences.',
                    body: [
                        'Modern Technologies Empowerment (MTE) continues to architect and deliver purpose-built digital platforms and portals for public entities and private enterprises across the Kingdom, streamlining complex workflows and elevating beneficiary experiences.',
                        'Our engineering approach begins with a deep assessment of operational needs before writing the first line of code—combining intuitive interfaces, real-time executive dashboards, and secure API integrations with existing infrastructure.',
                        'Across education, language empowerment, hospitality, and fleet operations, our platforms are built for long-term reliability, maintainability, and smooth scalability.'
                    ],
                    image: '/assets/images/pages/news-platforms.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                },
                {
                    id: 'news-2',
                    date: '2026',
                    datePublished: '2026-02-10',
                    tab: 'Cloud Solutions',
                    badge: 'Infrastructure • 02',
                    tags: ['Cloud Services', 'System Integration', 'Enterprise Infrastructure'],
                    title: 'Expanding Cloud Modernization & Enterprise Integration Capabilities',
                    summary: 'Elastic cloud architectures and connected infrastructure helping organizations handle peak demand smoothly with continuous backups and optimized operating costs.',
                    body: [
                        'As round-the-clock digital services become mission-critical across Saudi Arabia, MTE is expanding its cloud migration, auto-scaling architecture, and enterprise integration practices to keep client platforms fast and resilient.',
                        'Our capabilities span secure system-to-system API integration, automated backups and disaster recovery, proactive uptime monitoring, and ongoing cloud cost optimization.',
                        'By working closely alongside internal IT teams, we ensure smooth transitions to modern cloud environments with minimal disruption to live operations.'
                    ],
                    image: '/assets/images/pages/news-cloud.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                },
                {
                    id: 'news-3',
                    date: '2026',
                    datePublished: '2026-03-05',
                    tab: 'Applied AI',
                    badge: 'Innovation • 03',
                    tags: ['Artificial Intelligence', 'Automation', 'Data Analytics'],
                    title: 'Applying Practical AI & Smart Automation Across Operations',
                    summary: 'Aligned with the Year of AI 2026, MTE builds conversational WhatsApp assistants and workflow automation solutions that accelerate execution and sharpen decision-making.',
                    body: [
                        'In alignment with Saudi Arabia’s Year of AI 2026, MTE focuses on turning artificial intelligence into practical, measurable tools that remove repetitive bottlenecks and deliver real-time insight.',
                        'Our work includes Al-Musa’id Al-Raheeb—an intelligent Arabic conversational assistant operating directly over WhatsApp—alongside automated reporting pipelines, predictive analytics, and seamless AI integration within existing enterprise systems.',
                        'Every deployment prioritizes data privacy, response reliability, and clear operational value tailored to each organization’s goals.'
                    ],
                    image: '/assets/images/pages/news-ai.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                },
                {
                    id: 'news-4',
                    date: '2026',
                    datePublished: '2026-04-01',
                    tab: 'Consulting & Security',
                    badge: 'Governance • 04',
                    tags: ['Cybersecurity', 'Tech Consulting', 'System Governance'],
                    title: 'End-to-End Tech Consulting & Security-First Engineering',
                    summary: 'We partner with organizations from current-state assessment and digital roadmaps through application hardening and alignment with national cybersecurity standards.',
                    body: [
                        'Lasting digital transformation begins with sound architectural and governance decisions before development starts. MTE’s consulting practice helps leadership evaluate current systems, identify gaps, and establish clear phased delivery roadmaps.',
                        'In parallel, our cybersecurity specialists conduct vulnerability assessments, harden applications and infrastructure, and implement robust access governance aligned with Saudi Arabia’s national cybersecurity frameworks.',
                        'Bringing strategy, engineering, and security under one roof gives our clients a dependable long-term partner from initial planning through sustained operations.'
                    ],
                    image: '/assets/images/pages/news-consulting.jpg',
                    imageWidth: 1344,
                    imageHeight: 756
                }
            ]
        }
    };

    const SOCIALS = {
        x: {
            web: 'https://x.com/MTESaudi',
            androidIntent: 'intent://x.com/MTESaudi#Intent;scheme=https;package=com.twitter.android;S.browser_fallback_url=https%3A%2F%2Fx.com%2FMTESaudi;end'
        },
        linkedin: {
            web: 'https://www.linkedin.com/company/modern-technologies-empowerment/',
            androidIntent: 'intent://www.linkedin.com/company/modern-technologies-empowerment/#Intent;scheme=https;package=com.linkedin.android;S.browser_fallback_url=https%3A%2F%2Fwww.linkedin.com%2Fcompany%2Fmodern-technologies-empowerment%2F;end'
        },
        instagram: {
            web: 'https://www.instagram.com/mtesaudi/',
            androidIntent: 'intent://www.instagram.com/_u/mtesaudi/#Intent;scheme=https;package=com.instagram.android;S.browser_fallback_url=https%3A%2F%2Fwww.instagram.com%2Fmtesaudi%2F;end'
        },
        whatsapp: {
            web: 'https://wa.me/966501457671'
        },
        tiktok: {
            web: ''
        }
    };

    root.MTE_DATA = DATA;
    root.MTE_SOCIALS = SOCIALS;

    root.MTE_INIT_SOCIALS = function (scopeRoot) {
        if (typeof document === 'undefined') return;
        const scope = scopeRoot || document;
        const ua = (typeof navigator !== 'undefined' && navigator.userAgent) || '';
        const maxTouch = (typeof navigator !== 'undefined' && navigator.maxTouchPoints) || 0;
        const isIOS = /iPhone|iPod|iPad/i.test(ua) || (/Macintosh/i.test(ua) && maxTouch > 1);
        const isAndroid = /Android/i.test(ua);
        const isMobileOS = isIOS || isAndroid;
        const isAndroidInAppWebView = isAndroid && /\bwv\b/i.test(ua) && /(FBAN|FBAV|Instagram|LinkedInApp|TwitterAndroid|TikTok|BytedanceWebview|Line\/)/i.test(ua);

        scope.querySelectorAll('a[data-social]').forEach(a => {
            const key = (a.getAttribute('data-social') || '').toLowerCase();
            const entry = root.MTE_SOCIALS && root.MTE_SOCIALS[key];
            const webUrl = entry && entry.web ? entry.web : '';

            if (!webUrl) {
                a.removeAttribute('href');
                a.removeAttribute('target');
                a.removeAttribute('rel');
                a.setAttribute('aria-hidden', 'true');
                a.setAttribute('tabindex', '-1');
                a.hidden = true;
                if (a.parentElement && a.parentElement.tagName === 'LI') {
                    a.parentElement.hidden = true;
                }
                return;
            }

            a.hidden = false;
            a.removeAttribute('aria-hidden');
            a.removeAttribute('tabindex');
            a.removeAttribute('aria-disabled');
            if (a.parentElement && a.parentElement.tagName === 'LI') {
                a.parentElement.hidden = false;
            }

            if (isAndroidInAppWebView && entry.androidIntent) {
                a.setAttribute('href', entry.androidIntent);
                a.removeAttribute('target');
                a.setAttribute('rel', 'noopener noreferrer');
            } else if (isMobileOS) {
                a.setAttribute('href', webUrl);
                a.removeAttribute('target');
                a.setAttribute('rel', 'noopener noreferrer');
            } else {
                a.setAttribute('href', webUrl);
                a.setAttribute('target', '_blank');
                a.setAttribute('rel', 'noopener noreferrer');
            }
        });
    };

    if (typeof document !== 'undefined') {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => root.MTE_INIT_SOCIALS());
        } else {
            root.MTE_INIT_SOCIALS();
        }
    }
})(typeof window !== 'undefined' ? window : globalThis);
