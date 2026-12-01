import React from 'react';
import { ArrowRight, BookOpen, Film, Layers, Play, Scale } from 'lucide-react';
import { Language, PageRoute } from '../types';
import { siteConfig } from '../data/siteConfig';
import { articlesData, ARTICLE_CATEGORY_LABELS } from '../data/articles';
import { graphicDesignProjects, videoEditingProjects, DESIGN_CATEGORY_LABELS } from '../data/portfolio';
import { bookReviewsData, movieReviewsData } from '../data/reviews';
import { politicalScienceTopics, lawTopics } from '../data/topics';
import { Mail } from 'lucide-react';
import { directContactConfig, socialLinksConfig } from '../data/socialLinks';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getActiveSocialLinks,
  getArticleReadingTime,
} from '../utils/contentHelpers';
import { BrandLogo } from '../components/BrandLogo';
import { SafeImage } from '../components/SafeImage';
import { SocialIcon } from '../components/SocialIcon';

interface HomePageProps {
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ lang, onNavigate }) => {
  const featuredArticles = articlesData.slice(0, 3);
  const leadArticle = featuredArticles[0];
  const secondaryArticles = featuredArticles.slice(1, 3);
  const featuredDesigns = graphicDesignProjects.slice(0, 3);
  const featuredVideos = videoEditingProjects.slice(0, 2);
  const activeSocials = getActiveSocialLinks(socialLinksConfig);
  const whatsappUrl = buildWhatsAppUrl(
    directContactConfig.whatsappNumber,
    directContactConfig.whatsappPrefillMessage
  );
  const mailtoUrl = buildMailtoUrl(
    directContactConfig.emailAddress,
    directContactConfig.emailSubject
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:py-16 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-4">
              <BrandLogo variant="monogram" lang={lang} />
              <div className="text-xs text-[#111111]/70 dark:text-[#F7F4ED]/70 space-y-0.5">
                <p className="font-medium text-[#111111] dark:text-[#F7F4ED]">
                  {siteConfig.contentBrandName}
                </p>
                <p>
                  {siteConfig.country[lang]} · {siteConfig.heroHeadline[lang]}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <h1 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#111111] dark:text-[#F7F4ED] text-balance leading-[1.15]">
                Rafy Ahamed Khan{' '}
                <span className="font-bn-serif font-semibold text-[#14213D] dark:text-[#B89B5E]">
                  (রাফি আহমেদ খান)
                </span>
              </h1>

              <p
                className={`text-base sm:text-lg font-medium text-[#14213D] dark:text-[#B89B5E] ${
                  lang === 'bn' ? 'font-bn' : 'leading-relaxed'
                }`}
              >
                {siteConfig.heroHeadline[lang]} — {siteConfig.heroWelcome[lang]}
              </p>

              <p
                className={`text-base text-[#111111]/80 dark:text-[#F7F4ED]/80 max-w-2xl ${
                  lang === 'bn' ? 'font-bn' : 'leading-relaxed'
                }`}
              >
                {siteConfig.heroIntro[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-semibold bg-[#111111] text-[#F7F4ED] dark:bg-[#F7F4ED] dark:text-[#111111] hover:bg-[#14213D] dark:hover:bg-[#E5E5E5] transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <span>{lang === 'bn' ? 'পোর্টফোলিও দেখুন' : 'Explore My Portfolio'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium border border-[#111111]/25 dark:border-[#F7F4ED]/25 text-[#111111] dark:text-[#F7F4ED] hover:border-[#B89B5E] transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <span>{lang === 'bn' ? 'প্রবন্ধ পড়ুন' : 'Read My Articles'}</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('connect')}
                className={`inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium border border-[#B89B5E]/60 text-[#111111] dark:text-[#F7F4ED] hover:bg-[#B89B5E]/10 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <span>{lang === 'bn' ? 'যোগাযোগ করুন' : 'Contact Me'}</span>
              </button>
            </div>

            {activeSocials.length > 0 && (
              <div
                aria-label={lang === 'bn' ? 'সোশ্যাল মিডিয়া প্রোফাইলসমূহ' : 'Social media profiles'}
                className="flex flex-wrap items-center gap-2 pt-1"
              >
                {activeSocials.map((item) => {
                  const isMail = item.resolvedUrl.startsWith('mailto:');
                  return (
                    <a
                      key={item.key}
                      href={item.resolvedUrl}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      aria-label={item.ariaLabel}
                      title={item.platform}
                      className="w-9 h-9 inline-flex items-center justify-center border border-[#111111]/15 dark:border-[#F7F4ED]/15 bg-[#FFFFFF]/60 dark:bg-[#161616] text-[#111111]/80 dark:text-[#F7F4ED]/80 hover:-translate-y-0.5 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all duration-200"
                    >
                      <SocialIcon platform={item.key} className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Profile Portrait Placeholder */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4] dark:bg-[#171717]">
              <div className="relative aspect-[4/3] lg:aspect-[4/5] overflow-hidden">
                <SafeImage
                  src={siteConfig.profileImage}
                  alt={siteConfig.profileImageAlt[lang]}
                  priority
                  className="w-full h-full object-cover object-top"
                  fallbackTitle="Rafy Ahamed Khan"
                  fallbackCategory="Portrait Placeholder"
                />
              </div>
              <figcaption className="px-4 py-3 border-t border-[#E5E5E5] dark:border-[#262626] flex items-center justify-between gap-2 text-xs text-[#111111]/70 dark:text-[#F7F4ED]/70">
                <span className={lang === 'bn' ? 'font-bn' : ''}>
                  {lang === 'bn'
                    ? 'প্রোফাইল ছবির স্থান (সম্পাদনাযোগ্য প্লেসহোল্ডার)'
                    : 'Editorial portrait placeholder'}
                </span>
                <span className="text-[#B89B5E] font-medium shrink-0">RAK</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. PERSONAL INTRODUCTION & CREATIVE SKILLS SHOWCASE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              {lang === 'bn' ? 'ব্যক্তিগত পরিচয়' : 'Personal Introduction'}
            </p>
            <h2 className={`font-editorial text-2xl sm:text-3xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn'
                ? 'লেখালেখি, রাষ্ট্রচিন্তা ও ভিজ্যুয়াল সৃজনশীলতা'
                : 'Where Ideas, Law, and Visual Craft Meet'}
            </h2>
            <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
              {siteConfig.about.introduction[lang]}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
            >
              <span>{lang === 'bn' ? 'পূর্ণ পরিচিতি পড়ুন' : 'Read full About page'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {siteConfig.about.creativeSkills.map((skill, idx) => (
              <div
                key={idx}
                className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] space-y-2"
              >
                <p className="text-xs font-medium text-[#B89B5E] tabular-nums">0{idx + 1}.</p>
                <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {skill.title[lang]}
                </h3>
                <p className={`text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                  {skill.detail[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PORTFOLIO (GRAPHIC DESIGN & VIDEO EDITING) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              {lang === 'bn' ? 'নির্বাচিত পোর্টফোলিও' : 'Featured Portfolio'}
            </p>
            <h2
              className={`font-editorial text-2xl sm:text-3xl font-semibold text-[#111111] dark:text-[#F7F4ED] ${
                lang === 'bn' ? 'font-bn-serif' : ''
              }`}
            >
              {lang === 'bn'
                ? 'গ্রাফিক ডিজাইন ও ভিডিও এডিটিং'
                : 'Graphic Design & Video Editing'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>{lang === 'bn' ? 'সম্পূর্ণ পোর্টফোলিও দেখুন' : 'View full portfolio'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {featuredDesigns.map((project) => (
            <div
              key={project.id}
              className="border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden border-b border-[#E5E5E5] dark:border-[#262626]">
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt[lang]}
                  fallbackTitle={project.title[lang]}
                  fallbackCategory={DESIGN_CATEGORY_LABELS[project.category][lang]}
                  motif={project.motifVariant}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60">
                    {DESIGN_CATEGORY_LABELS[project.category][lang]} · {project.yearLabel}
                  </p>
                  <h3
                    className={`font-editorial text-lg font-semibold text-[#111111] dark:text-[#F7F4ED] ${
                      lang === 'bn' ? 'font-bn-serif' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('project-detail', project.id)}
                      className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] transition-colors cursor-pointer"
                    >
                      {project.title[lang]}
                    </button>
                  </h3>
                  <p className="text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75 leading-relaxed">
                    {project.description[lang]}
                  </p>
                </div>
                <p className="text-[11px] text-[#111111]/55 dark:text-[#F7F4ED]/55 pt-2 border-t border-[#E5E5E5] dark:border-[#262626]">
                  {project.toolsUsed.join(' / ')}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featuredVideos.map((video) => (
            <div
              key={video.id}
              className="border border-[#E5E5E5] dark:border-[#262626] bg-[#14213D] text-[#F7F4ED] flex flex-col"
            >
              <div className="relative aspect-video overflow-hidden border-b border-[#F7F4ED]/15">
                <SafeImage
                  src={video.thumbnail}
                  alt={video.thumbnailAlt[lang]}
                  fallbackTitle={video.title[lang]}
                  fallbackCategory={video.categoryLabel[lang]}
                  motif="video"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end justify-between p-4">
                  <span className="text-xs text-[#F7F4ED]/90 tabular-nums">{video.duration}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-[#F7F4ED] text-[#111111] hover:bg-[#B89B5E] transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'bn' ? 'প্রিভিউ দেখুন' : 'Open Preview'}</span>
                  </button>
                </div>
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs text-[#B89B5E]">{video.categoryLabel[lang]}</p>
                <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {video.title[lang]}
                </h3>
                <p className="text-xs text-[#F7F4ED]/75 leading-relaxed">
                  {video.description[lang]}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LATEST ARTICLES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              {siteConfig.contentBrandName}
            </p>
            <h2
              className={`font-editorial text-2xl sm:text-3xl font-semibold text-[#111111] dark:text-[#F7F4ED] ${
                lang === 'bn' ? 'font-bn-serif' : ''
              }`}
            >
              {lang === 'bn' ? 'সাম্প্রতিক প্রবন্ধ ও বিশ্লেষণ' : 'Latest Articles & Essays'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer whitespace-nowrap"
          >
            <span>{lang === 'bn' ? 'সব প্রবন্ধ দেখুন' : 'Explore all articles'}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {leadArticle && (
            <article className="lg:col-span-7 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] flex flex-col">
              <div className="aspect-[16/10] overflow-hidden border-b border-[#E5E5E5] dark:border-[#262626]">
                <SafeImage
                  src={leadArticle.coverImage}
                  alt={leadArticle.coverAlt[lang]}
                  fallbackTitle={leadArticle.title[lang]}
                  fallbackCategory={ARTICLE_CATEGORY_LABELS[leadArticle.category][lang]}
                  motif="article"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 tabular-nums">
                    <span className="font-medium text-[#B89B5E]">
                      {ARTICLE_CATEGORY_LABELS[leadArticle.category][lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {getArticleReadingTime(leadArticle, lang)}{' '}
                      {lang === 'bn' ? 'মিনিট পাঠ' : 'min read'}
                    </span>
                  </div>
                  <h3
                    className={`font-editorial text-xl sm:text-2xl font-semibold text-[#111111] dark:text-[#F7F4ED] ${
                      lang === 'bn' ? 'font-bn-serif' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('article-detail', leadArticle.slug)}
                      className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] transition-colors cursor-pointer"
                    >
                      {leadArticle.title[lang]}
                    </button>
                  </h3>
                  <p
                    className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 ${
                      lang === 'bn' ? 'font-bn' : 'leading-relaxed'
                    }`}
                  >
                    {leadArticle.excerpt[lang]}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', leadArticle.slug)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111111] dark:text-[#F7F4ED] hover:text-[#B89B5E] transition-colors cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'সম্পূর্ণ প্রবন্ধ পড়ুন' : 'Read full essay'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          )}

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {secondaryArticles.map((article) => (
              <article
                key={article.slug}
                className="flex-1 p-6 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 tabular-nums">
                    <span className="font-medium text-[#B89B5E]">
                      {ARTICLE_CATEGORY_LABELS[article.category][lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{article.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {getArticleReadingTime(article, lang)}{' '}
                      {lang === 'bn' ? 'মিনিট পাঠ' : 'min read'}
                    </span>
                  </div>
                  <h3
                    className={`font-editorial text-lg sm:text-xl font-semibold text-[#111111] dark:text-[#F7F4ED] ${
                      lang === 'bn' ? 'font-bn-serif' : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onNavigate('article-detail', article.slug)}
                      className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] transition-colors cursor-pointer"
                    >
                      {article.title[lang]}
                    </button>
                  </h3>
                  <p
                    className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 ${
                      lang === 'bn' ? 'font-bn' : 'leading-relaxed'
                    }`}
                  >
                    {article.excerpt[lang]}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('article-detail', article.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer self-start"
                >
                  <span>{lang === 'bn' ? 'পড়ুন' : 'Read essay'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POLITICAL SCIENCE & LAW + BOOK & MOVIE REVIEWS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Political Science & Law */}
          <div className="space-y-6">
            <div className="flex items-end justify-between border-b border-[#E5E5E5] dark:border-[#262626] pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
                  {lang === 'bn' ? 'একাডেমিক আলোচনা' : 'Civic & Legal Inquiry'}
                </p>
                <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {lang === 'bn' ? 'রাষ্ট্রবিজ্ঞান ও আইন' : 'Political Science & Law'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('discourse')}
                className="text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
              >
                {lang === 'bn' ? 'বিষয়সমূহ দেখুন' : 'Explore Topics'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E]">
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'রাষ্ট্রবিজ্ঞান' : 'Political Science'}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#111111]/80 dark:text-[#F7F4ED]/80">
                  {politicalScienceTopics.slice(0, 4).map((t) => (
                    <li key={t.id}>· {t.title[lang]}</li>
                  ))}
                </ul>
              </div>

              <div className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] space-y-3">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E]">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'আইন ও আইন শিক্ষা' : 'Law & Legal Studies'}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-[#111111]/80 dark:text-[#F7F4ED]/80">
                  {lawTopics.slice(0, 4).map((t) => (
                    <li key={t.id}>· {t.title[lang]}</li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="p-3.5 border border-[#B89B5E]/40 bg-[#EFECE4]/70 dark:bg-[#181818] text-xs text-[#111111]/80 dark:text-[#F7F4ED]/80 leading-relaxed">
              {siteConfig.legalDisclaimer[lang]}
            </p>
          </div>

          {/* Book & Movie Reviews */}
          <div className="space-y-6">
            <div className="flex items-end justify-between border-b border-[#E5E5E5] dark:border-[#262626] pb-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
                  {lang === 'bn' ? 'সাহিত্য ও চলচ্চিত্র' : 'Criticism & Notes'}
                </p>
                <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {lang === 'bn' ? 'বই ও চলচ্চিত্র পর্যালোচনা' : 'Book & Movie Reviews'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('reviews')}
                className="text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
              >
                {lang === 'bn' ? 'সব রিভিউ' : 'All Reviews'}
              </button>
            </div>

            <div className="space-y-4">
              {bookReviewsData.slice(0, 1).map((book) => (
                <div
                  key={book.id}
                  className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#B89B5E]">
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'বই পর্যালোচনা' : 'Book Review'}</span>
                    </span>
                    <span>{book.reviewDate}</span>
                  </div>
                  <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate('reviews')}
                      className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] transition-colors cursor-pointer"
                    >
                      {book.title[lang]}
                    </button>
                  </h3>
                  <p className="text-xs text-[#111111]/70 dark:text-[#F7F4ED]/70 leading-relaxed">
                    {book.summary[lang]}
                  </p>
                </div>
              ))}

              {movieReviewsData.slice(0, 1).map((movie) => (
                <div
                  key={movie.id}
                  className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#B89B5E]">
                      <Film className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{lang === 'bn' ? 'চলচ্চিত্র পর্যালোচনা' : 'Movie Review'}</span>
                    </span>
                    <span>{movie.reviewDate}</span>
                  </div>
                  <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate('reviews')}
                      className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] transition-colors cursor-pointer"
                    >
                      {movie.title[lang]}
                    </button>
                  </h3>
                  <p className="text-xs text-[#111111]/70 dark:text-[#F7F4ED]/70 leading-relaxed">
                    {movie.summary[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONNECT WITH ME & CONTACT SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4]/70 dark:bg-[#161616] p-8 sm:p-10">
          <div className="md:col-span-8 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              {lang === 'bn' ? 'যুক্ত হোন ও যোগাযোগ করুন' : 'Connect With Me'}
            </p>
            <h2 className={`font-editorial text-2xl sm:text-3xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn'
                ? 'রাফি আহমেদ খান (Rafy Ahamed Khan)-এর সাথে যোগাযোগ'
                : 'Connect with Rafy Ahamed Khan (রাফি আহমেদ খান)'}
            </h2>
            <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 max-w-2xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
              {lang === 'bn'
                ? 'লেখালেখি, গ্রাফিক ডিজাইন, ভিডিও এডিটিং বা একাডেমিক আলোচনার জন্য যোগাযোগ করুন।'
                : 'Reach out for editorial discussions, graphic design or video editing collaborations, and professional networking.'}
            </p>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {activeSocials.map((item) => {
                  const isMail = item.resolvedUrl.startsWith('mailto:');
                  return (
                    <a
                      key={item.key}
                      href={item.resolvedUrl}
                      target={isMail ? undefined : '_blank'}
                      rel={isMail ? undefined : 'noopener noreferrer'}
                      aria-label={item.ariaLabel}
                      title={item.platform}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#111111]/15 dark:border-[#F7F4ED]/15 bg-[#F7F4ED] dark:bg-[#111111] hover:-translate-y-0.5 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all duration-200"
                    >
                      <SocialIcon platform={item.key} className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-[#111111] text-[#F7F4ED] dark:bg-[#F7F4ED] dark:text-[#111111] hover:bg-[#14213D] dark:hover:bg-[#E5E5E5] transition-colors text-center"
              >
                <SocialIcon platform="whatsapp" className="w-4 h-4 text-[#B89B5E]" />
                <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে বার্তা পাঠান' : 'Message Me on WhatsApp'}</span>
              </a>
            )}
            {mailtoUrl && (
              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold border border-[#B89B5E] bg-[#F7F4ED] dark:bg-[#111111] text-[#111111] dark:text-[#F7F4ED] hover:bg-[#B89B5E]/15 transition-colors text-center"
              >
                <Mail className="w-4 h-4 text-[#B89B5E]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ইমেইল করুন' : 'Email Me'}</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onNavigate('connect')}
              className="px-5 py-3 text-sm font-medium border border-[#111111]/25 dark:border-[#F7F4ED]/25 hover:border-[#B89B5E] transition-colors cursor-pointer text-center"
            >
              {lang === 'bn' ? 'যোগাযোগ ফর্ম ও চ্যানেল' : 'Open Contact Page'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
