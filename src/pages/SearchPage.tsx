import React, { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Language, PageRoute } from '../types';
import { articlesData, ARTICLE_CATEGORY_LABELS } from '../data/articles';
import { graphicDesignProjects, DESIGN_CATEGORY_LABELS, videoEditingProjects } from '../data/portfolio';
import { bookReviewsData, movieReviewsData } from '../data/reviews';
import { lawTopics, politicalScienceTopics } from '../data/topics';
import { getArticleReadingTime, searchAllContent } from '../utils/contentHelpers';

interface SearchPageProps {
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const SearchPage: React.FC<SearchPageProps> = ({ lang, onNavigate }) => {
  const [query, setQuery] = useState('');

  const results = searchAllContent({
    query,
    articles: articlesData,
    designs: graphicDesignProjects,
    videos: videoEditingProjects,
    books: bookReviewsData,
    movies: movieReviewsData,
    topics: [...politicalScienceTopics, ...lawTopics],
  });

  const totalMatches =
    results.articles.length +
    results.designs.length +
    results.videos.length +
    results.books.length +
    results.movies.length +
    results.topics.length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <header className="space-y-4 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {lang === 'bn' ? 'সাইটব্যাপী অনুসন্ধান' : 'Site-Wide Search'}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn' ? 'প্রবন্ধ, পোর্টফোলিও ও রিভিউ খুঁজুন' : 'Search Articles, Portfolio & Reviews'}
        </h1>

        <div className="relative max-w-xl pt-2">
          <label htmlFor="global-search-input" className="sr-only">
            {lang === 'bn' ? 'অনুসন্ধানের শব্দ লিখুন' : 'Search across all content'}
          </label>
          <Search
            className="w-4 h-4 text-[#111111]/50 dark:text-[#F7F4ED]/50 absolute left-3.5 top-1/2 translate-y-[-25%] pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'bn'
                ? 'যেমন: সংবিধান, রাষ্ট্রবিজ্ঞান, পোস্টার, ভিডিও...'
                : 'Try: Constitutional, Parliament, Typography, Video...'
            }
            className="w-full pl-10 pr-10 py-3 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#FFFFFF] dark:bg-[#161616] focus:outline-none focus:border-[#B89B5E]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="absolute right-3 top-1/2 translate-y-[-25%] p-1 text-[#111111]/60 dark:text-[#F7F4ED]/60 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 tabular-nums">
          {lang === 'bn'
            ? `মোট ${totalMatches}টি ফলাফল পাওয়া গেছে`
            : `${totalMatches} matching items across all sections`}
        </p>
      </header>

      {totalMatches === 0 ? (
        <div className="p-10 border border-[#E5E5E5] dark:border-[#262626] text-center space-y-3">
          <p className="font-editorial text-xl">
            {lang === 'bn' ? 'কোনো ফলাফল পাওয়া যায়নি' : 'No matching results'}
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="px-4 py-2 text-xs font-semibold border border-[#111111]/25 dark:border-[#F7F4ED]/25 hover:border-[#B89B5E] cursor-pointer"
          >
            {lang === 'bn' ? 'সব দেখুন' : 'Reset Search'}
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {results.articles.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
                {lang === 'bn' ? 'প্রবন্ধ ও নিবন্ধ' : 'Articles'} ({results.articles.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.articles.map((article) => (
                  <div
                    key={article.slug}
                    className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] space-y-2"
                  >
                    <p className="text-xs text-[#B89B5E] tabular-nums">
                      {ARTICLE_CATEGORY_LABELS[article.category][lang]} ·{' '}
                      {getArticleReadingTime(article, lang)} {lang === 'bn' ? 'মি.' : 'min'}
                    </p>
                    <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                      <button
                        type="button"
                        onClick={() => onNavigate('article-detail', article.slug)}
                        className="text-left hover:underline cursor-pointer"
                      >
                        {article.title[lang]}
                      </button>
                    </h3>
                  </div>
                ))}
              </div>
            </section>
          )}

          {results.designs.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
                {lang === 'bn' ? 'গ্রাফিক ডিজাইন' : 'Graphic Design'} ({results.designs.length})
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.designs.map((design) => (
                  <div
                    key={design.id}
                    className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] space-y-2"
                  >
                    <p className="text-xs text-[#B89B5E]">
                      {DESIGN_CATEGORY_LABELS[design.category][lang]}
                    </p>
                    <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                      <button
                        type="button"
                        onClick={() => onNavigate('project-detail', design.id)}
                        className="text-left hover:underline cursor-pointer"
                      >
                        {design.title[lang]}
                      </button>
                    </h3>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(results.videos.length > 0 || results.books.length > 0 || results.movies.length > 0 || results.topics.length > 0) && (
            <section className="space-y-4">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
                {lang === 'bn'
                  ? 'ভিডিও, রিভিউ ও আলোচনা'
                  : 'Videos, Reviews & Topics'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {results.videos.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => onNavigate('portfolio')}
                    className="p-4 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] text-left hover:border-[#B89B5E] cursor-pointer space-y-1"
                  >
                    <p className="text-xs text-[#B89B5E]">{v.categoryLabel[lang]}</p>
                    <p className="font-editorial text-base font-semibold">{v.title[lang]}</p>
                  </button>
                ))}
                {results.books.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => onNavigate('reviews')}
                    className="p-4 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] text-left hover:border-[#B89B5E] cursor-pointer space-y-1"
                  >
                    <p className="text-xs text-[#B89B5E]">{lang === 'bn' ? 'বই রিভিউ' : 'Book Review'}</p>
                    <p className="font-editorial text-base font-semibold">{b.title[lang]}</p>
                  </button>
                ))}
                {results.movies.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onNavigate('reviews')}
                    className="p-4 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] text-left hover:border-[#B89B5E] cursor-pointer space-y-1"
                  >
                    <p className="text-xs text-[#B89B5E]">{lang === 'bn' ? 'চলচ্চিত্র রিভিউ' : 'Movie Review'}</p>
                    <p className="font-editorial text-base font-semibold">{m.title[lang]}</p>
                  </button>
                ))}
                {results.topics.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onNavigate('discourse')}
                    className="p-4 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] text-left hover:border-[#B89B5E] cursor-pointer space-y-1 flex items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-xs text-[#B89B5E]">
                        {t.discipline === 'political-science'
                          ? lang === 'bn'
                            ? 'রাষ্ট্রবিজ্ঞান'
                            : 'Political Science'
                          : lang === 'bn'
                            ? 'আইন'
                            : 'Law'}
                      </p>
                      <p className="font-editorial text-base font-semibold">{t.title[lang]}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#B89B5E] shrink-0" aria-hidden="true" />
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
