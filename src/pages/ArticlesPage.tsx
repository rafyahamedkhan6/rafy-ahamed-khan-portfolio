import React, { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ArticleCategory, Language, PageRoute } from '../types';
import {
  ARTICLE_CATEGORIES,
  ARTICLE_CATEGORY_LABELS,
  articlesData,
} from '../data/articles';
import { siteConfig } from '../data/siteConfig';
import { filterArticles, getArticleReadingTime } from '../utils/contentHelpers';
import { SafeImage } from '../components/SafeImage';

interface ArticlesPageProps {
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const ArticlesPage: React.FC<ArticlesPageProps> = ({ lang, onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'All'>('All');

  const filtered = filterArticles(articlesData, searchQuery, selectedCategory, lang);
  const featured = articlesData.find((a) => a.featured) || articlesData[0];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="space-y-3 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {siteConfig.contentBrandName}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn' ? 'প্রবন্ধ, নিবন্ধ ও বিশ্লেষণ' : 'Articles & Editorial Essays'}
        </h1>
        <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-2xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
          {lang === 'bn'
            ? 'রাষ্ট্রবিজ্ঞান, আইন, শিক্ষা, সমাজ, আন্তর্জাতিক সম্পর্ক, লেখালেখি ও ব্যক্তিগত উন্নয়ন বিষয়ে দ্বিভাষিক প্রবন্ধ।'
            : 'Bilingual essays across Political Science, Law, Education, Society, International Relations, Writing, and Personal Development.'}
        </p>
      </header>

      {featured && !searchQuery && selectedCategory === 'All' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616]">
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E5E5E5] dark:border-[#262626]">
            <SafeImage
              src={featured.coverImage}
              alt={featured.coverAlt[lang]}
              fallbackTitle={featured.title[lang]}
              fallbackCategory={ARTICLE_CATEGORY_LABELS[featured.category][lang]}
              motif="article"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 tabular-nums">
                <span className="font-semibold text-[#B89B5E]">
                  {lang === 'bn' ? 'নির্বাচিত প্রবন্ধ' : 'Featured Essay'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{ARTICLE_CATEGORY_LABELS[featured.category][lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{featured.publishedDate}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {getArticleReadingTime(featured, lang)} {lang === 'bn' ? 'মিনিট' : 'min read'}
                </span>
              </div>
              <h2 className={`font-editorial text-2xl sm:text-3xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                <button
                  type="button"
                  onClick={() => onNavigate('article-detail', featured.slug)}
                  className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] cursor-pointer"
                >
                  {featured.title[lang]}
                </button>
              </h2>
              <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                {featured.excerpt[lang]}
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-[#E5E5E5] dark:border-[#262626]">
              <span className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
                {lang === 'bn' ? 'লেখক: রাফি আহমেদ খান' : 'By Rafy Ahamed Khan'}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('article-detail', featured.slug)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
              >
                <span>{lang === 'bn' ? 'পাঠ করুন' : 'Read Article'}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      )}

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="article-search" className="sr-only">
              {lang === 'bn' ? 'প্রবন্ধ অনুসন্ধান করুন' : 'Search articles'}
            </label>
            <Search
              className="w-4 h-4 text-[#111111]/50 dark:text-[#F7F4ED]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="article-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bn'
                  ? 'শিরোনাম বা বিষয় লিখে খুঁজুন...'
                  : 'Search essays by keyword or topic...'
              }
              className="w-full pl-10 pr-10 py-2.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FFFFFF] dark:bg-[#161616] text-[#111111] dark:text-[#F7F4ED] placeholder:text-[#111111]/45 dark:placeholder:text-[#F7F4ED]/45 focus:outline-none focus:border-[#B89B5E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#111111]/60 dark:text-[#F7F4ED]/60 hover:text-[#111111] dark:hover:text-[#F7F4ED] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 tabular-nums">
            {lang === 'bn'
              ? `মোট ${filtered.length}টি প্রবন্ধ প্রদর্শিত হচ্ছে`
              : `Showing ${filtered.length} of ${articlesData.length} essays`}
          </p>
        </div>

        <div
          role="group"
          aria-label={lang === 'bn' ? 'প্রবন্ধের বিভাগ' : 'Filter articles by category'}
          className="flex flex-wrap gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-[#111111] text-[#F7F4ED] border-[#111111] dark:bg-[#F7F4ED] dark:text-[#111111] dark:border-[#F7F4ED]'
                : 'border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111]/75 dark:text-[#F7F4ED]/75 hover:border-[#B89B5E]'
            }`}
          >
            {lang === 'bn' ? 'সকল বিভাগ' : 'All Categories'}
          </button>
          {ARTICLE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'bn' ? 'font-bn' : ''
              } ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-[#F7F4ED] border-[#111111] dark:bg-[#F7F4ED] dark:text-[#111111] dark:border-[#F7F4ED]'
                  : 'border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111]/75 dark:text-[#F7F4ED]/75 hover:border-[#B89B5E]'
              }`}
            >
              {ARTICLE_CATEGORY_LABELS[cat][lang]}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="p-10 border border-[#E5E5E5] dark:border-[#262626] text-center space-y-3">
          <p className="font-editorial text-xl">
            {lang === 'bn' ? 'কোনো প্রবন্ধ পাওয়া যায়নি' : 'No matching articles found'}
          </p>
          <p className="text-sm text-[#111111]/65 dark:text-[#F7F4ED]/65">
            {lang === 'bn'
              ? 'অনুগ্রহ করে অন্য কোনো শব্দ বা বিভাগ দিয়ে অনুসন্ধান করুন।'
              : 'Try clearing your search term or selecting another category.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="px-4 py-2 text-xs font-semibold border border-[#111111]/25 dark:border-[#F7F4ED]/25 hover:border-[#B89B5E] cursor-pointer"
          >
            {lang === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((article) => (
            <article
              key={article.slug}
              className="border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] flex flex-col justify-between p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60 tabular-nums">
                  <span className="font-medium text-[#B89B5E]">
                    {ARTICLE_CATEGORY_LABELS[article.category][lang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {getArticleReadingTime(article, lang)} {lang === 'bn' ? 'মি.' : 'min'}
                  </span>
                </div>

                <h3 className={`font-editorial text-xl font-semibold text-[#111111] dark:text-[#F7F4ED] ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', article.slug)}
                    className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] transition-colors cursor-pointer"
                  >
                    {article.title[lang]}
                  </button>
                </h3>

                <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                  {article.excerpt[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5E5E5] dark:border-[#262626] flex items-center justify-between text-xs">
                <span className="text-[#111111]/60 dark:text-[#F7F4ED]/60">
                  {lang === 'bn' ? 'রাফি আহমেদ খান' : 'Rafy Ahamed Khan'}
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('article-detail', article.slug)}
                  className="inline-flex items-center gap-1 font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
                >
                  <span>{lang === 'bn' ? 'পড়ুন' : 'Read'}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
