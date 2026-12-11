import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SCHOOL_INFO } from '../data/schoolData';

export function ContactPage() {
  const { t } = useApp();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [nameError, setNameError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const [msgError, setMsgError] = useState(false);
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nameOk = fullName.trim().length >= 2;
    const phoneOk = phone.replace(/\D/g, '').length >= 9;
    const msgOk = message.trim().length >= 3;

    setNameError(!nameOk);
    setPhoneError(!phoneOk);
    setMsgError(!msgOk);

    if (!nameOk || !phoneOk || !msgOk) {
      setStatus('error');
      return;
    }

    setStatus('success');
  };

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({ ar: 'معلومات التواصل والموقع', fr: 'Coordonnées et localisation' })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'اتصل بمدرسة الرواد', fr: 'Contacter LEADERS SCHOOL' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'بيانات التواصل التالية قابلة للمراجعة والتأكيد من طرف إدارة المدرسة قبل النشر النهائي.',
              fr: "Les coordonnées ci-dessous sont modifiables et doivent être confirmées par l'administration avant publication.",
            })}
          </p>
        </div>
      </section>

      {/* Contact Details + Map + Form */}
      <section className="bg-surface py-section">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Contact Details + Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-surface-variant border border-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <h2 className="font-title text-title-lg text-royal-blue">
                {t(SCHOOL_INFO.fullOfficialName)}
              </h2>

              <div className="flex items-start gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">
                  location_on
                </span>
                <p className="font-body text-body-md text-on-surface-variant">
                  {t(SCHOOL_INFO.address)}
                </p>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-lg text-primary shrink-0" aria-hidden="true">
                  call
                </span>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  dir="ltr"
                  className="font-title text-title-md text-primary hover:underline tabular-nums"
                >
                  {SCHOOL_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                <a
                  href={SCHOOL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md bg-primary text-on-primary font-label text-label-md hover:bg-deep-navy transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={SCHOOL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded-md bg-secondary text-on-secondary font-label text-label-md hover:bg-brand-red transition-colors"
                >
                  Instagram
                </a>
              </div>
            </div>

            <div className="w-full aspect-[16/10] rounded-xl bg-light-gray border border-dashed border-surface-container flex flex-col items-center justify-center gap-gutter-xs p-gutter-lg text-center">
              <span className="material-symbols-outlined text-headline-lg text-outline" aria-hidden="true">
                map
              </span>
              <span className="font-title text-title-md text-dark-charcoal">
                {t({ ar: 'مساحة خريطة الموقع', fr: 'Emplacement de la carte' })}
              </span>
              <span className="font-body text-body-sm text-outline">
                {t({
                  ar: 'تُفعّل بعد تأكيد الإحداثيات الدقيقة من الإدارة',
                  fr: 'Activée après confirmation des coordonnées exactes',
                })}
              </span>
            </div>
          </div>

          {/* Parent Inquiry Form */}
          <div className="lg:col-span-7 bg-surface border border-outline-variant rounded-xl p-gutter-lg lg:p-gutter-xl">
            <h2 className="font-headline text-headline-md text-royal-blue mb-gutter-xs">
              {t({ ar: 'أرسل رسالة إلى الإدارة', fr: "Envoyer un message à l'administration" })}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant mb-gutter-lg">
              {t({
                ar: 'نموذج تواصل أولي قابل للربط لاحقاً بنظام إدارة المدرسة.',
                fr: 'Formulaire de contact interactif prêt pour une intégration ultérieure.',
              })}
            </p>

            {status === 'success' && (
              <div
                role="status"
                className="mb-gutter-lg rounded-lg bg-green-tint border border-tertiary p-gutter-md flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-lg text-tertiary shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <p className="font-body text-body-sm text-tertiary">
                  {t({
                    ar: 'تم التحقق من رسالتك في هذه المعاينة التصميمية.',
                    fr: 'Votre message a été validé dans cette maquette interactive.',
                  })}
                </p>
              </div>
            )}

            {status === 'error' && (
              <div
                role="alert"
                className="mb-gutter-lg rounded-lg bg-brand-red-tint border border-error p-gutter-md flex items-start gap-gutter-sm"
              >
                <span className="material-symbols-outlined text-title-lg text-error shrink-0" aria-hidden="true">
                  error
                </span>
                <p className="font-body text-body-sm text-error">
                  {t({
                    ar: 'يرجى ملء جميع الحقول المطلوبة وإدخال رقم هاتف صحيح.',
                    fr: 'Veuillez remplir tous les champs obligatoires et saisir un numéro de téléphone valide.',
                  })}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'الاسم الكامل *', fr: 'Nom complet *' })}
                </span>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (nameError && e.target.value.trim().length >= 2) setNameError(false);
                  }}
                  aria-invalid={nameError}
                  placeholder={t({ ar: 'الاسم الكامل', fr: 'Votre nom complet' })}
                  className={`w-full rounded-sm border bg-surface px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none transition-colors ${
                    nameError ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {nameError && (
                  <span className="font-body text-body-sm text-error">
                    {t({ ar: 'الاسم الكامل مطلوب', fr: 'Le nom complet est obligatoire' })}
                  </span>
                )}
              </label>

              <label className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-dark-charcoal">
                  {t({ ar: 'رقم الهاتف *', fr: 'Téléphone *' })}
                </span>
                <input
                  id="c-phone"
                  type="tel"
                  inputMode="tel"
                  dir="ltr"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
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
                  {t({ ar: 'الرسالة *', fr: 'Message *' })}
                </span>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (msgError && e.target.value.trim().length >= 3) setMsgError(false);
                  }}
                  aria-invalid={msgError}
                  placeholder={t({
                    ar: 'كيف يمكننا مساعدتكم؟',
                    fr: 'Comment pouvons-nous vous aider ?',
                  })}
                  className={`w-full rounded-sm border bg-surface px-gutter-md py-3 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-2 focus:ring-royal-blue-soft outline-none transition-colors ${
                    msgError ? 'border-error' : 'border-outline-variant'
                  }`}
                />
                {msgError && (
                  <span className="font-body text-body-sm text-error">
                    {t({ ar: 'يرجى كتابة رسالتكم', fr: 'Veuillez saisir votre message' })}
                  </span>
                )}
              </label>

              <button
                type="submit"
                className="self-start inline-flex items-center justify-center bg-primary text-on-primary px-gutter-xl py-3 rounded-md font-label text-label-lg hover:bg-deep-navy transition-colors cursor-pointer"
              >
                {t({ ar: 'إرسال الرسالة', fr: 'Envoyer le message' })}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
