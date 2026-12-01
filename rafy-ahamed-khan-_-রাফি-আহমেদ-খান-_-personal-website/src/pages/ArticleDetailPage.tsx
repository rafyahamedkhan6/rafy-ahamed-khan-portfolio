import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from 'lucide-react';
import { Article, Language, PageRoute } from '../types';
import { ARTICLE_CATEGORY_LABELS, articlesData } from '../data/articles';
import { siteConfig } from '../data/siteConfig';
import {
  extractTableOfContents,
  getArticleReadingTime,
  getRelatedArticles,
} from '../utils/contentHelpers';
import { SafeImage } from '../components/SafeImage';

interface ArticleDetailPageProps {
  article: Article;
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  article,
  lang,
  onNavigate,
}) => {
  const [readProgress, setReadProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const toc = extractTableOfContents(article.blocks, lang);
  const related = getRelatedArticles(article, articlesData, 2);
  const readingMinutes = getArticleReadingTime(article, lang);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      const pct = Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100)));
      setReadProgress(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.slug]);

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : `${siteConfig.canonicalBaseUrl}/articles/${article.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      {/* Reading Progress Indicator */}
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={readProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed top-16 left-0 right-0 h-[3px] bg-transparent z-30 pointer-events-none"
      >
        <div
          className="h-full bg-[#B89B5E] transition-[width] duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="inline-flex items-center gap-1.5 hover:text-[#111111] dark:hover:text-[#F7F4ED] cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'bn' ? 'সকল প্রবন্ধ' : 'All Articles'}</span>
          </button>
          <span aria-hidden="true">/</span>
          <span>{ARTICLE_CATEGORY_LABELS[article.category][lang]}</span>
        </nav>

        {/* Article Header */}
        <header className="space-y-5 pb-8 border-b border-[#E5E5E5] dark:border-[#262626]">
          <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 tabular-nums">
            <span className="font-semibold text-[#B89B5E]">
              {ARTICLE_CATEGORY_LABELS[article.category][lang]}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'bn' ? 'প্রকাশিত:' : 'Published:'} {article.publishedDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {lang === 'bn' ? 'হালনাগাদ:' : 'Updated:'} {article.updatedDate}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {readingMinutes} {lang === 'bn' ? 'মিনিট পাঠ' : 'min read'}
            </span>
          </div>

          <h1
            className={`font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#111111] dark:text-[#F7F4ED] text-balance leading-tight ${
              lang === 'bn' ? 'font-bn-serif' : ''
            }`}
          >
            {article.title[lang]}
          </h1>

          <p className={`text-sm text-[#111111]/70 dark:text-[#F7F4ED]/70 ${lang === 'bn' ? '' : 'font-bn'}`}>
            {lang === 'en' ? article.title.bn : article.title.en}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs">
            <p className="font-medium text-[#111111] dark:text-[#F7F4ED]">
              {lang === 'bn'
                ? 'লেখক: রাফি আহমেদ খান (Rafy Ahamed Khan)'
                : 'By Rafy Ahamed Khan (রাফি আহমেদ খান)'}
            </p>

            {/* Social Sharing */}
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[#111111]/60 dark:text-[#F7F4ED]/60">
                <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{lang === 'bn' ? 'শেয়ার:' : 'Share:'}</span>
              </span>
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(article.title[lang])}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#B89B5E]"
              >
                X
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#B89B5E]"
              >
                Facebook
              </a>
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#B89B5E] cursor-pointer"
              >
                {copied ? <Check className="w-3 h-3 text-[#B89B5E]" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? (lang === 'bn' ? 'কপি হয়েছে' : 'Copied') : (lang === 'bn' ? 'লিংক কপি' : 'Copy Link')}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Featured Image */}
        {article.coverImage && (
          <figure className="border border-[#E5E5E5] dark:border-[#262626] overflow-hidden">
            <div className="aspect-[16/9]">
              <SafeImage
                src={article.coverImage}
                alt={article.coverAlt[lang]}
                fallbackTitle={article.title[lang]}
                motif="article"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="px-4 py-2.5 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 border-t border-[#E5E5E5] dark:border-[#262626]">
              {article.coverAlt[lang]}
            </figcaption>
          </figure>
        )}

        {/* Asymmetric Body + Table of Contents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {toc.length > 0 && (
            <aside className="lg:col-span-4 lg:sticky lg:top-24 p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4]/60 dark:bg-[#161616] space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
                {lang === 'bn' ? 'সূচিপত্র' : 'Table of Contents'}
              </h2>
              <ul className="space-y-2 text-xs">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`block py-1 text-[#111111]/80 dark:text-[#F7F4ED]/80 hover:text-[#B89B5E] transition-colors ${
                        lang === 'bn' ? 'font-bn' : ''
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          <div className={`${toc.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'} max-w-2xl space-y-6`}>
            {article.blocks.map((block, index) => {
              if (block.type === 'heading' && block.text) {
                return (
                  <h2
                    key={index}
                    id={block.id}
                    className={`font-editorial text-2xl font-semibold pt-4 text-[#111111] dark:text-[#F7F4ED] scroll-mt-24 ${
                      lang === 'bn' ? 'font-bn-serif' : ''
                    }`}
                  >
                    {block.text[lang]}
                  </h2>
                );
              }
              if (block.type === 'quote' && block.text) {
                return (
                  <blockquote
                    key={index}
                    className={`my-6 py-5 border-y border-[#B89B5E]/50 font-editorial italic text-xl text-[#14213D] dark:text-[#F7F4ED] ${
                      lang === 'bn' ? 'font-bn-serif not-italic' : ''
                    }`}
                  >
                    “{block.text[lang]}”
                  </blockquote>
                );
              }
              if (block.type === 'list' && block.items) {
                return (
                  <ul key={index} className="space-y-3 pl-5 list-disc marker:text-[#B89B5E]">
                    {block.items.map((item, idx) => (
                      <li
                        key={idx}
                        className={`text-base text-[#111111]/85 dark:text-[#F7F4ED]/85 ${
                          lang === 'bn' ? 'font-bn' : 'leading-relaxed'
                        }`}
                      >
                        {item[lang]}
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'paragraph' && block.text) {
                return (
                  <p
                    key={index}
                    className={`text-base text-[#111111]/85 dark:text-[#F7F4ED]/85 ${
                      lang === 'bn' ? 'font-bn' : 'leading-[1.8]'
                    }`}
                  >
                    {block.text[lang]}
                  </p>
                );
              }
              return null;
            })}

            {article.category === 'Law' && (
              <div className="p-4 border border-[#B89B5E]/50 bg-[#EFECE4]/70 dark:bg-[#161616] text-xs text-[#111111]/80 dark:text-[#F7F4ED]/80">
                {siteConfig.legalDisclaimer[lang]}
              </div>
            )}
          </div>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <section className="pt-10 border-t border-[#E5E5E5] dark:border-[#262626] space-y-6">
            <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn' ? 'সম্পর্কিত আরও প্রবন্ধ' : 'Related Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((rel) => (
                <div
                  key={rel.slug}
                  className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] space-y-2.5"
                >
                  <p className="text-xs text-[#B89B5E] font-medium">
                    {ARTICLE_CATEGORY_LABELS[rel.category][lang]} · {rel.publishedDate}
                  </p>
                  <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate('article-detail', rel.slug)}
                      className="text-left hover:underline cursor-pointer"
                    >
                      {rel.title[lang]}
                    </button>
                  </h3>
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', rel.slug)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'পড়ুন' : 'Read essay'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
};
