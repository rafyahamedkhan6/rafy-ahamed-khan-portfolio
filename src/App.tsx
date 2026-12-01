/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Language, PageRoute, ThemeMode } from './types';
import { articlesData } from './data/articles';
import { graphicDesignProjects } from './data/portfolio';
import { Navbar } from './components/Navbar';
import { UtilityBar } from './components/UtilityBar';
import { Footer } from './components/Footer';
import { SeoManager } from './components/SeoManager';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { DiscoursePage } from './pages/DiscoursePage';
import { ConnectPage } from './pages/ConnectPage';
import { SearchPage } from './pages/SearchPage';
import { NotFoundPage } from './pages/NotFoundPage';

function parseLocation(pathname: string): {
  route: PageRoute;
  articleSlug?: string;
  projectId?: string;
} {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { route: 'home' };
  if (clean === '/about') return { route: 'about' };
  if (clean === '/portfolio') return { route: 'portfolio' };
  if (clean.startsWith('/portfolio/')) {
    const projectId = clean.replace('/portfolio/', '');
    const exists = graphicDesignProjects.some((p) => p.id === projectId);
    return exists ? { route: 'project-detail', projectId } : { route: 'not-found' };
  }
  if (clean === '/articles') return { route: 'articles' };
  if (clean.startsWith('/articles/')) {
    const slug = clean.replace('/articles/', '');
    const exists = articlesData.some((a) => a.slug === slug);
    return exists ? { route: 'article-detail', articleSlug: slug } : { route: 'not-found' };
  }
  if (clean === '/reviews') return { route: 'reviews' };
  if (clean === '/discourse') return { route: 'discourse' };
  if (clean === '/connect') return { route: 'connect' };
  if (clean === '/search') return { route: 'search' };
  return { route: 'not-found' };
}

function buildPath(route: PageRoute, slug?: string): string {
  switch (route) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'portfolio':
      return '/portfolio';
    case 'project-detail':
      return slug ? `/portfolio/${slug}` : '/portfolio';
    case 'articles':
      return '/articles';
    case 'article-detail':
      return slug ? `/articles/${slug}` : '/articles';
    case 'reviews':
      return '/reviews';
    case 'discourse':
      return '/discourse';
    case 'connect':
      return '/connect';
    case 'search':
      return '/search';
    case 'not-found':
      return '/404';
  }
}

export default function App() {
  const initialLoc =
    typeof window !== 'undefined' ? parseLocation(window.location.pathname) : { route: 'home' as PageRoute };

  const [route, setRoute] = useState<PageRoute>(initialLoc.route);
  const [articleSlug, setArticleSlug] = useState<string | undefined>(initialLoc.articleSlug);
  const [projectId, setProjectId] = useState<string | undefined>(initialLoc.projectId);

  const [lang, setLang] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('rak_lang');
    return saved === 'bn' ? 'bn' : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('rak_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('rak_theme', theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('rak_lang', lang);
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseLocation(window.location.pathname);
      setRoute(parsed.route);
      setArticleSlug(parsed.articleSlug);
      setProjectId(parsed.projectId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = (nextRoute: PageRoute, slug?: string) => {
    const nextPath = buildPath(nextRoute, slug);
    if (typeof window !== 'undefined' && window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);
    setArticleSlug(nextRoute === 'article-detail' ? slug : undefined);
    setProjectId(nextRoute === 'project-detail' ? slug : undefined);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => setLang((prev) => (prev === 'en' ? 'bn' : 'en'));
  const toggleTheme = () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));

  const activeArticle =
    route === 'article-detail'
      ? articlesData.find((a) => a.slug === articleSlug) || articlesData[0]
      : undefined;

  const activeProject =
    route === 'project-detail'
      ? graphicDesignProjects.find((p) => p.id === projectId) || graphicDesignProjects[0]
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4ED] dark:bg-[#111111] text-[#111111] dark:text-[#F7F4ED]">
      <SeoManager
        route={route}
        lang={lang}
        activeArticle={activeArticle}
        activeProject={activeProject}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#111111] focus:text-[#F7F4ED] focus:text-xs"
      >
        Skip to main content
      </a>

      <Navbar
        route={route}
        lang={lang}
        theme={theme}
        onNavigate={(r) => handleNavigate(r)}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        <UtilityBar
          route={route}
          lang={lang}
          theme={theme}
          onToggleLanguage={toggleLanguage}
          onToggleTheme={toggleTheme}
          onNavigate={(r) => handleNavigate(r)}
        />

        {route === 'home' && <HomePage lang={lang} onNavigate={handleNavigate} />}
        {route === 'about' && <AboutPage lang={lang} onNavigate={handleNavigate} />}
        {route === 'portfolio' && <PortfolioPage lang={lang} onNavigate={handleNavigate} />}
        {route === 'project-detail' && activeProject && (
          <ProjectDetailPage project={activeProject} lang={lang} onNavigate={handleNavigate} />
        )}
        {route === 'articles' && <ArticlesPage lang={lang} onNavigate={handleNavigate} />}
        {route === 'article-detail' && activeArticle && (
          <ArticleDetailPage article={activeArticle} lang={lang} onNavigate={handleNavigate} />
        )}
        {route === 'reviews' && <ReviewsPage lang={lang} />}
        {route === 'discourse' && <DiscoursePage lang={lang} onNavigate={handleNavigate} />}
        {route === 'connect' && <ConnectPage lang={lang} />}
        {route === 'search' && <SearchPage lang={lang} onNavigate={handleNavigate} />}
        {route === 'not-found' && <NotFoundPage lang={lang} onNavigate={(r) => handleNavigate(r)} />}
      </main>

      <Footer lang={lang} onNavigate={(r) => handleNavigate(r)} />
    </div>
  );
}
