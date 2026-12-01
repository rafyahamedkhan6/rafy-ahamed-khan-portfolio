import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Film, Maximize2, Play, X } from 'lucide-react';
import {
  DesignCategory,
  GraphicDesignProject,
  Language,
  PageRoute,
  VideoCategory,
  VideoProject,
} from '../types';
import {
  DESIGN_CATEGORIES,
  DESIGN_CATEGORY_LABELS,
  VIDEO_CATEGORIES,
  VIDEO_CATEGORY_LABELS,
  graphicDesignProjects,
  videoEditingProjects,
} from '../data/portfolio';
import { filterDesignProjects, filterVideoProjects } from '../utils/contentHelpers';
import { SafeImage } from '../components/SafeImage';

interface PortfolioPageProps {
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ lang, onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<DesignCategory | 'All'>('All');
  const [selectedVideoCategory, setSelectedVideoCategory] = useState<VideoCategory | 'All'>('All');
  const [activeDesign, setActiveDesign] = useState<GraphicDesignProject | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoProject | null>(null);

  const filteredDesigns = filterDesignProjects(graphicDesignProjects, selectedCategory);
  const filteredVideos = filterVideoProjects(videoEditingProjects, selectedVideoCategory);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDesign(null);
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      <header className="space-y-3 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {lang === 'bn' ? 'ক্রিয়েটিভ পোর্টফোলিও' : 'Creative Portfolio'}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn'
            ? 'গ্রাফিক ডিজাইন ও ভিডিও এডিটিং পোর্টফোলিও'
            : 'Graphic Design & Video Editing'}
        </h1>
        <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-2xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
          {lang === 'bn'
            ? 'নমুনা প্লেসহোল্ডার প্রজেক্টগুলো ব্যক্তিগত কাজ দিয়ে সহজেই প্রতিস্থাপনযোগ্য। কোনো কাল্পনিক ক্লায়েন্ট প্রজেক্ট যুক্ত করা হয়নি।'
            : 'Curated design and video editing showcase. Sample slots are clearly marked so real creative projects can replace them seamlessly.'}
        </p>
      </header>

      {/* GRAPHIC DESIGN PORTFOLIO */}
      <section className="space-y-6">
        <div className="flex flex-col gap-4">
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'গ্রাফিক ডিজাইন গ্যালারি' : 'Graphic Design Gallery'}
          </h2>

          <div
            role="group"
            aria-label={lang === 'bn' ? 'ডিজাইন ক্যাটাগরি ফিল্টার' : 'Filter graphic design projects'}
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
              {lang === 'bn' ? 'সবগুলো' : 'All'} ({graphicDesignProjects.length})
            </button>
            {DESIGN_CATEGORIES.map((cat) => (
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
                {DESIGN_CATEGORY_LABELS[cat][lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDesigns.map((project) => (
            <article
              key={project.id}
              className="border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616] flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden border-b border-[#E5E5E5] dark:border-[#262626]">
                <SafeImage
                  src={project.image}
                  alt={project.imageAlt[lang]}
                  fallbackTitle={project.title[lang]}
                  fallbackCategory={DESIGN_CATEGORY_LABELS[project.category][lang]}
                  motif={project.motifVariant}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setActiveDesign(project)}
                  aria-label={`Preview ${project.title[lang]}`}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#111111]/90 text-[#F7F4ED] hover:bg-[#B89B5E] hover:text-[#111111] transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{lang === 'bn' ? 'প্রিভিউ' : 'Inspect'}</span>
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <p className="text-xs text-[#111111]/60 dark:text-[#F7F4ED]/60">
                    <span className="text-[#B89B5E] font-medium">
                      {DESIGN_CATEGORY_LABELS[project.category][lang]}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{project.yearLabel}</span>
                  </p>
                  <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate('project-detail', project.id)}
                      className="text-left hover:text-[#14213D] dark:hover:text-[#B89B5E] cursor-pointer"
                    >
                      {project.title[lang]}
                    </button>
                  </h3>
                  <p className={`text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                    {project.description[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5E5E5] dark:border-[#262626] flex items-center justify-between gap-2 text-[11px] text-[#111111]/60 dark:text-[#F7F4ED]/60">
                  <span className="truncate">{project.toolsUsed.join(' · ')}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('project-detail', project.id)}
                    className="inline-flex items-center gap-1 font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline shrink-0 cursor-pointer"
                  >
                    <span>{lang === 'bn' ? 'প্রজেক্ট পেজ' : 'Project Page'}</span>
                    <ArrowRight className="w-3 h-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* VIDEO EDITING PORTFOLIO */}
      <section className="space-y-6 pt-10 border-t border-[#E5E5E5] dark:border-[#262626]">
        <div className="flex flex-col gap-4">
          <div className="space-y-1.5">
            <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn' ? 'ভিডিও এডিটিং পোর্টফোলিও' : 'Video Editing Portfolio'}
            </h2>
            <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
              {lang === 'bn'
                ? 'কোনো ভিডিও স্বয়ংক্রিয়ভাবে চালু হয় না। প্রতিটি কার্ডে এডিটিং ব্রেকডাউন ও ক্লিক-টু-প্লে প্রিভিউ রয়েছে।'
                : 'Videos never autoplay. Each card includes editing breakdowns and click-to-play preview.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'bn' ? 'ভিডিও ক্যাটাগরি ফিল্টার' : 'Filter video editing projects'}
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedVideoCategory('All')}
              className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                selectedVideoCategory === 'All'
                  ? 'bg-[#111111] text-[#F7F4ED] border-[#111111] dark:bg-[#F7F4ED] dark:text-[#111111] dark:border-[#F7F4ED]'
                  : 'border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111]/75 dark:text-[#F7F4ED]/75 hover:border-[#B89B5E]'
              }`}
            >
              {lang === 'bn' ? 'সব ভিডিও' : 'All Videos'} ({videoEditingProjects.length})
            </button>
            {VIDEO_CATEGORIES.map((vCat) => (
              <button
                key={vCat}
                type="button"
                onClick={() => setSelectedVideoCategory(vCat)}
                className={`px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'bn' ? 'font-bn' : ''
                } ${
                  selectedVideoCategory === vCat
                    ? 'bg-[#111111] text-[#F7F4ED] border-[#111111] dark:bg-[#F7F4ED] dark:text-[#111111] dark:border-[#F7F4ED]'
                    : 'border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111]/75 dark:text-[#F7F4ED]/75 hover:border-[#B89B5E]'
                }`}
              >
                {VIDEO_CATEGORY_LABELS[vCat][lang]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredVideos.map((video) => (
            <article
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent flex items-end justify-between p-4">
                  <span className="text-xs text-[#F7F4ED]/85 tabular-nums">{video.duration}</span>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(video)}
                    aria-label={`Play preview for ${video.title[lang]}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#F7F4ED] text-[#111111] hover:bg-[#B89B5E] transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{lang === 'bn' ? 'প্লে করুন' : 'Watch Preview'}</span>
                  </button>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <p className="text-xs text-[#B89B5E]">{video.categoryLabel[lang]}</p>
                  <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                    {video.title[lang]}
                  </h3>
                  <p className="text-xs text-[#F7F4ED]/80 leading-relaxed">
                    {video.description[lang]}
                  </p>
                  <p className="text-xs text-[#F7F4ED]/70 border-t border-[#F7F4ED]/15 pt-2 leading-relaxed">
                    {video.editingBreakdown[lang]}
                  </p>
                </div>
                <p className="text-[11px] text-[#F7F4ED]/60 pt-2 border-t border-[#F7F4ED]/15">
                  {video.editingSoftware.join(' · ')}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GRAPHIC DESIGN LIGHTBOX MODAL */}
      {activeDesign && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeDesign.title[lang]}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div className="max-w-3xl w-full bg-[#F7F4ED] dark:bg-[#141414] text-[#111111] dark:text-[#F7F4ED] border border-[#B89B5E]/50 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E5E5E5] dark:border-[#262626]">
              <div>
                <p className="text-xs text-[#B89B5E] font-medium">
                  {DESIGN_CATEGORY_LABELS[activeDesign.category][lang]} · {activeDesign.yearLabel}
                </p>
                <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {activeDesign.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDesign(null)}
                aria-label="Close project preview"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#B89B5E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="overflow-y-auto p-5 space-y-5">
              <div className="aspect-[16/10] border border-[#E5E5E5] dark:border-[#262626] overflow-hidden">
                <SafeImage
                  src={activeDesign.image}
                  alt={activeDesign.imageAlt[lang]}
                  fallbackTitle={activeDesign.title[lang]}
                  fallbackCategory={DESIGN_CATEGORY_LABELS[activeDesign.category][lang]}
                  motif={activeDesign.motifVariant}
                  className="w-full h-full object-contain bg-[#EFECE4] dark:bg-[#0D0D0D]"
                />
              </div>
              <p className={`text-sm text-[#111111]/85 dark:text-[#F7F4ED]/85 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                {activeDesign.details[lang]}
              </p>
              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#E5E5E5] dark:border-[#262626] text-xs">
                <span>
                  <strong>{lang === 'bn' ? 'ব্যবহৃত টুলস:' : 'Tools used:'}</strong>{' '}
                  {activeDesign.toolsUsed.join(', ')}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      const id = activeDesign.id;
                      setActiveDesign(null);
                      onNavigate('project-detail', id);
                    }}
                    className="font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? 'পূর্ণ প্রজেক্ট পেজ দেখুন' : 'Open Full Project Page'}
                  </button>
                  {activeDesign.externalUrl && (
                    <a
                      href={activeDesign.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline"
                    >
                      <span>{lang === 'bn' ? 'বহিঃস্থ লিংক' : 'External Project Link'}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VIDEO PREVIEW MODAL */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title[lang]}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div className="max-w-3xl w-full bg-[#111111] text-[#F7F4ED] border border-[#B89B5E]/50 overflow-hidden max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#262626]">
              <div>
                <p className="text-xs text-[#B89B5E]">{activeVideo.categoryLabel[lang]}</p>
                <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                  {activeVideo.title[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video preview"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#2A2A2A] hover:border-[#B89B5E] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              {activeVideo.youtubeId ? (
                <div className="aspect-video w-full border border-[#262626]">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0`}
                    title={activeVideo.title[lang]}
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="aspect-video w-full border border-[#262626] bg-[#14213D] flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <Film className="w-8 h-8 text-[#B89B5E]" aria-hidden="true" />
                  <p className="font-editorial text-lg">
                    {lang === 'bn'
                      ? 'ইউটিউব ভিডিও আইডি এখনো যুক্ত করা হয়নি'
                      : 'Placeholder Video Slot — Ready for YouTube Embed'}
                  </p>
                  <p className="text-xs text-[#F7F4ED]/75 max-w-md leading-relaxed">
                    {lang === 'bn'
                      ? 'আপনার প্রকাশিত ভিডিও দেখাতে src/data/portfolio.ts ফাইলে এই প্রজেক্টের জন্য youtubeId যুক্ত করুন।'
                      : 'To play an actual video here, add your YouTube video ID to the `youtubeId` field in `src/data/portfolio.ts`.'}
                  </p>
                </div>
              )}

              <p className="text-sm text-[#F7F4ED]/85 leading-relaxed">
                {activeVideo.description[lang]}
              </p>
              <p className="text-xs text-[#F7F4ED]/75 leading-relaxed border-t border-[#262626] pt-3">
                {activeVideo.editingBreakdown[lang]}
              </p>
              <p className="text-xs text-[#F7F4ED]/60">
                {lang === 'bn' ? 'সফটওয়্যার:' : 'Editing Software:'}{' '}
                {activeVideo.editingSoftware.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
