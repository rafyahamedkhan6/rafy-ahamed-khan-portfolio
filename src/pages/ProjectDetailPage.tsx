import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { GraphicDesignProject, Language, PageRoute } from '../types';
import { DESIGN_CATEGORY_LABELS, graphicDesignProjects } from '../data/portfolio';
import { SafeImage } from '../components/SafeImage';

interface ProjectDetailPageProps {
  project: GraphicDesignProject;
  lang: Language;
  onNavigate: (route: PageRoute, slug?: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  lang,
  onNavigate,
}) => {
  const otherProjects = graphicDesignProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
        <button
          type="button"
          onClick={() => onNavigate('portfolio')}
          className="inline-flex items-center gap-1.5 hover:text-[#111111] dark:hover:text-[#F7F4ED] cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{lang === 'bn' ? 'পোর্টফোলিওতে ফিরুন' : 'Back to Portfolio'}</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{DESIGN_CATEGORY_LABELS[project.category][lang]}</span>
      </nav>

      <header className="space-y-4 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {DESIGN_CATEGORY_LABELS[project.category][lang]} · {project.yearLabel}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {project.title[lang]}
        </h1>
        <p className={`text-base text-[#111111]/80 dark:text-[#F7F4ED]/80 max-w-3xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
          {project.description[lang]}
        </p>
      </header>

      <figure className="border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4] dark:bg-[#161616] overflow-hidden">
        <div className="aspect-[16/10]">
          <SafeImage
            src={project.image}
            alt={project.imageAlt[lang]}
            fallbackTitle={project.title[lang]}
            fallbackCategory={DESIGN_CATEGORY_LABELS[project.category][lang]}
            motif={project.motifVariant}
            className="w-full h-full object-contain"
          />
        </div>
        <figcaption className="px-5 py-3 text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65 border-t border-[#E5E5E5] dark:border-[#262626]">
          {project.imageAlt[lang]}
        </figcaption>
      </figure>

      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E5E5E5] dark:border-[#262626]">
        <div className="md:col-span-8 space-y-4">
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'প্রজেক্ট বিবরণ' : 'Project Overview'}
          </h2>
          <p className={`text-base text-[#111111]/85 dark:text-[#F7F4ED]/85 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
            {project.details[lang]}
          </p>
        </div>

        <aside className="md:col-span-4 p-6 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] space-y-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
            {lang === 'bn' ? 'কারিগরি তথ্য' : 'Specifications'}
          </h2>
          <dl className="space-y-3 text-xs">
            <div className="border-b border-[#E5E5E5] dark:border-[#262626] pb-2">
              <dt className="text-[#111111]/60 dark:text-[#F7F4ED]/60">
                {lang === 'bn' ? 'বিভাগ' : 'Category'}
              </dt>
              <dd className="font-semibold mt-0.5">{DESIGN_CATEGORY_LABELS[project.category][lang]}</dd>
            </div>
            <div className="border-b border-[#E5E5E5] dark:border-[#262626] pb-2">
              <dt className="text-[#111111]/60 dark:text-[#F7F4ED]/60">
                {lang === 'bn' ? 'ব্যবহৃত টুলস' : 'Tools Used'}
              </dt>
              <dd className="font-semibold mt-0.5">{project.toolsUsed.join(', ')}</dd>
            </div>
            <div>
              <dt className="text-[#111111]/60 dark:text-[#F7F4ED]/60">
                {lang === 'bn' ? 'অবস্থা' : 'Status'}
              </dt>
              <dd className="font-semibold mt-0.5">{project.yearLabel}</dd>
            </div>
          </dl>

          {project.externalUrl && (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline"
            >
              <span>{lang === 'bn' ? 'বহিঃস্থ প্রজেক্ট লিংক' : 'External Project Link'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </aside>
      </section>

      <section className="space-y-6">
        <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn' ? 'অন্যান্য প্রজেক্ট' : 'More Portfolio Works'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherProjects.map((item) => (
            <div
              key={item.id}
              className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] space-y-2.5"
            >
              <p className="text-xs text-[#B89B5E] font-medium">
                {DESIGN_CATEGORY_LABELS[item.category][lang]} · {item.yearLabel}
              </p>
              <h3 className={`font-editorial text-lg font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
                <button
                  type="button"
                  onClick={() => onNavigate('project-detail', item.id)}
                  className="text-left hover:underline cursor-pointer"
                >
                  {item.title[lang]}
                </button>
              </h3>
              <button
                type="button"
                onClick={() => onNavigate('project-detail', item.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#14213D] dark:text-[#B89B5E] hover:underline cursor-pointer"
              >
                <span>{lang === 'bn' ? 'বিস্তারিত দেখুন' : 'View Project'}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
