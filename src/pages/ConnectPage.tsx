import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Info, Mail, Send } from 'lucide-react';
import { Language } from '../types';
import { directContactConfig, socialLinksConfig } from '../data/socialLinks';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  getActiveSocialLinks,
} from '../utils/contentHelpers';
import { SocialIcon } from '../components/SocialIcon';

interface ConnectPageProps {
  lang: Language;
}

export const ConnectPage: React.FC<ConnectPageProps> = ({ lang }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactNotice, setContactNotice] = useState('');
  const [copiedDraft, setCopiedDraft] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState('');

  const activeSocials = getActiveSocialLinks(socialLinksConfig);
  const whatsappUrl = buildWhatsAppUrl(
    directContactConfig.whatsappNumber,
    directContactConfig.whatsappPrefillMessage
  );
  const mailtoUrl = buildMailtoUrl(
    directContactConfig.emailAddress,
    directContactConfig.emailSubject
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    setContactNotice('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setContactError(
        lang === 'bn'
          ? 'অনুগ্রহ করে আপনার নাম, ইমেইল এবং বার্তা লিখুন।'
          : 'Please complete your name, email address, and message.'
      );
      return;
    }

    if (directContactConfig.emailAddress.trim()) {
      const composedSubject = subject.trim() || `${directContactConfig.emailSubject} — ${name.trim()}`;
      const baseMailto = buildMailtoUrl(directContactConfig.emailAddress, composedSubject);
      if (baseMailto) {
        const mailtoWithBody = `${baseMailto}&body=${encodeURIComponent(
          `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
        )}`;
        window.location.href = mailtoWithBody;
        setContactNotice(
          lang === 'bn'
            ? 'আপনার ডিফল্ট ইমেইল অ্যাপ খোলা হয়েছে। চাইলে নিচের বোতাম থেকে বার্তাটি কপিও করতে পারেন।'
            : 'Your email application has been opened with your draft. You can also copy the message below.'
        );
        return;
      }
    } else {
      setContactNotice(
        lang === 'bn'
          ? 'এই স্ট্যাটিক ওয়েবসাইটে সরাসরি ফর্ম পাঠাতে ব্যক্তিগত ইমেইল অথবা একটি ফর্ম এন্ডপয়েন্ট সংযুক্ত করা প্রয়োজন। এখনই আপনার লেখা বার্তাটি নিচের বোতামে ক্লিক করে কপি করতে পারেন।'
          : 'Static hosting note: Direct email handoff activates once an email address or form endpoint is connected. You can copy your message draft below.'
      );
    }
  };

  const handleCopyMessage = async () => {
    const draft = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2500);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setNewsletterStatus(
        lang === 'bn'
          ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন।'
          : 'Please enter a valid email address.'
      );
      return;
    }

    setNewsletterStatus(
      lang === 'bn'
        ? 'ইন্টিগ্রেশন নির্দেশিকা: নিউজলেটার সক্রিয় করতে Buttondown, MailerLite অথবা Substack-এর ফর্ম অ্যাকশন URL সংযুক্ত করুন। এটি ডেমো স্ট্যাটিক ফর্ম—কোনো ইমেইল সার্ভারে সংরক্ষিত হয়নি।'
        : 'Integration required: Connect an external provider (e.g., Buttondown, MailerLite, or Substack) to store subscribers on this static Cloudflare Pages site. No email was stored remotely.'
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <header className="space-y-3 border-b border-[#E5E5E5] dark:border-[#262626] pb-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
          {lang === 'bn' ? 'নেটওয়ার্কিং ও যোগাযোগ' : 'Correspondence & Social Channels'}
        </p>
        <h1 className={`font-editorial text-3xl sm:text-4xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn'
            ? 'রাফি আহমেদ খানের সাথে যুক্ত হোন'
            : 'Connect With Me — Rafy Ahamed Khan'}
        </h1>
        <p className={`text-sm text-[#111111]/75 dark:text-[#F7F4ED]/75 max-w-2xl ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
          {lang === 'bn'
            ? 'কোনো কাল্পনিক বা নকল প্রোফাইল ইউআরএল প্রদর্শিত হয় না; প্রকৃত লিংক যুক্ত না হওয়া পর্যন্ত সংশ্লিষ্ট প্ল্যাটফর্ম স্বয়ংক্রিয়ভাবে গোপন থাকে।'
            : 'Only verified profile URLs are displayed here. Any social platform without a connected link remains hidden until its official profile is added.'}
        </p>
      </header>

      {/* Direct Contact Buttons (WhatsApp & Email) */}
      {(whatsappUrl || mailtoUrl) && (
        <section className="space-y-4">
          <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
            {lang === 'bn' ? 'সরাসরি যোগাযোগ' : 'Direct Contact'}
          </h2>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold bg-[#111111] text-[#F7F4ED] dark:bg-[#F7F4ED] dark:text-[#111111] hover:bg-[#14213D] dark:hover:bg-[#E5E5E5] border border-[#111111] dark:border-[#F7F4ED] transition-all duration-200 hover:-translate-y-0.5"
              >
                <SocialIcon platform="whatsapp" className="w-4 h-4 text-[#B89B5E]" />
                <span>{lang === 'bn' ? 'হোয়াটসঅ্যাপে বার্তা পাঠান' : 'Message Me on WhatsApp'}</span>
              </a>
            )}
            {mailtoUrl && (
              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold border border-[#B89B5E] bg-[#EFECE4] dark:bg-[#161616] text-[#111111] dark:text-[#F7F4ED] hover:bg-[#B89B5E]/15 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4 text-[#B89B5E]" aria-hidden="true" />
                <span>{lang === 'bn' ? 'ইমেইল করুন' : 'Email Me'}</span>
              </a>
            )}
          </div>
        </section>
      )}

      {/* Active Social Media Directory */}
      <section className="space-y-5">
        <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
          {lang === 'bn' ? 'সোশ্যাল মিডিয়া প্রোফাইলসমূহ' : 'Social Media Profiles'}
        </h2>

        {activeSocials.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeSocials.map((item) => {
              const isMail = item.resolvedUrl.startsWith('mailto:');
              return (
                <a
                  key={item.key}
                  href={item.resolvedUrl}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noopener noreferrer'}
                  aria-label={item.ariaLabel}
                  className="p-5 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/65 dark:bg-[#161616] hover:-translate-y-0.5 hover:border-[#B89B5E] transition-all duration-200 flex flex-col justify-between space-y-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="w-10 h-10 shrink-0 inline-flex items-center justify-center border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#B89B5E]">
                      <SocialIcon platform={item.key} className="w-4 h-4" />
                    </span>
                    <ExternalLink className="w-4 h-4 text-[#111111]/45 dark:text-[#F7F4ED]/45" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-editorial text-lg font-semibold">{item.platform}</h3>
                    <p className={`text-xs text-[#111111]/70 dark:text-[#F7F4ED]/70 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
                      {item.description[lang]}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="p-6 border border-[#B89B5E]/45 bg-[#EFECE4]/70 dark:bg-[#161616] space-y-2">
            <p className={`text-sm font-semibold text-[#111111] dark:text-[#F7F4ED] ${lang === 'bn' ? 'font-bn' : ''}`}>
              {lang === 'bn'
                ? 'সক্রিয় সোশ্যাল প্রোফাইল লিংক এখনো যুক্ত করা হয়নি'
                : 'No live social profile URLs configured yet'}
            </p>
            <p className={`text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75 leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}`}>
              {lang === 'bn'
                ? 'কোনো ভুয়া লিংক না দেখানোর জন্য খালি সোশ্যাল প্রোফাইলগুলো গোপন রাখা হয়েছে। Facebook, YouTube, Instagram, LinkedIn, X, Threads, TikTok, Pinterest, Snapchat, WhatsApp বা Email যুক্ত হলে প্রতিটি আইকন স্বয়ংক্রিয়ভাবে এখানে এবং ফুটারে প্রদর্শিত হবে।'
                : 'Platforms without a live link are intentionally hidden so no placeholder URLs appear publicly. Once official URLs are connected, active profiles will appear here, on the Homepage, and in the Footer.'}
            </p>
          </div>
        )}
      </section>

      {/* Contact Form & Newsletter */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-6 border-t border-[#E5E5E5] dark:border-[#262626]">
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-1">
            <h2 className={`font-editorial text-2xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn' ? 'বার্তা পাঠান' : 'Send a Message'}
            </h2>
            <p className="text-xs text-[#111111]/65 dark:text-[#F7F4ED]/65">
              {lang === 'bn'
                ? 'লেখালেখি, ডিজাইন, ভিডিও এডিটিং বা একাডেমিক আলোচনার জন্য যোগাযোগ ফর্ম।'
                : 'For editorial inquiries, design or video collaborations, and academic discussions.'}
            </p>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-4 border border-[#E5E5E5] dark:border-[#262626] bg-[#FFFFFF]/70 dark:bg-[#161616] p-6" noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-xs font-semibold">
                  {lang === 'bn' ? 'আপনার নাম *' : 'Your Name *'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F7F4ED] dark:bg-[#111111] focus:outline-none focus:border-[#B89B5E]"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-xs font-semibold">
                  {lang === 'bn' ? 'ইমেইল ঠিকানা *' : 'Email Address *'}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F7F4ED] dark:bg-[#111111] focus:outline-none focus:border-[#B89B5E]"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="block text-xs font-semibold">
                {lang === 'bn' ? 'বিষয়' : 'Subject'}
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F7F4ED] dark:bg-[#111111] focus:outline-none focus:border-[#B89B5E]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-semibold">
                {lang === 'bn' ? 'বার্তা *' : 'Message *'}
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F7F4ED] dark:bg-[#111111] focus:outline-none focus:border-[#B89B5E]"
                required
              />
            </div>

            {contactError && (
              <p role="alert" className="text-xs text-red-700 dark:text-red-400 font-medium">
                {contactError}
              </p>
            )}

            {contactNotice && (
              <div className="p-3.5 border border-[#B89B5E]/50 bg-[#EFECE4] dark:bg-[#111111] text-xs space-y-2">
                <p className="leading-relaxed">{contactNotice}</p>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#111111]/20 dark:border-[#F7F4ED]/20 hover:border-[#B89B5E] cursor-pointer"
                >
                  {copiedDraft ? <Check className="w-3.5 h-3.5 text-[#B89B5E]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>
                    {copiedDraft
                      ? lang === 'bn'
                        ? 'বার্তা কপি হয়েছে'
                        : 'Draft Copied'
                      : lang === 'bn'
                        ? 'বার্তা কপি করুন'
                        : 'Copy Message Draft'}
                  </span>
                </button>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#111111] text-[#F7F4ED] dark:bg-[#F7F4ED] dark:text-[#111111] hover:bg-[#14213D] dark:hover:bg-[#E5E5E5] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'bn' ? 'বার্তা প্রস্তুত করুন' : 'Prepare Message'}</span>
            </button>
          </form>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[#E5E5E5] dark:border-[#262626] bg-[#EFECE4]/70 dark:bg-[#161616] p-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B89B5E]">
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'bn' ? 'নিউজলেটার' : 'Editorial Newsletter'}</span>
            </div>
            <h3 className={`font-editorial text-xl font-semibold ${lang === 'bn' ? 'font-bn-serif' : ''}`}>
              {lang === 'bn'
                ? 'নতুন প্রবন্ধ ও পর্যালোচনার আপডেট পান'
                : 'Follow Rafy Ahamed Khan Blogging'}
            </h3>
            <p className={`text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75 ${lang === 'bn' ? 'font-bn' : 'leading-relaxed'}`}>
              {lang === 'bn'
                ? 'নতুন প্রবন্ধ, বই ও চলচ্চিত্র রিভিউ প্রকাশিত হলে সরাসরি জানতে নিউজলেটার ফর্ম।'
                : 'Subscribe UI for new essays and reviews. Connect Buttondown, MailerLite, or Substack to activate automated email delivery.'}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3" noValidate>
              <div>
                <label htmlFor="newsletter-email" className="sr-only">
                  {lang === 'bn' ? 'নিউজলেটার ইমেইল' : 'Newsletter Email'}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={lang === 'bn' ? 'আপনার ইমেইল লিখুন' : 'Enter your email address'}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F7F4ED] dark:bg-[#111111] focus:outline-none focus:border-[#B89B5E]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 text-xs font-semibold border border-[#111111] dark:border-[#F7F4ED] hover:bg-[#111111] hover:text-[#F7F4ED] dark:hover:bg-[#F7F4ED] dark:hover:text-[#111111] transition-colors cursor-pointer"
              >
                {lang === 'bn' ? 'সাবস্ক্রাইব টেস্ট করুন' : 'Subscribe'}
              </button>
            </form>
            {newsletterStatus && (
              <p role="status" className="text-xs text-[#14213D] dark:text-[#B89B5E] leading-relaxed">
                {newsletterStatus}
              </p>
            )}
          </div>

          <div className="border border-[#E5E5E5] dark:border-[#262626] p-6 space-y-2.5 text-xs text-[#111111]/75 dark:text-[#F7F4ED]/75">
            <div className="flex items-center gap-2 font-semibold text-[#111111] dark:text-[#F7F4ED]">
              <Info className="w-4 h-4 text-[#B89B5E]" aria-hidden="true" />
              <span>
                {lang === 'bn'
                  ? 'ব্যাকএন্ড ও স্ট্যাটিক হোস্টিং নোট'
                  : 'Static Hosting & Form Integration'}
              </span>
            </div>
            <p className="leading-relaxed">
              {lang === 'bn'
                ? 'এই ওয়েবসাইটটি সম্পূর্ণ ফ্রি স্ট্যাটিক হোস্টিংয়ের (যেমন Cloudflare Pages) উপযোগী করে তৈরি। ফর্ম সাবমিশন সরাসরি পেতে Formspree, Web3Forms বা Cloudflare Workers যুক্ত করতে পারেন।'
                : 'Built as a zero-cost static React site ready for Cloudflare Pages. Pair the Contact and Newsletter forms with Formspree, Web3Forms, Buttondown, or a Cloudflare Worker when deploying live.'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
