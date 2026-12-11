import { useState } from 'react';
import { LocalPhotoSlot } from '../components/LocalPhotoSlot';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { GALLERY_ITEMS, GALLERY_TABS } from '../data/schoolData';
import { GalleryItem } from '../types';

export function GalleryPage() {
  const { isAr, t } = useApp();
  const [activeCategory, setActiveCategory] = useState<'all' | GalleryItem['category']>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const currentIdx = lightboxItem
    ? visibleItems.findIndex((item) => item.id === lightboxItem.id)
    : -1;

  const showPrev = () => {
    if (visibleItems.length <= 1 || currentIdx === -1) return;
    const prevIdx = (currentIdx - 1 + visibleItems.length) % visibleItems.length;
    setLightboxItem(visibleItems[prevIdx]);
  };

  const showNext = () => {
    if (visibleItems.length <= 1 || currentIdx === -1) return;
    const nextIdx = (currentIdx + 1) % visibleItems.length;
    setLightboxItem(visibleItems[nextIdx]);
  };

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({ ar: 'التوثيق المرئي الرسمي', fr: 'Archives visuelles officielles' })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'معرض الصور', fr: 'Galerie photos' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'تُضاف هنا الصور الحقيقية للمدرسة فقط بعد اعتمادها ومراعاة خصوصية التلاميذ.',
              fr: 'Cet espace accueille uniquement des photographies réelles approuvées, dans le respect de la vie privée des élèves.',
            })}
          </p>
        </div>
      </section>

      {/* Gallery Filters & Grid */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          <div
            role="tablist"
            aria-label={t({ ar: 'تصنيفات معرض الصور', fr: 'Catégories de la galerie' })}
            className="flex flex-wrap gap-gutter-sm"
          >
            {GALLERY_TABS.map((tab) => {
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
            {visibleItems.map((item) => (
              <article
                key={item.id}
                className="group text-start bg-surface border border-outline-variant rounded-lg p-gutter-sm hover:border-primary transition-colors flex flex-col"
              >
                <LocalPhotoSlot
                  slotId={`gallery-${item.id}`}
                  icon="zoom_in"
                  roundedClass="rounded-md"
                  compact
                  title={t(item.photoLabel)}
                  onImageClick={() => setLightboxItem(item)}
                />
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="pt-gutter-sm px-gutter-xs text-start font-title text-title-md text-royal-blue hover:text-secondary transition-colors cursor-pointer flex items-center justify-between gap-gutter-xs"
                >
                  <span>{t(item.title)}</span>
                  <span className="material-symbols-outlined text-title-md text-outline group-hover:text-primary transition-colors" aria-hidden="true">
                    zoom_in
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={lightboxItem !== null}
        onClose={() => setLightboxItem(null)}
        ariaLabelledBy="lightbox-caption"
        maxWidthClass="max-w-3xl"
      >
        {lightboxItem && (
          <>
            <header className="flex items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <div>
                <h2 id="lightbox-caption" className="font-title text-title-lg text-royal-blue">
                  {t(lightboxItem.photoLabel)}
                </h2>
                <p className="font-body text-body-sm text-outline">{t(lightboxItem.title)}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label={t({ ar: 'إغلاق', fr: 'Fermer' })}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-variant text-on-surface hover:bg-royal-blue-tint transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </header>

            <div className="py-gutter-lg">
              <LocalPhotoSlot
                slotId={`gallery-${lightboxItem.id}`}
                aspectClass="aspect-[16/10]"
                title={t(lightboxItem.photoLabel)}
              />
            </div>

            {visibleItems.length > 1 && (
              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface hover:bg-surface-variant font-label text-label-md transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isAr ? 'arrow_forward' : 'arrow_back'}
                  </span>
                  <span>{t({ ar: 'السابق', fr: 'Précédent' })}</span>
                </button>
                <span className="font-label text-label-md text-outline tabular-nums">
                  {currentIdx + 1} / {visibleItems.length}
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface hover:bg-surface-variant font-label text-label-md transition-colors cursor-pointer"
                >
                  <span>{t({ ar: 'التالي', fr: 'Suivant' })}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isAr ? 'arrow_back' : 'arrow_forward'}
                  </span>
                </button>
              </footer>
            )}
          </>
        )}
      </Modal>
    </>
  );
}
