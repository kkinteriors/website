import React, { useState } from 'react';
import { ArrowUp, Compass, MessageCircle, ExternalLink, Check } from 'lucide-react';
import type { SiteSettings } from '../types';
import { buildWhatsAppUrl, defaultSiteSettings } from '../services/settingsService';
import { getConfiguredSocialLinks } from './SocialIcons';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onReplayDoor: () => void;
  onOpenAdmin?: () => void;
  onOpenLegal?: (type: 'privacy' | 'terms') => void;
  onNavigate?: (path: string) => void;
  settings?: SiteSettings;
}

export const Footer: React.FC<FooterProps> = ({
  onReplayDoor,
  onOpenAdmin,
  onOpenLegal,
  onNavigate,
  settings = defaultSiteSettings,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e: React.MouseEvent, path: string, targetId?: string) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(path);
      if (targetId) {
        setTimeout(() => {
          const el = document.getElementById(targetId);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 150);
      }
    } else {
      window.history.pushState({}, '', path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim() && newsletterEmail.includes('@')) {
      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    }
  };

  const whatsappUrl = settings.whatsappEnabled
    ? buildWhatsAppUrl(
        settings.whatsappNumber,
        'Hello KK Interiors & Designs, I would like to discuss an interior design project.'
      )
    : null;

  const hasVerifiedPhone =
    Boolean(settings.phone) &&
    !settings.phone.toLowerCase().includes('placeholder') &&
    !settings.phone.toLowerCase().includes('verify');

  const configuredSocials = getConfiguredSocialLinks(settings);

  return (
    <footer className="bg-[#151210] text-[#FAF8F5] pt-20 pb-10 border-t border-[#29231F] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Newsletter / Journal Dispatch Bar (Direct Inspiration from Reference 1 "Decora") */}
        <div className="pb-14 mb-14 border-b border-[#FAF8F5]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-md space-y-1.5">
            <span className="text-[10px] tracking-[0.24em] uppercase font-sans text-[#B46B4E] font-medium">
              Studio Journal &bull; Architectural Dispatches
            </span>
            <h3 className="font-serif text-2xl text-[#FAF8F5] font-light">
              Subscribe to Atelier Insights
            </h3>
            <p className="text-xs text-[#DCD3C5]/70 font-sans font-light leading-relaxed">
              Receive curated essays on residential architecture, tactile material pairings, and newly completed monographs.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            {newsletterSubscribed ? (
              <div className="flex items-center space-x-2 text-xs text-[#FAF8F5] bg-[#29231F] p-3 border border-[#B46B4E]/40 rounded-xs">
                <Check className="w-4 h-4 text-[#B46B4E]" />
                <span>Thank you. You have been added to our studio journal dispatch.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-4 py-2.5 bg-[#1F1B18] border border-[#FAF8F5]/15 text-xs text-[#FAF8F5] placeholder-[#FAF8F5]/40 focus:outline-none focus:border-[#B46B4E] rounded-xs font-sans"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#B46B4E] text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#151210] text-xs uppercase tracking-wider font-sans font-medium transition-all duration-300 rounded-xs shadow-xs"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF8F5]/10">
          {/* Brand Identity & Tagline */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border border-[#B46B4E] bg-[#26201C] text-[#FAF8F5] flex items-center justify-center font-serif text-xs font-medium">
                KK
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base tracking-wider text-[#FAF8F5] uppercase">
                  {settings.businessName}
                </span>
                <span className="text-[9px] tracking-wider text-[#B46B4E] uppercase">
                  Interior Architecture &bull; Residential Practice
                </span>
              </div>
            </div>

            <p className="font-serif italic text-base text-[#DCD3C5]/90 max-w-sm pt-1">
              &ldquo;{settings.tagline || 'Spaces shaped for living. Defined by quiet restraint and natural warmth.'}&rdquo;
            </p>

            <p className="text-xs text-[#DCD3C5]/70 font-sans max-w-xs leading-relaxed font-light">
              {settings.studioIntro || 'KK Interiors & Designs crafts bespoke residential sanctuaries where architecture meets daily rituals.'}
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs uppercase font-sans tracking-wider text-[#B46B4E] font-medium mb-3">
              Explore Practice
            </h4>
            <ul className="space-y-2 text-xs tracking-wider uppercase font-sans text-[#DCD3C5]/70">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  About Studio
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLinkClick(e, '/services')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Disciplines
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => handleLinkClick(e, '/portfolio')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Selected Works
                </a>
              </li>
              <li>
                <a
                  href="/#materials"
                  onClick={(e) => handleLinkClick(e, '/', 'materials')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Material Palette
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Atelier Inquiries
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Presence & Re-enter Doorway */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase font-sans tracking-wider text-[#B46B4E] font-medium mb-3">
              Studio Presence
            </h4>
            <div className="text-xs text-[#DCD3C5]/80 space-y-1.5 font-sans font-light leading-relaxed">
              <p>
                <strong className="text-[#FAF8F5] font-normal">Atelier:</strong>{' '}
                {settings.address && !settings.address.toLowerCase().includes('verify')
                  ? settings.address
                  : 'Consultations arranged by private appointment'}
              </p>
              <p>
                <strong className="text-[#FAF8F5] font-normal">Inquiries:</strong>{' '}
                <a href={`mailto:${settings.email}`} className="hover:text-[#B46B4E] transition-colors">
                  {settings.email}
                </a>
              </p>
              <p>
                <strong className="text-[#FAF8F5] font-normal">Telephone:</strong>{' '}
                {hasVerifiedPhone ? (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                    className="hover:text-[#B46B4E] transition-colors"
                  >
                    {settings.phone}
                  </a>
                ) : (
                  <span className="text-[#DCD3C5]/60 italic">Available via consultation request</span>
                )}
              </p>
              {configuredSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-2.5 pt-1 text-[#DCD3C5]/70">
                  {configuredSocials.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 hover:text-[#FAF8F5] transition-colors text-[11px]"
                    >
                      {soc.icon}
                      <span>{soc.label}</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Replay 3D Door Experience & WhatsApp */}
            <div className="pt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onReplayDoor}
                className="inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans px-3.5 py-1.5 border border-[#FAF8F5]/20 text-[#DCD3C5] hover:bg-[#FAF8F5] hover:text-[#151210] transition-all rounded-xs"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Re-enter Doorway</span>
              </button>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans px-3.5 py-1.5 border border-[#DCD3C5]/20 text-[#DCD3C5] hover:border-[#B46B4E] hover:text-[#B46B4E] transition-colors rounded-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#B46B4E]" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Back to Top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#DCD3C5]/50 font-sans gap-3">
          <div className="text-center sm:text-left">
            <span>&copy; {CURRENT_YEAR} {settings.businessName}. All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {onOpenLegal && (
              <>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-[11px] tracking-wider uppercase text-[#DCD3C5]/60 hover:text-[#FAF8F5] transition-colors"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-[11px] tracking-wider uppercase text-[#DCD3C5]/60 hover:text-[#FAF8F5] transition-colors"
                >
                  Terms &amp; Conditions
                </button>
              </>
            )}

            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-[11px] tracking-wider uppercase text-[#DCD3C5]/60 hover:text-[#FAF8F5] transition-colors"
              >
                Client Portal
              </button>
            )}

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center space-x-1 text-[#DCD3C5]/70 hover:text-[#FAF8F5] uppercase tracking-wider text-xs p-1 focus:outline-none"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#B46B4E]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
