import { SocialLinkConfig } from '../types';

/**
 * CENTRALIZED DIRECT CONTACT & SOCIAL LINKS CONFIGURATION
 * --------------------------------------------------------------------------
 * Update your Email address, WhatsApp number, and social profile URLs here
 * without editing any UI components.
 *
 * IMPORTANT BEHAVIOR:
 * - Do not publish fake or placeholder URLs, emails, or phone numbers.
 * - Any platform with an empty `url: ""` is automatically hidden across the
 *   Homepage, Footer, Contact page, and Schema.org `sameAs` metadata until
 *   you provide the real link.
 */
export const directContactConfig = {
  /**
   * Add your real email address below (e.g., 'you@example.com') to activate
   * the "Email Me" button and Email profile link. Leave empty until ready.
   */
  emailAddress: 'rafyahamedkhan6@gmail.com',
  emailSubject: 'Website Inquiry',

  /**
   * WhatsApp number in international format without leading zero, '+', spaces,
   * or hyphens (e.g., '8801790347282').
   */
  whatsappNumber: '8801790347282',
  whatsappPrefillMessage: 'Hello Rafy, I visited your website and would like to connect.',
};

export const socialLinksConfig: SocialLinkConfig[] = [
  {
    key: 'facebook',
    platform: 'Facebook',
    url: 'https://www.facebook.com/rafyahamedkhan/',
    description: {
      en: 'Essays, daily notes, and community discussions.',
      bn: 'প্রবন্ধ, নিয়মিত নোট ও পাঠক আলোচনা।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on Facebook',
  },
  {
    key: 'youtube',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@rafyahamedkhan',
    description: {
      en: 'Video essays, educational explainers, and film commentary.',
      bn: 'ভিডিও প্রবন্ধ, শিক্ষামূলক আলোচনা ও চলচ্চিত্র বিশ্লেষণ।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on YouTube',
  },
  {
    key: 'instagram',
    platform: 'Instagram',
    url: 'https://www.instagram.com/rafyahamedkhan/',
    description: {
      en: 'Graphic design showcases, typography, and visual stories.',
      bn: 'গ্রাফিক ডিজাইন, টাইপোগ্রাফি ও ভিজ্যুয়াল কাজ।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on Instagram',
  },
  {
    key: 'linkedin',
    platform: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rafyahamedkhan/',
    description: {
      en: 'Professional profile, academic interests, and collaborations.',
      bn: 'পেশাদার প্রোফাইল ও সহযোগিতার সংযোগ।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on LinkedIn',
  },
  {
    key: 'x',
    platform: 'X / Twitter',
    url: 'https://x.com/RafyAhamedKhan1',
    description: {
      en: 'Brief threads on politics, law, books, and current ideas.',
      bn: 'রাজনীতি, আইন, বই ও সমসাময়িক ভাবনার সংক্ষিপ্ত থ্রেড।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on X',
  },
  {
    key: 'threads',
    platform: 'Threads',
    url: 'https://www.threads.com/@rafyahamedkhan',
    description: {
      en: 'Short-form reflections and creative process updates.',
      bn: 'সংক্ষিপ্ত চিন্তাভাবনা ও সৃজনশীল কাজের আপডেট।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on Threads',
  },
  {
    key: 'tiktok',
    platform: 'TikTok',
    url: 'https://www.tiktok.com/@rafyahamedkhan',
    description: {
      en: 'Short-form video edits and quick visual explainers.',
      bn: 'শর্ট-ফর্ম ভিডিও এডিট ও সংক্ষিপ্ত ভিজ্যুয়াল উপস্থাপনা।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on TikTok',
  },
  {
    key: 'pinterest',
    platform: 'Pinterest',
    url: 'https://www.pinterest.com/rafyahamedkhan/',
    description: {
      en: 'Editorial moodboards, poster layouts, and design references.',
      bn: 'এডিটোরিয়াল মুডবোর্ড ও পোস্টার ডিজাইন সংগ্রহ।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on Pinterest',
  },
  {
    key: 'snapchat',
    platform: 'Snapchat',
    url: '',
    description: {
      en: 'Behind-the-scenes creative updates.',
      bn: 'পর্দার আড়ালের সৃজনশীল মুহূর্ত।',
    },
    ariaLabel: 'Visit Rafy Ahamed Khan on Snapchat',
  },
  {
    key: 'whatsapp',
    platform: 'WhatsApp',
    url: directContactConfig.whatsappNumber
      ? `https://wa.me/${directContactConfig.whatsappNumber.replace(/[^0-9]/g, '').replace(/^0+/, '')}`
      : '',
    description: {
      en: 'Direct messaging for creative and editorial inquiries.',
      bn: 'সৃজনশীল ও এডিটোরিয়াল যোগাযোগের সরাসরি মাধ্যম।',
    },
    ariaLabel: 'Message Rafy Ahamed Khan on WhatsApp',
  },
  {
    key: 'email',
    platform: 'Email',
    url: directContactConfig.emailAddress,
    description: {
      en: 'Formal correspondence, writing commissions, and inquiries.',
      bn: 'আনুষ্ঠানিক যোগাযোগ ও লেখালেখি-সংক্রান্ত বার্তা।',
    },
    ariaLabel: 'Send an email to Rafy Ahamed Khan',
  },
];
