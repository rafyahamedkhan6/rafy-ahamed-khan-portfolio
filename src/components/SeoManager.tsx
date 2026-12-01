import { useEffect } from 'react';
import { Article, GraphicDesignProject, Language, PageRoute } from '../types';
import { siteConfig } from '../data/siteConfig';
import { socialLinksConfig } from '../data/socialLinks';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPersonJsonLd,
  getActiveSocialLinks,
} from '../utils/contentHelpers';

interface SeoManagerProps {
  route: PageRoute;
  lang: Language;
  activeArticle?: Article;
  activeProject?: GraphicDesignProject;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(id: string, data: object | null) {
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = id;
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export const SeoManager: React.FC<SeoManagerProps> = ({
  route,
  lang,
  activeArticle,
  activeProject,
}) => {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : siteConfig.canonicalBaseUrl;
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
    const canonicalBase = siteConfig.canonicalBaseUrl.replace(/\/+$/, '');
    const canonicalUrl = `${canonicalBase}${pathname === '/' ? '/' : pathname}`;

    let title = 'Rafy Ahamed Khan | রাফি আহমেদ খান | Personal Website & Creative Portfolio';
    let description =
      'Personal brand portfolio and editorial website of Rafy Ahamed Khan (রাফি আহমেদ খান) — writing, graphic design, video editing, book & movie reviews, Political Science, and Law.';

    const breadcrumbs: Array<{ name: string; url: string }> = [
      { name: 'Home', url: `${canonicalBase}/` },
    ];

    if (route === 'about') {
      title =
        lang === 'bn'
          ? 'পরিচিতি | রাফি আহমেদ খান (Rafy Ahamed Khan)'
          : 'About | Rafy Ahamed Khan (রাফি আহমেদ খান)';
      description = siteConfig.about.introduction[lang].slice(0, 158);
      breadcrumbs.push({ name: 'About', url: `${canonicalBase}/about` });
    } else if (route === 'portfolio') {
      title =
        lang === 'bn'
          ? 'পোর্টফোলিও — গ্রাফিক ডিজাইন ও ভিডিও এডিটিং | রাফি আহমেদ খান'
          : 'Portfolio — Graphic Design & Video Editing | Rafy Ahamed Khan';
      description =
        'Graphic design portfolio, brand identity, typography, and video editing showcase by Rafy Ahamed Khan (রাফি আহমেদ খান).';
      breadcrumbs.push({ name: 'Portfolio', url: `${canonicalBase}/portfolio` });
    } else if (route === 'project-detail' && activeProject) {
      title = `${activeProject.title[lang]} | Portfolio | Rafy Ahamed Khan`;
      description = activeProject.description[lang].slice(0, 158);
      breadcrumbs.push(
        { name: 'Portfolio', url: `${canonicalBase}/portfolio` },
        { name: activeProject.title[lang], url: canonicalUrl }
      );
    } else if (route === 'articles') {
      title =
        lang === 'bn'
          ? 'প্রবন্ধ ও নিবন্ধ — রাফি আহমেদ খান ব্লগিং | Rafy Ahamed Khan'
          : 'Articles & Essays — Rafy Ahamed Khan Blogging';
      description =
        'Bilingual essays on Political Science, Law, Education, Society, International Relations, and Writing by Rafy Ahamed Khan.';
      breadcrumbs.push({ name: 'Articles', url: `${canonicalBase}/articles` });
    } else if (route === 'article-detail' && activeArticle) {
      title = `${activeArticle.title[lang]} | Rafy Ahamed Khan`;
      description = activeArticle.excerpt[lang].slice(0, 158);
      breadcrumbs.push(
        { name: 'Articles', url: `${canonicalBase}/articles` },
        { name: activeArticle.title[lang], url: canonicalUrl }
      );
    } else if (route === 'reviews') {
      title =
        lang === 'bn'
          ? 'বই ও চলচ্চিত্র পর্যালোচনা | রাফি আহমেদ খান'
          : 'Book & Movie Reviews | Rafy Ahamed Khan';
      description =
        'Book reviews and film critiques by Rafy Ahamed Khan (রাফি আহমেদ খান).';
      breadcrumbs.push({ name: 'Reviews', url: `${canonicalBase}/reviews` });
    } else if (route === 'discourse') {
      title =
        lang === 'bn'
          ? 'রাষ্ট্রবিজ্ঞান ও আইন আলোচনা | রাফি আহমেদ খান'
          : 'Political Science & Law Discussions | Rafy Ahamed Khan';
      description =
        'Educational discussions on Political Science, constitutional principles, governance, and legal awareness in Bangladesh.';
      breadcrumbs.push({ name: 'Political Science & Law', url: `${canonicalBase}/discourse` });
    } else if (route === 'connect') {
      title =
        lang === 'bn'
          ? 'যোগাযোগ ও সোশ্যাল লিংক | রাফি আহমেদ খান'
          : 'Contact & Social Links | Rafy Ahamed Khan (রাফি আহমেদ খান)';
      description =
        'Connect with Rafy Ahamed Khan (রাফি আহমেদ খান) across social media channels and editorial correspondence.';
      breadcrumbs.push({ name: 'Contact', url: `${canonicalBase}/connect` });
    } else if (route === 'search') {
      title =
        lang === 'bn'
          ? 'অনুসন্ধান | রাফি আহমেদ খান'
          : 'Search | Rafy Ahamed Khan';
      description =
        'Search articles, design projects, video edits, reviews, and Political Science & Law topics on Rafy Ahamed Khan’s website.';
      breadcrumbs.push({ name: 'Search', url: `${canonicalBase}/search` });
    } else if (route === 'not-found') {
      title = '404 — Page Not Found | Rafy Ahamed Khan';
      description = 'The requested page could not be found on Rafy Ahamed Khan’s website.';
    }

    document.title = title;
    document.documentElement.lang = lang === 'bn' ? 'bn' : 'en';

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:type', route === 'article-detail' ? 'article' : 'website');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertLink('canonical', canonicalUrl);

    const activeSocialUrls = getActiveSocialLinks(socialLinksConfig)
      .map((item) => item.resolvedUrl)
      .filter((u) => !u.startsWith('mailto:'));

    const personSchema = buildPersonJsonLd({
      englishName: siteConfig.englishName,
      bengaliName: siteConfig.bengaliName,
      brandName: siteConfig.contentBrandName,
      country: 'Bangladesh',
      url: canonicalBase,
      imageUrl: `${origin}${siteConfig.profileImage}`,
      socialUrls: activeSocialUrls,
    });

    upsertJsonLd('ld-person', personSchema);

    if (breadcrumbs.length > 1) {
      upsertJsonLd('ld-breadcrumb', buildBreadcrumbJsonLd(breadcrumbs));
    } else {
      upsertJsonLd('ld-breadcrumb', null);
    }

    if (route === 'article-detail' && activeArticle) {
      const articleSchema = buildArticleJsonLd({
        article: activeArticle,
        lang,
        authorEnglishName: siteConfig.englishName,
        authorBengaliName: siteConfig.bengaliName,
        articleUrl: canonicalUrl,
        imageUrl: activeArticle.coverImage ? `${origin}${activeArticle.coverImage}` : undefined,
      });
      upsertJsonLd('ld-article', articleSchema);
    } else {
      upsertJsonLd('ld-article', null);
    }
  }, [route, lang, activeArticle, activeProject]);

  return null;
};
