import React from 'react';
import { Globe, Moon, Search, Sun } from 'lucide-react';
import { Language, PageRoute, ThemeMode } from '../types';
import { siteConfig } from '../data/siteConfig';

interface UtilityBarProps {
  route: PageRoute;
  lang: Language;
  theme: ThemeMode;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
  onNavigate: (route: PageRoute) => void;
}

const ROUTE_LABELS: Record<PageRoute, { en: string; bn: string }> = {
  home: { en: 'Home', bn: 'হোম' },
  about: { en: 'About Me', bn: 'আমার পরিচিতি' },
  portfolio: { en: 'Design & Video Portfolio', bn: 'ডিজাইন ও ভিডিও পোর্টফোলিও' },
  'project-detail': { en: 'Project Detail', bn: 'প্রজেক্ট বিবরণ' },
  articles: { en: 'Articles & Essays', bn: 'প্রবন্ধ ও নিবন্ধ' },
  'article-detail': { en: 'Article Reader', bn: 'প্রবন্ধ পাঠ' },
  reviews: { en: 'Book & Movie Reviews', bn: 'বই ও চলচ্চিত্র পর্যালোচনা' },
  discourse: { en: 'Political Science & Law', bn: 'রাষ্ট্রবিজ্ঞান ও আইন আলোচনা' },
  connect: { en: 'Contact & Socials', bn: 'যোগাযোগ ও সোশ্যাল মিডিয়া' },
  search: { en: 'Search Results', bn: 'অনুসন্ধানের ফলাফল' },
  'not-found': { en: '404 Not Found', bn: 'পৃষ্ঠা পাওয়া যায়নি' },
};

export const UtilityBar: React.FC<UtilityBarProps> = ({
  route,
  lang,
  theme,
  onToggleLanguage,
  onToggleTheme,
  onNavigate,
}) => {
  return (
    <div className="border-b border-[#E5E5E5] dark:border-[#242424] bg-[#EFECE4]/60 dark:bg-[#161616]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 text-[#111111]/70 dark:text-[#F7F4ED]/70">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-[#111111] dark:hover:text-[#F7F4ED] transition-colors cursor-pointer"
          >
            {siteConfig.contentBrandName}
          </button>
          <span aria-hidden="true">/</span>
          <span className={`font-medium text-[#111111] dark:text-[#F7F4ED] ${lang === 'bn' ? 'font-bn' : ''}`}>
            {ROUTE_LABELS[route][lang]}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('search')}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#E5E5E5] dark:border-[#2C2C2C] bg-[#F7F4ED] dark:bg-[#111111] text-[#111111] dark:text-[#F7F4ED] hover:border-[#B89B5E] transition-colors cursor-pointer whitespace-nowrap"
            aria-label={lang === 'bn' ? 'সাইটে অনুসন্ধান করুন' : 'Search website'}
          >
            <Search className="w-3.5 h-3.5 text-[#B89B5E]" aria-hidden="true" />
            <span className={lang === 'bn' ? 'font-bn' : ''}>
              {lang === 'bn' ? 'অনুসন্ধান' : 'Search'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#E5E5E5] dark:border-[#2C2C2C] bg-[#F7F4ED] dark:bg-[#111111] text-[#111111] dark:text-[#F7F4ED] hover:border-[#B89B5E] transition-colors cursor-pointer whitespace-nowrap font-medium"
            aria-label={lang === 'en' ? 'Switch language to Bengali' : 'Switch language to English'}
          >
            <Globe className="w-3.5 h-3.5 text-[#B89B5E]" aria-hidden="true" />
            <span>{lang === 'en' ? 'বাংলা' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-[#E5E5E5] dark:border-[#2C2C2C] bg-[#F7F4ED] dark:bg-[#111111] text-[#111111] dark:text-[#F7F4ED] hover:border-[#B89B5E] transition-colors cursor-pointer whitespace-nowrap"
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5 text-[#14213D]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ডার্ক' : 'Dark'}</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5 text-[#B89B5E]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'লাইট' : 'Light'}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
