import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { Language, PageRoute } from '../types';
import { siteConfig } from '../data/siteConfig';
import { directContactConfig, socialLinksConfig } from '../data/socialLinks';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getActiveSocialLinks,
} from '../utils/contentHelpers';
import { BrandLogo } from './BrandLogo';
import { SocialIcon } from './SocialIcon';

interface FooterProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang, onNavigate }) => {
  const activeSocials = getActiveSocialLinks(socialLinksConfig);
  const whatsappUrl = buildWhatsAppUrl(
    directContactConfig.whatsappNumber,
    directContactConfig.whatsappPrefillMessage
  );
  const mailtoUrl = buildMailtoUrl(
    directContactConfig.emailAddress,
    directContactConfig.emailSubject
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4] dark:bg-[#0C0C0C] text-[#111111] dark:text-[#F7F4ED]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E5E5E5] dark:border-[#262626]">
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Rafy Ahamed Khan — Go to homepage"
              className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B89B5E]"
            >
              <BrandLogo variant="full" lang={lang} />
            </a>
            <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-md ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
              {lang === 'bn'
                ? 'রাফি আহমেদ খান (Rafy Ahamed Khan) — বাংলাদেশ থেকে লেখালেখি, রাষ্ট্রবিজ্ঞান, আইন শিক্ষা, বই ও চলচ্চিত্র পর্যালোচনা এবং ভিজ্যুয়াল ডিজাইন প্ল্যাটফর্ম।'
                : 'Rafy Ahamed Khan (রাফি আহমেদ খান) — Personal brand website and editorial portfolio from Bangladesh exploring Political Science, Law, literature, graphic design, and video editing.'}
            </p>
            <p className="text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60">
              {siteConfig.contentBrandName} · {siteConfig.country[lang]}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              {lang === 'bn' ? 'বিভাগসমূহ' : 'Sections'}
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                { route: 'home' as PageRoute, en: 'Home', bn: 'হোম' },
                { route: 'about' as PageRoute, en: 'About Me', bn: 'আমার পরিচিতি' },
                { route: 'portfolio' as PageRoute, en: 'Design & Video Portfolio', bn: 'ডিজাইন ও ভিডিও পোর্টফোলিও' },
                { route: 'articles' as PageRoute, en: 'Blog & Articles', bn: 'ব্লগ ও প্রবন্ধ' },
                { route: 'reviews' as PageRoute, en: 'Book & Movie Reviews', bn: 'বই ও চলচ্চিত্র রিভিউ' },
                { route: 'discourse' as PageRoute, en: 'Political Science & Law', bn: 'রাষ্ট্রবিজ্ঞান ও আইন' },
                { route: 'search' as PageRoute, en: 'Search', bn: 'অনুসন্ধান' },
                { route: 'connect' as PageRoute, en: 'Contact', bn: 'যোগাযোগ' },
              ].map((link) => (
                <li key={link.route}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className={`hover:text-[#B89B5E] transition-colors cursor-pointer text-left ${
                      lang === 'bn' ? 'font-bn' : ''
                    }`}
                  >
                    {lang === 'bn' ? link.bn : link.en}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              {lang === 'bn' ? 'সোশ্যাল মিডিয়া ও যোগাযোগ' : 'Social Channels'}
            </h2>

            {activeSocials.length > 0 ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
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
                        className="w-10 h-10 inline-flex items-center justify-center border border-[#111111]/15 dark:border-[#F7F4ED]/15 hover:-translate-y-0.5 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-all duration-200"
                      >
                        <SocialIcon platform={item.key} className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>

                {(whatsappUrl || mailtoUrl) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border border-[#111111]/20 dark:border-[#F7F4ED]/20 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-colors"
                      >
                        <SocialIcon platform="whatsapp" className="w-3.5 h-3.5 text-[#B89B5E]" />
                        <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে বার্তা পাঠান' : 'Message Me on WhatsApp'}</span>
                      </a>
                    )}
                    {mailtoUrl && (
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold border border-[#B89B5E]/60 hover:bg-[#B89B5E]/15 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#B89B5E]" aria-hidden="true" />
                        <span>{lang === 'bn' ? 'ইমেইল করুন' : 'Email Me'}</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className={`text-xs text-[#111111]/70 dark:text-[#F7F4ED]/70 leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}`}>
                  {lang === 'bn'
                    ? 'ভেরিফায়েড সোশ্যাল মিডিয়া প্রোফাইল যুক্ত হলে লিংকগুলো এখানে স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে।'
                    : 'Official social media channels will appear here once connected.'}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('connect')}
                  className="text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
                >
                  {lang === 'bn' ? 'যোগাযোগ পাতায় যান →' : 'Go to Contact page →'}
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
          <p>
            © {new Date().getFullYear()} Rafy Ahamed Khan (রাফি আহমেদ খান).{' '}
            {lang === 'bn' ? 'সর্বস্বত্ব সংরক্ষিত।' : 'All rights reserved.'}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 py-2 px-3 border border-[#111111]/20 dark:border-[#F7F4ED]/20 hover:border-[#B89B5E] hover:text-[#B89B5E] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'bn' ? 'উপরে ফিরুন' : 'Back to Top'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
