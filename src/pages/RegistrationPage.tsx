import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { SCHOOL_INFO } from '../data/schoolData';
import { StageKey } from '../types';

export function RegistrationPage() {
  const { t, preselectedStage } = useApp();

  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [studentName, setStudentName] = useState('');
  const [stage, setStage] = useState<StageKey>(preselectedStage);
  const [message, setMessage] = useState('');

  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'error' | 'success'>('idle');

  useEffect(() => {
    setStage(preselectedStage);
  }, [preselectedStage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameOk = parentName.trim().length >= 2;
    const digits = parentPhone.replace(/\D/g, '');
    const phoneOk = digits.length >= 9;

    setNameError(!nameOk);
    setPhoneError(!phoneOk);

    if (!nameOk || !phoneOk) {
      setFormStatus('error');
      return;
    }

    setFormStatus('success');
  };

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({ ar: 'استفسارات الأولياء', fr: 'Demandes des parents' })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'التسجيل في مدرسة الرواد', fr: 'Inscriptions à LEADERS SCHOOL' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'يسعدنا استقبال استفساراتكم حول الأطوار التعليمية وإجراءات التسجيل.',
              fr: "Nous sommes heureux de recevoir vos demandes concernant les cycles éducatifs et les modalités d'inscription.",
            })}
          </p>
        </div>
      </section>

      {/* Form + Side Info */}
      <section className="bg-surface py-section">
        <div className="max-w-4xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Inquiry Form */}
          <div className="lg:col-span-8 bg-surface border border-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl">
            {formStatus === 'success' && (
              <div
                role="status"
                className="mb-gutter-lg rounded-lg bg-green-tint border border-tertiary p-gutter-md flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-lg text-tertiary shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-title text-title-md text-tertiary">
                    {t({
                      ar: 'تم التحقق من بيانات الاستفسار بنجاح',
                      fr: 'Formulaire validé avec succès',
                    })}
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    {t({
                      ar: 'ملاحظة: هذا نموذج معاينة أمامي ولا يمثل تسجيلاً فعلياً أو إرسالاً مباشراً إلى خادم المدرسة بعد.',
                      fr: 'Note : Ce formulaire est une maquette interactive et ne constitue pas une inscription officielle ni un envoi serveur.',
                    })}
                  </p>
                </div>
              </div>
            )}

            {formStatus === 'error' && (
              <div
                role="alert"
                className="mb-gutter-lg rounded-lg bg-brand-red-tint border border-error p-gutter-md flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-lg text-error shrink-0" aria-hidden="true">
                  error
                </span>
                <p className="font-body text-body-sm text-error">
                  {t({
                    ar: 'يرجى مراجعة الحقول المطلوبة وإدخال رقم هاتف صحيح.',
                    fr: 'Veuillez vérifier les champs obligatoires et saisir un numéro de téléphone valide.',
                  })}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'اسم الولي *', fr: 'Nom du parent *' })}
                </span>
                <input
                  id="parent-name"
                  type="text"
                  required
                  value={parentName}
                  onChange={(e) => {
                    setParentName(e.target.value);
                    if (nameError && e.target.value.trim().length >= 2) setNameError(false);
                  }}
                  aria-invalid={nameError}
                  placeholder={t({ ar: 'أدخل الاسم الكامل للولي', fr: 'Nom complet du parent' })}
                  className={`w-full rounded-sm border bg-surface px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none transition-colors ${
                    nameError ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {nameError && (
                  <span className="font-body text-body-sm text-error">
                    {t({ ar: 'اسم الولي مطلوب', fr: 'Le nom du parent est obligatoire' })}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'رقم الهاتف *', fr: 'Numéro de téléphone *' })}
                </span>
                <input
                  id="parent-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  required
                  value={parentPhone}
                  onChange={(e) => {
                    setParentPhone(e.target.value);
                    if (phoneError && e.target.value.replace(/\D/g, '').length >= 9) {
                      setPhoneError(false);
                    }
                  }}
                  aria-invalid={phoneError}
                  placeholder="+213 6XX XX XX XX"
                  className={`w-full rounded-sm border bg-surface px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none text-start transition-colors ${
                    phoneError ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {phoneError && (
                  <span className="font-body text-body-sm text-error">
                    {t({
                      ar: 'يرجى إدخال رقم هاتف صحيح (9 أرقام على الأقل)',
                      fr: 'Veuillez saisir un numéro valide (9 chiffres minimum)',
                    })}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'اسم التلميذ (اختياري)', fr: "Nom de l'élève (optionnel)" })}
                </span>
                <input
                  id="student-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder={t({ ar: 'اسم التلميذ', fr: "Prénom et nom de l'élève" })}
                  className="w-full rounded-sm border border-outline-variant bg-surface px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'الطور التعليمي المطلوب *', fr: 'Cycle éducatif souhaité *' })}
                </span>
                <select
                  id="stage-select"
                  required
                  value={stage}
                  onChange={(e) => setStage(e.target.value as StageKey)}
                  className="w-full rounded-sm border border-outline-variant bg-surface px-gutter-md py-3 text-body-md text-on-surface focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none transition-colors"
                >
                  <option value="prescolaire">{t({ ar: 'التحضيري', fr: 'Préscolaire' })}</option>
                  <option value="primaire">{t({ ar: 'الابتدائي', fr: 'Primaire' })}</option>
                  <option value="college">{t({ ar: 'المتوسط', fr: 'Collège' })}</option>
                  <option value="lycee" disabled>
                    {t({
                      ar: 'الثانوي (يظهر فقط إذا تم تأكيده من الإدارة)',
                      fr: 'Lycée (activé uniquement après confirmation)',
                    })}
                  </option>
                </select>
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'الرسالة', fr: 'Message' })}
                </span>
                <textarea
                  id="parent-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t({ ar: 'اكتب استفسارك هنا...', fr: 'Écrivez votre demande ici...' })}
                  className="w-full rounded-sm border border-outline-variant bg-surface px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none transition-colors"
                />
              </label>

              <button
                type="submit"
                className="w-full sm:w-auto self-start inline-flex items-center justify-center bg-secondary text-on-secondary px-gutter-xl py-3.5 rounded-md font-label text-label-lg hover:bg-brand-red transition-colors cursor-pointer"
              >
                {t({ ar: 'إرسال الاستفسار', fr: 'Envoyer la demande' })}
              </button>
            </form>
          </div>

          {/* Side Info */}
          <aside className="lg:col-span-4 flex flex-col gap-gutter-md">
            <div className="bg-surface-variant border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <h2 className="font-title text-title-lg text-royal-blue">
                {t({ ar: 'تواصل مباشر', fr: 'Contact direct' })}
              </h2>
              <p className="font-body text-body-sm text-on-surface-variant">
                {t({
                  ar: 'يمكنكم أيضاً الاتصال بإدارة المدرسة مباشرة:',
                  fr: "Vous pouvez également joindre l'administration par téléphone :",
                })}
              </p>
              <a
                href={SCHOOL_INFO.phoneHref}
                dir="ltr"
                className="font-title text-title-md text-primary hover:underline self-start tabular-nums"
              >
                {SCHOOL_INFO.phoneDisplay}
              </a>
              <p className="font-body text-body-sm text-outline">{t(SCHOOL_INFO.addressShort)}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
