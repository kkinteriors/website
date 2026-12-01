import React, { useState } from 'react';
import { ArrowUp, Compass, MessageCircle, ExternalLink, Check, Mail, Phone, MapPin } from 'lucide-react';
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
        settings.whatsappNumber || '+919765528013',
        'Hello KK Interior Design Studio, I would like to discuss an interior project.'
      )
    : null;

  const studioPhone = settings.phone || '+91 97655 28013';
  const studioEmail = settings.email || 'kkinteriordesign37@gmail.com';
  const studioAddress =
    settings.address ||
    '15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik, Maharashtra';

  const configuredSocials = getConfiguredSocialLinks(settings);

  return (
    <footer className="bg-[#29231F] text-[#F5F1E9] pt-20 pb-12 border-t border-[#72563F]/30 relative overflow-hidden">
      <div className="w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Top Architectural Dispatch Bar */}
        <div className="pb-12 mb-14 border-b border-[#F5F1E9]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl space-y-2">
            <span className="text-[11px] tracking-[0.24em] uppercase font-sans text-[#A68B62] font-semibold">
              Studio Journal &bull; Architectural Monographs
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F1E9] font-light">
              Receive Atelier Dispatches
            </h3>
            <p className="text-xs sm:text-sm text-[#F5F1E9]/70 font-sans font-light leading-relaxed">
              Curated architectural project releases, material case studies, and insights from our Nashik studio.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            {newsletterSubscribed ? (
              <div className="flex items-center space-x-2 text-xs text-[#F5F1E9] bg-[#72563F]/30 p-3.5 border border-[#A68B62]/50 rounded-xs">
                <Check className="w-4 h-4 text-[#A68B62]" />
                <span>Thank you. You will receive newly catalogued monographs from our atelier.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="flex-1 px-4 py-2.5 bg-[#F5F1E9]/5 border border-[#F5F1E9]/20 text-xs text-[#F5F1E9] placeholder-[#F5F1E9]/40 focus:outline-none focus:border-[#A68B62] rounded-xs font-sans"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#72563F] text-[#F5F1E9] hover:bg-[#A68B62] text-xs uppercase tracking-wider font-sans font-medium transition-all duration-300 rounded-xs shadow-2xs"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 pb-14 border-b border-[#F5F1E9]/10">
          {/* Brand Identity & Leadership */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-full bg-[#FAF8F5] p-1 border border-[#A68B62]/60 flex items-center justify-center shrink-0 shadow-xs">
                <img
                  src="/assets/kk-logo.png"
                  alt="KK Interior Design Studio Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-lg tracking-wider text-[#F5F1E9] uppercase font-light">
                  KK Interior Design Studio
                </span>
                <span className="text-[10px] tracking-[0.2em] text-[#A68B62] uppercase font-sans font-semibold">
                  10+ Years Practice &bull; 100+ Completed Projects
                </span>
              </div>
            </div>

            <p className="font-serif italic text-base text-[#E8DFD1]/90 max-w-md pt-1">
              &ldquo;Spaces shaped for living. Defined by quiet restraint and natural warmth.&rdquo;
            </p>

            <p className="text-xs text-[#F5F1E9]/70 font-sans max-w-sm leading-relaxed font-light">
              Led by interior designers Koyal Garud and Kunal Garud, delivering turnkey residential sanctuaries and high-end commercial spaces across Nashik, Thane, Kalyan, and Mumbai.
            </p>
          </div>

          {/* Practice Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-[#A68B62] font-semibold mb-3">
              Studio Navigation
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase font-sans text-[#F5F1E9]/70">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="hover:text-[#F5F1E9] transition-colors"
                >
                  Home Overview
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLinkClick(e, '/about')}
                  className="hover:text-[#F5F1E9] transition-colors"
                >
                  About Studio
                </a>
              </li>
              <li>
                <a
                  href="/services"
                  onClick={(e) => handleLinkClick(e, '/services')}
                  className="hover:text-[#F5F1E9] transition-colors"
                >
                  Services &amp; Scope
                </a>
              </li>
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => handleLinkClick(e, '/portfolio')}
                  className="hover:text-[#F5F1E9] transition-colors"
                >
                  Circular Museum Gallery
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="hover:text-[#F5F1E9] transition-colors"
                >
                  Book Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Official Atelier Presence & Contacts */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-[#A68B62] font-semibold mb-3">
              Studio Presence
            </h4>
            <div className="text-xs text-[#F5F1E9]/80 space-y-2.5 font-sans font-light leading-relaxed">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-[#A68B62] mt-0.5 shrink-0" />
                <span>{studioAddress}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-[#A68B62] shrink-0" />
                <a
                  href={`tel:${studioPhone.replace(/\s+/g, '')}`}
                  className="hover:text-[#A68B62] transition-colors"
                >
                  {studioPhone}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-[#A68B62] shrink-0" />
                <a href={`mailto:${studioEmail}`} className="hover:text-[#A68B62] transition-colors">
                  {studioEmail}
                </a>
              </div>

              {whatsappUrl && (
                <div className="pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-sans text-[#F5F1E9] bg-[#72563F]/40 border border-[#A68B62]/40 hover:bg-[#72563F] px-3.5 py-1.5 rounded-xs transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#A68B62]" />
                    <span>Direct WhatsApp Inquiry</span>
                  </a>
                </div>
              )}

              {configuredSocials.length > 0 && (
                <div className="flex flex-wrap items-center gap-3 pt-2 text-[#F5F1E9]/70">
                  {configuredSocials.map((soc) => (
                    <a
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1 hover:text-[#F5F1E9] transition-colors text-[11px]"
                    >
                      {soc.icon}
                      <span>{soc.label}</span>
                      <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Replay 3D Door Experience */}
            <div className="pt-2">
              <button
                type="button"
                onClick={onReplayDoor}
                className="inline-flex items-center space-x-2 text-xs tracking-wider uppercase font-sans px-4 py-2 border border-[#F5F1E9]/20 text-[#E8DFD1] hover:bg-[#F5F1E9] hover:text-[#29231F] transition-all rounded-xs"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Re-enter Studio Portal</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#F5F1E9]/50">
          <div className="flex flex-wrap items-center gap-4 text-center sm:text-left">
            <span>
              &copy; {CURRENT_YEAR} KK Interior Design Studio. All rights reserved.
            </span>
            <span>&bull;</span>
            <span>Founders: Koyal Garud &amp; Kunal Garud</span>
            {onOpenLegal && (
              <>
                <span>&bull;</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="hover:text-[#F5F1E9] transition-colors underline"
                >
                  Privacy Policy
                </button>
                <span>&bull;</span>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="hover:text-[#F5F1E9] transition-colors underline"
                >
                  Terms of Commission
                </button>
              </>
            )}
            {onOpenAdmin && (
              <>
                <span>&bull;</span>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="text-[#A68B62] hover:text-[#F5F1E9] transition-colors underline"
                >
                  Studio Admin Portal
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-wider text-[#A68B62] hover:text-[#F5F1E9] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
