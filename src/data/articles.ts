import { Article, ArticleCategory } from '../types';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Political Science',
  'Law',
  'Education',
  'Society',
  'International Relations',
  'Writing',
  'Personal Development',
];

export const ARTICLE_CATEGORY_LABELS: Record<ArticleCategory, { en: string; bn: string }> = {
  'Political Science': { en: 'Political Science', bn: 'রাষ্ট্রবিজ্ঞান' },
  Law: { en: 'Law', bn: 'আইন' },
  Education: { en: 'Education', bn: 'শিক্ষা' },
  Society: { en: 'Society', bn: 'সমাজ' },
  'International Relations': { en: 'International Relations', bn: 'আন্তর্জাতিক সম্পর্ক' },
  Writing: { en: 'Writing', bn: 'লেখালেখি' },
  'Personal Development': { en: 'Personal Development', bn: 'ব্যক্তিগত উন্নয়ন' },
};

/**
 * EDITABLE ARTICLES ARCHIVE
 * --------------------------------------------------------------------------
 * Add new essays to this array following the structure below. Reading time
 * is calculated automatically from the article blocks, and each `'heading'`
 * block populates the Table of Contents.
 */
export const articlesData: Article[] = [
  {
    slug: 'parliament-and-civic-discourse-bangladesh',
    title: {
      en: 'Institutions, Civic Memory, and Political Discourse in Bangladesh',
      bn: 'বাংলাদেশে রাজনৈতিক প্রতিষ্ঠান, নাগরিক স্মৃতি ও জনপরিসরের আলোচনা',
    },
    excerpt: {
      en: 'An editorial reflection on how parliamentary institutions, constitutional norms, and thoughtful citizen engagement shape democratic resilience.',
      bn: 'সংসদীয় প্রতিষ্ঠান, সাংবিধানিক মূল্যবোধ এবং সচেতন নাগরিক সম্পৃক্ততা কীভাবে গণতান্ত্রিক স্থিতিস্থাপকতা গড়ে তোলে—তা নিয়ে একটি এডিটোরিয়াল বিশ্লেষণ।',
    },
    category: 'Political Science',
    publishedDate: '2026-03-14',
    updatedDate: '2026-03-20',
    featured: true,
    isSampleTemplate: true,
    coverImage: '/src/assets/images/article_political_architecture_1796031116030.jpg',
    coverAlt: {
      en: 'Architectural view of the National Parliament building in Dhaka reflected on water at sunset',
      bn: 'সন্ধ্যার আলোয় ঢাকার জাতীয় সংসদ ভবনের স্থাপত্য ও জলের প্রতিচ্ছবি',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['constitutional-literacy-and-civic-space', 'bay-of-bengal-diplomacy-note'],
    blocks: [
      {
        type: 'heading',
        id: 'institutions-beyond-headlines',
        text: {
          en: '1. Institutions Beyond Daily Headlines',
          bn: '১. দৈনন্দিন শিরোনামের ঊর্ধ্বে প্রাতিষ্ঠানিক কাঠামো',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Political commentary often focuses on immediate personalities and electoral cycles. Yet in Political Science, the durability of a republic rests primarily on the quiet predictability of its institutions—legislative committees, independent oversight bodies, and rules of procedure that outlast individual officeholders.',
          bn: 'রাজনৈতিক আলোচনায় প্রায়ই তাৎক্ষণিক ব্যক্তিত্ব ও নির্বাচনী চক্র প্রধান হয়ে ওঠে। কিন্তু রাষ্ট্রবিজ্ঞানের দৃষ্টিতে একটি প্রজাতন্ত্রের স্থায়িত্ব নির্ভর করে তার প্রতিষ্ঠানের ধারাবাহিকতা ও নিয়মতান্ত্রিক স্বচ্ছতার ওপর—যেমন সংসদীয় কমিটি, স্বাধীন তদারকি সংস্থা এবং সুস্পষ্ট কার্যপ্রণালী।',
        },
      },
      {
        type: 'quote',
        text: {
          en: 'A mature civic sphere distinguishes between disagreement over policy and respect for the constitutional rules that make peaceful disagreement possible.',
          bn: 'একটি পরিপক্ব নাগরিক পরিসর নীতিগত মতপার্থক্য এবং শান্তিপূর্ণ মতপ্রকাশ নিশ্চিতকারী সাংবিধানিক নিয়মের প্রতি শ্রদ্ধাবোধকে স্পষ্টভাবে আলাদা করতে জানে।',
        },
      },
      {
        type: 'heading',
        id: 'role-of-citizen-literacy',
        text: {
          en: '2. Why Civic and Historical Literacy Matter',
          bn: '২. নাগরিক ও ঐতিহাসিক সচেতনতার গুরুত্ব',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'In Bangladesh, generations of students, writers, and civic organizers have treated public debate as an ethical responsibility. Rebuilding a culture of evidence-based reading—in both Bengali and English—helps bridge the gap between academic theory and everyday public life.',
          bn: 'বাংলাদেশে প্রজন্মের পর প্রজন্ম ধরে শিক্ষার্থী, লেখক ও নাগরিক চিন্তকেরা জনপরিসরের আলোচনাকে একটি নৈতিক দায়িত্ব হিসেবে দেখেছেন। বাংলা ও ইংরেজি—উভয় ভাষায় তথ্যনির্ভর পাঠাভ্যাস গড়ে তোলা একাডেমিক তত্ত্ব এবং সাধারণ নাগরিক জীবনের মধ্যকার দূরত্ব কমাতে সহায়তা করে।',
        },
      },
      {
        type: 'heading',
        id: 'editorial-roadmap',
        text: {
          en: '3. Key Questions for Ongoing Inquiry',
          bn: '৩. চলমান অনুসন্ধানের প্রধান প্রশ্নসমূহ',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: 'How can local government bodies become more fiscally autonomous and accountable to residents?',
            bn: 'স্থানীয় সরকার প্রতিষ্ঠানগুলো কীভাবে আরও আর্থিকভাবে স্বয়ংসম্পূর্ণ এবং নাগরিকদের কাছে জবাবদিহিমূলক হতে পারে?',
          },
          {
            en: 'What institutional reforms encourage constructive parliamentary committee scrutiny?',
            bn: 'কোন ধরনের প্রাতিষ্ঠানিক সংস্কার সংসদীয় স্থায়ী কমিটির কার্যকর তদারকিকে উৎসাহিত করে?',
          },
          {
            en: 'How does bilingual public scholarship widen access to policy literacy?',
            bn: 'দ্বিভাষিক জ্ঞানচর্চা কীভাবে নীতিনির্ধারণী সচেতনতা সবার কাছে পৌঁছে দিতে পারে?',
          },
        ],
      },
    ],
  },
  {
    slug: 'constitutional-literacy-and-civic-space',
    title: {
      en: 'Constitutional Literacy: Reading Fundamental Rights as Everyday Civic Principles',
      bn: 'সাংবিধানিক সচেতনতা: দৈনন্দিন নাগরিক জীবনে মৌলিক অধিকারের পাঠ',
    },
    excerpt: {
      en: 'An educational overview of why understanding constitutional principles and legal concepts belongs outside law classrooms as well as inside them.',
      bn: 'কেন সংবিধানের মূলনীতি ও আইনি ধারণাগুলো কেবল আইনের শ্রেণিকক্ষে সীমাবদ্ধ না থেকে প্রতিটি সচেতন নাগরিকের জানা প্রয়োজন—তার একটি শিক্ষামূলক আলোচনা।',
    },
    category: 'Law',
    publishedDate: '2026-03-08',
    updatedDate: '2026-03-10',
    featured: true,
    isSampleTemplate: true,
    coverAlt: {
      en: 'Typographic editorial cover for Constitutional Literacy essay',
      bn: 'সাংবিধানিক সচেতনতা প্রবন্ধের টাইপোগ্রাফিক প্রচ্ছদ',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['parliament-and-civic-discourse-bangladesh', 'writing-bilingual-essays-with-clarity'],
    blocks: [
      {
        type: 'heading',
        id: 'law-as-shared-language',
        text: {
          en: '1. Law as a Shared Civic Language',
          bn: '১. যৌথ নাগরিক ভাষা হিসেবে আইন',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Constitutional literacy does not require memorizing statutory sections. Rather, it begins with grasping why a constitution establishes both powers and limits: empowering public administration to serve citizens while setting clear boundaries to protect fundamental dignity.',
          bn: 'সাংবিধানিক সচেতনতা মানে কেবল আইনের ধারা মুখস্থ করা নয়। বরং এর শুরু হয় এটি বোঝার মাধ্যমে যে সংবিধান একই সাথে রাষ্ট্রকে জনসেবার ক্ষমতা দেয় এবং ব্যক্তির মৌলিক মর্যাদা রক্ষায় ক্ষমতার সুস্পষ্ট সীমারেখা টেনে দেয়।',
        },
      },
      {
        type: 'heading',
        id: 'core-principles',
        text: {
          en: '2. Three Foundational Concepts Worth Mastering',
          bn: '২. মৌলিক তিনটি আইনি ধারণা',
        },
      },
      {
        type: 'list',
        items: [
          {
            en: 'Rule of Law: Decisions must rest on published, predictable legal standards rather than arbitrary discretion.',
            bn: 'আইনের শাসন: সিদ্ধান্তগুলো স্বেচ্ছাচারিতার পরিবর্তে পূর্বনির্ধারিত ও প্রকাশিত আইনি মানদণ্ডের ওপর ভিত্তি করে হতে হবে।',
          },
          {
            en: 'Natural Justice: Fair hearing and impartiality remain the bedrock of administrative and judicial legitimacy.',
            bn: 'প্রাকৃতিক ন্যায়বিচার: ন্যায্য শুনানির সুযোগ ও নিরপেক্ষতা যেকোনো প্রশাসনিক ও বিচারিক বৈধতার ভিত্তি।',
          },
          {
            en: 'Constitutional Remedies: Rights carry practical meaning only when accessible procedural remedies exist.',
            bn: 'সাংবিধানিক প্রতিকার: অধিকার তখনই অর্থবহ হয়, যখন নাগরিকের জন্য সহজলভ্য ও কার্যকর আইনি প্রতিকারের পথ খোলা থাকে।',
          },
        ],
      },
      {
        type: 'paragraph',
        text: {
          en: 'Note: Content on this website is for educational and informational purposes only and is not a substitute for professional legal advice.',
          bn: 'বিশেষ দ্রষ্টব্য: এই ওয়েবসাইটের বিষয়বস্তু কেবল শিক্ষামূলক ও তথ্যগত উদ্দেশ্যে প্রকাশিত; এটি কোনো পেশাদার আইনি পরামর্শের বিকল্প নয়।',
        },
      },
    ],
  },
  {
    slug: 'bay-of-bengal-diplomacy-note',
    title: {
      en: 'Bay of Bengal Connectivity and Regional Balance in a Multipolar Era',
      bn: 'বহুমেরু বিশ্বে বঙ্গোপসাগরীয় সংযোগ ও আঞ্চলিক কূটনৈতিক ভারসাম্য',
    },
    excerpt: {
      en: 'Exploring maritime trade corridors, climate diplomacy, and strategic autonomy from a South Asian perspective.',
      bn: 'দক্ষিণ এশীয় প্রেক্ষাপটে সামুদ্রিক বাণিজ্য পথ, জলবায়ু কূটনীতি ও কৌশলগত স্বকীয়তা নিয়ে একটি প্রারম্ভিক পর্যালোচনা।',
    },
    category: 'International Relations',
    publishedDate: '2026-02-22',
    updatedDate: '2026-02-25',
    isSampleTemplate: true,
    coverAlt: {
      en: 'Editorial map and maritime horizon motif for International Relations essay',
      bn: 'আন্তর্জাতিক সম্পর্ক প্রবন্ধের এডিটোরিয়াল ভিজ্যুয়াল',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['parliament-and-civic-discourse-bangladesh'],
    blocks: [
      {
        type: 'heading',
        id: 'maritime-geography',
        text: {
          en: '1. Geography as Diplomatic Opportunity',
          bn: '১. কূটনৈতিক সম্ভাবনা হিসেবে ভৌগোলিক অবস্থান',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Situated along the northern arc of the Bay of Bengal, Bangladesh occupies a vital maritime hinge between South and Southeast Asia. Thoughtful infrastructure diplomacy and blue-economy governance determine how geography translates into broad-based prosperity.',
          bn: 'বঙ্গোপসাগরের উত্তর প্রান্তে অবস্থিত বাংলাদেশ দক্ষিণ ও দক্ষিণ-পূর্ব এশিয়ার মধ্যে একটি গুরুত্বপূর্ণ সামুদ্রিক সংযোগস্থল। সুপরিকল্পিত অবকাঠামো কূটনীতি এবং ব্লু-ইকোনমি ব্যবস্থাপনা নির্ধারণ করে এই ভৌগোলিক অবস্থান কীভাবে সামগ্রিক সমৃদ্ধিতে রূপ নেবে।',
        },
      },
    ],
  },
  {
    slug: 'writing-bilingual-essays-with-clarity',
    title: {
      en: 'On Writing Across Bengali and English Without Losing Voice',
      bn: 'বাংলা ও ইংরেজি—দুই ভাষায় নিজস্ব স্বর বজায় রেখে লেখার অনুশীলন',
    },
    excerpt: {
      en: 'Notes from Rafy Ahamed Khan Blogging on rhythm, structural precision, and respecting the distinct cadence of Bengali and English prose.',
      bn: 'রাফি আহমেদ খান ব্লগিং-এর অভিজ্ঞতায় বাংলা ও ইংরেজি গদ্যের নিজস্ব ছন্দ, কাঠামোগত স্পষ্টতা ও ভাবানুবাদের সূক্ষ্মতা নিয়ে কিছু কথা।',
    },
    category: 'Writing',
    publishedDate: '2026-02-11',
    updatedDate: '2026-02-12',
    isSampleTemplate: true,
    coverImage: '/src/assets/images/design_brand_identity_1796031117602.jpg',
    coverAlt: {
      en: 'Notebook and fountain pen on linen paper representing bilingual essay writing',
      bn: 'দ্বিভাষিক প্রবন্ধ লেখার প্রতীক হিসেবে নোটবুক ও কলম',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['constitutional-literacy-and-civic-space'],
    blocks: [
      {
        type: 'heading',
        id: 'beyond-literal-translation',
        text: {
          en: '1. Why Direct Translation Fails Good Prose',
          bn: '১. আক্ষরিক অনুবাদ কেন ভালো গদ্য তৈরি করে না',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Every language carries its own intellectual architecture. Rather than mechanically translating sentence by sentence, writing authentically in Bengali and English means reconstructing the core argument inside each language’s natural idiom.',
          bn: 'প্রতিটি ভাষারই নিজস্ব চিন্তা-কাঠামো রয়েছে। যান্ত্রিকভাবে বাক্যের পর বাক্য অনুবাদ না করে, বাংলা ও ইংরেজিতে স্বতন্ত্রভাবে মূল যুক্তিটিকে প্রতিটি ভাষার নিজস্ব স্বাভাবিক ভঙ্গিতে পুনর্গঠন করাই সার্থক দ্বিভাষিক লেখার চাবিকাঠি।',
        },
      },
    ],
  },
  {
    slug: 'visual-literacy-in-civic-culture',
    title: {
      en: 'Visual Literacy, Public Memory, and Editorial Design in South Asia',
      bn: 'দক্ষিণ এশিয়ায় ভিজ্যুয়াল সাক্ষরতা, জনস্মৃতি ও এডিটোরিয়াল ডিজাইন',
    },
    excerpt: {
      en: 'How typography, poster art, and disciplined layout shape the way ideas are remembered across print and digital culture.',
      bn: 'মুদ্রণ ও ডিজিটাল সংস্কৃতিতে টাইপোগ্রাফি, পোস্টার শিল্প ও পরিমিত লেআউট কীভাবে মানুষের চিন্তাকে ধারণ করে।',
    },
    category: 'Society',
    publishedDate: '2026-01-29',
    updatedDate: '2026-01-30',
    isSampleTemplate: true,
    coverAlt: {
      en: 'Minimalist typographic composition for Society essay',
      bn: 'সমাজ বিষয়ক প্রবন্ধের টাইপোগ্রাফিক ভিজ্যুয়াল',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['writing-bilingual-essays-with-clarity'],
    blocks: [
      {
        type: 'heading',
        id: 'quiet-typographic-craft',
        text: {
          en: '1. Typography as Cultural Stewardship',
          bn: '১. সাংস্কৃতিক দায়বদ্ধতা হিসেবে টাইপোগ্রাফি',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'From Dhaka’s classic book-cover traditions to modern web publishing, thoughtful typography honors the reader. Good design disappears into clarity, letting complex historical and cultural arguments breathe.',
          bn: 'ঢাকার ঐতিহ্যবাহী বইয়ের প্রচ্ছদ থেকে শুরু করে আধুনিক ওয়েব প্রকাশনা—সুচিন্তিত টাইপোগ্রাফি সর্বদা পাঠককে সম্মান জানায়। পরিমিত ডিজাইন জটিল ঐতিহাসিক ও সাংবিধানিক বক্তব্যকে সহজবোধ্য করে তোলে।',
        },
      },
    ],
  },
  {
    slug: 'deep-reading-discipline-for-learners',
    title: {
      en: 'Building a Deep-Reading Routine in an Age of Short Feeds',
      bn: 'তথ্যের দ্রুত প্রবাহের যুগে গভীর পাঠাভ্যাস গড়ে তোলার কৌশল',
    },
    excerpt: {
      en: 'Practical notes on slow reading, structured margin annotations, and balancing creative production with intellectual study.',
      bn: 'ধীর পাঠ, সুশৃঙ্খল নোট গ্রহণ এবং সৃজনশীল কাজের পাশাপাশি নিয়মিত অধ্যয়নের ভারসাম্য বজায় রাখার বাস্তবসম্মত পদ্ধতি।',
    },
    category: 'Personal Development',
    publishedDate: '2026-01-15',
    updatedDate: '2026-01-16',
    isSampleTemplate: true,
    coverAlt: {
      en: 'Study desk reflection for Personal Development essay',
      bn: 'ব্যক্তিগত উন্নয়ন প্রবন্ধের ভিজ্যুয়াল',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['study-methods-for-social-sciences'],
    blocks: [
      {
        type: 'heading',
        id: 'margin-notes-method',
        text: {
          en: '1. Active Marginalia and Synthesis',
          bn: '১. সক্রিয় নোট গ্রহণ ও ভাবনার সমন্বয়',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Reading passively rarely turns information into judgment. Pausing after each chapter to summarize the author’s thesis in three concise sentences trains analytical precision in both study and writing.',
          bn: 'নিষ্ক্রিয়ভাবে পড়ে যাওয়া তথ্যকে বিচারবুদ্ধিতে রূপান্তর করে না। প্রতিটি অধ্যায়ের পর লেখকের মূল বক্তব্যকে নিজ ভাষায় তিনটি সংক্ষিপ্ত বাক্যে লিখে রাখা অধ্যয়ন ও লেখালেখি—উভয় ক্ষেত্রেই বিশ্লেষণী দক্ষতা বাড়ায়।',
        },
      },
    ],
  },
  {
    slug: 'study-methods-for-social-sciences',
    title: {
      en: 'Navigating Interdisciplinary Study: Combining Law, Politics, and Creative Media',
      bn: 'আন্তঃবিভাগীয় অধ্যয়ন: আইন, রাষ্ট্রবিজ্ঞান ও সৃজনশীল মাধ্যমের সমন্বয়',
    },
    excerpt: {
      en: 'Reflections on how visual communication skills complement analytical research in social sciences and legal studies.',
      bn: 'সমাজবিজ্ঞান ও আইন অধ্যয়নের পাশাপাশি ভিজ্যুয়াল যোগাযোগ ও ডিজিটাল দক্ষতা কীভাবে চিন্তাকে সমৃদ্ধ করে।',
    },
    category: 'Education',
    publishedDate: '2026-01-04',
    updatedDate: '2026-01-05',
    isSampleTemplate: true,
    coverAlt: {
      en: 'Editorial composition for Education essay',
      bn: 'শিক্ষা বিষয়ক প্রবন্ধের ভিজ্যুয়াল',
    },
    primaryLanguage: 'bilingual',
    relatedSlugs: ['deep-reading-discipline-for-learners'],
    blocks: [
      {
        type: 'heading',
        id: 'interdisciplinary-bridge',
        text: {
          en: '1. Why Analytical Thinkers Benefit from Visual Craft',
          bn: '১. বিশ্লেষণী চিন্তাবিদদের জন্য ভিজ্যুয়াল দক্ষতার উপযোগিতা',
        },
      },
      {
        type: 'paragraph',
        text: {
          en: 'Complex ideas in public policy and law often stay locked inside dense prose. Learning graphic layout, clear data visualization, and concise video editing allows researchers and writers to communicate ideas responsibly to wider audiences.',
          bn: 'জননীতি ও আইনের জটিল ধারণাগুলো প্রায়ই কঠিন ভাষার আড়ালে থেকে যায়। গ্রাফিক লেআউট, তথ্যচিত্র ও সুশৃঙ্খল ভিডিও এডিটিং জানা থাকলে একজন লেখক ও গবেষক তার বক্তব্য আরও দায়িত্বশীলভাবে বৃহত্তর পাঠকের কাছে পৌঁছে দিতে পারেন।',
        },
      },
    ],
  },
];
