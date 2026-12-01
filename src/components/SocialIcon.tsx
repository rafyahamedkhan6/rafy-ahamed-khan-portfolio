import React from 'react';
import { Mail } from 'lucide-react';
import { SocialPlatform } from '../types';

export const SocialIcon: React.FC<{ platform: SocialPlatform; className?: string }> = ({
  platform,
  className = 'w-4 h-4',
}) => {
  switch (platform) {
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M13.5 22v-8.2h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V22h3.4z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'threads':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className={className} aria-hidden="true">
          <path d="M19 12c0-4.4-3.1-7.5-7.2-7.5C7.3 4.5 4 7.7 4 12.2c0 4.4 3.3 7.3 7.8 7.3 2.7 0 4.8-.9 6.2-2.4" />
          <path d="M15.4 11.4c-.3-2.1-1.6-3.2-3.4-3.2-1.8 0-3 1.1-3 2.7 0 1.4 1 2.4 2.7 2.4 1.9 0 3.1-1.2 3.1-3.2 0 3.5 1.3 5 3.1 4.6 1.1-.2 1.6-1.3 1.5-2.7" />
        </svg>
      );
    case 'x':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M18.3 3H21l-6 6.9L22 21h-5.5l-4.3-5.6L7.3 21H4.6l6.4-7.4L4.2 3h5.6l3.9 5.2L18.3 3zm-1 16.2h1.5L8.9 4.7H7.3l10 14.5z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.5z" />
          <path d="M9.2 9.2c.2-.4.4-.4.7-.4h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.4.5c.6 1.1 1.5 2 2.6 2.6l.5-.4c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.6c0 .3 0 .5-.4.7-.5.3-1.4.4-2.6 0-1.6-.6-3.7-2.2-4.8-4.2-.6-1-.8-2-.3-2.6z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9.5H5V10zm5 0h2.9v1.3h.1c.4-.8 1.4-1.6 3-1.6 3.2 0 3.8 2.1 3.8 4.8v5h-3v-4.4c0-1.1 0-2.4-1.5-2.4s-1.7 1.2-1.7 2.3v4.5h-3V10z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12.2 3C7.2 3 4.5 6.4 4.5 9.6c0 1.8.8 3.5 2.4 4.1.2.1.4 0 .5-.3l.3-1.1c.1-.2 0-.4-.1-.5-.5-.6-.8-1.4-.8-2.3 0-2.6 2-4.8 5.2-4.8 2.8 0 4.5 1.7 4.5 4.1 0 3.1-1.4 5.5-3.4 5.5-1.1 0-1.9-.9-1.7-2 .3-1.3.9-2.7.9-3.6 0-.8-.4-1.5-1.4-1.5-1.1 0-2 1.1-2 2.6 0 1 .3 1.6.3 1.6l-1.3 5.4c-.4 1.5-.1 3.3 0 3.5.1.1.2.1.3 0 .2-.2 1.4-1.8 1.8-3.2l.7-2.6c.4.7 1.4 1.2 2.5 1.2 3.3 0 5.6-3 5.6-7 0-3.5-2.9-6.2-6.7-6.2z" />
        </svg>
      );
    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M12 4c-2.6 0-4.3 1.9-4.3 4.6v1.5c-.6.2-1.2.1-1.5.5-.2.3 0 .8.6 1 .7.3 1 .8.6 1.5-.6 1.1-2 1.9-3.1 2.2-.3.1-.3.5 0 .6 1 .4 2 .7 2.5 1.4.2.3.4.9.9.9.7 0 1.3-.3 2.1-.3s1.2.6 2.2.6 1.4-.6 2.2-.6 1.4.3 2.1.3c.5 0 .7-.6.9-.9.5-.7 1.5-1 2.5-1.4.3-.1.3-.5 0-.6-1.1-.3-2.5-1.1-3.1-2.2-.4-.7-.1-1.2.6-1.5.6-.2.8-.7.6-1-.3-.4-.9-.3-1.5-.5V8.6C16.3 5.9 14.6 4 12 4z" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M15.4 3h2.8c.2 1.9 1.3 3.4 3.1 3.8v2.8c-1.3 0-2.4-.4-3.3-1v6.2c0 3.4-2.6 6-5.9 6-3.3 0-5.9-2.6-5.9-6 0-3.2 2.5-5.8 5.7-6v2.9c-1.6.2-2.8 1.5-2.8 3.1 0 1.7 1.3 3.1 3 3.1 1.7 0 3.3-1.2 3.3-3.5V3z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5A2.7 2.7 0 0 0 2.4 7.2C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.6 12 10 15.2z" />
        </svg>
      );
  }
};
