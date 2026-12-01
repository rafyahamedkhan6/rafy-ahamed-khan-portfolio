import { BookReview, MovieReview } from '../types';

/**
 * EDITABLE BOOK REVIEWS DATA
 * --------------------------------------------------------------------------
 * `rating` is kept `null` by default so no personal ratings are fabricated.
 * Add a number (e.g., 4.5) only when you assign your own rating.
 */
export const bookReviewsData: BookReview[] = [
  {
    id: 'book-constitutional-thought',
    title: {
      en: 'Sample Book Title: Constitutionalism & Modern Governance',
      bn: 'নমুনা বইয়ের নাম: সাংবিধানিকতা ও আধুনিক শাসনব্যবস্থা',
    },
    reviewTitle: {
      en: 'Editable Review Slot: Institutions, Rights & Civic Memory',
      bn: 'সম্পাদনাযোগ্য রিভিউ শিরোনাম: প্রতিষ্ঠান, অধিকার ও নাগরিক স্মৃতি',
    },
    bookAuthor: '[Editable: Author Name]',
    genre: { en: 'Political Philosophy / Law', bn: 'রাষ্ট্রদর্শন / আইন' },
    reviewDate: '2026-03-01',
    rating: null,
    summary: {
      en: 'An editable review template ready for your personal reading notes on Political Science, constitutional history, or law.',
      bn: 'রাষ্ট্রবিজ্ঞান, সাংবিধানিক ইতিহাস অথবা আইন বিষয়ক বই নিয়ে আপনার নিজস্ব পাঠ-প্রতিক্রিয়া যুক্ত করার জন্য সম্পাদনাযোগ্য টেমপ্লেট।',
    },
    fullReview: {
      en: 'Use this space to record your structured critical evaluation: what central question the author poses, how persuasively the historical or legal evidence is arranged, and why the book matters to readers in Bangladesh today. No personal rating or opinion is pre-filled until you write your own.',
      bn: 'এই অংশে আপনার সুশৃঙ্খল সমালোচনামূলক মূল্যায়ন লিখুন: লেখক মূলত কোন প্রশ্নটি তুলেছেন, ঐতিহাসিক বা আইনি প্রমাণগুলো কতটা যুক্তিযুক্তভাবে উপস্থাপিত হয়েছে এবং আজকের বাংলাদেশের পাঠকের কাছে বইটির প্রাসঙ্গিকতা কী। আপনার নিজস্ব মতামত যুক্ত না করা পর্যন্ত এখানে কোনো কৃত্রিম রেটিং দেওয়া হয়নি।',
    },
    keyTakeaways: [
      {
        en: '[Takeaway 1: Replace with a core insight from the book]',
        bn: '[মূল শিক্ষা ১: বই থেকে পাওয়া একটি প্রধান ধারণা এখানে যুক্ত করুন]',
      },
      {
        en: '[Takeaway 2: Replace with a memorable argument or historical lesson]',
        bn: '[মূল শিক্ষা ২: উল্লেখযোগ্য যুক্তি বা ঐতিহাসিক পাঠ এখানে যুক্ত করুন]',
      },
    ],
    relatedBookIds: ['book-bengali-literature'],
    coverAccent: 'navy',
    isEditablePlaceholder: true,
  },
  {
    id: 'book-bengali-literature',
    title: {
      en: 'Sample Book Title: Classic & Contemporary Bengali Fiction',
      bn: 'নমুনা বইয়ের নাম: ধ্রুপদী ও সমকালীন বাংলা কথাসাহিত্য',
    },
    reviewTitle: {
      en: 'Editable Review Slot: Prose Rhythm and Human Portraits',
      bn: 'সম্পাদনাযোগ্য রিভিউ শিরোনাম: গদ্যের ছন্দ ও মানবিক চরিত্রায়ণ',
    },
    bookAuthor: '[Editable: Author Name]',
    genre: { en: 'Literature & Fiction', bn: 'সাহিত্য ও কথাসাহিত্য' },
    reviewDate: '2026-02-18',
    rating: null,
    summary: {
      en: 'A bilingual literature review template examining prose style, character psychology, social context, and thematic resonance.',
      bn: 'গদ্যশৈলী, চরিত্রের মনস্তত্ত্ব, সামাজিক পটভূমি ও বিষয়বস্তুর গভীরতা বিশ্লেষণের জন্য একটি দ্বিভাষিক সাহিত্য পর্যালোচনা টেমপ্লেট।',
    },
    fullReview: {
      en: 'Literature shapes civic empathy as deeply as political theory. Replace this placeholder paragraph with your reflections on narrative structure, language texture, and enduring questions raised by the novel or essay collection.',
      bn: 'সাহিত্য মানুষের নাগরিক সহমর্মিতাকে রাষ্ট্রতত্ত্বের মতোই গভীরভাবে প্রভাবিত করে। উপন্যাস বা প্রবন্ধ সংকলনের ভাষাশৈলী ও বিষয়বস্তু নিয়ে আপনার নিজস্ব পাঠ-অনুভূতি এখানে যুক্ত করুন।',
    },
    keyTakeaways: [
      {
        en: '[Narrative craft observation]',
        bn: '[আখ্যান নির্মাণ ও গদ্যশৈলী পর্যবেক্ষণ]',
      },
      {
        en: '[Cultural or historical context reflection]',
        bn: '[সাংস্কৃতিক ও ঐতিহাসিক পটভূমি বিশ্লেষণ]',
      },
    ],
    relatedBookIds: ['book-constitutional-thought'],
    coverAccent: 'black',
    isEditablePlaceholder: true,
  },
];

/**
 * EDITABLE MOVIE REVIEWS DATA
 * --------------------------------------------------------------------------
 * Includes spoiler warning toggle, related reviews links, and optional rating.
 */
export const movieReviewsData: MovieReview[] = [
  {
    id: 'movie-cinema-ethics',
    title: {
      en: 'Sample Film Title: Political Drama & Legal Cinema',
      bn: 'নমুনা চলচ্চিত্রের নাম: রাজনৈতিক ও আদালত-কেন্দ্রিক চলচ্চিত্র',
    },
    reviewTitle: {
      en: 'Editable Review Slot: Screenplay Tension and Institutional Realism',
      bn: 'সম্পাদনাযোগ্য রিভিউ শিরোনাম: চিত্রনাট্যের টানাপোড়েন ও প্রাতিষ্ঠানিক বাস্তবতা',
    },
    releaseYear: 'Year',
    director: '[Editable: Director Name]',
    genre: { en: 'Drama / Courtroom / Historical', bn: 'নাট্য / কোর্টরুম / ঐতিহাসিক' },
    reviewDate: '2026-03-05',
    rating: null,
    hasSpoilers: true,
    spoilerNote: {
      en: 'This section is hidden behind a spoiler toggle so readers can inspect theme analysis before revealing ending notes.',
      bn: 'পাঠকের সুবিধার্থে মূল সমাপ্তি-সংক্রান্ত আলোচনা স্পয়লার টগলের আড়ালে রাখা হয়েছে।',
    },
    summary: {
      en: 'An editable cinema review slot designed to evaluate cinematography, editing rhythm, screenplay realism, and moral tension.',
      bn: 'সিনেমাটোগ্রাফি, এডিটিংয়ের ছন্দ, চিত্রনাট্যের বাস্তবতা ও নৈতিক দ্বন্দ্ব বিশ্লেষণের জন্য একটি সম্পাদনাযোগ্য চলচ্চিত্র পর্যালোচনা টেমপ্লেট।',
    },
    fullReview: {
      en: 'From pacing and sound design to institutional realism, write your personal film criticism here. You can also connect the film’s editing choices to your own video editing perspectives.',
      bn: 'পেসিং, সাউন্ড ডিজাইন ও চিত্রনাট্যের বাস্তবতা থেকে শুরু করে নির্মাণের সূক্ষ্ম দিকগুলো এখানে বিশ্লেষণ করুন। পাশাপাশি আপনার ভিডিও এডিটিং দৃষ্টিভঙ্গিও এখানে যুক্ত করতে পারেন।',
    },
    relatedReviewIds: ['movie-south-asian-arthouse'],
    isEditablePlaceholder: true,
  },
  {
    id: 'movie-south-asian-arthouse',
    title: {
      en: 'Sample Film Title: South Asian Independent Cinema',
      bn: 'নমুনা চলচ্চিত্রের নাম: দক্ষিণ এশীয় স্বাধীন চলচ্চিত্র',
    },
    reviewTitle: {
      en: 'Editable Review Slot: Atmosphere, Silence, and Character Study',
      bn: 'সম্পাদনাযোগ্য রিভিউ শিরোনাম: আবহ, নীরবতা ও চরিত্রের গভীরতা',
    },
    releaseYear: 'Year',
    director: '[Editable: Director Name]',
    genre: { en: 'Independent / Social Realism', bn: 'স্বাধীন চলচ্চিত্র / সামাজিক বাস্তবতা' },
    reviewDate: '2026-02-10',
    rating: null,
    hasSpoilers: false,
    spoilerNote: {
      en: 'No major plot spoilers included.',
      bn: 'এই আলোচনায় কোনো প্রধান প্লট স্পয়লার নেই।',
    },
    summary: {
      en: 'A template for exploring independent cinema from Bangladesh and across the world—focusing on atmosphere, dialogue restraint, and human portrait.',
      bn: 'বাংলাদেশসহ বিশ্বজুড়ে স্বাধীন চলচ্চিত্রের আবহ, সংলাপের পরিমিতিবোধ ও মানবিক চিত্রায়ণ বিশ্লেষণের একটি টেমপ্লেট।',
    },
    fullReview: {
      en: 'Replace this template text with your original movie review. Leave rating empty if you prefer non-numeric qualitative criticism, or enter a personal score out of 5.',
      bn: 'এই টেমপ্লেট লেখাটি সরিয়ে আপনার মৌলিক চলচ্চিত্র পর্যালোচনা যুক্ত করুন। সংখ্যাসূচক রেটিং না চাইলে এটি খালি রাখতে পারেন।',
    },
    relatedReviewIds: ['movie-cinema-ethics'],
    isEditablePlaceholder: true,
  },
];
