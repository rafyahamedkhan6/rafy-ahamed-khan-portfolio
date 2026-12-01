import React from 'react';
import { ArrowRight, BookOpen, Scale } from 'lucide-react';
import { Language, PageRoute } from '../types';
import { siteConfig } from '../data/siteConfig';
import { lawTopics, politicalScienceTopics } from '../data/topics';

interface DiscoursePageProps {
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const DiscoursePage: React.FC<DiscoursePageProps> = ({ lang, onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <header className="space-y-3 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {lang === 'bn' ? 'একাডেমিক ও নাগরিক আলোচনা' : 'Civic & Legal Scholarship'}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn'
            ? 'রাষ্ট্রবিজ্ঞান ও আইন বিষয়ক আলোচনা'
            : 'Political Science & Law Discussions'}
        </h1>
        <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-2xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
          {lang === 'bn'
            ? 'নিরপেক্ষ, একাডেমিক এবং পাঠকবান্ধব পদ্ধতিতে রাষ্ট্রবিজ্ঞান, শাসনব্যবস্থা এবং বাংলাদেশের আইনি কাঠামোর মৌলিক ধারণাসমূহের আলোচনা।'
            : 'Neutral, academic editorial exploration of political institutions, governance, constitutional foundations, and legal literacy.'}
        </p>
      </header>

      {/* POLITICAL SCIENCE SECTION */}
      <section className="space-y-6">
        <div className="flex items-center gap-2.5 border-b border-[#E5E5E5] dark:border-[#262626] pb-3">
          <BookOpen className="w-5 h-5 text-[#B89B5E]" aria-hidden="true" />
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'রাষ্ট্রবিজ্ঞান (Political Science)' : 'Political Science'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {politicalScienceTopics.map((topic, idx) => (
            <article
              key={topic.id}
              className="p-6 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#B89B5E] tabular-nums">0{idx + 1}.</p>
                <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {topic.title[lang]}
                </h3>
                <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                  {topic.overview[lang]}
                </p>
                {topic.keyQuestions.map((q, qIdx) => (
                  <p
                    key={qIdx}
                    className={`text-xs italic text-[#14213D] dark:text-[#F7F4ED]/70 pt-2 ${
                      lang === 'bn' ? 'font-bn not-italic' : ''
                    }`}
                  >
                    {lang === 'bn' ? 'আলোচ্য প্রশ্ন: ' : 'Inquiry: '}
                    {q[lang]}
                  </p>
                ))}
              </div>
              {topic.relatedArticleSlug && (
                <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#262626]">
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', topic.relatedArticleSlug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'সম্পর্কিত প্রবন্ধ পড়ুন' : 'Read related essay'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* LAW & LEGAL EDUCATION SECTION */}
      <section className="space-y-6 pt-6 border-t border-[#E5E5E5] dark:border-[#262626]">
        <div className="flex items-center gap-2.5 border-b border-[#E5E5E5] dark:border-[#262626] pb-3">
          <Scale className="w-5 h-5 text-[#B89B5E]" aria-hidden="true" />
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'আইন ও আইন শিক্ষা (Law & Legal Discussions)' : 'Law & Legal Discussions'}
          </h2>
        </div>

        {/* Mandatory Visible Educational Disclaimer */}
        <div
          role="note"
          aria-label="Legal Educational Disclaimer"
          className="p-5 border border-[#B89B5E] bg-[#EFECE4] dark:bg-[#181818] text-sm text-[#111111] dark:text-[#F7F4ED]"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E] mb-1">
            {lang === 'bn' ? 'শিক্ষামূলক ঘোষণা' : 'Educational Disclaimer'}
          </p>
          <p className={lang === 'bn' ? 'font-bn' : 'leading-relaxed'}>
            {siteConfig.legalDisclaimer[lang]}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lawTopics.map((topic, idx) => (
            <article
              key={topic.id}
              className="p-6 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616] flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <p className="text-xs font-medium text-[#B89B5E] tabular-nums">0{idx + 1}.</p>
                <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {topic.title[lang]}
                </h3>
                <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                  {topic.overview[lang]}
                </p>
                {topic.keyQuestions.map((q, qIdx) => (
                  <p
                    key={qIdx}
                    className={`text-xs italic text-[#14213D] dark:text-[#F7F4ED]/70 pt-2 ${
                      lang === 'bn' ? 'font-bn not-italic' : ''
                    }`}
                  >
                    {lang === 'bn' ? 'আলোচ্য প্রশ্ন: ' : 'Inquiry: '}
                    {q[lang]}
                  </p>
                ))}
              </div>
              {topic.relatedArticleSlug && (
                <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#262626]">
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', topic.relatedArticleSlug)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'সম্পর্কিত প্রবন্ধ পড়ুন' : 'Read related essay'}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
