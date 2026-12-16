/* Shared Bilingual Data Store for MTE Dedicated Pages (edit here to add/update items across AR & EN) */
window.MTE_DATA = {
    ar: {
        services: [
            {
                title: 'تطوير البرمجيات المخصصة',
                desc: 'نصمم ونبني منصات ويب وتطبيقات أعمال مخصصة تناسب طبيعة عملياتك وتتكامل مع أنظمتك الحالية.',
                bullets: ['منصات مؤسسية وتطبيقات ويب متكاملة', 'بوابات مستفيدين ولوحات تحكم لحظية', 'تجربة مستخدم مصممة للوضوح والسرعة', 'قابلية توسع وصيانة طويلة الأمد']
            },
            {
                title: 'حلول ومنتجات تقنية المعلومات',
                desc: 'نوفّر البنية التحتية الرقمية ونربط أنظمتك المتفرقة لتعمل كمنظومة واحدة آمنة ومستقرة.',
                bullets: ['تكامل الأنظمة وواجهات الربط البرمجي (APIs)', 'تجهيز البنية التحتية والشبكات المؤسسية', 'أتمتة تدفق البيانات بين الإدارات', 'دعم تشغيلي ومراقبة استمرارية الأعمال']
            },
            {
                title: 'الاستشارات التقنية والتحول الرقمي',
                desc: 'نشاركك التخطيط قبل التنفيذ لتحويل التحديات والأفكار إلى خارطة طريق عملية وميزانية واضحة.',
                bullets: ['تحليل الوضع الراهن وتحديد الفجوات التقنية', 'تصميم المعمارية الرقمية واختيار الحل الأنسب', 'إعداد نطاق العمل وخطة الإطلاق المرحلي', 'حوكمة المشاريع وضمان جودة التنفيذ']
            },
            {
                title: 'الخدمات السحابية',
                desc: 'ننقل أنظمتك إلى بيئة سحابية مرنة تتحمل ذروات الطلب وتخفض تكاليف التشغيل والتوقف.',
                bullets: ['ترحيل الأنظمة والبيانات إلى السحابة بأمان', 'معمارية مرنة تتوسع تلقائياً مع النمو', 'نسخ احتياطي واستعادة سريعة للكوارث', 'تحسين الأداء وإدارة التكلفة السحابية']
            },
            {
                title: 'الذكاء الاصطناعي والأتمتة',
                desc: 'نطبّق حلول الذكاء الاصطناعي العملية لأتمتة المهام اليومية واستخلاص رؤى فورية من بياناتك.',
                bullets: ['مساعدون أذكياء عبر واتساب والقنوات الرقمية', 'أتمتة المهام المتكررة وتقارير الأداء الذكية', 'تحليل البيانات لدعم اتخاذ القرار', 'دمج نماذج الذكاء الاصطناعي داخل أنظمتك']
            },
            {
                title: 'الأمن السيبراني',
                desc: 'نقيّم أنظمتك ونحصّنها ونراقبها باستمرار لحماية بياناتك وموثوقية منصاتك أمام التهديدات المتجددة.',
                bullets: ['تقييم الثغرات وتحصين التطبيقات والخوادم', 'حماية البيانات وإدارة الصلاحيات والوصول', 'مراقبة أمنية واستجابة سريعة للحوادث', 'المواءمة مع ضوابط الأمن السيبراني الوطنية']
            }
        ],
        projects: [
            {
                id: 'qimam-alharamain',
                palette: 'w-ice',
                featured: true,
                title: 'منصة قمم الحرمين',
                sub: 'مبادرة بلسان مبين',
                desc: 'منصة تدريب لغوي متكاملة للعاملين في الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي، بتدريبات تفاعلية تشمل النصوص والمحادثات والمقاطع الصوتية والمرئية لرفع جودة التواصل مع ضيوف الرحمن.',
                clientLabel: 'العميل',
                clientName: 'الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي',
                logo: 'assets/projects/logo-haramain.png',
                image: 'assets/projects/qimam-alharamain.jpg',
                tags: ['منصة تدريب لغوي', 'محتوى تفاعلي متعدد اللغات', 'لوحات تقارير وتحليلات']
            },
            {
                id: 'qimam-academy',
                palette: 'w-mint',
                title: 'منصة قمم العلوم',
                sub: 'معهد قمم العلوم للغات',
                desc: 'منصة معهد لغات متكاملة تعرض البرامج والدفعات القادمة وتتيح التسجيل الإلكتروني السلس حضورياً أو عن بُعد، مع إدارة المسارات والمستويات.',
                clientLabel: 'العميل',
                clientName: 'معهد قمم العلوم للغات',
                logo: 'assets/projects/logo-qimam.png',
                image: 'assets/projects/qimam-academy.jpg',
                tags: ['التسجيل الإلكتروني', 'إدارة الدفعات والمسارات', 'التعليم المدمج']
            },
            {
                id: 'zomala',
                palette: 'w-sand',
                title: 'زملاء',
                sub: 'مجتمع معرفي تفاعلي',
                desc: 'منصة تعليمية تربط الزملاء ببعضهم لمشاركة المعرفة وطلب الدعم الأكاديمي وصناعة أثر تعليمي إيجابي داخل مجتمع رقمي آمن ومنظم.',
                clientLabel: 'المنصة',
                clientName: 'زملاء',
                logo: 'assets/projects/logo-zomala.png',
                image: 'assets/projects/zomala.jpg',
                tags: ['مجتمع تفاعلي', 'مشاركة المعرفة', 'تصميم وتجربة مستخدم']
            }
        ],
        products: [
            {
                id: 'fleet',
                scene: 'fleet',
                title: 'نظام إدارة الأسطول المتكامل',
                desc: 'منظومة رقمية شاملة تمنحك رؤية لحظية كاملة لمركباتك وسائقيك وعملياتك الميدانية، لرفع الكفاءة وتقليل التكاليف التشغيلية وتفادي الأعطال المفاجئة.',
                features: ['تتبع لحظي للمركبات والمسارات والتنبيهات الفورية', 'إدارة ملفات السائقين والورديات والأداء الميداني', 'جدولة الصيانة الدورية وتنبيهات انتهاء الوثائق', 'تقارير استهلاك الوقود والتكلفة التشغيلية التفصيلية'],
                image: ''
            },
            {
                id: 'umrah',
                scene: 'umrah',
                title: 'نظام إدارة عمليات العمرة',
                desc: 'حل تقني متكامل صُمم خصيصاً لشركات ومؤسسات العمرة لتنظيم برامج التفويج والسكن والنقل ومتابعة رحلة المعتمر من لحظة الوصول حتى المغادرة بدقة عالية.',
                features: ['إدارة برامج العمرة وحجوزات السكن والنقل في شاشة واحدة', 'تنظيم خطط التفويج والحافلات وتوزيع المجموعات', 'متابعة ميدانية لحظية لحالة المعتمرين والمشرفين', 'تقارير تشغيلية جاهزة للجهات التنظيمية والإدارة'],
                image: ''
            },
            {
                id: 'assistant',
                scene: 'assistant',
                title: 'المساعد الرهيب',
                desc: 'مساعد ذكي مدعوم بالذكاء الاصطناعي يعمل مباشرة عبر واتساب لخدمات الأفراد، يقدّم استجابات فورية ويسهّل إنجاز المهام والطلبات اليومية بأسلوب طبيعي وسريع.',
                features: ['تفاعل فوري باللغة العربية الطبيعية عبر واتساب دون تطبيق إضافي', 'أتمتة الردود والاستفسارات وتنظيم المهام اليومية', 'ربط مرن مع الخدمات والأنظمة الخارجية حسب الاحتياج', 'متاح على مدار الساعة بسرعة استجابة عالية وموثوقية'],
                image: ''
            },
            {
                id: 'qudurat',
                scene: 'qudurat',
                title: 'منصة سوبر قدرات',
                desc: 'منصة تدريبية متقدمة لتأهيل الطلاب لاختبار القدرات العامة عبر اختبارات محاكية للواقع وبنوك أسئلة ذكية وتقارير تحليلية تكشف نقاط القوة والفرص.',
                features: ['اختبارات تجريبية محاكية لبيئة وتوقيت الاختبار الفعلي', 'تحليل ذكي لأداء الطالب حسب الأقسام والمهارات', 'مسارات تدريب مخصصة للتركيز على نقاط التحسين', 'لوحة متابعة فورية للتقدم والنتائج'],
                image: ''
            },
            {
                id: 'language',
                scene: 'language',
                title: 'مبادرة التمكين اللغوي',
                desc: 'برنامج ومنصة رقمية متخصصة لتطوير المهارات اللغوية والتواصل العملي للجهات والأفراد، عبر مسارات تدريبية تفاعلية مرنة وتقييم مستمر للأثر.',
                features: ['مسارات لغوية عملية مصممة لبيئات العمل والضيافة', 'تدريبات تفاعلية صوتية ومرئية ونصية متدرجة', 'تقييمات قبلية وبعدية لقياس تطور المستوى بدقة', 'شهادات وتقارير إنجاز للجهات والمستفيدين'],
                image: ''
            }
        ],
        partners: [
            {
                name: 'الهيئة العامة للعناية بشؤون المسجد الحرام والمسجد النبوي',
                sector: 'القطاع الحكومي والمبادرات الوطنية',
                logo: 'assets/projects/logo-haramain.png',
                desc: 'شراكة تقنية مشرّفة في بناء وتشغيل «منصة قمم الحرمين — مبادرة بلسان مبين» للتدريب اللغوي التفاعلي للعاملين في خدمة ضيوف الرحمن، بما يعزز جودة التواصل والارتقاء بتجربة الزوار والمعتمرين.',
                projectId: 'qimam-alharamain',
                projectLabel: 'استعرض عمل منصة قمم الحرمين ←'
            },
            {
                name: 'معهد قمم العلوم للغات',
                sector: 'التعليم والتدريب المتخصص',
                logo: 'assets/projects/logo-qimam.png',
                desc: 'تعاون مستمر لتطوير المنصة الرقمية للمعهد وتسهيل رحلة المتدرب من استعراض البرامج والدفعات حتى التسجيل الإلكتروني والمتابعة التعليمية حضورياً وعن بُعد.',
                projectId: 'qimam-academy',
                projectLabel: 'استعرض عمل منصة قمم العلوم ←'
            }
        ],
        sectors: [
            { title: 'الجهات الحكومية', desc: 'بناء منصات ومبادرات وطنية موثوقة متوافقة مع مستهدفات التحول الرقمي ورؤية السعودية 2030.' },
            { title: 'الشركات والقطاع الخاص', desc: 'أنظمة تشغيلية مخصصة وحلول سحابية وذكاء اصطناعي لرفع الكفاءة وتسريع نمو الأعمال.' },
            { title: 'التعليم والتدريب', desc: 'منصات تعليمية وتدريبية تفاعلية وإدارة دفعات ومجتمعات تعلم رقمية عالية الجاهزية.' },
            { title: 'الضيافة وخدمة ضيوف الرحمن', desc: 'حلول متخصصة لعمليات العمرة والتفويج والتدريب اللغوي وتجربة المستفيدين.' }
        ],
        news: [
            {
                id: 'news-1',
                date: '2026',
                title: 'لوريم إيبسوم: إطلاق منظومة رقمية جديدة لتمكين الجهات',
                summary: 'لوريم إيبسوم دولور سيت أميت، نص تجريبي مؤقت يوضح شكل وتنسيق تفاصيل الخبر في هذه المساحة، ويمكن استبداله لاحقاً بتفاصيل الخبر الفعلي والإنجازات التقنية للشركة.',
                body: [
                    'لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسكينغ إيليت. هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، حيث يمكنك كتابة تفاصيل الخبر الصحفي كاملة دون تقييد مساحة الصفحة الرئيسية.',
                    'تم تصميم هذه الصفحة لتمنح كل خبر مساحة قراءة مريحة وواضحة، مع صورة رئيسية كاملة وإمكانية مشاركة رابط الخبر مباشرة عبر الشبكات الاجتماعية مثل لينكدإن وإكس.',
                    'لوريم إيبسوم دولور سيت أميت، يمكنك تعديل محتوى هذا الخبر أو إضافة أخبار جديدة بسهولة من ملف البيانات الموحد assets/shared/data.js.'
                ],
                image: 'assets/bg/svc-software.jpg'
            },
            {
                id: 'news-2',
                date: '2026',
                title: 'لوريم إيبسوم: توقيع شراكة تقنية لتوسيع الحلول السحابية',
                summary: 'لوريم إيبسوم دولور سيت أميت، كونسيكتيتور أديبيسكينغ إيليت. نص تجريبي مؤقت يستعرض تفاصيل الشراكة الجديدة وأثرها في رفع كفاءة البنية التحتية والخدمات الرقمية.',
                body: [
                    'لوريم إيبسوم دولور سيت أميت، نص تجريبي يوضح عرض تفاصيل الشراكات الاستراتيجية والاتفاقيات التقنية التي تبرمها تمكين التقنيات الحديثة مع الجهات والشركات.',
                    'يتيح التصميم الموحّد إبراز أهداف الشراكة ونطاق العمل والمخرجات المتوقعة بصورة مؤسسية مرتبة وواضحة للزوار والشركاء.'
                ],
                image: 'assets/bg/svc-cloud.jpg'
            },
            {
                id: 'news-3',
                date: '2026',
                title: 'لوريم إيبسوم: مبادرة جديدة لتوظيف الذكاء الاصطناعي في الأعمال',
                summary: 'لوريم إيبسوم دولور سيت أميت، نص تجريبي يوضح كيفية عرض أخبار الذكاء الاصطناعي والأتمتة الذكية ضمن واجهة تفاعلية حديثة ومتناسقة مع هوية الموقع.',
                body: [
                    'لوريم إيبسوم دولور سيت أميت، تزامناً مع عام الذكاء الاصطناعي 2026، يمكنك استعراض مبادرات الشركة ومنتجاتها المعتمدة على الذكاء الاصطناعي بالتفصيل في هذه المساحة.',
                    'تشمل المساحة إمكانية إضافة عدة فقرات، اقتباسات، أو نتائج ومؤشرات أداء لكل مبادرة فور جاهزيتها.'
                ],
                image: 'assets/bg/services-bg.jpg'
            },
            {
                id: 'news-4',
                date: '2026',
                title: 'لوريم إيبسوم: مشاركة الشركة في ملتقى الابتكار التقني',
                summary: 'لوريم إيبسوم دولور سيت أميت، نص تجريبي مؤقت لتغطية مشاركات تمكين التقنيات الحديثة في المؤتمرات والملتقيات التقنية واستعراض أحدث المنتجات والحلول.',
                body: [
                    'لوريم إيبسوم دولور سيت أميت، مساحة مخصصة لتوثيق حضور تمكين التقنيات الحديثة في المؤتمرات والملتقيات التقنية داخل المملكة وخارجها.',
                    'يمكنك استبدال الصورة والفقرات بتغطية الفعالية الفعلية وأبرز اللقاءات والمنتجات التي تم استعراضها في الجناح.'
                ],
                image: 'assets/bg/svc-consulting.jpg'
            }
        ]
    },
    en: {
        services: [
            {
                title: 'Custom Software Engineering',
                desc: 'We architect and build tailored web platforms and business applications engineered around your workflows.',
                bullets: ['Enterprise web platforms and operational portals', 'Real-time management dashboards and reporting', 'Clean UX engineered for clarity and speed', 'Maintainable, scalable long-term architecture']
            },
            {
                title: 'IT Solutions & Integration',
                desc: 'We connect fragmented tools and supply dependable digital infrastructure so your systems work as one.',
                bullets: ['System integration and reliable API gateways', 'Enterprise infrastructure and network setup', 'Automated cross-department data flow', 'Ongoing operations and reliability support']
            },
            {
                title: 'Technology Consulting',
                desc: 'We partner with you before a single line of code is written to turn goals into a clear, practical roadmap.',
                bullets: ['Current-state assessment and gap analysis', 'Solution architecture and technology selection', 'Clear scope definition and phased delivery plans', 'Technical governance and quality assurance']
            },
            {
                title: 'Cloud Services',
                desc: 'We migrate and operate your platforms on elastic cloud infrastructure built to handle growth smoothly.',
                bullets: ['Secure cloud migration with minimal downtime', 'Auto-scaling architecture for peak traffic', 'Automated backups and disaster recovery', 'Performance tuning and cloud cost optimization']
            },
            {
                title: 'Artificial Intelligence & Automation',
                desc: 'We deploy practical AI capabilities to automate repetitive workflows and turn data into instant insight.',
                bullets: ['Intelligent WhatsApp and digital assistants', 'Workflow automation and smart reporting', 'Actionable analytics for faster decisions', 'Seamless AI integration inside existing tools']
            },
            {
                title: 'Cyber Security',
                desc: 'We assess, harden, and monitor your systems continuously to safeguard data and platform uptime.',
                bullets: ['Vulnerability assessments and application hardening', 'Data protection and access control governance', 'Security monitoring and rapid incident response', 'Alignment with national cybersecurity standards']
            }
        ],
        projects: [
            {
                id: 'qimam-alharamain',
                palette: 'w-ice',
                featured: true,
                title: 'Qimam Al-Haramain Platform',
                sub: 'Bilisān Mubīn Initiative',
                desc: 'An integrated language-training platform for staff at the General Authority for the Care of the Affairs of the Grand Mosque and the Prophet’s Mosque, featuring interactive text, dialogue, audio, and video lessons to elevate service to pilgrims.',
                clientLabel: 'Client',
                clientName: 'General Authority for the Care of the Two Holy Mosques',
                logo: '../assets/projects/logo-haramain.png',
                image: '../assets/projects/qimam-alharamain.jpg',
                tags: ['Language Training Platform', 'Interactive Multimedia', 'Analytics & Reporting']
            },
            {
                id: 'qimam-academy',
                palette: 'w-mint',
                title: 'Qimam Al-Ulum Platform',
                sub: 'Qimam Al-Ulum Languages Institute',
                desc: 'A comprehensive language institute platform showcasing courses, upcoming cohorts, and seamless online registration for both in-person and remote learning tracks.',
                clientLabel: 'Client',
                clientName: 'Qimam Al-Ulum Languages Institute',
                logo: '../assets/projects/logo-qimam.png',
                image: '../assets/projects/qimam-academy.jpg',
                tags: ['Online Registration', 'Cohort Management', 'Blended Learning']
            },
            {
                id: 'zomala',
                palette: 'w-sand',
                title: 'Zomala',
                sub: 'Interactive Peer Learning Community',
                desc: 'An educational platform connecting peers to share knowledge, request support, and build measurable learning impact inside a safe, well-structured community.',
                clientLabel: 'Platform',
                clientName: 'Zomala',
                logo: '../assets/projects/logo-zomala.png',
                image: '../assets/projects/zomala.jpg',
                tags: ['Peer Community', 'Knowledge Sharing', 'Product & UX Design']
            }
        ],
        products: [
            {
                id: 'fleet',
                scene: 'fleet',
                title: 'Integrated Fleet Management System',
                desc: 'An end-to-end operational platform giving you real-time visibility over vehicles, drivers, routes, and maintenance schedules to raise efficiency and cut operating costs.',
                features: ['Live vehicle tracking, route visibility, and instant alerts', 'Driver profiles, shift assignments, and field performance', 'Preventive maintenance schedules and document reminders', 'Detailed fuel, utilization, and operating cost reports'],
                image: ''
            },
            {
                id: 'umrah',
                scene: 'umrah',
                title: 'Umrah Operations Management System',
                desc: 'A purpose-built digital suite for Umrah service providers to orchestrate groups, accommodation, transport, and pilgrim journeys smoothly from arrival through departure.',
                features: ['Unified management of Umrah packages, hotels, and transport', 'Smart group dispatching, bus scheduling, and allocations', 'Real-time field tracking for supervisors and pilgrim groups', 'Compliance-ready operational and executive reporting'],
                image: ''
            },
            {
                id: 'assistant',
                scene: 'assistant',
                title: 'Al-Musa’id Al-Raheeb',
                desc: 'An AI-powered assistant over WhatsApp built for individual services, delivering instant natural responses and streamlining everyday tasks without extra apps.',
                features: ['Natural conversational experience directly inside WhatsApp', 'Automated responses, smart guidance, and task handling', 'Flexible integration with external APIs and services', '24/7 availability with fast, dependable response times'],
                image: ''
            },
            {
                id: 'qudurat',
                scene: 'qudurat',
                title: 'Super Qudurat Platform',
                desc: 'An advanced test-prep platform preparing students for aptitude exams through realistic simulations, curated question banks, and smart diagnostic analytics.',
                features: ['Timed exam simulations mirroring real test conditions', 'Skill-by-skill diagnostic analytics highlighting weak areas', 'Personalized practice pathways to boost scores faster', 'Clear student and mentor progress dashboards'],
                image: ''
            },
            {
                id: 'language',
                scene: 'language',
                title: 'Linguistic Empowerment Initiative',
                desc: 'A specialized digital program designed to elevate practical language and communication skills for organizations and individuals through flexible interactive tracks.',
                features: ['Practical language curricula tailored to service & workplace settings', 'Interactive audio, video, and dialogue-based drills', 'Pre- and post-assessments measuring tangible progress', 'Completion certificates and institutional impact reports'],
                image: ''
            }
        ],
        partners: [
            {
                name: 'General Authority for the Care of the Two Holy Mosques',
                sector: 'Public Sector & National Initiatives',
                logo: '../assets/projects/logo-haramain.png',
                desc: 'A proud technology partnership delivering and operating the Qimam Al-Haramain Platform (Bilisān Mubīn Initiative) to empower frontline staff with interactive multilingual training in service of pilgrims.',
                projectId: 'qimam-alharamain',
                projectLabel: 'View Qimam Al-Haramain Case Study →'
            },
            {
                name: 'Qimam Al-Ulum Languages Institute',
                sector: 'Specialized Education & Training',
                logo: '../assets/projects/logo-qimam.png',
                desc: 'An ongoing collaboration powering the institute’s digital platform—streamlining program discovery, cohort scheduling, and online registration for in-person and remote learners.',
                projectId: 'qimam-academy',
                projectLabel: 'View Qimam Al-Ulum Case Study →'
            }
        ],
        sectors: [
            { title: 'Government & Public Sector', desc: 'Dependable national platforms and digital transformation initiatives aligned with Saudi Vision 2030.' },
            { title: 'Enterprise & Private Sector', desc: 'Custom operational systems, cloud modernization, and applied AI designed for measurable ROI.' },
            { title: 'Education & Training', desc: 'Interactive learning platforms, cohort administration, and safe peer-to-peer digital communities.' },
            { title: 'Hospitality & Pilgrim Services', desc: 'Specialized Umrah operations, dispatching, multilingual training, and guest experience systems.' }
        ],
        news: [
            {
                id: 'news-1',
                date: '2026',
                title: 'Lorem Ipsum: Launching Our Next-Generation Enterprise Platform',
                summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Replace this placeholder text with your real announcement.',
                body: [
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                    'This dedicated newsroom gives every announcement full reading space without crowding the main landing page, including deep links you can share directly on LinkedIn or X.',
                    'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Update or add stories anytime inside assets/shared/data.js.'
                ],
                image: '../assets/bg/svc-software.jpg'
            },
            {
                id: 'news-2',
                date: '2026',
                title: 'Lorem Ipsum: New Strategic Alliance for Scalable Cloud Solutions',
                summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
                body: [
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. This placeholder space is ready for strategic alliance announcements, MOUs, and enterprise partnership stories.',
                    'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.'
                ],
                image: '../assets/bg/svc-cloud.jpg'
            },
            {
                id: 'news-3',
                date: '2026',
                title: 'Lorem Ipsum: Applied AI Initiative to Accelerate Digital Operations',
                summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
                body: [
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Highlight MTE’s applied AI launches, research milestones, and Year of AI 2026 initiatives with rich multi-paragraph coverage.',
                    'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.'
                ],
                image: '../assets/bg/services-bg.jpg'
            },
            {
                id: 'news-4',
                date: '2026',
                title: 'Lorem Ipsum: MTE Showcases Enterprise Solutions at Tech Summit',
                summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
                body: [
                    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Use this template to cover exhibitions, conferences, keynote sessions, and live demos hosted by MTE.',
                    'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit.'
                ],
                image: '../assets/bg/svc-consulting.jpg'
            }
        ]
    }
};

