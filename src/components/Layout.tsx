import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { NAV_ITEMS, SCHOOL_INFO } from '../data/schoolData';
import { PageId, StageKey } from '../types';
import { SchoolCrest } from './SchoolCrest';

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, isAr, setLang, t, currentPage, navigate } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNav = (page: PageId, hash?: string, stage?: StageKey) => {
    setMobileMenuOpen(false);
    navigate(page, { hash, stage });
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen flex flex-col">
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
          {/* Brand Logo + Name */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-md"
          >
            <SchoolCrest
              alt={t({
                ar: 'شعار المدرسة الخاصة الرواد LEADERS SCHOOL',
                fr: 'Emblème LEADERS SCHOOL',
              })}
              className="w-12 h-12 rounded-full object-contain shrink-0"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-headline text-label-lg text-royal-blue whitespace-nowrap">
                {t(SCHOOL_INFO.brandTitle)}
              </span>
              <span className="font-label text-label-sm text-outline whitespace-nowrap">
                {t(SCHOOL_INFO.brandSubtitle)}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label={t({ ar: 'التنقل الرئيسي', fr: 'Navigation principale' })}
            className="hidden xl:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(item.id);
                  }}
                  className={
                    active
                      ? 'px-2.5 py-1.5 rounded-sm bg-royal-blue-tint text-primary font-label text-label-md whitespace-nowrap shrink-0 transition-colors'
                      : 'px-2.5 py-1.5 rounded-sm text-on-surface hover:text-primary hover:bg-surface-variant font-label text-label-md whitespace-nowrap shrink-0 transition-colors'
                  }
                >
                  {t(item.label)}
                </a>
              );
            })}
          </nav>

          {/* Actions: Language Switcher + CTA + Mobile Menu */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <div
              role="group"
              aria-label={t({ ar: 'اختيار اللغة', fr: 'Choix de la langue' })}
              className="inline-flex items-center rounded-full border border-outline-variant bg-surface-variant p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('ar')}
                aria-pressed={lang === 'ar'}
                className={
                  lang === 'ar'
                    ? 'px-2.5 py-1 rounded-full text-label-sm font-label bg-primary text-on-primary transition-colors cursor-pointer whitespace-nowrap'
                    : 'px-2.5 py-1 rounded-full text-label-sm font-label text-on-surface-variant hover:text-primary transition-colors cursor-pointer whitespace-nowrap'
                }
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={lang === 'fr'}
                className={
                  lang === 'fr'
                    ? 'px-2.5 py-1 rounded-full text-label-sm font-label bg-primary text-on-primary transition-colors cursor-pointer whitespace-nowrap'
                    : 'px-2.5 py-1 rounded-full text-label-sm font-label text-on-surface-variant hover:text-primary transition-colors cursor-pointer whitespace-nowrap'
                }
              >
                FR
              </button>
            </div>

            <a
              href="/registration"
              onClick={(e) => {
                e.preventDefault();
                handleNav('registration');
              }}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-xs bg-secondary text-on-secondary px-gutter-md py-2.5 rounded-md font-label text-label-md hover:bg-brand-red focus-visible:outline-2 focus-visible:outline-secondary transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {t({ ar: 'استفسر عن التسجيل', fr: "Demander l'inscription" })}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t({ ar: 'فتح القائمة', fr: 'Ouvrir le menu' })}
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-variant text-on-surface border border-outline-variant hover:bg-royal-blue-tint hover:text-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-labelledby="mobile-drawer-title">
          <div
            className="fixed inset-0 bg-dark-charcoal/50 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 bg-surface text-on-surface h-full max-w-xs w-full p-gutter-lg border-e border-outline-variant flex flex-col justify-between shadow-xl overflow-y-auto">
            <div>
              <header className="flex items-center justify-between pb-gutter-md border-b border-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <SchoolCrest alt="LEADERS SCHOOL" className="w-10 h-10 rounded-full object-contain shrink-0" />
                  <h2 id="mobile-drawer-title" className="font-title text-title-md text-royal-blue">
                    {t({ ar: 'القائمة', fr: 'Menu' })}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t({ ar: 'إغلاق القائمة', fr: 'Fermer le menu' })}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-variant text-on-surface hover:bg-royal-blue-tint transition-colors cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </header>

              <nav className="py-gutter-md flex flex-col gap-gutter-xs">
                {NAV_ITEMS.map((item) => {
                  const active = currentPage === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.path}
                      aria-current={active ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.id);
                      }}
                      className={
                        active
                          ? 'px-gutter-md py-2.5 rounded-md bg-royal-blue-tint text-primary font-label text-label-lg transition-colors'
                          : 'px-gutter-md py-2.5 rounded-md text-on-surface hover:bg-surface-variant font-label text-label-lg transition-colors'
                      }
                    >
                      {t(item.label)}
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
              <a
                href="/registration"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('registration');
                }}
                className="w-full inline-flex items-center justify-center bg-secondary text-on-secondary px-gutter-lg py-3 rounded-md font-label text-label-lg hover:bg-brand-red transition-colors"
              >
                {t({ ar: 'استفسر عن التسجيل', fr: "Demander l'inscription" })}
              </a>
            </div>
          </aside>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="flex-1">{children}</main>

      {/* FOOTER */}
      <footer className="bg-deep-navy text-on-primary border-t border-royal-blue">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-gutter-lg py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl">
          {/* Brand Column */}
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <SchoolCrest
                alt="LEADERS SCHOOL Logo"
                className="w-16 h-16 rounded-full object-contain bg-surface p-0.5 shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-title text-title-md text-on-primary">
                  {t(SCHOOL_INFO.brandTitle)}
                </span>
                <span className="font-body text-body-sm text-royal-blue-soft">LEADERS SCHOOL</span>
              </div>
            </div>
            <p className="font-body text-body-sm text-royal-blue-soft leading-relaxed">
              {t(SCHOOL_INFO.footerMotto)}
            </p>
            <div className="inline-flex items-center self-start rounded-full border border-royal-blue bg-primary p-0.5">
              <button
                type="button"
                onClick={() => setLang('ar')}
                aria-pressed={isAr}
                className={
                  isAr
                    ? 'px-3 py-1 rounded-full text-label-sm font-label bg-surface text-primary transition-colors cursor-pointer'
                    : 'px-3 py-1 rounded-full text-label-sm font-label text-on-primary hover:text-royal-blue-soft transition-colors cursor-pointer'
                }
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => setLang('fr')}
                aria-pressed={!isAr}
                className={
                  !isAr
                    ? 'px-3 py-1 rounded-full text-label-sm font-label bg-surface text-primary transition-colors cursor-pointer'
                    : 'px-3 py-1 rounded-full text-label-sm font-label text-on-primary hover:text-royal-blue-soft transition-colors cursor-pointer'
                }
              >
                FR
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-primary">
              {t({ ar: 'روابط سريعة', fr: 'Navigation' })}
            </h3>
            <ul className="flex flex-col gap-gutter-xs text-body-sm text-royal-blue-soft">
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('home');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'الرئيسية', fr: 'Accueil' })}
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('about');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'من نحن', fr: 'À propos' })}
                </a>
              </li>
              <li>
                <a
                  href="/school-life"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('school-life');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'الحياة المدرسية', fr: 'Vie scolaire' })}
                </a>
              </li>
              <li>
                <a
                  href="/news"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('news');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'الأخبار والنتائج', fr: 'Actualités' })}
                </a>
              </li>
              <li>
                <a
                  href="/gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('gallery');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'معرض الصور', fr: 'Galerie photos' })}
                </a>
              </li>
            </ul>
          </div>

          {/* Educational Stages Column */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-primary">
              {t({ ar: 'الأطوار التعليمية', fr: 'Cycles éducatifs' })}
            </h3>
            <ul className="flex flex-col gap-gutter-xs text-body-sm text-royal-blue-soft">
              <li>
                <a
                  href="/stages#prescolaire"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('stages', 'prescolaire');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'التحضيري', fr: 'Préscolaire' })}
                </a>
              </li>
              <li>
                <a
                  href="/stages#primaire"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('stages', 'primaire');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'الابتدائي', fr: 'Primaire' })}
                </a>
              </li>
              <li>
                <a
                  href="/stages#college"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('stages', 'college');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'المتوسط', fr: 'Collège' })}
                </a>
              </li>
              <li>
                <a
                  href="/registration"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('registration');
                  }}
                  className="hover:text-on-primary transition-colors"
                >
                  {t({ ar: 'استفسار التسجيل', fr: "Demande d'inscription" })}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-primary">
              {t({ ar: 'معلومات التواصل', fr: 'Contact' })}
            </h3>
            <p className="font-body text-body-sm text-royal-blue-soft">
              {t(SCHOOL_INFO.address)}
            </p>
            <a
              href={SCHOOL_INFO.phoneHref}
              dir="ltr"
              className="text-body-sm text-on-primary hover:underline self-start tabular-nums"
            >
              {SCHOOL_INFO.phoneDisplay}
            </a>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a
                href={SCHOOL_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-sm bg-primary text-on-primary text-label-sm font-label hover:bg-brand-red transition-colors"
              >
                Facebook
              </a>
              <a
                href={SCHOOL_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-sm bg-primary text-on-primary text-label-sm font-label hover:bg-brand-red transition-colors"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-royal-blue py-gutter-md px-gutter-md text-center text-body-sm text-royal-blue-soft">
          <span className="font-body text-body-sm">{t(SCHOOL_INFO.footerBottom)}</span>
        </div>
      </footer>
    </div>
  );
}
