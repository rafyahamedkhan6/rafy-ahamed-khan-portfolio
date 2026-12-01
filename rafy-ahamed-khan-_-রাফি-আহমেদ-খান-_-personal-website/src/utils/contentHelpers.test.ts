import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterArticles,
  filterDesignProjects,
  filterVideoProjects,
  extractTableOfContents,
  getRelatedArticles,
  estimateReadingTime,
  getArticleReadingTime,
  resolveSocialUrl,
  getActiveSocialLinks,
  buildWhatsAppUrl,
  buildMailtoUrl,
  searchAllContent,
  buildPersonJsonLd,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
} from './contentHelpers';
import { articlesData } from '../data/articles';
import { graphicDesignProjects, videoEditingProjects } from '../data/portfolio';
import { bookReviewsData, movieReviewsData } from '../data/reviews';
import { lawTopics, politicalScienceTopics } from '../data/topics';
import { socialLinksConfig } from '../data/socialLinks';

test('filterArticles filters by category and bilingual search query', () => {
  const lawArticles = filterArticles(articlesData, '', 'Law', 'en');
  assert.equal(lawArticles.length, 1);
  assert.equal(lawArticles[0].slug, 'constitutional-literacy-and-civic-space');

  const bengaliSearch = filterArticles(articlesData, 'সংবিধান', 'All', 'bn');
  assert.ok(bengaliSearch.length >= 1);
  assert.equal(bengaliSearch[0].slug, 'constitutional-literacy-and-civic-space');

  const noMatch = filterArticles(articlesData, 'xyznonexistentterm123', 'All', 'en');
  assert.equal(noMatch.length, 0);
});

test('filterDesignProjects and filterVideoProjects filter categories accurately', () => {
  const allDesigns = filterDesignProjects(graphicDesignProjects, 'All');
  assert.equal(allDesigns.length, graphicDesignProjects.length);

  const experiments = filterDesignProjects(graphicDesignProjects, 'Creative Experiments');
  assert.equal(experiments.length, 1);
  assert.equal(experiments[0].id, 'gd-creative-experiment');

  const eduVideos = filterVideoProjects(videoEditingProjects, 'Educational Videos');
  assert.equal(eduVideos.length, 1);
  assert.equal(eduVideos[0].id, 'vid-explainer-law');
});

test('extractTableOfContents extracts heading blocks in active language', () => {
  const article = articlesData[0];
  const tocEn = extractTableOfContents(article.blocks, 'en');
  const tocBn = extractTableOfContents(article.blocks, 'bn');

  assert.equal(tocEn.length, 3);
  assert.equal(tocEn[0].id, 'institutions-beyond-headlines');
  assert.ok(tocBn[0].label.includes('১.'));
});

test('getRelatedArticles returns valid related articles excluding self', () => {
  const first = articlesData[0];
  const related = getRelatedArticles(first, articlesData, 2);
  assert.equal(related.length, 2);
  assert.ok(related.every((item) => item.slug !== first.slug));
});

test('estimateReadingTime and getArticleReadingTime calculate positive durations', () => {
  assert.equal(estimateReadingTime('Short note'), 1);
  const longText = new Array(450).fill('word').join(' ');
  assert.equal(estimateReadingTime(longText, 180), 3);
  assert.ok(getArticleReadingTime(articlesData[0], 'en') >= 1);
});

test('resolveSocialUrl, getActiveSocialLinks, buildWhatsAppUrl, and buildMailtoUrl handle real and empty links', () => {
  assert.equal(resolveSocialUrl('facebook', ''), null);
  assert.equal(resolveSocialUrl('email', 'rafy@example.com'), 'mailto:rafy@example.com');
  assert.equal(resolveSocialUrl('whatsapp', '+8801790347282'), 'https://wa.me/8801790347282');
  assert.equal(resolveSocialUrl('x', 'javascript:alert(1)'), null);

  assert.equal(
    buildWhatsAppUrl('+880 1790-347282', 'Hello Rafy, I visited your website and would like to connect.'),
    'https://wa.me/8801790347282?text=Hello%20Rafy%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20connect.'
  );
  assert.equal(buildWhatsAppUrl('008801790347282'), 'https://wa.me/8801790347282');
  assert.equal(buildWhatsAppUrl(''), null);

  assert.equal(buildMailtoUrl(''), null);
  assert.equal(
    buildMailtoUrl('contact@example.com', 'Website Inquiry'),
    'mailto:contact@example.com?subject=Website%20Inquiry'
  );

  // Configured real profiles (10 active) appear while unconfigured platforms (snapchat) remain hidden
  const active = getActiveSocialLinks(socialLinksConfig);
  assert.equal(active.length, 10);
  assert.ok(active.some((item) => item.key === 'facebook' && item.resolvedUrl === 'https://www.facebook.com/rafyahamedkhan/'));
  assert.ok(active.some((item) => item.key === 'whatsapp' && item.resolvedUrl === 'https://wa.me/8801790347282'));
  assert.ok(active.some((item) => item.key === 'email' && item.resolvedUrl === 'mailto:rafyahamedkhan6@gmail.com'));
  assert.ok(!active.some((item) => item.key === 'snapchat'));
});

test('searchAllContent searches across articles, designs, videos, reviews, and topics', () => {
  const results = searchAllContent({
    query: 'Constitutional',
    articles: articlesData,
    designs: graphicDesignProjects,
    videos: videoEditingProjects,
    books: bookReviewsData,
    movies: movieReviewsData,
    topics: [...politicalScienceTopics, ...lawTopics],
  });

  assert.ok(results.articles.length >= 1);
  assert.ok(results.designs.length >= 1);
  assert.ok(results.videos.length >= 1);
  assert.ok(results.books.length >= 1);
  assert.ok(results.topics.length >= 1);
});

test('buildPersonJsonLd, buildArticleJsonLd, and buildBreadcrumbJsonLd output valid Schema.org payloads', () => {
  const person = buildPersonJsonLd({
    englishName: 'Rafy Ahamed Khan',
    bengaliName: 'রাফি আহমেদ খান',
    brandName: 'Rafy Ahamed Khan Blogging',
    country: 'Bangladesh',
    url: 'https://rafyahamedkhan.pages.dev',
    imageUrl: 'https://rafyahamedkhan.pages.dev/portrait.jpg',
    socialUrls: [],
  });

  assert.equal(person['@type'], 'Person');
  assert.equal(person.name, 'Rafy Ahamed Khan');
  assert.ok(person.alternateName.includes('রাফি আহমেদ খান'));

  const articleLd = buildArticleJsonLd({
    article: articlesData[0],
    lang: 'bn',
    authorEnglishName: 'Rafy Ahamed Khan',
    authorBengaliName: 'রাফি আহমেদ খান',
    articleUrl: 'https://rafyahamedkhan.pages.dev/articles/parliament-and-civic-discourse-bangladesh',
  });

  assert.equal(articleLd['@type'], 'Article');
  assert.equal(articleLd.inLanguage, 'bn-BD');

  const breadcrumbLd = buildBreadcrumbJsonLd([
    { name: 'Home', url: 'https://rafyahamedkhan.pages.dev/' },
    { name: 'Articles', url: 'https://rafyahamedkhan.pages.dev/articles' },
  ]);
  assert.equal(breadcrumbLd['@type'], 'BreadcrumbList');
  assert.equal(breadcrumbLd.itemListElement.length, 2);
});
