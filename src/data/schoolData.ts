import {
  BiText,
  GalleryItem,
  NavItem,
  NewsArticle,
  SchoolLifeItem,
  StageItem,
} from '../types';

export const SCHOOL_CREST_URL =
  '/assets/aistudio/898650777_1517654653505991_7357998706829902868_n_670e4bc3.jpeg';

const IMG_HERO_BUILDING = '/src/assets/images/school_building_hero_1797016279603.jpg';
const IMG_PRESCOLAIRE = '/src/assets/images/prescolaire_classroom_1797016280524.jpg';
const IMG_PRIMAIRE = '/src/assets/images/primaire_learning_1797016281356.jpg';
const IMG_COLLEGE = '/src/assets/images/college_science_study_1797016282526.jpg';
const IMG_ACTIVITIES = '/src/assets/images/school_activities_art_1797016282454.jpg';
const IMG_HONORS = '/src/assets/images/student_honors_ceremony_1797016282496.jpg';

export const DEFAULT_SLOT_IMAGES: Record<string, string> = {
  'hero-building': IMG_HERO_BUILDING,
  'home-about-environment': IMG_PRIMAIRE,
  'about-campus': IMG_HERO_BUILDING,
  'stage-prescolaire': IMG_PRESCOLAIRE,
  'stage-primaire': IMG_PRIMAIRE,
  'stage-college': IMG_COLLEGE,
  'life-classroom': IMG_PRIMAIRE,
  'life-activities': IMG_ACTIVITIES,
  'life-events': IMG_HONORS,
  'life-cultural': IMG_ACTIVITIES,
  'life-honors': IMG_HONORS,
  'news-0': IMG_HERO_BUILDING,
  'news-1': IMG_HONORS,
  'news-2': IMG_COLLEGE,
  'gallery-prescolaire': IMG_PRESCOLAIRE,
  'gallery-primaire': IMG_PRIMAIRE,
  'gallery-college': IMG_COLLEGE,
  'gallery-activities': IMG_ACTIVITIES,
  'gallery-events': IMG_HERO_BUILDING,
  'gallery-honors': IMG_HONORS,
};

export const SCHOOL_INFO = {
  brandTitle: {
    ar: 'المدرسة الخاصة الرواد',
    fr: 'LEADERS SCHOOL',
  },
  brandSubtitle: {
    ar: 'LEADERS SCHOOL — بوفاريك',
    fr: 'المدرسة الخاصة الرواد — Boufarik',
  },
  fullOfficialName: {
    ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL',
    fr: 'LEADERS SCHOOL — المدرسة الخاصة الرواد',
  },
  locationBadge: {
    ar: 'بوفاريك، البليدة — الجزائر',
    fr: 'Boufarik, Blida — Algérie',
  },
  address: {
    ar: '44، شارع بومنير (ميمون)، خلف الحماية المدنية، بوفاريك، البليدة، الجزائر',
    fr: '44, Rue Boumenir (Mimoun), derrière les pompiers, Boufarik, Blida, Algérie',
  },
  addressShort: {
    ar: '44، شارع بومنير (ميمون)، خلف الحماية المدنية، بوفاريك، البليدة',
    fr: '44, Rue Boumenir (Mimoun), derrière les pompiers, Boufarik, Blida',
  },
  phoneDisplay: '+213 699 19 32 09',
  phoneHref: 'tel:+213699193209',
  facebookUrl: 'https://www.facebook.com/Leaders.school.Bfk/',
  instagramUrl: 'https://www.instagram.com/leadersschoolboufarik/',
  footerMotto: {
    ar: 'مدرسة الرواد — نرافق أبناءنا في رحلتهم نحو المعرفة والمستقبل.',
    fr: "LEADERS SCHOOL — Accompagner les élèves vers la connaissance et l'avenir.",
  },
  footerBottom: {
    ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL • بوفاريك، البليدة',
    fr: 'LEADERS SCHOOL — المدرسة الخاصة الرواد • Boufarik, Blida',
  },
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    path: '/',
    label: { ar: 'الرئيسية', fr: 'Accueil' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | الرئيسية',
      fr: 'LEADERS SCHOOL — École Privée | Accueil',
    },
  },
  {
    id: 'about',
    path: '/about',
    label: { ar: 'من نحن', fr: 'À propos' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | من نحن',
      fr: 'LEADERS SCHOOL — École Privée | À propos',
    },
  },
  {
    id: 'stages',
    path: '/stages',
    label: { ar: 'الأطوار التعليمية', fr: 'Cycles éducatifs' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | الأطوار التعليمية',
      fr: 'LEADERS SCHOOL — École Privée | Cycles éducatifs',
    },
  },
  {
    id: 'school-life',
    path: '/school-life',
    label: { ar: 'الحياة المدرسية', fr: 'Vie scolaire' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | الحياة المدرسية',
      fr: 'LEADERS SCHOOL — École Privée | Vie scolaire',
    },
  },
  {
    id: 'news',
    path: '/news',
    label: { ar: 'الأخبار والنتائج', fr: 'Actualités' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | الأخبار والنتائج',
      fr: 'LEADERS SCHOOL — École Privée | Actualités et résultats',
    },
  },
  {
    id: 'gallery',
    path: '/gallery',
    label: { ar: 'معرض الصور', fr: 'Galerie' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | معرض الصور',
      fr: 'LEADERS SCHOOL — École Privée | Galerie photos',
    },
  },
  {
    id: 'registration',
    path: '/registration',
    label: { ar: 'التسجيل', fr: 'Inscriptions' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | التسجيل',
      fr: 'LEADERS SCHOOL — École Privée | Inscriptions',
    },
  },
  {
    id: 'contact',
    path: '/contact',
    label: { ar: 'اتصل بنا', fr: 'Contact' },
    pageTitle: {
      ar: 'المدرسة الخاصة الرواد — LEADERS SCHOOL | اتصل بنا',
      fr: 'LEADERS SCHOOL — École Privée | Contact',
    },
  },
];

export const EDUCATIONAL_STAGES: StageItem[] = [
  {
    key: 'prescolaire',
    badge: '01',
    icon: 'child_care',
    shortTitle: { ar: 'التحضيري', fr: 'Préscolaire' },
    fullTitle: { ar: 'الطور التحضيري', fr: 'Cycle Préscolaire' },
    homeDesc: {
      ar: 'مرحلة تعليمية تمهيدية تساعد الطفل على بداية رحلته المدرسية.',
      fr: "Une étape préparatoire qui aide l'enfant à bien débuter son parcours scolaire.",
    },
    intro: {
      ar: 'مرحلة تعليمية تمهيدية تساعد الطفل على بداية رحلته المدرسية في بيئة آمنة ومشجعة.',
      fr: "Une étape préparatoire qui aide l'enfant à débuter son parcours scolaire dans un cadre bienveillant.",
    },
    modalIntro: {
      ar: 'مرحلة تعليمية تمهيدية تساعد الطفل على بداية رحلته المدرسية.',
      fr: "Une étape préparatoire qui aide l'enfant à bien débuter son parcours scolaire.",
    },
    objectives: {
      ar: 'تهيئة الطفل للاندماج المدرسي وتنمية حب الاستطلاع والتعلم.',
      fr: "Préparer l'enfant à la vie scolaire et éveiller sa curiosité d'apprendre.",
    },
    generalInfo: {
      ar: 'تُستكمل تفاصيل التنظيم والتسجيل مباشرة من طرف إدارة المدرسة.',
      fr: "Les modalités pratiques sont communiquées par l'administration de l'école.",
    },
    photoLabel: {
      ar: 'صورة أنشطة الطور التحضيري',
      fr: 'Photo des activités du préscolaire',
    },
    ctaLabel: {
      ar: 'استفسر عن التحضيري',
      fr: 'Renseignements Préscolaire',
    },
  },
  {
    key: 'primaire',
    badge: '02',
    icon: 'menu_book',
    shortTitle: { ar: 'الابتدائي', fr: 'Primaire' },
    fullTitle: { ar: 'الطور الابتدائي', fr: 'Cycle Primaire' },
    homeDesc: {
      ar: 'مرحلة أساسية لاكتساب المعارف والمهارات التعليمية.',
      fr: 'Une étape fondamentale pour acquérir les savoirs et les compétences scolaires.',
    },
    intro: {
      ar: 'مرحلة أساسية لاكتساب المعارف والمهارات التعليمية وبناء الثقة بالنفس.',
      fr: 'Une étape fondamentale pour acquérir les savoirs, les compétences de base et la confiance en soi.',
    },
    modalIntro: {
      ar: 'مرحلة أساسية لاكتساب المعارف والمهارات التعليمية.',
      fr: 'Une étape fondamentale pour acquérir les savoirs et les compétences scolaires.',
    },
    objectives: {
      ar: 'ترسيخ القراءة والكتابة والمهارات الأساسية وتشجيع الاجتهاد.',
      fr: 'Consolider les apprentissages fondamentaux et encourager la régularité.',
    },
    generalInfo: {
      ar: 'تُستكمل تفاصيل التنظيم والتسجيل مباشرة من طرف إدارة المدرسة.',
      fr: "Les modalités pratiques sont communiquées par l'administration de l'école.",
    },
    photoLabel: {
      ar: 'صورة أنشطة الطور الابتدائي',
      fr: 'Photo des activités du primaire',
    },
    ctaLabel: {
      ar: 'استفسر عن الابتدائي',
      fr: 'Renseignements Primaire',
    },
  },
  {
    key: 'college',
    badge: '03',
    icon: 'school',
    shortTitle: { ar: 'المتوسط', fr: 'Collège' },
    fullTitle: { ar: 'الطور المتوسط', fr: 'Cycle Collège' },
    homeDesc: {
      ar: 'مرحلة تعليمية تساعد التلميذ على تطوير معارفه ومواصلة مساره الدراسي.',
      fr: "Une étape qui permet à l'élève de développer ses connaissances et de poursuivre son parcours.",
    },
    intro: {
      ar: 'مرحلة تعليمية تساعد التلميذ على تطوير معارفه ومواصلة مساره الدراسي بثقة.',
      fr: "Une étape qui permet à l'élève d'approfondir ses connaissances et de poursuivre son parcours avec assurance.",
    },
    modalIntro: {
      ar: 'مرحلة تعليمية تساعد التلميذ على تطوير معارفه ومواصلة مساره الدراسي.',
      fr: "Une étape qui permet à l'élève de développer ses connaissances et de poursuivre son parcours.",
    },
    objectives: {
      ar: 'تعزيز المنهجية الدراسية والاستقلالية في البحث والتعلم.',
      fr: "Développer la méthodologie de travail et l'autonomie de l'élève.",
    },
    generalInfo: {
      ar: 'تُستكمل تفاصيل التنظيم والتسجيل مباشرة من طرف إدارة المدرسة.',
      fr: "Les modalités pratiques sont communiquées par l'administration de l'école.",
    },
    photoLabel: {
      ar: 'صورة قسم الطور المتوسط',
      fr: "Photo d'une classe du collège",
    },
    ctaLabel: {
      ar: 'استفسر عن المتوسط',
      fr: 'Renseignements Collège',
    },
  },
];

export const SCHOOL_LIFE_TABS: { key: 'all' | SchoolLifeItem['category']; label: BiText }[] = [
  { key: 'all', label: { ar: 'الكل', fr: 'Tout' } },
  { key: 'classroom', label: { ar: 'الحياة داخل القسم', fr: 'Vie en classe' } },
  { key: 'activities', label: { ar: 'الأنشطة المدرسية', fr: 'Activités scolaires' } },
  { key: 'events', label: { ar: 'المناسبات والفعاليات', fr: 'Événements' } },
  { key: 'cultural', label: { ar: 'الأنشطة الثقافية', fr: 'Activités culturelles' } },
  { key: 'honors', label: { ar: 'تكريم التلاميذ', fr: "Mise à l'honneur" } },
];

export const SCHOOL_LIFE_ITEMS: SchoolLifeItem[] = [
  {
    id: 'classroom',
    category: 'classroom',
    photoLabel: { ar: 'صورة حقيقية داخل القسم', fr: 'Photo réelle en classe' },
    title: { ar: 'الحياة داخل القسم', fr: 'La vie en classe' },
    description: {
      ar: 'تُعرض هنا صور حقيقية من الأقسام الدراسية عند تزويدنا بها.',
      fr: 'Les photographies réelles de classe seront affichées ici dès réception.',
    },
  },
  {
    id: 'activities',
    category: 'activities',
    photoLabel: { ar: 'صور الأنشطة المدرسية', fr: 'Photos des activités scolaires' },
    title: { ar: 'الأنشطة المدرسية', fr: 'Activités scolaires' },
    description: {
      ar: 'مساحة مخصصة للورشات والأنشطة التربوية المعتمدة.',
      fr: 'Espace réservé aux ateliers et activités pédagogiques officielles.',
    },
  },
  {
    id: 'events',
    category: 'events',
    photoLabel: { ar: 'صورة فعاليات المدرسة', fr: 'Photo des événements scolaires' },
    title: { ar: 'المناسبات والفعاليات', fr: 'Événements et célébrations' },
    description: {
      ar: 'تغطية المناسبات الوطنية والمدرسية بالصور الرسمية.',
      fr: 'Couverture des journées scolaires avec des photographies officielles.',
    },
  },
  {
    id: 'cultural',
    category: 'cultural',
    photoLabel: { ar: 'صورة الأنشطة الثقافية', fr: 'Photo des activités culturelles' },
    title: { ar: 'الأنشطة الثقافية', fr: 'Activités culturelles' },
    description: {
      ar: 'مساحة لصور القراءة والنشاطات الثقافية والمسابقات.',
      fr: 'Espace pour les photos des activités culturelles et de lecture.',
    },
  },
  {
    id: 'honors',
    category: 'honors',
    photoLabel: { ar: 'صورة تكريم التلاميذ', fr: 'Photo de remise des prix' },
    title: { ar: 'تكريم التلاميذ', fr: "Mise à l'honneur des élèves" },
    description: {
      ar: 'تُنشر صور التلاميذ بعد موافقة الأولياء وإدارة المدرسة فقط.',
      fr: "Les photos des élèves ne sont publiées qu'avec l'accord des parents et de l'école.",
    },
  },
];

export const HOME_SCHOOL_LIFE_PREVIEW = [
  {
    category: 'classroom' as const,
    photoLabel: { ar: 'صورة حقيقية لقسم دراسي', fr: "Photo réelle d'une salle de classe" },
    title: { ar: 'الأنشطة التعليمية', fr: 'Activités pédagogiques' },
  },
  {
    category: 'activities' as const,
    photoLabel: { ar: 'صور الأنشطة المدرسية', fr: 'Photos des activités scolaires' },
    title: { ar: 'الأنشطة المدرسية', fr: 'Activités scolaires' },
  },
  {
    category: 'events' as const,
    photoLabel: { ar: 'صورة فعاليات المدرسة', fr: 'Photo des événements scolaires' },
    title: { ar: 'الفعاليات والاحتفالات', fr: 'Événements et célébrations' },
  },
  {
    category: 'honors' as const,
    photoLabel: { ar: 'صورة تكريم التلاميذ', fr: 'Photo de remise des prix' },
    title: { ar: 'تكريم التلاميذ', fr: "Mise à l'honneur des élèves" },
  },
];

export const NEWS_TABS: { key: 'all' | NewsArticle['category']; label: BiText }[] = [
  { key: 'all', label: { ar: 'الكل', fr: 'Tout' } },
  { key: 'school-news', label: { ar: 'أخبار المدرسة', fr: "Actualités de l'école" } },
  { key: 'exams', label: { ar: 'نتائج الامتحانات', fr: "Résultats d'examens" } },
  { key: 'admissions', label: { ar: 'إعلانات التسجيل', fr: "Annonces d'inscription" } },
  { key: 'life', label: { ar: 'الحياة المدرسية', fr: 'Vie scolaire' } },
  { key: 'honors', label: { ar: 'تكريم المتفوقين', fr: 'Félicitations' } },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 0,
    category: 'admissions',
    categoryLabel: { ar: 'إعلانات التسجيل', fr: 'Inscriptions' },
    badgeVariant: 'red',
    photoLabel: { ar: 'صورة إعلان التسجيل', fr: "Image annonce d'inscription" },
    dateLabel: { ar: 'تاريخ النشر: قابل للتحديث', fr: 'Date : à mettre à jour' },
    title: { ar: 'استقبال استفسارات التسجيل', fr: "Accueil des demandes d'inscription" },
    excerpt: {
      ar: 'يمكن للأولياء إرسال استفساراتهم حول الأطوار المؤكدة عبر صفحة التسجيل أو الهاتف.',
      fr: 'Les parents peuvent soumettre leurs demandes de renseignements via la page dédiée ou par téléphone.',
    },
    modalBody: {
      ar: 'هذا المقال نموذج قابل للتعديل من طرف إدارة مدرسة الرواد لنشر مواعيد وإجراءات التسجيل الرسمية.',
      fr: "Cet article est un modèle modifiable par l'administration de LEADERS SCHOOL pour publier les dates et modalités officielles.",
    },
  },
  {
    id: 1,
    category: 'exams',
    categoryLabel: { ar: 'نتائج الامتحانات', fr: 'Résultats' },
    badgeVariant: 'green',
    photoLabel: { ar: 'صورة منشور نتائج الامتحانات', fr: 'Image publication des résultats' },
    dateLabel: { ar: 'تاريخ النشر: قابل للتحديث', fr: 'Date : à mettre à jour' },
    title: { ar: 'نشر النتائج الرسمية المعتمدة', fr: 'Publication des résultats officiels' },
    excerpt: {
      ar: 'قالب مقال مخصص لنشر النتائج الرسمية المعتمدة فور تزويدنا بها من طرف الإدارة.',
      fr: "Modèle d'article réservé aux résultats officiels transmis par la direction de l'école.",
    },
    modalBody: {
      ar: 'يُخصص هذا الفضاء لنشر النتائج الرسمية المعتمدة فقط دون أي أرقام أو نسب غير مؤكدة من الإدارة.',
      fr: 'Cet espace est réservé uniquement à la publication des résultats officiels validés par la direction.',
    },
  },
  {
    id: 2,
    category: 'school-news',
    categoryLabel: { ar: 'أخبار المدرسة', fr: 'Actualités' },
    badgeVariant: 'blue',
    photoLabel: { ar: 'صورة خبر مدرسي', fr: 'Image actualité scolaire' },
    dateLabel: { ar: 'تاريخ النشر: قابل للتحديث', fr: 'Date : à mettre à jour' },
    title: { ar: 'بلاغ إداري للأولياء', fr: "Communiqué à l'attention des parents" },
    excerpt: {
      ar: 'نموذج خبر قابل للتعديل لنشر المذكرات والبلاغات الرسمية الصادرة عن المدرسة.',
      fr: "Article modifiable pour publier les communiqués et notes d'information officiels.",
    },
    modalBody: {
      ar: 'تُحدّث هذه المساحة بالمنشورات الرسمية والصور المعتمدة الصادرة عن المدرسة الخاصة الرواد.',
      fr: 'Cet espace est mis à jour avec les communiqués officiels et les photographies validées par LEADERS SCHOOL.',
    },
  },
];

export const HOME_NEWS_PREVIEW = [
  {
    articleIndex: 0,
    photoLabel: { ar: 'صورة الإعلان الرسمي', fr: "Image de l'annonce officielle" },
    categoryLabel: { ar: 'إعلانات المدرسة', fr: 'Annonces' },
    badgeVariant: 'blue' as const,
    statusLabel: { ar: 'قابل للتحديث', fr: 'À mettre à jour' },
    title: { ar: 'إعلان استقبال استفسارات التسجيل', fr: 'Ouverture des demandes de renseignements' },
    excerpt: {
      ar: 'مساحة مخصصة لنشر إعلانات المدرسة ومواعيد الاستقبال المعتمدة من الإدارة.',
      fr: "Espace dédié aux annonces officielles et aux informations d'inscription validées.",
    },
  },
  {
    articleIndex: 1,
    photoLabel: { ar: 'صورة نتائج الامتحانات المعتمدة', fr: 'Photo des résultats validés' },
    categoryLabel: { ar: 'نتائج الامتحانات', fr: 'Résultats' },
    badgeVariant: 'green' as const,
    statusLabel: { ar: 'قابل للتحديث', fr: 'À mettre à jour' },
    title: { ar: 'ركن نتائج الامتحانات وتكريم الناجحين', fr: 'Espace résultats et félicitations' },
    excerpt: {
      ar: 'يُنشر هنا فقط ما تزودنا به الإدارة من بيانات ونتائج رسمية معتمدة.',
      fr: "Cet espace accueille uniquement les résultats officiels communiqués par l'établissement.",
    },
  },
  {
    articleIndex: 2,
    photoLabel: { ar: 'صورة المناسبات والأنشطة', fr: 'Photo des événements et activités' },
    categoryLabel: { ar: 'أخبار الأنشطة', fr: 'Activités' },
    badgeVariant: 'red' as const,
    statusLabel: { ar: 'قابل للتحديث', fr: 'À mettre à jour' },
    title: { ar: 'المناسبات والفعاليات المدرسية', fr: "Événements et vie de l'école" },
    excerpt: {
      ar: 'تغطية الأنشطة الثقافية والتربوية فور توفر الصور والتقارير الرسمية.',
      fr: 'Couverture des activités culturelles et éducatives dès réception des photos officielles.',
    },
  },
];

export const GALLERY_TABS: { key: 'all' | GalleryItem['category']; label: BiText }[] = [
  { key: 'all', label: { ar: 'الكل', fr: 'Tout' } },
  { key: 'prescolaire', label: { ar: 'التحضيري', fr: 'Préscolaire' } },
  { key: 'primaire', label: { ar: 'الابتدائي', fr: 'Primaire' } },
  { key: 'college', label: { ar: 'المتوسط', fr: 'Collège' } },
  { key: 'activities', label: { ar: 'الأنشطة', fr: 'Activités' } },
  { key: 'events', label: { ar: 'الفعاليات', fr: 'Événements' } },
  { key: 'honors', label: { ar: 'تكريم التلاميذ', fr: "Mise à l'honneur" } },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'prescolaire',
    category: 'prescolaire',
    photoLabel: { ar: 'صورة أنشطة التحضيري', fr: 'Photo activités préscolaire' },
    title: { ar: 'الطور التحضيري', fr: 'Cycle Préscolaire' },
  },
  {
    id: 'primaire',
    category: 'primaire',
    photoLabel: { ar: 'صورة أنشطة الابتدائي', fr: 'Photo activités primaire' },
    title: { ar: 'الطور الابتدائي', fr: 'Cycle Primaire' },
  },
  {
    id: 'college',
    category: 'college',
    photoLabel: { ar: 'صورة قسم المتوسط', fr: 'Photo classe collège' },
    title: { ar: 'الطور المتوسط', fr: 'Cycle Collège' },
  },
  {
    id: 'activities',
    category: 'activities',
    photoLabel: { ar: 'صورة الأنشطة التربوية', fr: 'Photo activités éducatives' },
    title: { ar: 'الأنشطة', fr: 'Activités' },
  },
  {
    id: 'events',
    category: 'events',
    photoLabel: { ar: 'صورة الفعاليات المدرسية', fr: 'Photo événements scolaires' },
    title: { ar: 'الفعاليات', fr: 'Événements' },
  },
  {
    id: 'honors',
    category: 'honors',
    photoLabel: { ar: 'صورة تكريم التلاميذ', fr: 'Photo remise des prix' },
    title: { ar: 'تكريم التلاميذ', fr: "Mise à l'honneur" },
  },
];
