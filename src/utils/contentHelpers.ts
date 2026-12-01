import {
  Article,
  ArticleBlock,
  ArticleCategory,
  DesignCategory,
  GraphicDesignProject,
  Language,
  SocialLinkConfig,
  SocialPlatform,
  VideoCategory,
  VideoProject,
} from '../types';
import { BookReview, MovieReview, DiscourseTopic } from '../types';

export function filterArticles(
  articles: Article[],
  query: string,
  category: ArticleCategory | 'All',
  lang: Language = 'en'
): Article[] {
  const normalizedQuery = query.trim().toLowerCase();

  return articles.filter((article) => {
    const matchesCategory = category === 'All' || article.category === category;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;

    const searchableText = [
      article.title[lang],
      article.title.en,
      article.title.bn,
      article.excerpt[lang],
      article.excerpt.en,
      article.excerpt.bn,
      article.category,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function filterDesignProjects(
  projects: GraphicDesignProject[],
  category: DesignCategory | 'All'
): GraphicDesignProject[] {
  if (category === 'All') return projects;
  return projects.filter((project) => project.category === category);
}

export function filterVideoProjects(
  videos: VideoProject[],
  category: VideoCategory | 'All'
): VideoProject[] {
  if (category === 'All') return videos;
  return videos.filter((video) => video.videoCategory === category);
}

export interface TocItem {
  id: string;
  label: string;
}

export function extractTableOfContents(blocks: ArticleBlock[], lang: Language): TocItem[] {
  return blocks
    .filter((block) => block.type === 'heading' && block.id && block.text)
    .map((block) => ({
      id: block.id as string,
      label: (block.text as { en: string; bn: string })[lang],
    }));
}

export function getRelatedArticles(
  current: Article,
  allArticles: Article[],
  limit = 2
): Article[] {
  const explicitlyRelated = current.relatedSlugs
    .map((slug) => allArticles.find((a) => a.slug === slug && a.slug !== current.slug))
    .filter((a): a is Article => Boolean(a));

  if (explicitlyRelated.length >= limit) {
    return explicitlyRelated.slice(0, limit);
  }

  const sameCategory = allArticles.filter(
    (a) =>
      a.slug !== current.slug &&
      !explicitlyRelated.some((rel) => rel.slug === a.slug) &&
      a.category === current.category
  );

  return [...explicitlyRelated, ...sameCategory].slice(0, limit);
}

export function estimateReadingTime(text: string, wordsPerMinute = 180): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words === 0) return 1;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function getArticleReadingTime(article: Article, lang: Language): number {
  const combinedText = [
    article.title[lang],
    article.excerpt[lang],
    ...article.blocks.flatMap((block) => {
      const parts: string[] = [];
      if (block.text) parts.push(block.text[lang]);
      if (block.items) parts.push(...block.items.map((item) => item[lang]));
      return parts;
    }),
  ].join(' ');
  return estimateReadingTime(combinedText, 180);
}

export function resolveSocialUrl(platform: SocialPlatform, rawValue: string): string | null {
  const value = rawValue.trim();
  if (!value) return null;

  if (platform === 'email') {
    if (value.startsWith('mailto:')) return value;
    if (value.includes('@') && !value.includes(' ')) {
      return `mailto:${value}`;
    }
    return null;
  }

  if (platform === 'whatsapp') {
    if (value.startsWith('https://wa.me/') || value.startsWith('https://api.whatsapp.com/')) {
      return value;
    }
    const digitsOnly = value.replace(/[^0-9]/g, '');
    if (digitsOnly.length >= 8) {
      return `https://wa.me/${digitsOnly}`;
    }
    return null;
  }

  if (value.startsWith('https://') || value.startsWith('http://')) {
    return value;
  }

  return null;
}

export interface ActiveSocialLink extends SocialLinkConfig {
  resolvedUrl: string;
}

/**
 * Returns only social links that have a valid, non-empty URL configured.
 * Platforms without a real URL are omitted so no fake/placeholder links appear.
 */
export function getActiveSocialLinks(configs: SocialLinkConfig[]): ActiveSocialLink[] {
  return configs
    .map((item) => {
      const resolvedUrl = resolveSocialUrl(item.key, item.url);
      if (!resolvedUrl) return null;
      return { ...item, resolvedUrl };
    })
    .filter((item): item is ActiveSocialLink => item !== null);
}

export function buildWhatsAppUrl(rawNumber: string, prefillMessage?: string): string | null {
  const digits = rawNumber.replace(/[^0-9]/g, '').replace(/^0+/, '');
  if (digits.length < 8) return null;
  const base = `https://wa.me/${digits}`;
  const trimmedMsg = prefillMessage?.trim();
  return trimmedMsg ? `${base}?text=${encodeURIComponent(trimmedMsg)}` : base;
}

export function buildMailtoUrl(rawEmail: string, subject?: string): string | null {
  const email = rawEmail.trim();
  if (!email || !email.includes('@') || email.includes(' ')) return null;
  const cleanEmail = email.startsWith('mailto:') ? email.slice(7) : email;
  if (!cleanEmail.includes('@')) return null;
  const trimmedSubject = subject?.trim();
  return trimmedSubject
    ? `mailto:${cleanEmail}?subject=${encodeURIComponent(trimmedSubject)}`
    : `mailto:${cleanEmail}`;
}

export interface GlobalSearchResults {
  articles: Article[];
  designs: GraphicDesignProject[];
  videos: VideoProject[];
  books: BookReview[];
  movies: MovieReview[];
  topics: DiscourseTopic[];
}

export function searchAllContent(params: {
  query: string;
  articles: Article[];
  designs: GraphicDesignProject[];
  videos: VideoProject[];
  books: BookReview[];
  movies: MovieReview[];
  topics: DiscourseTopic[];
}): GlobalSearchResults {
  const q = params.query.trim().toLowerCase();
  if (!q) {
    return {
      articles: params.articles,
      designs: params.designs,
      videos: params.videos,
      books: params.books,
      movies: params.movies,
      topics: params.topics,
    };
  }

  const hasMatch = (fields: Array<string | undefined>) =>
    fields.filter(Boolean).join(' ').toLowerCase().includes(q);

  return {
    articles: params.articles.filter((a) =>
      hasMatch([a.title.en, a.title.bn, a.excerpt.en, a.excerpt.bn, a.category])
    ),
    designs: params.designs.filter((d) =>
      hasMatch([d.title.en, d.title.bn, d.description.en, d.description.bn, d.category, ...d.toolsUsed])
    ),
    videos: params.videos.filter((v) =>
      hasMatch([v.title.en, v.title.bn, v.description.en, v.description.bn, v.videoCategory, ...v.editingSoftware])
    ),
    books: params.books.filter((b) =>
      hasMatch([b.title.en, b.title.bn, b.reviewTitle.en, b.reviewTitle.bn, b.bookAuthor, b.genre.en, b.genre.bn])
    ),
    movies: params.movies.filter((m) =>
      hasMatch([m.title.en, m.title.bn, m.reviewTitle.en, m.reviewTitle.bn, m.director, m.genre.en, m.genre.bn])
    ),
    topics: params.topics.filter((t) =>
      hasMatch([t.title.en, t.title.bn, t.overview.en, t.overview.bn])
    ),
  };
}

export function buildPersonJsonLd(params: {
  englishName: string;
  bengaliName: string;
  brandName: string;
  country: string;
  url: string;
  imageUrl: string;
  socialUrls: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: params.englishName,
    alternateName: [params.bengaliName, params.brandName],
    url: params.url,
    image: params.imageUrl,
    nationality: {
      '@type': 'Country',
      name: params.country,
    },
    knowsLanguage: ['bn', 'en'],
    sameAs: params.socialUrls,
  };
}

export function buildArticleJsonLd(params: {
  article: Article;
  lang: Language;
  authorEnglishName: string;
  authorBengaliName: string;
  articleUrl: string;
  imageUrl?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.article.title[params.lang],
    alternativeHeadline:
      params.lang === 'en' ? params.article.title.bn : params.article.title.en,
    description: params.article.excerpt[params.lang],
    datePublished: params.article.publishedDate,
    dateModified: params.article.updatedDate,
    inLanguage: params.lang === 'bn' ? 'bn-BD' : 'en',
    articleSection: params.article.category,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.articleUrl,
    },
    author: {
      '@type': 'Person',
      name: params.authorEnglishName,
      alternateName: params.authorBengaliName,
    },
    ...(params.imageUrl ? { image: [params.imageUrl] } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
