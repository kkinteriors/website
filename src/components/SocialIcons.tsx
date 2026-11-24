import React from 'react';
import { Globe } from 'lucide-react';
import type { SiteSettings } from '../types';

export const InstagramIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const PinterestIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M8.5 19.5c.6-2.4 1.6-6.2 1.6-6.2s-.4-.8-.4-2c0-1.9 1.1-3.3 2.5-3.3 1.2 0 1.7.9 1.7 1.9 0 1.2-.7 2.9-1.1 4.5-.3 1.3.7 2.4 2 2.4 2.4 0 4-3.1 4-6.8 0-2.8-1.9-4.9-5.3-4.9-3.9 0-6.3 2.9-6.3 6.1 0 1.1.3 1.9.8 2.5.2.3.2.4.1.8-.1.3-.2.8-.2 1-.1.3-.2.4-.6.2-1.7-.7-2.5-2.6-2.5-4.8 0-3.5 3-7.8 8.8-7.8 4.7 0 7.8 3.4 7.8 7 0 4.8-2.7 8.4-6.7 8.4-1.3 0-2.6-.7-3-1.5" />
  </svg>
);

export const FacebookIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export const YouTubeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

export interface SocialLinkItem {
  id: string;
  label: string;
  url: string;
  icon: React.ReactNode;
}

export const getConfiguredSocialLinks = (settings: SiteSettings): SocialLinkItem[] => {
  const items: SocialLinkItem[] = [];
  if (settings.instagramUrl?.trim()) {
    items.push({ id: 'instagram', label: 'Instagram', url: settings.instagramUrl.trim(), icon: <InstagramIcon /> });
  }
  if (settings.pinterestUrl?.trim()) {
    items.push({ id: 'pinterest', label: 'Pinterest', url: settings.pinterestUrl.trim(), icon: <PinterestIcon /> });
  }
  if (settings.facebookUrl?.trim()) {
    items.push({ id: 'facebook', label: 'Facebook', url: settings.facebookUrl.trim(), icon: <FacebookIcon /> });
  }
  if (settings.youtubeUrl?.trim()) {
    items.push({ id: 'youtube', label: 'YouTube', url: settings.youtubeUrl.trim(), icon: <YouTubeIcon /> });
  }
  if (settings.otherSocialUrl?.trim()) {
    items.push({
      id: 'other',
      label: settings.otherSocialLabel?.trim() || 'Studio Link',
      url: settings.otherSocialUrl.trim(),
      icon: <Globe className="w-4 h-4" />,
    });
  }
  return items;
};
