import { LocalPhotoSlot } from '../components/LocalPhotoSlot';
import { SchoolCrest } from '../components/SchoolCrest';
import { useApp } from '../context/AppContext';

export function AboutPage() {
  const { t, navigate } = useApp();

  return (
    <>
      {/* Page Hero */}
      <section className="bg-surface-variant border-b border-outline-variant py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary">
            {t({
              ar: 'مؤسسة تعليمية خاصة — بوفاريك، البليدة',
              fr: 'Établissement scolaire privé — Boufarik, Blida',
            })}
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-royal-blue">
            {t({ ar: 'من نحن — مدرسة الرواد', fr: 'À propos de LEADERS SCHOOL' })}
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl">
            {t({
              ar: 'تعرف على هوية مدرسة الرواد ورسالتها التربوية وأطوارها التعليمية في بوفاريك.',
              fr: "Découvrez l'identité, la mission éducative et les cycles d'enseignement de LEADERS SCHOOL à Boufarik.",
            })}
          </p>
        </div>
      </section>

      {/* School Introduction & Official Crest */}
      <section className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-royal-blue">
              {t({ ar: 'تقديم المدرسة', fr: "Présentation de l'école" })}
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
              {t({
                ar: 'مدرسة الرواد مؤسسة تعليمية خاصة في بوفاريك، تهتم بمرافقة التلاميذ خلال مراحلهم التعليمية، وتسعى إلى توفير بيئة تشجع على التعلم والتطور.',
                fr: "LEADERS SCHOOL est un établissement scolaire privé situé à Boufarik, qui veille à accompagner les élèves tout au long de leur parcours et à leur offrir un cadre favorable à l'apprentissage et au développement.",
              })}
            </p>
            <p className="font-body text-body-md text-outline max-w-prose">
              {t({
                ar: 'ملاحظة: جميع النصوص التعريفية قابلة للتعديل والتأكيد من طرف إدارة المدرسة قبل النشر النهائي.',
                fr: "Note : Les textes de présentation sont modifiables et destinés à être validés par la direction de l'établissement.",
              })}
            </p>
          </div>
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="bg-surface-variant border border-outline-variant rounded-xl p-gutter-xl flex flex-col items-center gap-gutter-md text-center w-full max-w-sm">
              <SchoolCrest
                alt={t({ ar: 'الشعار الرسمي لمدرسة الرواد', fr: "Emblème officiel de LEADERS SCHOOL" })}
                className="w-40 h-40 rounded-full object-contain"
              />
              <span className="font-title text-title-md text-royal-blue">
                {t({ ar: 'الشعار الرسمي المعتمد', fr: "Emblème officiel de l'école" })}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Educational Identity */}
      <section className="bg-surface-variant py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          <article className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="w-11 h-11 rounded-full bg-royal-blue-tint text-primary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                flag
              </span>
            </div>
            <h2 className="font-title text-title-lg text-royal-blue">
              {t({ ar: 'رسالتنا', fr: 'Notre mission' })}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t({
                ar: 'مرافقة التلاميذ في مسارهم التعليمي وتشجيعهم على اكتساب المعرفة وتطوير قدراتهم.',
                fr: 'Accompagner les élèves dans leur parcours scolaire et les encourager à acquérir des connaissances et à développer leurs capacités.',
              })}
            </p>
          </article>

          <article className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="w-11 h-11 rounded-full bg-brand-red-tint text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                visibility
              </span>
            </div>
            <h2 className="font-title text-title-lg text-royal-blue">
              {t({ ar: 'رؤيتنا', fr: 'Notre vision' })}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t({
                ar: 'المساهمة في بناء جيل متعلم يمتلك المعرفة والثقة والطموح.',
                fr: 'Contribuer à former une génération instruite, confiante et ambitieuse.',
              })}
            </p>
          </article>

          <article className="bg-surface border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="w-11 h-11 rounded-full bg-green-tint text-tertiary flex items-center justify-center">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                verified
              </span>
            </div>
            <h2 className="font-title text-title-lg text-royal-blue">
              {t({ ar: 'هويتنا التربوية', fr: 'Notre identité éducative' })}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t({
                ar: 'التوازن بين الجدية الأكاديمية، والبيئة التربوية المرحبة، والتواصل الواضح مع الأولياء.',
                fr: 'Allier rigueur académique, environnement accueillant et dialogue clair avec les parents.',
              })}
            </p>
          </article>
        </div>
      </section>

      {/* School Stages & Real Photography Area */}
      <section className="bg-surface py-section border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-royal-blue">
              {t({ ar: 'الأطوار التعليمية', fr: "Cycles d'enseignement" })}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {t({
                ar: 'تغطي المدرسة الأطوار المذكورة في الشعار الرسمي: التحضيري، الابتدائي، والمتوسط.',
                fr: "L'école couvre les cycles inscrits sur son emblème officiel : Préscolaire, Primaire et Collège.",
              })}
            </p>
            <div className="flex flex-wrap gap-gutter-sm">
              <a
                href="/stages#prescolaire"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('stages', { hash: 'prescolaire' });
                }}
                className="px-gutter-md py-2 rounded-full bg-royal-blue-tint text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
              >
                {t({ ar: 'التحضيري', fr: 'Préscolaire' })}
              </a>
              <a
                href="/stages#primaire"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('stages', { hash: 'primaire' });
                }}
                className="px-gutter-md py-2 rounded-full bg-royal-blue-tint text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
              >
                {t({ ar: 'الابتدائي', fr: 'Primaire' })}
              </a>
              <a
                href="/stages#college"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('stages', { hash: 'college' });
                }}
                className="px-gutter-md py-2 rounded-full bg-royal-blue-tint text-primary font-label text-label-md hover:bg-primary hover:text-on-primary transition-colors"
              >
                {t({ ar: 'المتوسط', fr: 'Collège' })}
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <LocalPhotoSlot
              slotId="about-campus"
              aspectClass="aspect-[16/10]"
              roundedClass="rounded-xl"
              title={t({ ar: 'مساحة صور حقيقية للمدرسة', fr: "Espace photos réelles de l'école" })}
              subtitle={t({
                ar: 'تُضاف الصور الرسمية المعتمدة من إدارة المدرسة',
                fr: "À compléter avec les photographies officielles de l'établissement",
              })}
            />
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-primary text-on-primary py-12">
        <div className="max-w-5xl mx-auto px-gutter-md lg:px-gutter-lg flex flex-col md:flex-row items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-on-primary">
              {t({
                ar: 'هل لديكم استفسار حول التسجيل؟',
                fr: "Une question concernant l'inscription ?",
              })}
            </h2>
            <p className="font-body text-body-md text-royal-blue-soft">
              {t({
                ar: 'فريق الإدارة في خدمتكم للإجابة عن أسئلتكم.',
                fr: "L'administration est à votre écoute pour répondre à vos questions.",
              })}
            </p>
          </div>
          <div className="flex flex-wrap gap-gutter-sm">
            <a
              href="/registration"
              onClick={(e) => {
                e.preventDefault();
                navigate('registration');
              }}
              className="px-gutter-lg py-3 rounded-md bg-secondary text-on-secondary font-label text-label-lg hover:bg-brand-red transition-colors"
            >
              {t({ ar: 'استفسر الآن', fr: 'Faire une demande' })}
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('contact');
              }}
              className="px-gutter-lg py-3 rounded-md bg-surface text-primary font-label text-label-lg hover:bg-royal-blue-tint transition-colors"
            >
              {t({ ar: 'اتصل بنا', fr: 'Nous contacter' })}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
