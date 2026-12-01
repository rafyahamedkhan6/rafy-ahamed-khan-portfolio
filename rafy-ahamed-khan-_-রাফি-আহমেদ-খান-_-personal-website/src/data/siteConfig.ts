import { BilingualText } from '../types';

/**
 * CENTRAL SITE & PERSONAL BRAND CONFIGURATION
 * --------------------------------------------------------------------------
 * Edit this file to update your canonical domain, personal bio, education
 * placeholders, hero headline, and profile photo.
 *
 * HOW TO UPDATE YOUR DOMAIN LATER:
 * Change `canonicalBaseUrl` below (and update `public/sitemap.xml` and
 * `public/robots.txt`) from `https://rafyahamedkhan.pages.dev` to your
 * custom domain.
 *
 * HOW TO REPLACE THE PROFILE PHOTO:
 * 1. Save your portrait inside `/public/images/rafy-portrait.jpg`.
 * 2. Set `profileImage` below to `"/images/rafy-portrait.jpg"`.
 * 3. Update `profileImageAlt` with an accurate description.
 */
export const siteConfig = {
  englishName: 'Rafy Ahamed Khan',
  bengaliName: 'রাফি আহমেদ খান',
  brandTitle: 'Rafy Ahamed Khan',
  websiteIdentity: 'Rafy Ahamed Khan | Personal Website & Creative Portfolio',
  contentBrandName: 'Rafy Ahamed Khan Blogging',
  country: {
    en: 'Bangladesh',
    bn: 'বাংলাদেশ',
  },
  canonicalBaseUrl: 'https://rafyahamedkhan.pages.dev',
  profileImage: '/src/assets/images/portrait_rafy_editorial_1796031117320.jpg',
  profileImageIsPlaceholder: true,
  profileImageAlt: {
    en: 'Editorial portrait placeholder representing Rafy Ahamed Khan in a quiet study with books',
    bn: 'বই ও অধ্যয়ন কক্ষের পরিবেশে রাফি আহমেদ খানের এডিটোরিয়াল প্রতিকৃতি প্লেসহোল্ডার',
  },
  heroHeadline: {
    en: 'Writer, Creative Designer & Content Creator',
    bn: 'লেখক, ক্রিয়েটিভ ডিজাইনার ও কনটেন্ট নির্মাতা',
  } satisfies BilingualText,
  heroWelcome: {
    en: 'Welcome to a space exploring Bangladesh politics, Political Science, Law, literature, and visual creativity.',
    bn: 'বাংলাদেশের রাজনীতি, রাষ্ট্রবিজ্ঞান, আইন, সাহিত্য ও সৃজনশীলতার জগতে স্বাগতম।',
  } satisfies BilingualText,
  heroIntro: {
    en: 'Exploring ideas, sharing knowledge, and creating meaningful digital content through writing, Political Science, law, graphic design, and video editing.',
    bn: 'লেখালেখি, রাষ্ট্রবিজ্ঞান, আইন, গ্রাফিক ডিজাইন ও ভিডিও এডিটিংয়ের মাধ্যমে ভাবনা অনুসন্ধান, জ্ঞান বিনিময় এবং অর্থবহ ডিজিটাল কনটেন্ট নির্মাণে আগ্রহী।',
  } satisfies BilingualText,
  about: {
    subtitle: {
      en: 'Writer, Creative Designer & Content Creator from Bangladesh',
      bn: 'বাংলাদেশের লেখক, ক্রিয়েটিভ ডিজাইনার ও কনটেন্ট নির্মাতা',
    },
    introduction: {
      en: 'Rafy Ahamed Khan (রাফি আহমেদ খান) is a writer, creative designer, and content creator from Bangladesh developing an independent editorial presence through "Rafy Ahamed Khan Blogging". This website brings together structured essays on Political Science and Law, book and movie reviews, graphic design, and video editing.',
      bn: 'রাফি আহমেদ খান (Rafy Ahamed Khan) বাংলাদেশের একজন লেখক, ক্রিয়েটিভ ডিজাইনার ও কনটেন্ট নির্মাতা, যিনি "রাফি আহমেদ খান ব্লগিং" (Rafy Ahamed Khan Blogging)-এর মাধ্যমে একটি স্বাধীন এডিটোরিয়াল প্ল্যাটফর্ম গড়ে তুলছেন। এখানে রাষ্ট্রবিজ্ঞান ও আইন বিষয়ক প্রবন্ধ, বই ও চলচ্চিত্র পর্যালোচনা, গ্রাফিক ডিজাইন ও ভিডিও এডিটিং কাজ একত্রে উপস্থাপিত হয়েছে।',
    },
    educationPlaceholder: [
      {
        institution: {
          en: '[Editable Placeholder: Add Your University or College Name]',
          bn: '[সম্পাদনাযোগ্য প্লেসহোল্ডার: আপনার বিশ্ববিদ্যালয় বা কলেজের নাম যুক্ত করুন]',
        },
        focus: {
          en: '[Editable Placeholder: Academic Program — e.g., Political Science / Law]',
          bn: '[সম্পাদনাযোগ্য প্লেসহোল্ডার: শিক্ষাক্রম — যেমন রাষ্ট্রবিজ্ঞান বা আইন]',
        },
        period: {
          en: '[Year – Present / Completed]',
          bn: '[সাল – বর্তমান / সমাপ্ত]',
        },
      },
      {
        institution: {
          en: '[Editable Placeholder: Secondary / Higher Secondary Institution]',
          bn: '[সম্পাদনাযোগ্য প্লেসহোল্ডার: মাধ্যমিক / উচ্চ মাধ্যমিক শিক্ষাপ্রতিষ্ঠান]',
        },
        focus: {
          en: '[Editable Placeholder: Academic Track & Focus Areas]',
          bn: '[সম্পাদনাযোগ্য প্লেসহোল্ডার: শিক্ষার শাখা ও উল্লেখযোগ্য বিষয়]',
        },
        period: {
          en: '[Year – Year]',
          bn: '[সাল – সাল]',
        },
      },
    ],
    areasOfInterest: [
      { en: 'Political Science, State & Governance', bn: 'রাষ্ট্রবিজ্ঞান, রাষ্ট্র ও শাসনব্যবস্থা' },
      { en: 'Law, Constitutional Principles & Legal Awareness', bn: 'আইন, সাংবিধানিক নীতি ও আইনগত সচেতনতা' },
      { en: 'Bilingual Writing & Editorial Blogging', bn: 'দ্বিভাষিক লেখালেখি ও এডিটোরিয়াল ব্লগিং' },
      { en: 'Book & Movie Criticism', bn: 'বই ও চলচ্চিত্র পর্যালোচনা' },
      { en: 'Graphic Design, Typography & Brand Identity', bn: 'গ্রাফিক ডিজাইন, টাইপোগ্রাফি ও ব্র্যান্ড আইডেন্টিটি' },
      { en: 'Video Editing & Visual Storytelling', bn: 'ভিডিও এডিটিং ও ভিজ্যুয়াল স্টোরিটেলিং' },
    ],
    creativeSkills: [
      {
        title: { en: 'Writing & Editorial', bn: 'লেখালেখি ও সম্পাদনা' },
        detail: {
          en: 'Long-form essays, bilingual prose (Bengali & English), research synthesis, and critical reviews.',
          bn: 'দীর্ঘ প্রবন্ধ, বাংলা ও ইংরেজি দ্বিভাষিক গদ্য, গবেষণামূলক সারসংক্ষেপ ও সমালোচনামূলক পর্যালোচনা।',
        },
      },
      {
        title: { en: 'Graphic Design', bn: 'গ্রাফিক ডিজাইন' },
        detail: {
          en: 'Brand monograms, editorial layouts, social media carousels, poster typography, and visual systems.',
          bn: 'ব্র্যান্ড মনোগ্রাম, এডিটোরিয়াল লেআউট, সোশ্যাল মিডিয়া ক্যারোসেল, পোস্টার টাইপোগ্রাফি ও ভিজ্যুয়াল সিস্টেম।',
        },
      },
      {
        title: { en: 'Video Editing', bn: 'ভিডিও এডিটিং' },
        detail: {
          en: 'Narrative video essays, short-form edits, educational explainers, pacing, and color grading.',
          bn: 'ন্যারেটিভ ভিডিও প্রবন্ধ, শর্ট-ফর্ম এডিট, শিক্ষামূলক এক্সপ্লেইনার, পেসিং ও কালার গ্রেডিং।',
        },
      },
      {
        title: { en: 'Civic & Legal Study', bn: 'নাগরিক ও আইন অধ্যয়ন' },
        detail: {
          en: 'Analytical reading across constitutional frameworks, public policy, and international affairs.',
          bn: 'সাংবিধানিক কাঠামো, জননীতি এবং আন্তর্জাতিক বিষয়ে বিশ্লেষণাত্মক অধ্যয়ন।',
        },
      },
    ],
    philosophy: {
      en: 'Clarity of thought and visual discipline belong together. Whether examining a constitutional principle or composing an editorial layout, the goal is precision without noise, curiosity without dogma, and work that respects the reader’s attention.',
      bn: 'চিন্তার স্বচ্ছতা এবং ভিজ্যুয়াল শৃঙ্খলা একে অপরের পরিপূরক। কোনো সাংবিধানিক নীতি বিশ্লেষণ হোক কিংবা একটি এডিটোরিয়াল লেআউট তৈরি—মূল লক্ষ্য হলো অপ্রয়োজনীয় জটিলতা ছাড়া নির্ভুল উপস্থাপনা, মুক্ত অনুসন্ধিৎসা এবং পাঠকের সময়ের প্রতি সম্মান।',
    },
    goals: {
      en: 'To publish thoughtful, well-structured essays under Rafy Ahamed Khan Blogging, build a refined graphic design and video editing portfolio, and contribute constructively to legal awareness and civic literacy in Bangladesh.',
      bn: 'রাফি আহমেদ খান ব্লগিং-এর অধীনে সুচিন্তিত প্রবন্ধ প্রকাশ করা, একটি পরিশীলিত গ্রাফিক ডিজাইন ও ভিডিও এডিটিং পোর্টফোলিও গড়ে তোলা এবং বাংলাদেশে আইনগত ও নাগরিক সচেতনতায় ইতিবাচক অবদান রাখা।',
    },
  },
  legalDisclaimer: {
    en: 'Content on this website is for educational and informational purposes only. It is not a substitute for professional legal advice.',
    bn: 'এই ওয়েবসাইটের বিষয়বস্তু কেবল শিক্ষামূলক ও তথ্যগত উদ্দেশ্যে প্রকাশিত। এটি কোনো পেশাদার আইনি পরামর্শের বিকল্প নয়।',
  } satisfies BilingualText,
};
