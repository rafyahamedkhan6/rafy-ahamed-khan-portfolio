import { DesignCategory, GraphicDesignProject, VideoCategory, VideoProject } from '../types';

export const DESIGN_CATEGORIES: DesignCategory[] = [
  'Social Media Design',
  'Poster Design',
  'Branding',
  'Logo Design',
  'Editorial Design',
  'Typography',
  'Creative Experiments',
];

export const DESIGN_CATEGORY_LABELS: Record<DesignCategory, { en: string; bn: string }> = {
  'Social Media Design': { en: 'Social Media Design', bn: 'সোশ্যাল মিডিয়া ডিজাইন' },
  'Poster Design': { en: 'Poster Design', bn: 'পোস্টার ডিজাইন' },
  Branding: { en: 'Branding', bn: 'ব্র্যান্ডিং' },
  'Logo Design': { en: 'Logo Design', bn: 'লোগো ডিজাইন' },
  'Editorial Design': { en: 'Editorial Design', bn: 'এডিটোরিয়াল ডিজাইন' },
  Typography: { en: 'Typography', bn: 'টাইপোগ্রাফি' },
  'Creative Experiments': { en: 'Creative Experiments', bn: 'সৃজনশীল নিরীক্ষা' },
};

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'Featured Videos',
  'Short-Form Video',
  'Educational Videos',
  'Social Media Videos',
];

export const VIDEO_CATEGORY_LABELS: Record<VideoCategory, { en: string; bn: string }> = {
  'Featured Videos': { en: 'Featured Videos', bn: 'নির্বাচিত ভিডিও' },
  'Short-Form Video': { en: 'Short-Form Video', bn: 'শর্ট-ফর্ম ভিডিও' },
  'Educational Videos': { en: 'Educational Videos', bn: 'শিক্ষামূলক ভিডিও' },
  'Social Media Videos': { en: 'Social Media Videos', bn: 'সোশ্যাল মিডিয়া ভিডিও' },
};

/**
 * EDITABLE GRAPHIC DESIGN PORTFOLIO DATA
 * --------------------------------------------------------------------------
 * Replace these editable sample templates with your own original projects.
 * Do not present sample templates as completed client commissions.
 */
export const graphicDesignProjects: GraphicDesignProject[] = [
  {
    id: 'gd-poster-geometry',
    title: {
      en: 'Geometry & Civic Space — Editorial Exhibition Poster',
      bn: 'জ্যামিতি ও নাগরিক পরিসর — এডিটোরিয়াল প্রদর্শনী পোস্টার',
    },
    category: 'Poster Design',
    description: {
      en: 'Replaceable sample template: Minimalist exhibition poster pairing architectural grid geometry with deep navy, ivory, and muted gold balance.',
      bn: 'সম্পাদনাযোগ্য নমুনা টেমপ্লেট: গভীর নেভি, আইভরি ও পরিমিত সোনালি রঙের ভারসাম্যে নির্মিত স্থাপত্য ও এডিটোরিয়াল প্রদর্শনী পোস্টার।',
    },
    details: {
      en: 'This project template demonstrates typographic hierarchy, asymmetrical balance, and print-ready proportions for cultural or academic posters. Replace the preview image and narrative with your own poster artwork.',
      bn: 'এই প্রজেক্ট টেমপ্লেটটি সাংস্কৃতিক বা একাডেমিক পোস্টারের জন্য টাইপোগ্রাফিক স্তরবিন্যাস ও প্রিন্ট-উপযোগী অনুপাত প্রদর্শন করে। এখানে আপনার নিজস্ব পোস্টার যুক্ত করুন।',
    },
    toolsUsed: ['Adobe Illustrator', 'InDesign', 'Grid Typography'],
    image: '/src/assets/images/design_poster_showcase_1796031117017.jpg',
    imageAlt: {
      en: 'Minimalist framed geometric exhibition poster leaning against an ivory wall',
      bn: 'আইভরি দেয়ালে হেলানো ফ্রেমবন্দী জ্যামিতিক প্রদর্শনী পোস্টার',
    },
    yearLabel: 'Sample Template',
    isEditablePlaceholder: true,
    motifVariant: 'poster',
  },
  {
    id: 'gd-brand-stationery',
    title: {
      en: 'Monograph Identity & Stationery System',
      bn: 'মনোগ্রাফ ব্র্যান্ড আইডেন্টিটি ও স্টেশনারি সিস্টেম',
    },
    category: 'Branding',
    description: {
      en: 'Replaceable sample template: Tactile personal identity system combining cloth-bound notebooks, textured paper stock, and monogram proportions.',
      bn: 'সম্পাদনাযোগ্য নমুনা টেমপ্লেট: ব্যক্তিগত ব্র্যান্ডিংয়ের জন্য ক্লথ-বাউন্ড নোটবুক ও মনোগ্রাম সমৃদ্ধ এডিটোরিয়াল স্টেশনারি সিস্টেম।',
    },
    details: {
      en: 'Designed as a placeholder showcase for branding systems—covering color palette specification, monogram placement, stationery alignment, and editorial tone.',
      bn: 'ব্র্যান্ডিং সিস্টেম প্রদর্শনের জন্য প্লেসহোল্ডার টেমপ্লেট—যেখানে কালার প্যালেট, মনোগ্রাম স্থাপন ও এডিটোরিয়াল ভঙ্গি উপস্থাপন করা হয়েছে।',
    },
    toolsUsed: ['Illustrator', 'Print Prepress', 'Brand Guidelines'],
    image: '/src/assets/images/design_brand_identity_1796031117602.jpg',
    imageAlt: {
      en: 'Minimalist black notebook, monogram stationery card, and fountain pen flat-lay',
      bn: 'কালো নোটবুক, মনোগ্রাম কার্ড ও ফাউন্টেন পেনের এডিটোরিয়াল ফ্ল্যাট-লে',
    },
    yearLabel: 'Sample Template',
    isEditablePlaceholder: true,
    motifVariant: 'brand',
  },
  {
    id: 'gd-logo-rak',
    title: {
      en: 'RAK Personal Monogram & Bilingual Wordmark',
      bn: 'RAK ব্যক্তিগত মনোগ্রাম ও দ্বিভাষিক ওয়ার্ডমার্ক',
    },
    category: 'Logo Design',
    description: {
      en: 'Geometric RAK monogram engineered for favicon legibility, dark/light contrast, and Bengali-English pairing.',
      bn: 'ফ্যাভিকন, লাইট/ডার্ক মোড ও বাংলা-ইংরেজি ওয়ার্ডমার্কের সাথে সামঞ্জস্যপূর্ণ জ্যামিতিক RAK মনোগ্রাম।',
    },
    details: {
      en: 'Constructed using crisp rectangular framing, balanced letterform spacing for R, A, and K, and a muted gold baseline rule. Engineered specifically for Rafy Ahamed Khan (রাফি আহমেদ খান).',
      bn: 'সুস্পষ্ট আয়তাকার ফ্রেম, R, A ও K অক্ষরের সুষম ব্যবধান এবং মিউটেড গোল্ড বেসলাইন দিয়ে নির্মিত—রাফি আহমেদ খানের ব্যক্তিগত ব্র্যান্ডের জন্য বিশেষভাবে তৈরি।',
    },
    toolsUsed: ['SVG Vector Geometry', 'Bilingual Type Pairing'],
    imageAlt: {
      en: 'Geometric RAK monogram and bilingual wordmark identity study',
      bn: 'জ্যামিতিক RAK মনোগ্রাম ও দ্বিভাষিক ওয়ার্ডমার্ক স্টাডি',
    },
    yearLabel: '2026',
    isEditablePlaceholder: false,
    motifVariant: 'brand',
  },
  {
    id: 'gd-type-bilingual',
    title: {
      en: 'Bilingual Editorial Type Specimen (বাংলা & English)',
      bn: 'দ্বিভাষিক এডিটোরিয়াল টাইপোগ্রাফি স্পেসিমেন',
    },
    category: 'Typography',
    description: {
      en: 'Replaceable sample template: Optical sizing study harmonizing Noto Sans Bengali with modern English editorial typography.',
      bn: 'সম্পাদনাযোগ্য নমুনা টেমপ্লেট: নোটো স্যান্স বাংলা এবং আধুনিক ইংরেজি এডিটোরিয়াল টাইপোগ্রাফির মধ্যকার অপটিক্যাল ভারসাম্য।',
    },
    details: {
      en: 'Explores line-height calibration (1.8 for Bengali prose), conjunct clarity, and readable scale ratios across desktop and mobile viewports.',
      bn: 'বাংলা গদ্যের জন্য ১.৮ লাইন-হাইট, যুক্তবর্ণের স্পষ্টতা এবং মোবাইল ও ডেস্কটপ স্ক্রিনে পাঠযোগ্য টাইপ স্কেল নিয়ে নিরীক্ষা।',
    },
    toolsUsed: ['Typography Scale', 'Optical Kerning', 'CSS Grid'],
    imageAlt: {
      en: 'Typographic specimen contrasting Bengali and English editorial letterforms',
      bn: 'বাংলা ও ইংরেজি এডিটোরিয়াল অক্ষরের তুলনামূলক টাইপোগ্রাফি নমুনা',
    },
    yearLabel: 'Sample Template',
    isEditablePlaceholder: true,
    motifVariant: 'typography',
  },
  {
    id: 'gd-editorial-journal',
    title: {
      en: 'Civic Law Quarterly — Magazine Spread Concept',
      bn: 'সিভিক ল কোয়ার্টারলি — এডিটোরিয়াল ম্যাগাজিন লেআউট',
    },
    category: 'Editorial Design',
    description: {
      en: 'Replaceable sample template: Multi-column academic magazine layout designed for long-form reading and margin footnotes.',
      bn: 'সম্পাদনাযোগ্য নমুনা টেমপ্লেট: দীর্ঘ প্রবন্ধ ও মার্জিন নোটসহ পাঠযোগ্য একাডেমিক ম্যাগাজিনের পৃষ্ঠাসজ্জা।',
    },
    details: {
      en: 'Structured around a 12-column editorial grid with comfortable 65-character prose measure, hairline section dividers, and dedicated annotation rails.',
      bn: '১২-কলাম এডিটোরিয়াল গ্রিড, আরামদায়ক পাঠের প্রস্থ ও মার্জিন নোটের সমন্বয়ে নির্মিত ম্যাগাজিন লেআউট ধারণা।',
    },
    toolsUsed: ['Adobe InDesign', 'Editorial Grid', 'Print Typography'],
    imageAlt: {
      en: 'Editorial two-column magazine spread layout diagram',
      bn: 'দুই কলামের এডিটোরিয়াল ম্যাগাজিন স্প্রেড লেআউট',
    },
    yearLabel: 'Sample Template',
    isEditablePlaceholder: true,
    motifVariant: 'editorial',
  },
  {
    id: 'gd-social-carousel',
    title: {
      en: 'Rafy Ahamed Khan Blogging — Essay Carousel Kit',
      bn: 'রাফি আহমেদ খান ব্লগিং — সোশ্যাল মিডিয়া প্রবন্ধ ক্যারোসেল',
    },
    category: 'Social Media Design',
    description: {
      en: 'Replaceable sample template: Modular social reading cards translating essay quotes and legal concepts into mobile-readable slides.',
      bn: 'সম্পাদনাযোগ্য নমুনা টেমপ্লেট: প্রবন্ধের মূল উদ্ধৃতি ও আইনি ধারণাগুলো সহজে উপস্থাপনের জন্য সোশ্যাল মিডিয়া ক্যারোসেল টেমপ্লেট।',
    },
    details: {
      en: 'Built for consistent Instagram, Facebook, and LinkedIn visual publishing under Rafy Ahamed Khan Blogging, keeping strong contrast and generous margins.',
      bn: 'ইনস্টাগ্রাম, ফেসবুক ও লিংকডইনে ধারাবাহিক ও পরিচ্ছন্ন ভিজ্যুয়াল প্রকাশনার জন্য নির্মিত মডিউলার ক্যারোসেল কাঠামো।',
    },
    toolsUsed: ['Figma', 'Photoshop', 'Bilingual Templates'],
    imageAlt: {
      en: 'Social media editorial quote card layout preview',
      bn: 'সোশ্যাল মিডিয়া এডিটোরিয়াল কোট কার্ড লেআউট',
    },
    yearLabel: 'Sample Template',
    isEditablePlaceholder: true,
    motifVariant: 'poster',
  },
  {
    id: 'gd-creative-experiment',
    title: {
      en: 'Constitutional Geometry — Visual Essay Experiment',
      bn: 'সাংবিধানিক জ্যামিতি — ভিজ্যুয়াল নিরীক্ষা',
    },
    category: 'Creative Experiments',
    description: {
      en: 'Replaceable sample template: Experimental structural diagram exploring how institutional balance can be expressed visually.',
      bn: 'সম্পাদনাযোগ্য নমুনা টেমপ্লেট: প্রাতিষ্ঠানিক ভারসাম্যকে কীভাবে ভিজ্যুয়াল জ্যামিতির মাধ্যমে প্রকাশ করা যায় তার নিরীক্ষা।',
    },
    details: {
      en: 'A creative experiment combining abstract architectural forms with explanatory Political Science notes to make dense civic topics visually intuitive.',
      bn: 'রাষ্ট্রবিজ্ঞানের জটিল ধারণাগুলোকে সহজভাবে ভিজ্যুয়াল রূপ দেওয়ার জন্য একটি পরীক্ষামূলক ডিজাইন প্রকল্প।',
    },
    toolsUsed: ['Vector Illustration', 'Visual Metaphor', 'Information Design'],
    imageAlt: {
      en: 'Experimental geometric diagram illustrating institutional balance',
      bn: 'প্রাতিষ্ঠানিক ভারসাম্য প্রদর্শনকারী পরীক্ষামূলক জ্যামিতিক ডায়াগ্রাম',
    },
    yearLabel: 'Sample Template',
    isEditablePlaceholder: true,
    motifVariant: 'experiment',
  },
];

/**
 * EDITABLE VIDEO EDITING PORTFOLIO DATA
 * --------------------------------------------------------------------------
 * Add your YouTube video IDs (e.g., `youtubeId: "dQw4w9WgXcQ"`) when ready.
 * Never autoplays with sound; clicking opens an accessible preview modal.
 */
export const videoEditingProjects: VideoProject[] = [
  {
    id: 'vid-essay-doc',
    title: {
      en: 'Architectural Memory of Dhaka — Sample Video Essay Slot',
      bn: 'ঢাকার স্থাপত্য স্মৃতি — নমুনা ভিডিও প্রবন্ধ স্লট',
    },
    videoCategory: 'Featured Videos',
    categoryLabel: { en: 'Featured Videos · Video Essay', bn: 'নির্বাচিত ভিডিও · ভিডিও প্রবন্ধ' },
    description: {
      en: 'Placeholder template for a narrative video essay blending voiceover pacing, archival framing, and subtle color grading.',
      bn: 'ভয়েসওভার পেসিং, আর্কাইভাল ফ্রেমিং ও কালার গ্রেডিং-সমৃদ্ধ ভিডিও প্রবন্ধের জন্য একটি সম্পাদনাযোগ্য প্লেসহোল্ডার টেমপ্লেট।',
    },
    editingBreakdown: {
      en: 'Editing breakdown slot: J-cut dialogue transitions, atmospheric room tone layering, 24fps documentary pacing, and warm-ivory highlight grading.',
      bn: 'এডিটিং ব্রেকডাউন স্লট: জে-কাট ট্রানজিশন, অ্যাম্বিয়েন্ট সাউন্ড লেয়ারিং, ২৪ এফপিএস ডকুমেন্টারি পেসিং ও পরিমিত কালার গ্রেডিং।',
    },
    editingSoftware: ['DaVinci Resolve', 'Premiere Pro', 'Color Grading'],
    thumbnail: '/src/assets/images/video_cinema_frame_1796031118293.jpg',
    thumbnailAlt: {
      en: 'Film editing and color grading workstation showing a documentary scene',
      bn: 'ডকুমেন্টারি দৃশ্যসহ ভিডিও এডিটিং ও কালার গ্রেডিং স্টুডিও',
    },
    duration: '04:30 (Sample)',
    featured: true,
    isEditablePlaceholder: true,
  },
  {
    id: 'vid-explainer-law',
    title: {
      en: 'Constitutional Basics in 3 Minutes — Sample Educational Video',
      bn: '৩ মিনিটে সংবিধানের মূলনীতি — নমুনা শিক্ষামূলক ভিডিও',
    },
    videoCategory: 'Educational Videos',
    categoryLabel: { en: 'Educational Videos', bn: 'শিক্ষামূলক ভিডিও' },
    description: {
      en: 'Placeholder template for clean kinetic typography and structured educational video explainers on Law and Political Science topics.',
      bn: 'আইন ও রাষ্ট্রবিজ্ঞান বিষয়ক পরিচ্ছন্ন কাইনেটিক টাইপোগ্রাফি ও শিক্ষামূলক ভিডিও উপস্থাপনার প্লেসহোল্ডার স্লট।',
    },
    editingBreakdown: {
      en: 'Editing breakdown slot: Chapter markers, clean lower-thirds for legal terminology, visual callouts, and balanced speech compression.',
      bn: 'এডিটিং ব্রেকডাউন স্লট: অধ্যায়ভিত্তিক টাইমলাইন, আইনি পরিভাষার জন্য লোয়ার-থার্ডস এবং পরিচ্ছন্ন অডিও ব্যালান্সিং।',
    },
    editingSoftware: ['After Effects', 'Premiere Pro', 'Sound Design'],
    thumbnail: '/src/assets/images/article_political_architecture_1796031116030.jpg',
    thumbnailAlt: {
      en: 'Architectural landmark backdrop for educational explainer placeholder',
      bn: 'শিক্ষামূলক ভিডিও প্লেসহোল্ডারের স্থাপত্য দৃশ্য',
    },
    duration: '03:15 (Sample)',
    isEditablePlaceholder: true,
  },
  {
    id: 'vid-short-form-cut',
    title: {
      en: 'Book & Cinema Minute — Sample Short-Form Cut',
      bn: 'বই ও চলচ্চিত্রের এক মিনিট — নমুনা শর্ট-ফর্ম ভিডিও',
    },
    videoCategory: 'Short-Form Video',
    categoryLabel: { en: 'Short-Form Video', bn: 'শর্ট-ফর্ম ভিডিও' },
    description: {
      en: 'Placeholder template for crisp 60–90 second vertical edits reviewing books, cinema, and civic ideas.',
      bn: 'বই, চলচ্চিত্র ও নাগরিক ভাবনা নিয়ে ৬০–৯০ সেকেন্ডের ভার্টিক্যাল ভিডিও এডিটের নমুনা স্লট।',
    },
    editingBreakdown: {
      en: 'Editing breakdown slot: Tight hook pacing in the first 3 seconds, synchronized bilingual captions, and rhythm-matched sound cues.',
      bn: 'এডিটিং ব্রেকডাউন স্লট: প্রথম ৩ সেকেন্ডে আকর্ষণীয় সূচনা, দ্বিভাষিক সাবটাইটেল এবং ছন্দময় সাউন্ড কিউ।',
    },
    editingSoftware: ['Premiere Pro', 'CapCut Desktop', 'Subtitling'],
    thumbnailAlt: {
      en: 'Editorial plate for Short-Form Video editing slot',
      bn: 'শর্ট-ফর্ম ভিডিও এডিটিং স্লটের ভিজ্যুয়াল প্লেট',
    },
    duration: '01:15 (Sample)',
    isEditablePlaceholder: true,
  },
  {
    id: 'vid-social-reel',
    title: {
      en: 'Blogging Highlights & Visual Notes — Social Media Video',
      bn: 'ব্লগিং হাইলাইটস ও ভিজ্যুয়াল নোটস — সোশ্যাল মিডিয়া ভিডিও',
    },
    videoCategory: 'Social Media Videos',
    categoryLabel: { en: 'Social Media Videos', bn: 'সোশ্যাল মিডিয়া ভিডিও' },
    description: {
      en: 'Placeholder template for cross-platform video summaries tailored for Facebook, YouTube Shorts, and Instagram.',
      bn: 'ফেসবুক, ইউটিউব শর্টস ও ইনস্টাগ্রামের উপযোগী ভিডিও সারসংক্ষেপের জন্য নমুনা স্লট।',
    },
    editingBreakdown: {
      en: 'Editing breakdown slot: Aspect-ratio safe framing (9:16 and 16:9), crisp typography overlays, and loudness normalization (-14 LUFS).',
      bn: 'এডিটিং ব্রেকডাউন স্লট: ৯:১৬ ও ১৬:৯ ফ্রেমিং সমন্বয়, পরিচ্ছন্ন টেক্সট ওভারলে এবং অডিও লাউডনেস সমন্বয়।',
    },
    editingSoftware: ['Premiere Pro', 'Audition', 'Motion Graphics'],
    thumbnailAlt: {
      en: 'Editorial plate for Social Media Video editing slot',
      bn: 'সোশ্যাল মিডিয়া ভিডিও এডিটিং স্লটের ভিজ্যুয়াল প্লেট',
    },
    duration: '01:45 (Sample)',
    isEditablePlaceholder: true,
  },
];
