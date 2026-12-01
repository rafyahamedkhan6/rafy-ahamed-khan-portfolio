import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Language, PageRoute, ThemeMode } from '../types';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  route: PageRoute;
  lang: Language;
  theme: ThemeMode;
  onNavigate: (route: PageRoute) => void;
  onToggleLanguage: () => void;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: { en: string; bn: string } }[] = [
  { route: 'portfolio', label: { en: 'Portfolio', bn: 'পোর্টফোলিও' } },
  { route: 'articles', label: { en: 'Articles', bn: 'প্রবন্ধ' } },
  { route: 'reviews', label: { en: 'Reviews', bn: 'রিভিউ' } },
  { route: 'discourse', label: { en: 'Discourse', bn: 'আলোচনা' } },
  { route: 'about', label: { en: 'About', bn: 'পরিচিতি' } },
];

export const Navbar: React.FC<NavbarProps> = ({
  route,
  lang,
  theme,
  onNavigate,
  onToggleLanguage,
  onToggleTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (target: PageRoute) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E5E5] dark:border-[#262626] bg-[#F7F4ED]/95 dark:bg-[#111111]/95 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Logo & Wordmark linking to Homepage */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="inline-flex items-center text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B5E] rounded-sm cursor-pointer shrink-0"
          aria-label="Rafy Ahamed Khan — Go to homepage"
        >
          <BrandLogo variant="compact" lang={lang} />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive =
              route === item.route || (item.route === 'articles' && route === 'article-detail');
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B5E] ${
                  lang === 'bn' ? 'font-bn' : ''
                } ${
                  isActive
                    ? 'text-[#111111] dark:text-[#F7F4ED]'
                    : 'text-[#111111]/70 dark:text-[#F7F4ED]/70 hover:text-[#111111] dark:hover:text-[#F7F4ED]'
                }`}
                aria-current={isActive ? 'page' : undefined}
              >
                {item.label[lang]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B89B5E]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('connect')}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-[#111111] text-[#F7F4ED] dark:bg-[#F7F4ED] dark:text-[#111111] hover:bg-[#14213D] dark:hover:bg-[#E5E5E5] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B89B5E] ${
              lang === 'bn' ? 'font-bn' : ''
            }`}
          >
            {lang === 'bn' ? 'যোগাযোগ' : 'Connect'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F7F4ED] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B89B5E]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E5E5] dark:border-[#262626] bg-[#F7F4ED] dark:bg-[#111111] px-4 py-5 space-y-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`w-full text-left px-3 py-3 text-base font-medium border-b border-[#E5E5E5]/70 dark:border-[#262626] ${
                route === 'home' ? 'text-[#B89B5E]' : 'text-[#111111] dark:text-[#F7F4ED]'
              }`}
            >
              {lang === 'bn' ? 'হোম' : 'Home'}
            </button>
            {NAV_ITEMS.map((item) => {
              const isActive =
                route === item.route || (item.route === 'articles' && route === 'article-detail');
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`w-full text-left px-3 py-3 text-base font-medium border-b border-[#E5E5E5]/70 dark:border-[#262626] ${
                    lang === 'bn' ? 'font-bn' : ''
                  } ${isActive ? 'text-[#B89B5E]' : 'text-[#111111] dark:text-[#F7F4ED]'}`}
                >
                  {item.label[lang]}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('connect')}
              className={`w-full text-left px-3 py-3 text-base font-medium ${
                route === 'connect' ? 'text-[#B89B5E]' : 'text-[#111111] dark:text-[#F7F4ED]'
              }`}
            >
              {lang === 'bn' ? 'যোগাযোগ ও সোশ্যাল মিডিয়া' : 'Connect With Me'}
            </button>
          </nav>

          <div className="flex items-center justify-between pt-2 gap-3">
            <button
              type="button"
              onClick={onToggleLanguage}
              className="flex-1 py-2.5 px-3 text-xs font-semibold border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F7F4ED] cursor-pointer"
            >
              {lang === 'en' ? 'বাংলা সংস্করণ (BN)' : 'English Version (EN)'}
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex-1 py-2.5 px-3 text-xs font-semibold border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F7F4ED] cursor-pointer"
            >
              {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
