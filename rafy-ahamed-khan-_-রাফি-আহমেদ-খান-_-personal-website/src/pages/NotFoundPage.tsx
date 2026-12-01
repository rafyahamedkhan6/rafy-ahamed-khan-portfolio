import React from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Language, PageRoute } from '../types';

interface NotFoundPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ lang, onNavigate }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E] tabular-nums">
        404 · Page Not Found
      </p>
      <h1 className={`font-editorial text-3xl sm:text-5xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
        {lang === 'bn' ? 'পৃষ্ঠাটি খুঁজে পাওয়া যায়নি' : 'This page could not be found'}
      </h1>
      <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-md mx-auto ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
        {lang === 'bn'
          ? 'আপনি যে ঠিকানাটি খুঁজছেন তা স্থানান্তরিত হয়েছে অথবা বিদ্যমান নয়। হোমপেজ বা অনুসন্ধান পাতায় ফিরে যান।'
          : 'The link you followed may have moved or does not exist. Return to the homepage or search across essays and portfolio projects.'}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#111111] text-[#F7F4ED] dark:bg-[#F7F4ED] dark:text-[#111111] hover:bg-[#14213D] cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'bn' ? 'হোমপেজে ফিরুন' : 'Return Home'}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('search')}
          className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#111111]/25 dark:border-[#F7F4ED]/25 hover:border-[#B89B5E] cursor-pointer"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>{lang === 'bn' ? 'অনুসন্ধান করুন' : 'Search Site'}</span>
        </button>
      </div>
    </div>
  );
};
