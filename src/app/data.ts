export type Lang = 'en' | 'ar';
export interface ArchNode { step: string; sub: string; tag?: string; detail?: string; }
export interface ExpItem {
  id: string;
  year: string;
  icon: string;
  active?: boolean;
  status: Record<Lang, string>;
  when: Record<Lang, string>;
  role: Record<Lang, string>;
  org: Record<Lang, string>;
  d: Record<Lang, string>;
  tags: string[];
}
export interface Project {
  id: string; img?: string; video?: string; url?: string; live?: string; icon?: string; kind: 'client' | 'product' | 'company' | 'enterprise'; soon?: boolean;
  /** case study: concrete points about his own work (2 to 4). Leave undefined while unknown. */
  did?: Record<Lang, string[]>;
  /** case study: real outcome or status. Leave undefined until he has a real one. */
  outcome?: Record<Lang, string>;
  /** enterprise systems: high-level architecture flow (3 nodes). */
  arch?: Record<Lang, ArchNode[]>;
  /** enterprise systems: concise technical constraints / capabilities. */
  constraints?: Record<Lang, string[]>;
  name: Record<Lang, string>; role: Record<Lang, string>; desc: Record<Lang, string>; stack: string[];
}
export const PROJECTS: Project[] = [
  { id: 'wasla', img: 'media/wasla.jpg', video: 'media/wasla.mp4', url: 'doctorui.runasp.net', live: 'https://doctorui.runasp.net/login', kind: 'product',
    name: { en: 'Wasla', ar: 'وصلة' }, role: { en: 'Healthcare SaaS · My product', ar: 'منصة صحية SaaS · منتجي الخاص' },
    desc: { en: 'Role-based platform for doctor discovery, appointments, clinic operations and patient and reception workflows. Admin portals, permissions, bilingual UX.', ar: 'منصة بصلاحيات للأدوار: البحث عن الأطباء، المواعيد، إدارة العيادات، وشغل المرضى والاستقبال. لوحات أدمن وصلاحيات وواجهة بلغتين.' },
    did: { en: ['Built the role-based flows for doctors, reception and patients', 'Admin portals, permissions and route guards', 'Bilingual UX with RTL/LTR'], ar: ['بنيت مسارات الأدوار للدكتور والاستقبال والمريض', 'بوابات الإدارة والصلاحيات وحراس المسارات', 'تجربة ثنائية اللغة مع RTL/LTR'] },
    outcome: { en: 'Live demo environment with accounts per role', ar: 'بيئة تجريبية شغالة بحسابات لكل دور' },
    stack: ['Angular 21', 'TypeScript', 'RxJS', 'Route Guards', 'RTL/LTR'] },
  { id: 'avokatoo', img: 'media/avokatoo.jpg', video: 'media/avokatoo.mp4', url: 'avokatoo.com', live: 'https://avokatoo.com/', kind: 'client',
    name: { en: 'Avokatoo', ar: 'أفوكاتو' }, role: { en: 'Legal services marketplace', ar: 'منصة خدمات قانونية' },
    desc: { en: 'Lawyer discovery, consultation requests, and separate client, lawyer and admin workspaces with guarded routes.', ar: 'البحث عن المحامين، طلبات الاستشارة، ومساحات منفصلة للعميل والمحامي والأدمن بمسارات محمية.' },
    did: { en: ['Developed a modular platform for lawyer discovery and consultation requests', 'Separate client, lawyer and admin workspaces', 'Guarded routes and a responsive UI'], ar: ['طورت منصة موديولار للبحث عن المحامين وطلبات الاستشارة', 'مساحات منفصلة للعميل والمحامي والأدمن', 'حراس مسارات وواجهة متجاوبة'] },
    outcome: { en: 'Live at avokatoo.com', ar: 'شغال على avokatoo.com' },
    stack: ['Angular 21', 'Standalone Components', 'REST APIs'] },
  { id: 'elmostafa', img: 'media/elmostafa.jpg', video: 'media/elmostafa.mp4', url: 'elmostafafruits.com', live: 'https://elmostafafruits.com', kind: 'client',
    name: { en: 'El Mostafa', ar: 'المصطفى' }, role: { en: 'B2B corporate platform + CMS · Client', ar: 'منصة شركة B2B ولوحة تحكم · عميل' },
    desc: { en: 'Corporate site with a product catalog, quotation forms and a permission-protected dashboard for managing content and inquiries.', ar: 'موقع شركة بكتالوج منتجات ونماذج طلب عروض أسعار ولوحة تحكم محمية بالصلاحيات لإدارة المحتوى والطلبات.' },
    did: { en: ['Built the corporate site with a product catalog and quotation forms', 'Permission-protected admin dashboard for site content and inquiries', 'State handled with NgRx'], ar: ['بنيت موقع الشركة بكتالوج منتجات ونماذج عروض أسعار', 'لوحة تحكم محمية بالصلاحيات للمحتوى والاستفسارات', 'إدارة الحالة بـ NgRx'] },
    outcome: { en: 'Live at elmostafafruits.com', ar: 'شغال على elmostafafruits.com' },
    stack: ['Angular 21', 'NgRx', 'Reactive Forms'] },
  { id: 'nexogen', img: 'media/nexogen.jpg', video: 'media/nexogen.mp4', url: 'nexogen-brown.vercel.app', live: 'https://nexogen-brown.vercel.app', kind: 'client',
    name: { en: 'Nexogen', ar: 'نيكسوجين' }, role: { en: 'Pharma product showcase · Client', ar: 'عرض منتجات أدوية · عميل' },
    desc: { en: 'Animated, responsive product showcase with product-detail routes and Arabic/English switching.', ar: 'عرض منتجات متحرك ومتجاوب مع صفحات تفاصيل لكل منتج وتبديل بين العربي والإنجليزي.' },
    did: { en: ['Developed the animated, responsive product showcase', 'Product-detail routes', 'Arabic/English switching with ngx-translate, animation with GSAP'], ar: ['طورت عرض المنتجات المتحرك والمتجاوب', 'صفحات تفاصيل المنتج', 'تبديل عربي/إنجليزي بـ ngx-translate وحركة بـ GSAP'] },
    outcome: { en: 'Live at nexogen-brown.vercel.app', ar: 'شغال على nexogen-brown.vercel.app' },
    stack: ['Angular 21', 'GSAP', 'ngx-translate'] },
  { id: 'zytonaa', img: 'media/zytonaa.jpg', video: 'media/zytonaa.mp4', url: 'zytonaa.com · local build', kind: 'client',
    name: { en: 'Zytonaa', ar: 'زيتونة' }, role: { en: 'Business website + content admin', ar: 'موقع شركة ولوحة إدارة محتوى' },
    desc: { en: 'Public product and content pages with a guarded admin area: content management, translation controls and editing workflows.', ar: 'صفحات منتجات ومحتوى عامة ومنطقة إدارة محمية: إدارة المحتوى والترجمة وسير التحرير.' },
    did: { en: ['Created the public product and content pages', 'Guarded administration area with role/permission guards', 'Content management, translation controls and editing workflows'], ar: ['عملت صفحات المنتجات والمحتوى العامة', 'منطقة إدارة محمية بحراس الأدوار والصلاحيات', 'إدارة المحتوى وأدوات الترجمة وسير التعديل'] },
    outcome: { en: 'Code on GitHub', ar: 'الكود على GitHub' },
    stack: ['Angular 19', 'Reactive Forms', 'Role Guards'] },
  { id: 'devora', video: 'media/devora.mp4', url: 'devora-sa.com', live: 'https://devora-sa.com', kind: 'client',
    name: { en: 'DEVORA', ar: 'DEVORA' }, role: { en: 'Software studio website', ar: 'موقع استوديو برمجيات' },
    desc: { en: 'Studio website with an authenticated dashboard and project pages.', ar: 'موقع استوديو بلوحة تحكم بتسجيل دخول وصفحات للمشاريع.' },
    did: { en: ['Software-studio website', 'Authenticated dashboard', 'Project pages'], ar: ['موقع استوديو برمجيات', 'لوحة تحكم بتسجيل دخول', 'صفحات المشاريع'] },
    stack: ['Angular', 'Auth', 'Dashboard'] },
  { id: 'ufap', kind: 'product', soon: true,
    name: { en: 'Universal Frontend Agent Pro', ar: 'Universal Frontend Agent Pro' }, role: { en: 'AI skills pack for frontend devs · v3.0', ar: 'باقة مهارات AI لمطوري الفرونت إند · v3.0' },
    desc: { en: 'A pack of 16 AI engineering skills for frontend and Angular developers, built for tools like Claude Code and Cursor.', ar: 'باقة من 16 مهارة AI لمطوري الفرونت إند وAngular، متصممة لأدوات زي Claude Code وCursor.' },
    stack: ['16 skills', 'Angular', 'Claude Code', 'Cursor'] },
  { id: 'atlo', video: 'media/atlo.mp4', url: 'atlo-five.vercel.app', live: 'https://atlo-five.vercel.app', kind: 'company',
    name: { en: 'ATLO', ar: 'ATLO' }, role: { en: 'Tech solutions company', ar: 'شركة حلول تقنية' },
    desc: { en: 'A company that turns anything into tech solutions. Its portfolio includes Wasla and Avokatoo.', ar: 'شركة بتحول أي حاجة لحلول تقنية. من شغلها وصلة وأفوكاتو.' },
    stack: ['Wasla', 'Avokatoo'] },
  { id: 'qcontrol', kind: 'enterprise', icon: 'fa-solid fa-people-line',
    name: { en: 'Q-Control / Q-System', ar: 'Q-Control / Q-System' }, role: { en: 'Queue operations & kiosk', ar: 'إدارة الطوابير والكيوسك' },
    desc: { en: 'Queue and branch operations at NileTronix: role-based branch admin, service and queue workflows, kiosk screens.', ar: 'إدارة الطوابير والفروع في NileTronix: إدارة الفروع بالصلاحيات، سير الخدمة والطوابير، وشاشات الكيوسك.' },
    constraints: {
      en: ['Multi-branch', 'Kiosk UX', 'RBAC & Guards', 'Live Queue State'],
      ar: ['متعدد الفروع', 'شاشات كيوسك', 'صلاحيات الأدوار', 'حالة طابور لحظية'],
    },
    arch: {
      en: [
        { step: 'Kiosk & Displays', sub: 'Self-service & branch screens', tag: 'Angular UI', detail: 'Touch-friendly self-service ticket issuance and live branch display boards built for continuous daily operation.' },
        { step: 'Queue Workflows', sub: 'Service routing & live state', tag: 'Signals · RxJS', detail: 'Reactive service routing, counter assignments, and live queue transitions coordinated with Angular Signals and RxJS.' },
        { step: 'Branch Admin', sub: 'Role-based permissions & guards', tag: 'Route Guards', detail: 'Permission-aware branch administration separating operator, supervisor, and branch manager capabilities.' },
      ],
      ar: [
        { step: 'الكيوسك والشاشات', sub: 'الخدمة الذاتية وشاشات الفروع', tag: 'Angular UI', detail: 'واجهات لمس للخدمة الذاتية وإصدار التذاكر وشاشات عرض الفروع المصممة للتشغيل اليومي المستمر.' },
        { step: 'سير الطوابير', sub: 'توجيه الخدمة والحالة اللحظية', tag: 'Signals · RxJS', detail: 'توجيه الخدمات وتوزيع الشبابيك وتحديثات الطوابير اللحظية باستخدام Angular Signals وRxJS.' },
        { step: 'إدارة الفروع', sub: 'صلاحيات الأدوار وحماية المسارات', tag: 'Route Guards', detail: 'لوحة إدارة فروع محمية بالصلاحيات تفصل بين صلاحيات الموظف والمشرف ومدير الفرع.' },
      ],
    },
    stack: ['Angular 21', 'Signals', 'RxJS', 'Guards'] },
  { id: 'survey', kind: 'enterprise', icon: 'fa-solid fa-square-poll-vertical',
    name: { en: 'Feedback & Survey Platform', ar: 'منصة التقييمات والاستبيانات' }, role: { en: 'Multi-branch feedback', ar: 'تقييمات متعددة الفروع' },
    desc: { en: 'Feedback and survey platform at NileTronix: configurable questionnaires, QR public surveys, reporting dashboards.', ar: 'منصة التقييمات والاستبيانات في NileTronix: استبيانات قابلة للتخصيص، استبيانات عامة بـ QR، ولوحات تقارير.' },
    constraints: {
      en: ['QR Public Entry', 'Dynamic Forms', 'Multi-branch', 'Visual Reports'],
      ar: ['دخول بـ QR', 'نماذج ديناميكية', 'متعدد الفروع', 'تقارير مرئية'],
    },
    arch: {
      en: [
        { step: 'QR Public Surveys', sub: 'Direct customer entry', tag: 'Public Flow', detail: 'Frictionless public survey routes launched via branch QR codes without requiring customer login.' },
        { step: 'Questionnaire Engine', sub: 'Configurable reactive forms', tag: 'Reactive Forms', detail: 'Schema-driven Angular Reactive Forms supporting configurable questions, validation rules, and bilingual labels.' },
        { step: 'Reporting Dashboards', sub: 'Aggregated feedback charts', tag: 'Chart.js', detail: 'Branch-level satisfaction summaries and trend visualizations built with Chart.js for management review.' },
      ],
      ar: [
        { step: 'استبيانات QR العامة', sub: 'دخول مباشر للمستخدم', tag: 'Public Flow', detail: 'مسارات استبيان عامة سريعة تفتح مباشرة عبر QR في الفروع بدون الحاجة لتسجيل دخول العميل.' },
        { step: 'محرك الاستبيانات', sub: 'نماذج تفاعلية قابلة للتخصيص', tag: 'Reactive Forms', detail: 'نماذج Angular Reactive Forms ديناميكية تدعم تخصيص الأسئلة وقواعد التحقق واللغتين.' },
        { step: 'لوحات التقارير', sub: 'رسوم بيانية وملخصات التقييم', tag: 'Chart.js', detail: 'ملخصات رضا العملاء ورسوم بيانية للمقارنة بين الفروع باستخدام Chart.js.' },
      ],
    },
    stack: ['Angular 21', 'Reactive Forms', 'Chart.js'] },
  { id: 'traffic', kind: 'enterprise', icon: 'fa-solid fa-map-location-dot',
    name: { en: 'Traffic Monitoring & Live Maps', ar: 'مراقبة المرور والخرائط اللحظية' }, role: { en: 'Real-time + offline maps', ar: 'بيانات لحظية وخرائط أوفلاين' },
    desc: { en: 'Traffic monitoring at NileTronix: live streaming data on responsive maps, plus offline maps for closed networks.', ar: 'مراقبة المرور في NileTronix: بيانات لحظية متدفقة على خرائط متجاوبة، وخرائط أوفلاين للشبكات المغلقة.' },
    constraints: {
      en: ['SignalR & MQTT', 'Closed Networks', 'Offline Map Tiles', 'Off-Main-Thread'],
      ar: ['SignalR و MQTT', 'شبكات مغلقة', 'خرائط أوفلاين', 'معالجة بالخلفية'],
    },
    arch: {
      en: [
        { step: 'Live Streams', sub: 'SignalR & MQTT ingestion', tag: 'SignalR · MQTT', detail: 'Continuous real-time telemetry ingestion from traffic feeds with resilient connection handling.' },
        { step: 'Local Processing', sub: 'Web Workers & IndexedDB cache', tag: 'Workers · IDB', detail: 'Heavy stream parsing offloaded to Web Workers while map tiles and snapshots cache locally in IndexedDB.' },
        { step: 'Responsive Maps', sub: 'Live & offline closed networks', tag: 'Leaflet Maps', detail: 'Responsive Leaflet map layers capable of running both online and inside air-gapped closed networks.' },
      ],
      ar: [
        { step: 'تدفق لحظي', sub: 'استقبال عبر SignalR و MQTT', tag: 'SignalR · MQTT', detail: 'استقبال مستمر للبيانات اللحظية من مصادر المرور مع معالجة مرنة للاتصال.' },
        { step: 'معالجة محلية', sub: 'Web Workers وتخزين IndexedDB', tag: 'Workers · IDB', detail: 'نقل المعالجة الثقيلة لـ Web Workers للحفاظ على سلاسة الواجهة مع تخزين الخرائط محلياً في IndexedDB.' },
        { step: 'خرائط متجاوبة', sub: 'خرائط لحظية وأوفلاين للشبكات المغلقة', tag: 'Leaflet Maps', detail: 'طبقات خرائط Leaflet متجاوبة تعمل بكفاءة أونلاين وكذلك أوفلاين داخل الشبكات المغلقة.' },
      ],
    },
    stack: ['SignalR', 'MQTT', 'Leaflet', 'IndexedDB', 'Web Workers'] },
  { id: 'npark', kind: 'enterprise', icon: 'fa-solid fa-square-parking',
    name: { en: 'NPark Smart Parking', ar: 'NPark للمواقف الذكية' }, role: { en: 'Parking dashboard', ar: 'لوحة مواقف ذكية' },
    desc: { en: 'Smart parking dashboard at NileTronix: live occupancy, entry and exit, ticketing, memberships and analytics.', ar: 'لوحة المواقف الذكية في NileTronix: الإشغال اللحظي، الدخول والخروج، التذاكر، الاشتراكات والتحليلات.' },
    constraints: {
      en: ['Live Occupancy', 'Gate Operations', 'NgRx + Signals', 'Operational BI'],
      ar: ['إشغال لحظي', 'عمليات البوابات', 'NgRx + Signals', 'تحليلات تشغيلية'],
    },
    arch: {
      en: [
        { step: 'Entry, Exit & Tickets', sub: 'Gate operations & ticketing', tag: 'PrimeNG UI', detail: 'Operator consoles for gate monitoring, ticket issuance, entry/exit logs, and exception handling.' },
        { step: 'Live Occupancy', sub: 'Signals & NgRx state layer', tag: 'Signals · NgRx', detail: 'Predictable centralized state combining NgRx stores with fine-grained Angular Signals for live bay counts.' },
        { step: 'Memberships & Analytics', sub: 'Subscriptions & operational charts', tag: 'Chart.js', detail: 'Subscription management paired with revenue, peak-hour, and utilization charts.' },
      ],
      ar: [
        { step: 'الدخول والخروج والتذاكر', sub: 'عمليات البوابات وإصدار التذاكر', tag: 'PrimeNG UI', detail: 'واجهات تشغيل لمراقبة البوابات وإصدار التذاكر وسجلات الدخول والخروج.' },
        { step: 'الإشغال اللحظي', sub: 'إدارة الحالة بـ Signals و NgRx', tag: 'Signals · NgRx', detail: 'إدارة حالة منظمة تجمع بين NgRx وAngular Signals لمتابعة الإشغال لحظياً بدون بطء.' },
        { step: 'الاشتراكات والتحليلات', sub: 'العضويات ولوحات التحليل', tag: 'Chart.js', detail: 'إدارة الاشتراكات والعضويات مع لوحات تحليلية لأوقات الذروة ومعدلات الاستخدام.' },
      ],
    },
    stack: ['Angular 20', 'Signals', 'NgRx', 'PrimeNG', 'Chart.js'] },
  { id: 'qbooking', kind: 'enterprise', icon: 'fa-solid fa-calendar-check',
    name: { en: 'QBooking', ar: 'QBooking' }, role: { en: 'Appointment booking', ar: 'حجز مواعيد' },
    desc: { en: 'Appointment booking at NileTronix: multi-step clinic and doctor booking, slots, forms and API scheduling.', ar: 'حجز المواعيد في NileTronix: حجز عيادات وأطباء متعدد الخطوات، المواعيد المتاحة، النماذج والجدولة عبر API.' },
    constraints: {
      en: ['Multi-step Wizard', 'Slot Validation', 'Reactive Forms', 'REST Scheduling'],
      ar: ['مسار متعدد الخطوات', 'فحص المواعيد', 'نماذج تفاعلية', 'جدولة REST'],
    },
    arch: {
      en: [
        { step: 'Clinic & Doctor Flow', sub: 'Multi-step discovery', tag: 'Stepper Flow', detail: 'Guided multi-step selection across specialties, clinics, and doctors with clear step recovery.' },
        { step: 'Slots & Forms', sub: 'Availability & registration', tag: 'Reactive Forms', detail: 'Real-time slot availability checks paired with validated patient registration forms.' },
        { step: 'API Scheduling', sub: 'REST booking confirmation', tag: 'REST APIs', detail: 'End-to-end booking submission, conflict handling, and confirmation states via REST APIs.' },
      ],
      ar: [
        { step: 'العيادات والأطباء', sub: 'مسار اختيار متعدد الخطوات', tag: 'Stepper Flow', detail: 'مسار حجز واضح متعدد الخطوات لاختيار التخصص والعيادة والطبيب مع سهولة الرجوع.' },
        { step: 'المواعيد والنماذج', sub: 'الأوقات المتاحة ونماذج التسجيل', tag: 'Reactive Forms', detail: 'عرض الأوقات المتاحة لحظياً مع نماذج تسجيل وتحقق دقيقة للبيانات.' },
        { step: 'الجدولة عبر API', sub: 'تأكيد الحجز عبر REST APIs', tag: 'REST APIs', detail: 'إرسال الحجز ومعالجة التعارضات وحالات التأكيد عبر REST APIs.' },
      ],
    },
    stack: ['Angular 20', 'Reactive Forms', 'REST APIs'] },
];

export const T = {
  nav: {
    work: { en: 'Work', ar: 'الشغل' },
    about: { en: 'About', ar: 'عني' },
    exp: { en: 'Experience', ar: 'الخبرة' },
    contact: { en: 'Contact', ar: 'تواصل' },
    toggle: { en: 'عربي', ar: 'EN' },
    toggleAria: { en: 'Switch language to Arabic', ar: 'التبديل إلى اللغة الإنجليزية' },
    skip: { en: 'Skip to main content', ar: 'تخطي إلى المحتوى الرئيسي' },
    primaryNav: { en: 'Primary navigation', ar: 'التنقل الرئيسي' },
    menuOpen: { en: 'Open navigation menu', ar: 'فتح قائمة التنقل' },
    menuClose: { en: 'Close navigation menu', ar: 'إغلاق قائمة التنقل' },
    pageTitle: { en: 'Mahmoud Doma — Angular Frontend Engineer', ar: 'محمود دومة — مهندس Angular Frontend' },
  },
  hero: {
    name: { en: 'Mahmoud Doma', ar: 'محمود دومة' },
    tag: { en: 'Angular Frontend Engineer | Enterprise Web Apps & SaaS', ar: 'مهندس Angular Frontend | تطبيقات ويب للمؤسسات وSaaS' },
    loc: { en: 'Cairo, Egypt · Open to remote & relocation', ar: 'القاهرة، مصر · متاح للعمل عن بعد أو الانتقال' },
    city: { en: 'Cairo, Egypt', ar: 'القاهرة، مصر' },
    ctaWork: { en: 'View Work', ar: 'شوف الشغل' },
    ctaContact: { en: 'Get in touch', ar: 'تواصل معايا' },
    hint: { en: 'Move your light', ar: 'حرّك الضوء' },
    scroll: { en: 'Scroll', ar: 'انزل' },
  },
  sys: {
    label: { en: 'NILETRONIX', ar: 'NILETRONIX' },
    title: { en: 'Systems', ar: 'الأنظمة' },
    sub: { en: 'Enterprise work at NileTronix. Described, not shown: no client screens or data.', ar: 'شغل مؤسسي في NileTronix. وصف فقط، من غير شاشات أو بيانات العملاء.' },
    badge: { en: '5 Systems · NDA', ar: '5 أنظمة · NDA' },
    flow: { en: 'Architecture blueprint', ar: 'المخطط المعماري' },
    inspectHint: { en: 'Click any stage to inspect', ar: 'اضغط على أي مرحلة للتفاصيل' },
    nodeFocus: { en: 'Engineering focus', ar: 'التركيز الهندسي' },
    constraints: { en: 'System constraints', ar: 'التحديات والقيود' },
    stack: { en: 'Tech stack', ar: 'التقنيات' },
    nda: { en: 'Blueprint only · No client UI', ar: 'مخطط فقط · بدون واجهات عملاء' },
  },
  work: {
    label: { en: 'PORTFOLIO', ar: 'معرض الأعمال' },
    title: { en: 'Selected work', ar: 'شغل مختار' },
    sub: { en: 'Flagship products and client platforms built end to end. Explore the highlights or open any full case study.', ar: 'منتجات رئيسية ومنصات عملاء مبنية من الأول للآخر. استعرض أبرز المشاريع أو افتح أي تفاصيل كاملة.' },
    moreTitle: { en: 'More builds & archive', ar: 'مشاريع أخرى وأرشيف' },
    moreSub: { en: 'Hover to preview · click for full case study', ar: 'قف بالماوس للمعاينة · اضغط للتفاصيل' },
    preview: { en: 'Preview', ar: 'معاينة' },
    what: { en: 'What it is', ar: 'إيه هو' },
    did: { en: 'What I did', ar: 'عملت إيه' },
    outcome: { en: 'Outcome', ar: 'النتيجة' },
    stack: { en: 'Stack', ar: 'التقنيات' },
    details: { en: 'Case study', ar: 'التفاصيل' },
    close: { en: 'Close', ar: 'إغلاق' },
    prev: { en: 'Previous', ar: 'السابق' },
    next: { en: 'Next', ar: 'التالي' },
    featured: { en: 'Featured', ar: 'مميز' },
    all: { en: 'All', ar: 'الكل' },
    products: { en: 'Products', ar: 'منتجات' },
    clients: { en: 'Client work', ar: 'شغل عملاء' },
    companies: { en: 'Company', ar: 'شركات' },
    gapRole: { en: 'Add 2 to 4 points about your role here', ar: 'ضيف 2 لـ 4 نقاط عن دورك هنا' },
    gapOutcome: { en: 'Add a real outcome here', ar: 'ضيف نتيجة حقيقية هنا' },
    click: { en: 'Click the screen to open the site', ar: 'اضغط على الشاشة لفتح الموقع' },
    live: { en: 'Open live site', ar: 'افتح الموقع' },
    enterprise: { en: 'Employer work · details only', ar: 'شغل شركة · وصف فقط' },
    product: { en: 'Own product', ar: 'منتج خاص' },
    company: { en: 'Company', ar: 'شركة' },
    soon: { en: 'Link coming soon', ar: 'الرابط قريباً' },
    client: { en: 'Client / independent', ar: 'عميل / مستقل' },
  },
  about: {
    label: { en: 'PROFILE', ar: 'نبذة' },
    title: { en: 'About', ar: 'عني' },
    bio: { en: "I'm Mahmoud Doma — an Angular Frontend Engineer who takes products from blank screen to production. I build enterprise systems, SaaS platforms, and client apps with clean architecture, fast screens, and interfaces that feel genuinely native in Arabic and English.",
           ar: 'أنا محمود دومة — مهندس Angular Frontend ببني المنتجات من الصفر لحد الإطلاق. بشتغل على أنظمة مؤسسية ومنصات SaaS ومشاريع عملاء بمعمارية نضيفة وأداء سريع، وواجهات بتشتغل بسلاسة وطبيعية في العربي والإنجليزي.' },
    years: { en: 'Years of Angular', ar: 'سنين Angular' },
    yearsSub: { en: 'Production web apps & enterprise SaaS', ar: 'تطبيقات ويب إنتاجية وأنظمة مؤسسية' },
    projects: { en: 'Shipped builds & systems', ar: 'مشاريع وأنظمة مُسلّمة' },
    projectsSub: { en: '8 client & SaaS apps + 5 enterprise platforms', ar: '8 تطبيقات ومنتجات + 5 أنظمة مؤسسية' },
    langs: { en: 'Native Bilingual UX', ar: 'تجربة ثنائية اللغة أصلية' },
    langsSub: { en: 'True RTL & LTR architecture, zero hacks', ar: 'معمارية RTL و LTR حقيقية بدون ترقيع' },
    skillsT: { en: 'Toolbox & Languages', ar: 'الأدوات ولغات البرمجة' },
    status: { en: 'Open to remote & relocation', ar: 'متاح للعمل عن بعد أو الانتقال' },
    snap: [
      { k: { en: 'Role', ar: 'التخصص' }, v: { en: 'Angular Frontend Engineer · End-to-End UI', ar: 'مهندس Angular Frontend · واجهات متكاملة' } },
      { k: { en: 'Location', ar: 'الموقع' }, v: { en: 'Cairo, Egypt · UTC+2', ar: 'القاهرة، مصر · UTC+2' } },
      { k: { en: 'Focus', ar: 'التركيز' }, v: { en: 'Clean Architecture · Real-time · Bilingual UX', ar: 'معمارية نضيفة · بيانات لحظية · RTL و LTR' } },
    ],
  },
  exp: {
    label: { en: 'JOURNEY', ar: 'الرحلة' },
    title: { en: 'Experience', ar: 'الخبرة' },
    sub: {
      en: 'From independent client builds and ERP rollouts to leading enterprise Angular systems end to end.',
      ar: 'من مشاريع العملاء المستقلة وتجهيز أنظمة ERP إلى قيادة أنظمة Angular مؤسسية من البداية للنهاية.',
    },
    badge: { en: '2023 → Now · 3 Stops', ar: '2023 ← الآن · 3 محطات' },
    items: [
      {
        id: 'freelance',
        year: '2023',
        icon: 'fa-solid fa-laptop-code',
        active: true,
        status: { en: 'Ongoing', ar: 'مستمر' },
        when: { en: '2023 - Now', ar: '2023 - الآن' },
        role: { en: 'Freelance Frontend Developer', ar: 'مطور Frontend فريلانس' },
        org: { en: 'Independent · Remote', ar: 'مستقل · عن بعد' },
        d: {
          en: 'Angular websites and app interfaces for healthcare, legal services and B2B companies, from architecture to deployment.',
          ar: 'مواقع وواجهات Angular لقطاعات الصحة والخدمات القانونية وشركات B2B، من المعمارية للنشر.',
        },
        tags: ['Angular', 'Healthcare', 'Legal', 'B2B'],
      },
      {
        id: 'izam',
        year: '2024',
        icon: 'fa-solid fa-gears',
        active: false,
        status: { en: 'Completed', ar: 'مكتمل' },
        when: { en: 'Apr - Oct 2024', ar: 'أبريل - أكتوبر 2024' },
        role: { en: 'Software Implementer', ar: 'Software Implementer' },
        org: { en: 'Izam, Inc. · Giza', ar: 'Izam, Inc. · الجيزة' },
        d: {
          en: 'Customized ERP client-facing screens with HTML, CSS and JavaScript; workflow validation, migration checks and go-live support.',
          ar: 'تخصيص شاشات ERP للعملاء بـ HTML وCSS وJavaScript، مع مراجعة سير العمل والترحيل ودعم الإطلاق.',
        },
        tags: ['ERP Screens', 'HTML / CSS / JS', 'Migration', 'Go-Live'],
      },
      {
        id: 'niletronix',
        year: '2025',
        icon: 'fa-solid fa-building',
        active: true,
        status: { en: 'Current', ar: 'حالي' },
        when: { en: 'Aug 2025 - Now', ar: 'أغسطس 2025 - الآن' },
        role: { en: 'Angular Frontend Developer', ar: 'مطور Angular Frontend' },
        org: { en: 'NileTronix · Cairo', ar: 'NileTronix · القاهرة' },
        d: {
          en: 'Sole frontend developer across queue management, surveys, traffic operations, smart parking and bookings. SignalR/MQTT live data, offline maps, permission-aware routing.',
          ar: 'مطور الفرونت إند الوحيد لأنظمة الطوابير والاستبيانات والمرور والمواقف والحجوزات. بيانات لحظية SignalR/MQTT وخرائط أوفلاين وراوتينج بالصلاحيات.',
        },
        tags: ['Angular 20–21', 'SignalR / MQTT', 'Offline Maps', 'Permissions'],
      },
    ] as ExpItem[],
  },
  contact: {
    label: { en: 'CONTACT', ar: 'تواصل' },
    big1: { en: 'Get in', ar: 'تواصل' },
    big2: { en: 'touch.', ar: 'معايا.' },
    sub: { en: 'Open to remote roles, relocation and freelance projects.', ar: 'متاح لوظائف عن بعد أو انتقال وشغل فريلانس.' },
    direct: { en: 'Direct channels', ar: 'تواصل مباشر' },
    profiles: { en: 'Profiles', ar: 'الحسابات' },
    wa: { en: 'WhatsApp', ar: 'واتساب' },
    waSub: { en: 'Fastest reply', ar: 'أسرع رد' },
    mail: { en: 'Email', ar: 'إيميل' },
    copy: { en: 'Copy', ar: 'نسخ' },
    copied: { en: 'Copied', ar: 'تم النسخ' },
    loc: { en: 'Cairo, Egypt · UTC+2', ar: 'القاهرة، مصر · UTC+2' },
    top: { en: 'Back to top', ar: 'للأعلى' },
  },
};
export const SKILLS = ['Angular 19-21', 'TypeScript', 'RxJS', 'Signals', 'NgRx', 'SignalR', 'MQTT', 'Leaflet', 'IndexedDB', 'Web Workers', 'PrimeNG', 'Chart.js', 'GSAP', 'RTL / i18n', 'Vitest'];
export interface SkillGroup { icon: string; title: Record<Lang, string>; items: string[]; }
export const SKILL_GROUPS: SkillGroup[] = [
  { icon: 'fa-solid fa-layer-group', title: { en: 'Core & State', ar: 'الأساس وإدارة الحالة' }, items: ['Angular 19-21', 'TypeScript', 'RxJS', 'Signals', 'NgRx'] },
  { icon: 'fa-solid fa-bolt', title: { en: 'Real-time & Offline', ar: 'البيانات اللحظية والأوفلاين' }, items: ['SignalR', 'MQTT', 'Leaflet', 'IndexedDB', 'Web Workers'] },
  { icon: 'fa-solid fa-sliders', title: { en: 'UI, Motion & Quality', ar: 'الواجهة والحركة والجودة' }, items: ['PrimeNG', 'Chart.js', 'GSAP', 'RTL / i18n', 'Vitest'] },
];

export interface ToolboxItem { name: string; icon: string; }
export const TOOLBOX_ROWS: [ToolboxItem[], ToolboxItem[]] = [
  [
    { name: 'Angular 19–21', icon: 'fa-brands fa-angular' },
    { name: 'TypeScript', icon: 'fa-solid fa-code' },
    { name: 'JavaScript', icon: 'fa-brands fa-js' },
    { name: 'HTML5', icon: 'fa-brands fa-html5' },
    { name: 'CSS3 / SCSS', icon: 'fa-brands fa-sass' },
    { name: 'RxJS', icon: 'fa-solid fa-wave-square' },
    { name: 'Signals', icon: 'fa-solid fa-bolt' },
    { name: 'NgRx', icon: 'fa-solid fa-cubes' },
  ],
  [
    { name: 'SignalR', icon: 'fa-solid fa-tower-broadcast' },
    { name: 'MQTT', icon: 'fa-solid fa-satellite-dish' },
    { name: 'Leaflet Maps', icon: 'fa-solid fa-map-location-dot' },
    { name: 'IndexedDB', icon: 'fa-solid fa-database' },
    { name: 'Web Workers', icon: 'fa-solid fa-microchip' },
    { name: 'PrimeNG', icon: 'fa-solid fa-layer-group' },
    { name: 'Chart.js', icon: 'fa-solid fa-chart-line' },
    { name: 'GSAP', icon: 'fa-solid fa-wand-magic-sparkles' },
    { name: 'RTL / i18n', icon: 'fa-solid fa-language' },
    { name: 'Vitest', icon: 'fa-solid fa-flask' },
    { name: 'Git', icon: 'fa-brands fa-git-alt' },
  ],
];
