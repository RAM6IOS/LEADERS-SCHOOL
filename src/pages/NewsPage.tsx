import { useEffect, useState } from 'react';
import { LocalPhotoSlot } from '../components/LocalPhotoSlot';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { NEWS_ARTICLES, NEWS_TABS } from '../data/schoolData';
import { NewsArticle } from '../types';

export function NewsPage() {
  const { isAr, t, pendingNewsArticleId, clearPendingNewsArticle } = useApp();
  const [activeCategory, setActiveCategory] = useState<'all' | NewsArticle['category']>('all');
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const dirArrow = isAr ? 'arrow_back' : 'arrow_forward';

  useEffect(() => {
    if (pendingNewsArticleId !== null) {
      const found = NEWS_ARTICLES.find((a) => a.id === pendingNewsArticleId);
      if (found) {
        setSelectedArticle(found);
      }
      clearPendingNewsArticle();
    }
  }, [pendingNewsArticleId, clearPendingNewsArticle]);

  const visibleArticles =
    activeCategory === 'all'
      ? NEWS_ARTICLES
      : NEWS_ARTICLES.filter((article) => article.category === activeCategory);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({ ar: 'المنشورات والإعلانات', fr: 'Publications et annonces' })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'الأخبار والنتائج', fr: 'Actualités et résultats' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'منصة مخصصة لنشر أخبار المدرسة وإعلانات التسجيل والنتائج الرسمية المعتمدة من الإدارة فقط.',
              fr: "Plateforme dédiée aux actualités de l'école, annonces d'inscription et résultats officiels validés par la direction.",
            })}
          </p>
        </div>
      </section>

      {/* Filters & Articles Grid */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div
            role="tablist"
            aria-label={t({ ar: 'تصنيفات الأخبار', fr: "Catégories d'actualités" })}
            className="flex flex-wrap gap-gutter-sm"
          >
            {NEWS_TABS.map((tab) => {
              const active = activeCategory === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(tab.key)}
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

          {visibleArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {visibleArticles.map((article) => {
                const badgeClasses =
                  article.badgeVariant === 'green'
                    ? 'bg-green-tint text-tertiary'
                    : article.badgeVariant === 'red'
                      ? 'bg-brand-red-tint text-secondary'
                      : 'bg-royal-blue-tint text-primary';

                return (
                  <article
                    key={article.id}
                    className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md hover:border-primary transition-colors"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <LocalPhotoSlot
                        slotId={`news-${article.id}`}
                        aspectClass="aspect-[16/9]"
                        roundedClass="rounded-md"
                        compact
                        title={t(article.photoLabel)}
                      />
                      <div className="flex items-center justify-between gap-gutter-xs flex-wrap">
                        <span className={`px-2.5 py-1 rounded-full font-label text-label-sm ${badgeClasses}`}>
                          {t(article.categoryLabel)}
                        </span>
                        <span className="font-body text-body-sm text-outline">
                          {t(article.dateLabel)}
                        </span>
                      </div>
                      <h2 className="font-title text-title-lg text-royal-blue">
                        {t(article.title)}
                      </h2>
                      <p className="font-body text-body-md text-on-surface-variant">
                        {t(article.excerpt)}
                      </p>
                    </div>
                    <footer className="pt-gutter-sm border-t border-outline-variant">
                      <button
                        type="button"
                        onClick={() => setSelectedArticle(article)}
                        className="inline-flex items-center gap-gutter-xs text-secondary font-label text-label-lg hover:text-royal-blue transition-colors cursor-pointer"
                      >
                        <span>{t({ ar: 'اقرأ المزيد', fr: 'Lire la suite' })}</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {dirArrow}
                        </span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="bg-surface-variant border border-dashed border-outline-variant rounded-xl p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-headline-lg text-outline" aria-hidden="true">
                article
              </span>
              <p className="font-title text-title-md text-dark-charcoal">
                {t({
                  ar: 'لا توجد منشورات معتمدة في هذا التصنيف حالياً',
                  fr: 'Aucune publication validée dans cette catégorie pour le moment',
                })}
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className="px-gutter-lg py-2.5 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors cursor-pointer"
              >
                {t({ ar: 'عرض جميع المنشورات', fr: 'Afficher toutes les publications' })}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Reusable Article Detail Modal */}
      <Modal
        open={selectedArticle !== null}
        onClose={() => setSelectedArticle(null)}
        ariaLabelledBy="news-modal-title"
      >
        {selectedArticle && (
          <>
            <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal-blue-tint text-primary font-label text-label-sm mb-gutter-xs">
                  {t(selectedArticle.categoryLabel)}
                </span>
                <h2 id="news-modal-title" className="font-headline text-headline-md text-royal-blue">
                  {t(selectedArticle.title)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label={t({ ar: 'إغلاق', fr: 'Fermer' })}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-variant text-on-surface hover:bg-royal-blue-tint transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="py-gutter-lg flex flex-col gap-gutter-md">
              <LocalPhotoSlot
                slotId={`news-${selectedArticle.id}`}
                aspectClass="aspect-[16/9]"
                compact
                title={t(selectedArticle.photoLabel)}
              />
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                {t(selectedArticle.modalBody)}
              </p>
            </div>

            <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-end">
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="px-gutter-lg py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors cursor-pointer"
              >
                {t({ ar: 'إغلاق', fr: 'Fermer' })}
              </button>
            </footer>
          </>
        )}
      </Modal>
    </>
  );
}
