/* Shared Bilingual Data Store for MTE Dedicated Pages (edit here to add/update items across AR & EN) */
window.MTE_DATA = {
    ar: {
        services: [
            {
                id: 'software',
                title: 'تطوير البرمجيات المخصصة',
                desc: 'نصمم ونبني منصات ويب وتطبيقات أعمال مخصصة تناسب طبيعة عملياتك وتتكامل مع أنظمتك الحالية.',
                bullets: ['منصات مؤسسية وتطبيقات ويب متكاملة', 'بوابات مستفيدين ولوحات تحكم لحظية', 'تجربة مستخدم مصممة للوضوح والسرعة', 'قابلية توسع وصيانة طويلة الأمد']
            },
            {
                id: 'it',
                title: 'حلول ومنتجات تقنية المعلومات',
                desc: 'نوفّر البنية التحتية الرقمية ونربط أنظمتك المتفرقة لتعمل كمنظومة واحدة آمنة ومستقرة.',
                bullets: ['تكامل الأنظمة وواجهات الربط البرمجي (APIs)', 'تجهيز البنية التحتية والشبكات المؤسسية', 'أتمتة تدفق البيانات بين الإدارات', 'دعم تشغيلي ومراقبة استمرارية الأعمال']
            },
            {
                id: 'consulting',
                title: 'الاستشارات التقنية والتحول الرقمي',
                desc: 'نشاركك التخطيط قبل التنفيذ لتحويل التحديات والأفكار إلى خارطة طريق عملية وميزانية واضحة.',
                bullets: ['تحليل الوضع الراهن وتحديد الفجوات التقنية', 'تصميم المعمارية الرقمية واختيار الحل الأنسب', 'إعداد نطاق العمل وخطة الإطلاق المرحلي', 'حوكمة المشاريع وضمان جودة التنفيذ']
            },
            {
                id: 'cloud',
                title: 'الخدمات السحابية',
                desc: 'ننقل أنظمتك إلى بيئة سحابية مرنة تتحمل ذروات الطلب وتخفض تكاليف التشغيل والتوقف.',
                bullets: ['ترحيل الأنظمة والبيانات إلى السحابة بأمان', 'معمارية مرنة تتوسع تلقائياً مع النمو', 'نسخ احتياطي واستعادة سريعة للكوارث', 'تحسين الأداء وإدارة التكلفة السحابية']
            },
            {
                id: 'ai',
                title: 'الذكاء الاصطناعي والأتمتة',
                desc: 'نطبّق حلول الذكاء الاصطناعي العملية لأتمتة المهام اليومية واستخلاص رؤى فورية من بياناتك.',
                bullets: ['مساعدون أذكياء عبر واتساب والقنوات الرقمية', 'أتمتة المهام المتكررة وتقارير الأداء الذكية', 'تحليل البيانات لدعم اتخاذ القرار', 'دمج نماذج الذكاء الاصطناعي داخل أنظمتك']
            },
            {
                id: 'cyber',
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
                tags: ['مجتمع تفاعلي', 'مشاركة المعرفة', 'تصميم وتجربة مستخدم'],
                award: 'الميدالية الفضية · مسابقة سيف'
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
        news: [
            {
                id: 'news-1',
                date: '2026',
                title: 'تطوير منظومات ومنصات رقمية متكاملة لتمكين الجهات',
                summary: 'تواصل تمكين التقنيات الحديثة بناء منصات ويب وبوابات مؤسسية مخصصة تربط العمليات اليومية بلوحات متابعة لحظية وتجربة مستخدم عالية الكفاءة.',
                body: [
                    'تواصل شركة تمكين التقنيات الحديثة (MTE) تطوير منصات وبوابات رقمية مصممة خصيصاً لطبيعة عمل الجهات الحكومية وشركات القطاع الخاص، بما يتيح أتمتة الإجراءات ورفع جودة الخدمات المقدمة للمستفيدين.',
                    'وتعتمد منهجيتنا الهندسية على فهم سير العمل الفعلي قبل كتابة السطر الأول من الكود، مع بناء واجهات واضحة ولوحات تقارير لحظية وتكامل سلس مع الأنظمة القائمة عبر واجهات برمجية آمنة.',
                    'وتعكس مشاريعنا القائمة في قطاعات التعليم والتدريب وخدمة ضيوف الرحمن وإدارة العمليات التزامنا بتقديم حلول عملية قابلة للتوسع ومستدامة التشغيل.'
                ],
                image: 'assets/bg/svc-software.jpg'
            },
            {
                id: 'news-2',
                date: '2026',
                title: 'توسيع قدرات البنية السحابية والتكامل التقني للمنشآت',
                summary: 'حلول سحابية مرنة وبنية تحتية مترابطة تمنح المنشآت جاهزية عالية في أوقات الذروة، مع نسخ احتياطي مستمر وكفاءة أفضل في تكاليف التشغيل.',
                body: [
                    'مع تسارع التحول الرقمي وتزايد الاعتماد على الخدمات الإلكترونية على مدار الساعة، توسّع تمكين التقنيات الحديثة خدماتها في الترحيل السحابي وبناء المعماريات المرنة القادرة على التوسع التلقائي عند ذروات الاستخدام.',
                    'وتشمل المنظومة ربط الأنظمة المتفرقة عبر بوابات تكامل موثوقة، وتطبيق سياسات النسخ الاحتياطي والاستعادة السريعة للكوارث، إلى جانب تحسين الأداء وإدارة التكلفة السحابية بكفاءة واضحة.',
                    'ويعمل فريقنا جنباً إلى جنب مع فرق تقنية المعلومات لدى العملاء لضمان انتقال آمن ومستقر دون تعطيل استمرارية الأعمال.'
                ],
                image: 'assets/bg/svc-cloud.jpg'
            },
            {
                id: 'news-3',
                date: '2026',
                title: 'توظيف الذكاء الاصطناعي والأتمتة الذكية في خدمة الأعمال والأفراد',
                summary: 'تزامناً مع عام الذكاء الاصطناعي 2026، نطوّر مساعدين أذكياء عبر واتساب والقنوات الرقمية وأدوات أتمتة عملية تسرّع الإنجاز وتدعم اتخاذ القرار.',
                body: [
                    'مواكبةً لعام الذكاء الاصطناعي 2026، تركّز تمكين التقنيات الحديثة على تحويل تقنيات الذكاء الاصطناعي من مفاهيم نظرية إلى أدوات عملية ملموسة ترفع كفاءة الفرق وتختصر الوقت في المهام المتكررة.',
                    'ويبرز ضمن منتجاتنا «المساعد الرهيب» الذي يقدّم تجربة محادثة طبيعية باللغة العربية مباشرة عبر واتساب، إلى جانب حلول أتمتة التقارير وتحليل البيانات ودمج نماذج الذكاء الاصطناعي داخل أنظمة المنشآت.',
                    'ونحرص في كل تطبيق ذكي على موثوقية المخرجات وحماية خصوصية البيانات ومواءمة الحلول مع الاحتياج التشغيلي الحقيقي للعميل.'
                ],
                image: 'assets/bg/services-bg.jpg'
            },
            {
                id: 'news-4',
                date: '2026',
                title: 'منهجية متكاملة للاستشارات التقنية والأمن السيبراني منذ اليوم الأول',
                summary: 'نرافق الجهات من تحليل الوضع الراهن ورسم خارطة الطريق الرقمية حتى تحصين الأنظمة ومواءمتها مع ضوابط الأمن السيبراني الوطنية.',
                body: [
                    'يبدأ نجاح أي مشروع رقمي بقرارات معمارية وأمنية سليمة قبل بدء التنفيذ؛ لذلك توفّر تمكين التقنيات الحديثة جلسات استشارية عملية لتحليل الوضع الراهن وتحديد الفجوات وبناء خارطة طريق مرحلية واضحة.',
                    'وبالتوازي مع التخطيط والتطوير، يطبّق فريق الأمن السيبراني اختبارات تقييم الثغرات وتحصين التطبيقات والخوادم وإدارة الصلاحيات، بما يضمن موثوقية المنصات ومواءمتها مع الضوابط الوطنية المعتمدة.',
                    'ويمنح هذا التكامل بين الاستشارة والتنفيذ والحماية عملاءنا شريكاً تقنياً واحداً يواكب نموهم بثقة واستدامة.'
                ],
                image: 'assets/bg/svc-consulting.jpg'
            }
        ]
    },
    en: {
        services: [
            {
                id: 'software',
                title: 'Custom Software Engineering',
                desc: 'We architect and build tailored web platforms and business applications engineered around your workflows.',
                bullets: ['Enterprise web platforms and operational portals', 'Real-time management dashboards and reporting', 'Clean UX engineered for clarity and speed', 'Maintainable, scalable long-term architecture']
            },
            {
                id: 'it',
                title: 'IT Solutions & Integration',
                desc: 'We connect fragmented tools and supply dependable digital infrastructure so your systems work as one.',
                bullets: ['System integration and reliable API gateways', 'Enterprise infrastructure and network setup', 'Automated cross-department data flow', 'Ongoing operations and reliability support']
            },
            {
                id: 'consulting',
                title: 'Technology Consulting',
                desc: 'We partner with you before a single line of code is written to turn goals into a clear, practical roadmap.',
                bullets: ['Current-state assessment and gap analysis', 'Solution architecture and technology selection', 'Clear scope definition and phased delivery plans', 'Technical governance and quality assurance']
            },
            {
                id: 'cloud',
                title: 'Cloud Services',
                desc: 'We migrate and operate your platforms on elastic cloud infrastructure built to handle growth smoothly.',
                bullets: ['Secure cloud migration with minimal downtime', 'Auto-scaling architecture for peak traffic', 'Automated backups and disaster recovery', 'Performance tuning and cloud cost optimization']
            },
            {
                id: 'ai',
                title: 'Artificial Intelligence & Automation',
                desc: 'We deploy practical AI capabilities to automate repetitive workflows and turn data into instant insight.',
                bullets: ['Intelligent WhatsApp and digital assistants', 'Workflow automation and smart reporting', 'Actionable analytics for faster decisions', 'Seamless AI integration inside existing tools']
            },
            {
                id: 'cyber',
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
                tags: ['Peer Community', 'Knowledge Sharing', 'Product & UX Design'],
                award: 'Silver Medal · SAIF'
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
        news: [
            {
                id: 'news-1',
                date: '2026',
                title: 'Building Integrated Digital Platforms for Modern Organizations',
                summary: 'MTE continues to engineer tailored web platforms and operational portals that unify everyday workflows with real-time dashboards and seamless user experiences.',
                body: [
                    'Modern Technologies Empowerment (MTE) continues to architect and deliver purpose-built digital platforms and portals for public entities and private enterprises across the Kingdom, streamlining complex workflows and elevating beneficiary experiences.',
                    'Our engineering approach begins with a deep assessment of operational needs before writing the first line of code—combining intuitive interfaces, real-time executive dashboards, and secure API integrations with existing infrastructure.',
                    'Across education, language empowerment, hospitality, and fleet operations, our platforms are built for long-term reliability, maintainability, and smooth scalability.'
                ],
                image: '../assets/bg/svc-software.jpg'
            },
            {
                id: 'news-2',
                date: '2026',
                title: 'Expanding Cloud Modernization & Enterprise Integration Capabilities',
                summary: 'Elastic cloud architectures and connected infrastructure helping organizations handle peak demand smoothly with continuous backups and optimized operating costs.',
                body: [
                    'As round-the-clock digital services become mission-critical across Saudi Arabia, MTE is expanding its cloud migration, auto-scaling architecture, and enterprise integration practices to keep client platforms fast and resilient.',
                    'Our capabilities span secure system-to-system API integration, automated backups and disaster recovery, proactive uptime monitoring, and ongoing cloud cost optimization.',
                    'By working closely alongside internal IT teams, we ensure smooth transitions to modern cloud environments with minimal disruption to live operations.'
                ],
                image: '../assets/bg/svc-cloud.jpg'
            },
            {
                id: 'news-3',
                date: '2026',
                title: 'Applying Practical AI & Smart Automation Across Operations',
                summary: 'Aligned with the Year of AI 2026, MTE builds conversational WhatsApp assistants and workflow automation solutions that accelerate execution and sharpen decision-making.',
                body: [
                    'In alignment with Saudi Arabia’s Year of AI 2026, MTE focuses on turning artificial intelligence into practical, measurable tools that remove repetitive bottlenecks and deliver real-time insight.',
                    'Our work includes Al-Musa’id Al-Raheeb—an intelligent Arabic conversational assistant operating directly over WhatsApp—alongside automated reporting pipelines, predictive analytics, and seamless AI integration within existing enterprise systems.',
                    'Every deployment prioritizes data privacy, response reliability, and clear operational value tailored to each organization’s goals.'
                ],
                image: '../assets/bg/services-bg.jpg'
            },
            {
                id: 'news-4',
                date: '2026',
                title: 'End-to-End Tech Consulting & Security-First Engineering',
                summary: 'We partner with organizations from current-state assessment and digital roadmaps through application hardening and alignment with national cybersecurity standards.',
                body: [
                    'Lasting digital transformation begins with sound architectural and governance decisions before development starts. MTE’s consulting practice helps leadership evaluate current systems, identify gaps, and establish clear phased delivery roadmaps.',
                    'In parallel, our cybersecurity specialists conduct vulnerability assessments, harden applications and infrastructure, and implement robust access governance aligned with Saudi Arabia’s national cybersecurity frameworks.',
                    'Bringing strategy, engineering, and security under one roof gives our clients a dependable long-term partner from initial planning through sustained operations.'
                ],
                image: '../assets/bg/svc-consulting.jpg'
            }
        ]
    }
};

