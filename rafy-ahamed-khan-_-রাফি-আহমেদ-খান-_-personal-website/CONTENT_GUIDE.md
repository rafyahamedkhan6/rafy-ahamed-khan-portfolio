# Content & Deployment Guide — Rafy Ahamed Khan (রাফি আহমেদ খান)

This guide explains how to update your personal information, media, articles, portfolio projects, reviews, and deploy the site for free on Cloudflare Pages.

---

## 1. Replace the Profile Photo
1. Place your portrait photo (recommended 3:4 aspect ratio, compressed JPG/WebP) in `/public/images/rafy-portrait.jpg`.
2. Open `src/data/siteConfig.ts`.
3. Update `profileImage` to `"/images/rafy-portrait.jpg"` and set `profileImageIsPlaceholder: false`.
4. Update `profileImageAlt` with an accurate description of your photo.

---

## 2. Replace the Personal Logo
1. Open `src/components/BrandLogo.tsx`.
2. **Option A (Custom SVG)**: Replace the `<svg>...</svg>` inside `RakMonogramSvg` with your own vector SVG.
3. **Option B (Image file)**: Save `logo-light.png` and `logo-dark.png` inside `/public/images/` and swap `<RakMonogramSvg />` for an `<img>` element.
4. To update the browser tab icon, replace `/public/favicon.svg`.

---

## 3. Configure Social Media Links, WhatsApp & Email
1. Open `src/data/socialLinks.ts`.
2. Update `directContactConfig` at the top of the file:
   - `emailAddress`: add your real email address (e.g., `'you@domain.com'`) to enable the **"Email Me"** button and Email social link across the site.
   - `whatsappNumber`: enter your international number without leading zero, `+`, spaces, or hyphens (currently `'8801790347282'`).
3. Update or add profile URLs inside `socialLinksConfig`. Any platform left with `url: ""` (such as Snapchat or an unconfigured Email) is automatically hidden across the Homepage, Footer, Contact page, and Schema.org `sameAs` metadata.

---

## 4. Add a New Article
Open `src/data/articles.ts` and add a new object to `articlesData` (reading time is calculated automatically from your article blocks):

```ts
{
  slug: 'my-new-essay-slug',
  title: {
    en: 'English Essay Title',
    bn: 'বাংলা প্রবন্ধের শিরোনাম',
  },
  excerpt: {
    en: 'Short 1-2 sentence English summary.',
    bn: '১-২ বাক্যের বাংলা সারসংক্ষেপ।',
  },
  category: 'Political Science', // Or 'Law', 'Education', 'Society', 'International Relations', 'Writing', 'Personal Development'
  publishedDate: '2026-04-01',
  updatedDate: '2026-04-01',
  coverImage: '/images/articles/my-cover.jpg', // optional
  coverAlt: { en: 'Cover description', bn: 'ছবির বিবরণ' },
  primaryLanguage: 'bilingual',
  relatedSlugs: [],
  blocks: [
    { type: 'heading', id: 'section-1', text: { en: '1. Heading', bn: '১. শিরোনাম' } },
    { type: 'paragraph', text: { en: 'English body...', bn: 'বাংলা অনুচ্ছেদ...' } },
  ],
}
```
Every `'heading'` block automatically appears in the article's Table of Contents.

---

## 5. Add a New Graphic Design Project
Open `src/data/portfolio.ts` and add an entry to `graphicDesignProjects`:

```ts
{
  id: 'gd-unique-id',
  title: { en: 'Project Title', bn: 'প্রজেক্টের নাম' },
  category: 'Poster Design',
  description: { en: 'Brief description...', bn: 'সংক্ষিপ্ত বিবরণ...' },
  details: { en: 'Detailed project notes...', bn: 'বিস্তারিত বিবরণ...' },
  toolsUsed: ['Adobe Illustrator', 'Photoshop'],
  image: '/images/portfolio/poster.jpg',
  imageAlt: { en: 'Poster image alt', bn: 'পোস্টারের বিবরণ' },
  yearLabel: '2026',
  motifVariant: 'poster',
}
```

---

## 6. Add a New Video Editing Project
Open `src/data/portfolio.ts` and add an entry to `videoEditingProjects` with your YouTube video ID (`youtubeId`):

```ts
{
  id: 'vid-unique-id',
  title: { en: 'Video Title', bn: 'ভিডিও শিরোনাম' },
  videoCategory: 'Featured Videos',
  categoryLabel: { en: 'Featured Videos · Documentary', bn: 'নির্বাচিত ভিডিও' },
  description: { en: 'Summary...', bn: 'বিবরণ...' },
  editingBreakdown: { en: 'Pacing & color notes...', bn: 'এডিটিং ব্রেকডাউন...' },
  editingSoftware: ['DaVinci Resolve', 'Premiere Pro'],
  thumbnail: '/images/portfolio/video-thumb.jpg',
  thumbnailAlt: { en: 'Thumbnail alt', bn: 'থাম্বনেইল বিবরণ' },
  youtubeId: 'YOUR_YOUTUBE_VIDEO_ID',
  duration: '05:12',
}
```

---

## 7. Add a Book Review or Movie Review
Open `src/data/reviews.ts` and add an object to `bookReviewsData` or `movieReviewsData`. Keep `rating: null` if you prefer unrated reviews, or set a numeric value (e.g., `4.5`).

---

## 8. Free Deployment on Cloudflare Pages
1. Push this repository to GitHub or GitLab.
2. Log in to **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure:
   - **Framework preset**: Vite
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. `public/_redirects` (`/* /index.html 200`) is already included so deep links like `/articles/constitutional-literacy-and-civic-space` work directly.
5. Your default Cloudflare Pages URL will be `https://rafyahamedkhan.pages.dev` (or your chosen project name). If you later attach a custom domain, update `canonicalBaseUrl` in `src/data/siteConfig.ts`, `public/robots.txt`, and `public/sitemap.xml`.
