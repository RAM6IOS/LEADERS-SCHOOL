import { useState } from 'react';
import { LocalPhotoSlot } from '../components/LocalPhotoSlot';
import { Modal } from '../components/Modal';
import { useApp } from '../context/AppContext';
import { EDUCATIONAL_STAGES } from '../data/schoolData';
import { StageItem } from '../types';

export function StagesPage() {
  const { t, navigate } = useApp();
  const [selectedStage, setSelectedStage] = useState<StageItem | null>(null);

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({ ar: 'المسار التعليمي', fr: 'Parcours scolaire' })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'الأطوار التعليمية', fr: 'Cycles éducatifs' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'يحدد الشعار الرسمي لمدرسة الرواد ثلاثة أطوار تعليمية أساسية: التحضيري، الابتدائي، والمتوسط.',
              fr: "L'emblème officiel de LEADERS SCHOOL identifie trois cycles principaux : Préscolaire, Primaire et Collège.",
            })}
          </p>
        </div>
      </section>

      {/* Stages Detail Cards */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-xl">
          {EDUCATIONAL_STAGES.map((stage) => (
            <article
              key={stage.key}
              id={stage.key}
              className="scroll-mt-24 bg-surface border border-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
            >
              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex items-center gap-gutter-sm flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-royal-blue-tint text-primary font-label text-label-md tabular-nums">
                    {stage.badge}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-green-tint text-tertiary font-label text-label-sm">
                    {t({ ar: 'مؤكد في الشعار الرسمي', fr: "Confirmé sur l'emblème" })}
                  </span>
                </div>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue">
                  {t(stage.fullTitle)}
                </h2>
                <p className="font-body text-body-lg text-on-surface-variant">{t(stage.intro)}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
                  <div className="bg-surface-variant rounded-lg p-gutter-md">
                    <h3 className="font-title text-title-md text-royal-blue mb-gutter-xs">
                      {t({ ar: 'الأهداف التربوية', fr: 'Objectifs éducatifs' })}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {t(stage.objectives)}
                    </p>
                  </div>
                  <div className="bg-surface-variant rounded-lg p-gutter-md">
                    <h3 className="font-title text-title-md text-royal-blue mb-gutter-xs">
                      {t({ ar: 'معلومات عامة', fr: 'Informations générales' })}
                    </h3>
                    <p className="font-body text-body-sm text-outline">{t(stage.generalInfo)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => setSelectedStage(stage)}
                    className="px-gutter-lg py-3 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-deep-navy transition-colors cursor-pointer"
                  >
                    {t({ ar: 'عرض بطاقة الطور', fr: 'Voir la fiche du cycle' })}
                  </button>
                  <a
                    href={`/registration?stage=${stage.key}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('registration', { stage: stage.key });
                    }}
                    className="px-gutter-lg py-3 rounded-md bg-secondary text-on-secondary font-label text-label-lg hover:bg-brand-red transition-colors"
                  >
                    {t(stage.ctaLabel)}
                  </a>
                </div>
              </div>
              <div className="lg:col-span-5">
                <LocalPhotoSlot
                  slotId={`stage-${stage.key}`}
                  title={t(stage.photoLabel)}
                  subtitle={t({ ar: 'عنصر نائب لصورة حقيقية', fr: 'Emplacement pour photo réelle' })}
                />
              </div>
            </article>
          ))}

          {/* Stage 04: Lycée (Optional & Disabled by default) */}
          <article
            id="lycee"
            aria-disabled="true"
            className="bg-surface-variant border border-dashed border-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg opacity-85"
          >
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center gap-gutter-sm flex-wrap">
                <span className="px-3 py-1 rounded-full bg-surface text-outline border border-outline-variant font-label text-label-md tabular-nums">
                  04
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-red-tint text-secondary font-label text-label-sm">
                  {t({ ar: 'اختياري — غير مفعّل افتراضياً', fr: 'Optionnel — Désactivé par défaut' })}
                </span>
              </div>
              <h2 className="font-headline text-headline-md text-dark-charcoal">
                {t({
                  ar: 'الطور الثانوي (بانتظار التأكيد الرسمي)',
                  fr: 'Cycle Lycée (En attente de confirmation)',
                })}
              </h2>
              <p className="font-body text-body-md text-outline max-w-2xl">
                {t({
                  ar: 'يُضاف هذا الطور ويُفعّل للعرض والتسجيل فقط بعد التأكيد الرسمي من إدارة مدرسة الرواد.',
                  fr: "Ce cycle ne sera activé pour l'affichage et les inscriptions qu'après confirmation officielle de la direction.",
                })}
              </p>
            </div>
            <span className="px-gutter-md py-2 rounded-md bg-surface border border-outline-variant text-outline font-label text-label-md shrink-0">
              {t({ ar: 'قيد المراجعة', fr: 'En attente' })}
            </span>
          </article>
        </div>
      </section>

      {/* Reusable Stage Detail Modal */}
      <Modal
        open={selectedStage !== null}
        onClose={() => setSelectedStage(null)}
        ariaLabelledBy="stage-modal-title"
      >
        {selectedStage && (
          <>
            <header className="flex items-start justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-royal-blue-tint text-primary font-label text-label-sm mb-gutter-xs tabular-nums">
                  {selectedStage.badge}
                </span>
                <h2 id="stage-modal-title" className="font-headline text-headline-md text-royal-blue">
                  {t(selectedStage.fullTitle)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStage(null)}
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
                slotId={`stage-${selectedStage.key}`}
                aspectClass="aspect-[16/9]"
                compact
                title={t(selectedStage.photoLabel)}
              />
              <p className="font-body text-body-md text-on-surface-variant">
                {t(selectedStage.modalIntro)}
              </p>
              <div className="bg-surface-variant rounded-lg p-gutter-md">
                <h3 className="font-title text-title-md text-royal-blue mb-gutter-xs">
                  {t({ ar: 'الأهداف التربوية', fr: 'Objectifs éducatifs' })}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {t(selectedStage.objectives)}
                </p>
              </div>
            </div>

            <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setSelectedStage(null)}
                className="px-gutter-md py-2 rounded-md border border-outline-variant text-on-surface font-label text-label-md hover:bg-surface-variant transition-colors cursor-pointer"
              >
                {t({ ar: 'إغلاق', fr: 'Fermer' })}
              </button>
              <a
                href={`/registration?stage=${selectedStage.key}`}
                onClick={(e) => {
                  e.preventDefault();
                  const stageKey = selectedStage.key;
                  setSelectedStage(null);
                  navigate('registration', { stage: stageKey });
                }}
                className="px-gutter-lg py-2 rounded-md bg-secondary text-on-secondary font-label text-label-md hover:bg-brand-red transition-colors"
              >
                {t({ ar: 'استفسر عن التسجيل', fr: "Demander l'inscription" })}
              </a>
            </footer>
          </>
        )}
      </Modal>
    </>
  );
}
