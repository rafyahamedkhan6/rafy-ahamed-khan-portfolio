export type Language = 'en' | 'bn';

export type ThemeMode = 'light' | 'dark';

export type PageRoute =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'project-detail'
  | 'articles'
  | 'article-detail'
  | 'reviews'
  | 'discourse'
  | 'connect'
  | 'search'
  | 'not-found';

export interface BilingualText {
  en: string;
  bn: string;
}

export type ArticleCategory =
  | 'Political Science'
  | 'Law'
  | 'Education'
  | 'Society'
  | 'International Relations'
  | 'Writing'
  | 'Personal Development';

export interface ArticleBlock {
  type: 'heading' | 'paragraph' | 'quote' | 'list';
  id?: string;
  text?: BilingualText;
  items?: BilingualText[];
}

export interface Article {
  slug: string;
  title: BilingualText;
  excerpt: BilingualText;
  category: ArticleCategory;
  publishedDate: string;
  updatedDate: string;
  featured?: boolean;
  isSampleTemplate?: boolean;
  coverImage?: string;
  coverAlt: BilingualText;
  primaryLanguage: 'en' | 'bn' | 'bilingual';
  blocks: ArticleBlock[];
  relatedSlugs: string[];
}

export type DesignCategory =
  | 'Social Media Design'
  | 'Poster Design'
  | 'Branding'
  | 'Logo Design'
  | 'Editorial Design'
  | 'Typography'
  | 'Creative Experiments';

export interface GraphicDesignProject {
  id: string;
  title: BilingualText;
  category: DesignCategory;
  description: BilingualText;
  details: BilingualText;
  toolsUsed: string[];
  image?: string;
  imageAlt: BilingualText;
  externalUrl?: string;
  yearLabel: string;
  isEditablePlaceholder?: boolean;
  motifVariant: 'poster' | 'brand' | 'typography' | 'editorial' | 'experiment';
}

export type VideoCategory =
  | 'Featured Videos'
  | 'Short-Form Video'
  | 'Educational Videos'
  | 'Social Media Videos';

export interface VideoProject {
  id: string;
  title: BilingualText;
  videoCategory: VideoCategory;
  categoryLabel: BilingualText;
  description: BilingualText;
  editingBreakdown: BilingualText;
  editingSoftware: string[];
  thumbnail?: string;
  thumbnailAlt: BilingualText;
  youtubeId?: string;
  duration: string;
  featured?: boolean;
  isEditablePlaceholder?: boolean;
}

export interface BookReview {
  id: string;
  title: BilingualText;
  reviewTitle: BilingualText;
  bookAuthor: string;
  genre: BilingualText;
  reviewDate: string;
  rating: number | null;
  summary: BilingualText;
  fullReview: BilingualText;
  keyTakeaways: BilingualText[];
  relatedBookIds: string[];
  coverAccent: 'navy' | 'black' | 'gold';
  isEditablePlaceholder?: boolean;
}

export interface MovieReview {
  id: string;
  title: BilingualText;
  reviewTitle: BilingualText;
  releaseYear: string;
  director: string;
  genre: BilingualText;
  reviewDate: string;
  rating: number | null;
  hasSpoilers: boolean;
  spoilerNote: BilingualText;
  summary: BilingualText;
  fullReview: BilingualText;
  relatedReviewIds: string[];
  isEditablePlaceholder?: boolean;
}

export interface DiscourseTopic {
  id: string;
  discipline: 'political-science' | 'law';
  title: BilingualText;
  overview: BilingualText;
  keyQuestions: BilingualText[];
  relatedArticleSlug?: string;
}

export type SocialPlatform =
  | 'facebook'
  | 'youtube'
  | 'instagram'
  | 'linkedin'
  | 'x'
  | 'threads'
  | 'tiktok'
  | 'pinterest'
  | 'whatsapp'
  | 'email'
  | 'snapchat';

export interface SocialLinkConfig {
  key: SocialPlatform;
  platform: string;
  url: string;
  description: BilingualText;
  ariaLabel: string;
}
