import { LocalPhotoSlot } from '../components/LocalPhotoSlot';
import { useApp } from '../context/AppContext';
import { SCHOOL_LIFE_ITEMS, SCHOOL_LIFE_TABS } from '../data/schoolData';

export function SchoolLifePage() {
  const { t, schoolLifeFilter, setSchoolLifeFilter } = useApp();

  const visibleItems =
    schoolLifeFilter === 'all'
      ? SCHOOL_LIFE_ITEMS
      : SCHOOL_LIFE_ITEMS.filter((item) => item.category === schoolLifeFilter);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({ ar: 'أنشطة وتفاصيل الحياة اليومية', fr: 'Activités et quotidien scolaire' })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'الحياة المدرسية والأنشطة', fr: 'Vie scolaire et activités' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'مساحة مخصصة لعرض الصور الحقيقية للأنشطة الصفية والثقافية والفعاليات المعتمدة من إدارة المدرسة.',
              fr: "Espace dédié aux photographies réelles des activités en classe, culturelles et des événements validés par l'école.",
            })}
          </p>
        </div>
      </section>

      {/* Category Filters & Editorial Placeholders */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div
            role="tablist"
            aria-label={t({ ar: 'تصنيفات الحياة المدرسية', fr: 'Catégories de la vie scolaire' })}
            className="flex flex-wrap gap-gutter-sm"
          >
            {SCHOOL_LIFE_TABS.map((tab) => {
              const active = schoolLifeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSchoolLifeFilter(tab.key)}
                  className={
                    active
                      ? 'px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-md transition-colors cursor-pointer'
                      : 'px-gutter-md py-2 rounded-full bg-surface-variant text-on-surface-variant hover:bg-royal-blue-tint font-label text-label-md transition-colors cursor-pointer'
                  }
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="bg-surface border border-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-sm hover:border-primary transition-colors"
              >
                <LocalPhotoSlot
                  slotId={`life-${item.category}`}
                  roundedClass="rounded-md"
                  compact
                  title={t(item.photoLabel)}
                />
                <h2 className="font-title text-title-md text-royal-blue">{t(item.title)}</h2>
                <p className="font-body text-body-sm text-on-surface-variant">{t(item.description)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
