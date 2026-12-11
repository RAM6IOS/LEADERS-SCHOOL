import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { NAV_ITEMS } from '../data/schoolData';
import { BiText, Lang, PageId, SchoolLifeItem, StageKey } from '../types';

interface NavigateOptions {
  hash?: string;
  stage?: StageKey;
  lifeCategory?: 'all' | SchoolLifeItem['category'];
  newsArticleId?: number;
}

interface AppContextValue {
  lang: Lang;
  isAr: boolean;
  setLang: (lang: Lang) => void;
  t: (text: BiText) => string;
  currentPage: PageId;
  navigate: (page: PageId, options?: NavigateOptions) => void;
  preselectedStage: StageKey;
  setPreselectedStage: (stage: StageKey) => void;
  schoolLifeFilter: 'all' | SchoolLifeItem['category'];
  setSchoolLifeFilter: (cat: 'all' | SchoolLifeItem['category']) => void;
  pendingNewsArticleId: number | null;
  clearPendingNewsArticle: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function resolvePageFromUrl(): { page: PageId; stage?: StageKey } {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const match = NAV_ITEMS.find((item) => item.path === pathname);
  const params = new URLSearchParams(window.location.search);
  const stageParam = params.get('stage');
  const validStage: StageKey | undefined =
    stageParam === 'prescolaire' || stageParam === 'primaire' || stageParam === 'college'
      ? stageParam
      : undefined;

  return {
    page: match ? match.id : 'home',
    stage: validStage,
  };
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('leaders_lang');
      return saved === 'fr' ? 'fr' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const initial = resolvePageFromUrl();
  const [currentPage, setCurrentPage] = useState<PageId>(initial.page);
  const [preselectedStage, setPreselectedStage] = useState<StageKey>(initial.stage || 'prescolaire');
  const [schoolLifeFilter, setSchoolLifeFilter] = useState<'all' | SchoolLifeItem['category']>('all');
  const [pendingNewsArticleId, setPendingNewsArticleId] = useState<number | null>(null);

  const isAr = lang === 'ar';

  const setLang = useCallback((nextLang: Lang) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem('leaders_lang', nextLang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const t = useCallback((text: BiText) => text[lang], [lang]);

  useEffect(() => {
    document.documentElement.lang = isAr ? 'ar' : 'fr';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }, [isAr]);

  useEffect(() => {
    const route = NAV_ITEMS.find((item) => item.id === currentPage);
    if (route) {
      document.title = route.pageTitle[lang];
    }
  }, [currentPage, lang]);

  useEffect(() => {
    const onPopState = () => {
      const resolved = resolvePageFromUrl();
      setCurrentPage(resolved.page);
      if (resolved.stage) {
        setPreselectedStage(resolved.stage);
      }
      if (window.location.hash) {
        const hashId = window.location.hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((page: PageId, options?: NavigateOptions) => {
    const route = NAV_ITEMS.find((item) => item.id === page);
    let url = route ? route.path : '/';

    if (options?.stage) {
      setPreselectedStage(options.stage);
      if (page === 'registration') {
        url += `?stage=${options.stage}`;
      }
    }

    if (options?.lifeCategory) {
      setSchoolLifeFilter(options.lifeCategory);
    } else if (page === 'school-life') {
      setSchoolLifeFilter('all');
    }

    if (typeof options?.newsArticleId === 'number') {
      setPendingNewsArticleId(options.newsArticleId);
    }

    if (options?.hash) {
      url += `#${options.hash}`;
    }

    try {
      window.history.pushState({ page }, '', url);
    } catch {
      // Fallback if history pushState is restricted
    }

    setCurrentPage(page);

    if (options?.hash) {
      window.setTimeout(() => {
        const el = document.getElementById(options.hash!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const clearPendingNewsArticle = useCallback(() => {
    setPendingNewsArticleId(null);
  }, []);

  return (
    <AppContext.Provider
      value={{
        lang,
        isAr,
        setLang,
        t,
        currentPage,
        navigate,
        preselectedStage,
        setPreselectedStage,
        schoolLifeFilter,
        setSchoolLifeFilter,
        pendingNewsArticleId,
        clearPendingNewsArticle,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
