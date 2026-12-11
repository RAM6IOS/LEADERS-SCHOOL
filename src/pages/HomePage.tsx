import { LocalPhotoSlot } from '../components/LocalPhotoSlot';
import { SchoolCrest } from '../components/SchoolCrest';
import { useApp } from '../context/AppContext';
import {
  EDUCATIONAL_STAGES,
  HOME_NEWS_PREVIEW,
  HOME_SCHOOL_LIFE_PREVIEW,
  SCHOOL_INFO,
} from '../data/schoolData';

export function HomePage() {
  const { isAr, t, navigate } = useApp();
  const dirArrow = isAr ? 'arrow_back' : 'arrow_forward';

  return (
    <>
      {/* B. HERO SECTION */}
      <section className="relative bg-surface border-b border-outline-variant overflow-hidden">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm px-3.5 py-1.5 rounded-full bg-royal-blue-tint border border-royal-blue-soft">
              <span className="w-2.5 h-2.5 rounded-full bg-brand-red shrink-0" aria-hidden="true" />
              <span className="font-label text-label-md text-primary">
                {t(SCHOOL_INFO.locationBadge)}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue text-balance">
              {t({
                ar: 'مدرسة الرواد… نحو تعليم يصنع المستقبل',
                fr: "LEADERS SCHOOL — Construire aujourd'hui les réussites de demain.",
              })}
            </h1>

            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t({
                ar: 'نرافق أبناءنا في رحلتهم التعليمية، ونشجعهم على اكتساب المعرفة وتنمية مهاراتهم وتحقيق طموحاتهم.',
                fr: "Nous accompagnons les élèves dans leur parcours éducatif, en favorisant l'apprentissage, le développement des compétences et la réussite.",
              })}
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('about');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-xl py-3.5 rounded-md font-label text-label-lg hover:bg-deep-navy focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              >
                {t({ ar: 'اكتشف مدرستنا', fr: 'Découvrir notre école' })}
              </a>

              <a
                href="/stages"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('stages');
                }}
                className="inline-flex items-center justify-center gap-gutter-sm bg-surface text-primary border border-primary px-gutter-xl py-3.5 rounded-md font-label text-label-lg hover:bg-royal-blue-tint focus-visible:outline-2 focus-visible:outline-primary transition-colors"
              >
                {t({ ar: 'تعرف على أطوارنا التعليمية', fr: 'Nos cycles éducatifs' })}
              </a>
            </div>
          </div>

          {/* Hero Visual: Clean Image Placeholder + Official Crest Accent */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-xl border border-outline-variant bg-surface-variant p-gutter-md">
              <LocalPhotoSlot
                slotId="hero-building"
                icon="apartment"
                iconCircle
                title={t({ ar: 'صورة حقيقية لمبنى المدرسة', fr: 'Photo réelle du bâtiment scolaire' })}
                subtitle={t({
                  ar: 'مساحة مخصصة لصورة رسمية من المدرسة عند توفرها',
                  fr: "Emplacement réservé à une photographie officielle de l'école",
                })}
              />

              {/* Official Circular Crest Badge */}
              <div className="mt-gutter-md flex items-center justify-between gap-gutter-md bg-surface rounded-lg border border-outline-variant px-gutter-md py-gutter-sm">
                <div className="flex items-center gap-gutter-sm">
                  <SchoolCrest
                    alt="LEADERS SCHOOL Crest"
                    className="w-12 h-12 rounded-full object-contain shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-royal-blue">
                      {t({
                        ar: 'تحضيري • ابتدائي • متوسط',
                        fr: 'Préscolaire • Primaire • Collège',
                      })}
                    </span>
                    <span className="font-body text-body-sm text-outline">
                      {t({
                        ar: 'الأطوار المؤكدة في الشعار الرسمي',
                        fr: "Cycles confirmés sur l'emblème officiel",
                      })}
                    </span>
                  </div>
                </div>
                <span className="w-3 h-3 rounded-full bg-green-accent shrink-0" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. ABOUT SCHOOL PREVIEW */}
      <section className="bg-surface-variant py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-5">
            <LocalPhotoSlot
              slotId="home-about-environment"
              roundedClass="rounded-xl"
              bgClass="bg-surface"
              title={t({
                ar: 'صورة حقيقية للبيئة المدرسية',
                fr: "Photo réelle de l'environnement scolaire",
              })}
              subtitle={t({
                ar: 'عنصر نائب قابل للاستبدال بصورة المدرسة',
                fr: 'Emplacement remplaçable par une photo officielle',
              })}
            />
          </div>

          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs px-3 py-1 rounded-full bg-surface border border-outline-variant text-secondary font-label text-label-md">
              {t({ ar: 'تعرف على مؤسستنا', fr: 'Notre institution' })}
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue text-balance">
              {t({ ar: 'مرحبًا بكم في مدرسة الرواد', fr: 'Bienvenue à LEADERS SCHOOL' })}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {t({
                ar: 'مدرسة الرواد مؤسسة تعليمية خاصة في بوفاريك، تهتم بمرافقة التلاميذ خلال مراحلهم التعليمية، وتسعى إلى توفير بيئة تشجع على التعلم والتطور.',
                fr: "LEADERS SCHOOL est un établissement scolaire privé à Boufarik, dédié à l'accompagnement des élèves tout au long de leur parcours et à l'offre d'un cadre propice à l'apprentissage et à l'épanouissement.",
              })}
            </p>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                navigate('about');
              }}
              className="inline-flex items-center justify-center gap-gutter-sm bg-primary text-on-primary px-gutter-lg py-3 rounded-md font-label text-label-lg hover:bg-deep-navy transition-colors"
            >
              <span>{t({ ar: 'اكتشف المزيد', fr: 'En savoir plus' })}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {dirArrow}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* D. EDUCATIONAL STAGES */}
      <section className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue">
                {t({
                  ar: 'مسار تعليمي لمراحل مختلفة',
                  fr: 'Un parcours éducatif adapté à chaque étape',
                })}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {t({
                  ar: 'الأطوار التعليمية المعتمدة في الشعار الرسمي لمدرسة الرواد.',
                  fr: "Les cycles éducatifs identifiés sur l'emblème officiel de LEADERS SCHOOL.",
                })}
              </p>
            </div>
            <a
              href="/stages"
              onClick={(e) => {
                e.preventDefault();
                navigate('stages');
              }}
              className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-lg hover:text-secondary transition-colors"
            >
              <span>{t({ ar: 'عرض جميع الأطوار', fr: 'Voir tous les cycles' })}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {dirArrow}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch">
            {EDUCATIONAL_STAGES.map((stage) => (
              <article
                key={stage.key}
                className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors"
              >
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-royal-blue-tint text-primary font-label text-label-sm tabular-nums">
                      {stage.badge}
                    </span>
                    <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">
                      {stage.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-lg text-royal-blue">{t(stage.shortTitle)}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{t(stage.homeDesc)}</p>
                </div>
                <footer className="pt-gutter-sm border-t border-outline-variant">
                  <a
                    href={`/stages#${stage.key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('stages', { hash: stage.key });
                    }}
                    className="inline-flex items-center gap-gutter-xs text-secondary font-label text-label-lg hover:text-royal-blue transition-colors"
                  >
                    <span>{t({ ar: 'تفاصيل الطور', fr: 'Détails du cycle' })}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {dirArrow}
                    </span>
                  </a>
                </footer>
              </article>
            ))}

            {/* Stage 04: Lycée (Optional & Disabled by default) */}
            <article
              aria-disabled="true"
              className="bg-surface-variant border border-dashed border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md opacity-80"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-xs">
                  <span className="px-3 py-1 rounded-full bg-surface text-outline border border-outline-variant font-label text-label-sm tabular-nums">
                    04
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-brand-red-tint text-secondary font-label text-label-sm">
                    {t({ ar: 'اختياري — بانتظار التأكيد', fr: 'Optionnel — En attente' })}
                  </span>
                </div>
                <h3 className="font-title text-title-lg text-dark-charcoal">
                  {t({ ar: 'الثانوي', fr: 'Lycée' })}
                </h3>
                <p className="font-body text-body-md text-outline">
                  {t({
                    ar: 'مرحلة تعليمية متقدمة للتحضير للمستقبل الأكاديمي. (يُفعّل بعد التأكيد الرسمي من الإدارة)',
                    fr: 'Cycle avancé de préparation académique. (Activé uniquement après confirmation officielle)',
                  })}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-outline-variant">
                <span className="font-label text-label-md text-outline">
                  {t({ ar: 'غير مفعّل افتراضياً', fr: 'Désactivé par défaut' })}
                </span>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* E. EDUCATIONAL IDENTITY SECTION */}
      <section className="bg-surface-variant py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue text-balance">
              {t({
                ar: 'نؤمن بأن لكل تلميذ قدراته وطموحاته',
                fr: 'Nous croyons au potentiel et aux ambitions de chaque élève',
              })}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            <div className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-full bg-royal-blue-tint text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  auto_stories
                </span>
              </div>
              <h3 className="font-title text-title-lg text-royal-blue">
                {t({ ar: 'التعلم واكتساب المعرفة', fr: 'Apprentissage et savoir' })}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t({
                  ar: 'ترسيخ أسس التعلم السليم ومرافقة التلاميذ في فهم دروسهم وبناء رصيدهم المعرفي.',
                  fr: "Accompagner les élèves dans l'acquisition des bases scolaires et la construction de leurs connaissances.",
                })}
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-full bg-brand-red-tint text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  psychology
                </span>
              </div>
              <h3 className="font-title text-title-lg text-royal-blue">
                {t({ ar: 'تنمية المهارات', fr: 'Développement des compétences' })}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t({
                  ar: 'تشجيع المشاركة الصفية والأنشطة التربوية لتعزيز الثقة بالنفس والتواصل.',
                  fr: "Encourager la participation et les activités éducatives pour renforcer l'autonomie et l'expression.",
                })}
              </p>
            </div>

            <div className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="w-11 h-11 rounded-full bg-green-tint text-tertiary flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  workspace_premium
                </span>
              </div>
              <h3 className="font-title text-title-lg text-royal-blue">
                {t({ ar: 'تشجيع التميز والاجتهاد', fr: "Encouragement de l'effort" })}
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                {t({
                  ar: 'تحفيز روح المثابرة والانضباط لدى التلاميذ في أجواء تربوية محترمة.',
                  fr: 'Valoriser la persévérance et la rigueur dans un cadre éducatif structuré et bienveillant.',
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* F. SCHOOL LIFE PREVIEW */}
      <section className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue">
                {t({ ar: 'الحياة المدرسية في الرواد', fr: 'La vie scolaire à LEADERS SCHOOL' })}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {t({
                  ar: 'مساحات مخصصة لصور الأنشطة والفعاليات الحقيقية للمدرسة.',
                  fr: "Espaces réservés aux photographies réelles des activités et événements de l'école.",
                })}
              </p>
            </div>
            <a
              href="/school-life"
              onClick={(e) => {
                e.preventDefault();
                navigate('school-life');
              }}
              className="inline-flex items-center gap-gutter-xs text-secondary font-label text-label-lg hover:text-royal-blue transition-colors"
            >
              <span>{t({ ar: 'اكتشف المزيد', fr: 'Découvrir plus' })}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {dirArrow}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {HOME_SCHOOL_LIFE_PREVIEW.map((item) => (
              <div key={item.category} className="group flex flex-col gap-gutter-sm text-start">
                <LocalPhotoSlot
                  slotId={`life-${item.category}`}
                  compact
                  title={t(item.photoLabel)}
                  onImageClick={() => navigate('school-life', { lifeCategory: item.category })}
                />
                <button
                  type="button"
                  onClick={() => navigate('school-life', { lifeCategory: item.category })}
                  className="text-start font-title text-title-md text-royal-blue hover:text-secondary transition-colors cursor-pointer"
                >
                  {t(item.title)}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* G. NEWS AND ACHIEVEMENTS */}
      <section className="bg-surface-variant py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue">
                {t({ ar: 'أخبارنا وإنجازاتنا', fr: 'Nos actualités et annonces' })}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant">
                {t({
                  ar: 'منشورات قابلة للتحديث من طرف إدارة المدرسة بالوثائق والصور المعتمدة.',
                  fr: "Publications modifiables par l'administration avec les contenus officiels validés.",
                })}
              </p>
            </div>
            <a
              href="/news"
              onClick={(e) => {
                e.preventDefault();
                navigate('news');
              }}
              className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-lg hover:text-secondary transition-colors"
            >
              <span>{t({ ar: 'جميع الأخبار', fr: 'Toutes les actualités' })}</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {dirArrow}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
            {HOME_NEWS_PREVIEW.map((item) => {
              const badgeClasses =
                item.badgeVariant === 'green'
                  ? 'bg-green-tint text-tertiary'
                  : item.badgeVariant === 'red'
                    ? 'bg-brand-red-tint text-secondary'
                    : 'bg-royal-blue-tint text-primary';

              return (
                <article
                  key={item.articleIndex}
                  className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors"
                >
                  <div className="flex flex-col gap-gutter-sm">
                    <LocalPhotoSlot
                      slotId={`news-${item.articleIndex}`}
                      aspectClass="aspect-[16/9]"
                      roundedClass="rounded-md"
                      compact
                      title={t(item.photoLabel)}
                    />
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className={`px-2.5 py-1 rounded-full font-label text-label-sm ${badgeClasses}`}>
                        {t(item.categoryLabel)}
                      </span>
                      <span className="font-body text-body-sm text-outline">{t(item.statusLabel)}</span>
                    </div>
                    <h3 className="font-title text-title-lg text-royal-blue">{t(item.title)}</h3>
                    <p className="font-body text-body-md text-on-surface-variant">{t(item.excerpt)}</p>
                  </div>
                  <footer className="pt-gutter-sm border-t border-outline-variant">
                    <a
                      href="/news"
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('news', { newsArticleId: item.articleIndex });
                      }}
                      className="inline-flex items-center gap-gutter-xs text-secondary font-label text-label-lg hover:text-royal-blue transition-colors"
                    >
                      <span>{t({ ar: 'اقرأ المزيد', fr: 'Lire la suite' })}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {dirArrow}
                      </span>
                    </a>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* H. FINAL PARENT CTA */}
      <section className="bg-primary text-on-primary py-section">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-lg text-center flex flex-col items-center gap-gutter-lg">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary text-balance">
            {t({
              ar: 'مستقبل أبنائكم يبدأ بخطوة',
              fr: "L'avenir de vos enfants commence par une première démarche",
            })}
          </h2>
          <p className="font-body text-body-lg text-royal-blue-soft max-w-2xl text-pretty">
            {t({
              ar: 'تواصلوا مع إدارة مدرسة الرواد للتعرف على الأطوار التعليمية ومعلومات التسجيل.',
              fr: "Contactez l'administration de LEADERS SCHOOL pour découvrir les cycles éducatifs et les modalités d'inscription.",
            })}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-md">
            <a
              href="/registration"
              onClick={(e) => {
                e.preventDefault();
                navigate('registration');
              }}
              className="inline-flex items-center justify-center bg-secondary text-on-secondary px-gutter-xl py-3.5 rounded-md font-label text-label-lg hover:bg-brand-red transition-colors"
            >
              {t({ ar: 'استفسر الآن', fr: 'Faire une demande' })}
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('contact');
              }}
              className="inline-flex items-center justify-center bg-surface text-primary px-gutter-xl py-3.5 rounded-md font-label text-label-lg hover:bg-royal-blue-tint transition-colors"
            >
              {t({ ar: 'اتصل بنا', fr: 'Nous contacter' })}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
