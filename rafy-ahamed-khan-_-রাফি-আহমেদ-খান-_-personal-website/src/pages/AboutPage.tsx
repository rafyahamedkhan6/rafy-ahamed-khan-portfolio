import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Language, PageRoute } from '../types';
import { siteConfig } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  lang: Language;
  onNavigate: (route: PageRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ lang, onNavigate }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-12 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="md:col-span-7 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
            {lang === 'bn' ? 'ব্যক্তিগত পরিচিতি' : 'Personal Profile'}
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#111111] dark:text-[#F7F4ED]">
            Rafy Ahamed Khan{' '}
            <span className="font-bn-serif text-[#14213D] dark:text-[#B89B5E]">
              (রাফি আহমেদ খান)
            </span>
          </h1>
          <p className={`text-sm font-medium text-[#14213D] dark:text-[#B89B5E] ${lang === 'bn' ? 'font-bn' : ''}`}>
            {siteConfig.about.subtitle[lang]}
          </p>
          <p className={`text-base text-[#111111]/85 dark:text-[#F7F4ED]/85 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
            {siteConfig.about.introduction[lang]}
          </p>
          <p className="text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60">
            {lang === 'bn'
              ? `দেশ: ${siteConfig.country.bn} · কনটেন্ট ব্র্যান্ড: ${siteConfig.contentBrandName}`
              : `Country: ${siteConfig.country.en} · Content Brand: ${siteConfig.contentBrandName}`}
          </p>
        </div>

        <div className="md:col-span-5">
          <figure className="border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4] dark:bg-[#161616]">
            <div className="aspect-[3/4] overflow-hidden">
              <SafeImage
                src={siteConfig.profileImage}
                alt={siteConfig.profileImageAlt[lang]}
                fallbackTitle="Rafy Ahamed Khan"
                fallbackCategory="Portrait"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="px-4 py-2.5 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 border-t border-[#E5E5E5] dark:border-[#262626]">
              {lang === 'bn'
                ? 'প্রতিকৃতি প্লেসহোল্ডার — src/data/siteConfig.ts থেকে পরিবর্তনযোগ্য'
                : 'Editable portrait placeholder — update in src/data/siteConfig.ts'}
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="space-y-6 pb-12 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="space-y-1">
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'শিক্ষাগত যোগ্যতা (সম্পাদনাযোগ্য)' : 'Academic Background (Editable Placeholders)'}
          </h2>
          <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
            {lang === 'bn'
              ? 'কোনো কাল্পনিক ডিগ্রি বা অভিজ্ঞতা যুক্ত করা হয়নি। src/data/siteConfig.ts-এ আপনার প্রকৃত তথ্য বসিয়ে নিন।'
              : 'No academic degrees or credentials are fabricated. Replace these placeholders with your real academic details in src/data/siteConfig.ts.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.about.educationPlaceholder.map((edu, index) => (
            <div
              key={index}
              className="p-6 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/60 dark:bg-[#161616] space-y-2"
            >
              <p className="text-xs font-medium text-[#B89B5E] tabular-nums">{edu.period[lang]}</p>
              <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                {edu.institution[lang]}
              </h3>
              <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : ''}`}>
                {edu.focus[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 pb-12 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="space-y-4">
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'আগ্রহ ও গবেষণার ক্ষেত্র' : 'Academic & Creative Interests'}
          </h2>
          <ul className="space-y-3">
            {siteConfig.about.areasOfInterest.map((item, idx) => (
              <li
                key={idx}
                className={`pb-3 border-b border-[#E5E5E5]/70 dark:border-[#262626] text-sm text-[#111111]/85 dark:text-[#F7F4ED]/85 ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <span className="text-[#B89B5E] font-medium mr-2 tabular-nums">0{idx + 1}.</span>
                {item[lang]}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'সৃজনশীল ও এডিটোরিয়াল দক্ষতা' : 'Creative & Editorial Skills'}
          </h2>
          <ul className="space-y-3">
            {siteConfig.about.creativeSkills.map((skill, idx) => (
              <li
                key={idx}
                className={`pb-3 border-b border-[#E5E5E5]/70 dark:border-[#262626] space-y-1 ${
                  lang === 'bn' ? 'font-bn' : ''
                }`}
              >
                <p className="text-sm font-semibold text-[#111111] dark:text-[#F7F4ED]">
                  <span className="text-[#B89B5E] font-medium mr-2 tabular-nums">0{idx + 1}.</span>
                  {skill.title[lang]}
                </p>
                <p className="text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75">{skill.detail[lang]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-7 border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4]/70 dark:bg-[#161616] space-y-3">
          <h2 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'ব্যক্তিগত ব্র্যান্ড দর্শন' : 'Personal Brand Philosophy'}
          </h2>
          <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
            {siteConfig.about.philosophy[lang]}
          </p>
        </div>

        <div className="p-7 border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4]/70 dark:bg-[#161616] space-y-3 flex flex-col justify-between">
          <div className="space-y-3">
            <h2 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn' ? 'ভবিষ্যৎ লক্ষ্য ও যোগাযোগ' : 'Goals & Contact Links'}
            </h2>
            <p className={`text-sm text-[#111111]/80 dark:text-[#F7F4ED]/80 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
              {siteConfig.about.goals[lang]}
            </p>
          </div>
          <div className="pt-4">
            <button
              type="button"
              onClick={() => onNavigate('connect')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
            >
              <span>{lang === 'bn' ? 'যোগাযোগ পাতায় যান' : 'Go to Contact page'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
