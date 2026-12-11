export type Lang = 'ar' | 'fr';

export type PageId =
  | 'home'
  | 'about'
  | 'stages'
  | 'school-life'
  | 'news'
  | 'gallery'
  | 'registration'
  | 'contact';

export type StageKey = 'prescolaire' | 'primaire' | 'college';

export interface BiText {
  ar: string;
  fr: string;
}

export interface NavItem {
  id: PageId;
  path: string;
  label: BiText;
  pageTitle: BiText;
}

export interface StageItem {
  key: StageKey;
  badge: string;
  icon: string;
  shortTitle: BiText;
  fullTitle: BiText;
  homeDesc: BiText;
  intro: BiText;
  modalIntro: BiText;
  objectives: BiText;
  generalInfo: BiText;
  photoLabel: BiText;
  ctaLabel: BiText;
}

export interface SchoolLifeItem {
  id: string;
  category: 'classroom' | 'activities' | 'events' | 'cultural' | 'honors';
  photoLabel: BiText;
  title: BiText;
  description: BiText;
}

export interface NewsArticle {
  id: number;
  category: 'admissions' | 'exams' | 'school-news' | 'life' | 'honors';
  categoryLabel: BiText;
  badgeVariant: 'red' | 'green' | 'blue';
  photoLabel: BiText;
  dateLabel: BiText;
  title: BiText;
  excerpt: BiText;
  modalBody: BiText;
}

export interface GalleryItem {
  id: string;
  category: 'prescolaire' | 'primaire' | 'college' | 'activities' | 'events' | 'honors';
  photoLabel: BiText;
  title: BiText;
}
