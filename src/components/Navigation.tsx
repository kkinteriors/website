import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Compass, Phone } from 'lucide-react';

interface NavigationProps {
  onOpenEnquiry: (prefillType?: string) => void;
  onReplayDoor: () => void;
  isVisible?: boolean;
  currentPath?: string;
  onNavigate?: (path: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  onOpenEnquiry,
  onReplayDoor,
  isVisible = true,
  currentPath = '/',
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 24) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/', isPage: true },
    { label: 'About', path: '/about', isPage: true },
    { label: 'Services', path: '/services', isPage: true },
    { label: 'Portfolio', path: '/portfolio', isPage: true },
    { label: 'Contact', path: '/contact', isPage: true },
  ];

  const handleLinkClick = (e: React.MouseEvent, item: typeof navLinks[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (onNavigate) {
      onNavigate(item.path);
    } else {
      window.history.pushState({}, '', item.path);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate('/');
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLinkActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path;
  };
  const isHeaderVisible = isVisible && (currentPath !== '/' || isScrolled);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          !isHeaderVisible ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        } ${
          isScrolled
            ? 'bg-[#F5F1E9]/95 backdrop-blur-md py-3.5 border-b border-[#E8DFD1] text-[#29231F] shadow-[0_4px_24px_rgba(41,35,31,0.05)]'
            : 'bg-[#F5F1E9]/90 backdrop-blur-sm py-4 border-b border-[#E8DFD1]/60 text-[#29231F]'
        }`}
      >
        <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16 flex items-center justify-between gap-4">
          {/* Official Brand Identity (From PDF Logo & Profile) */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="flex items-center space-x-3 group focus:outline-none shrink-0"
            aria-label="KK Interior Design Studio - Return to top"
          >
            {/* Official KK Interior Design Studio Logo (Extracted from Profile PDF) */}
            <img
              src="/assets/kk-logo.png"
              alt="KK Interior Design Studio Official Logo"
              className="w-10 h-10 object-contain transition-transform duration-300 group-hover:scale-105 shrink-0"
            />

            <div className="flex flex-col whitespace-nowrap">
              <span className="font-serif text-sm sm:text-base xl:text-lg tracking-[0.04em] font-medium leading-none text-[#29231F]">
                KK Interior Design Studio
              </span>
              <span className="text-[9px] tracking-[0.18em] font-sans uppercase text-[#72563F] font-medium mt-1">
                Nashik &bull; Mumbai &bull; Thane
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 shrink-0" aria-label="Main menu">
            {navLinks.map((link) => {
              const active = isLinkActive(link.path);
              return (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative text-xs tracking-[0.14em] uppercase font-sans py-1 whitespace-nowrap transition-colors group ${
                    active
                      ? 'text-[#29231F] font-semibold'
                      : 'text-[#29231F]/75 hover:text-[#72563F] font-medium'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#72563F] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Action Suite */}
          <div className="hidden sm:flex items-center space-x-3 shrink-0">
            {/* Direct Phone / Office Line from PDF */}
            <a
              href="tel:+919765528013"
              className="hidden 2xl:inline-flex items-center space-x-1.5 text-xs font-sans text-[#72563F] hover:text-[#29231F] transition-colors whitespace-nowrap"
              title="Direct Studio Office Line"
            >
              <Phone className="w-3.5 h-3.5 text-[#A68B62] shrink-0" />
              <span className="font-medium tracking-wide">+91 97655 28013</span>
            </a>

            {/* Replay the opening film */}
            <button
              type="button"
              onClick={onReplayDoor}
              title="Replay the studio opening film"
              className="flex items-center space-x-1.5 text-[11px] tracking-wider uppercase font-sans py-2 px-3 text-[#29231F]/80 hover:text-[#29231F] border border-[#E8DFD1] hover:border-[#72563F] bg-white/60 hover:bg-white transition-all rounded-xs whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 text-[#72563F] shrink-0" />
              <span>Replay film</span>
            </button>

            {/* Book Consultation Primary Action */}
            <button
              type="button"
              onClick={() => {
                if (currentPath === '/contact') {
                  const formElem = document.getElementById('enquiry-form');
                  if (formElem) formElem.scrollIntoView({ behavior: 'smooth' });
                } else if (onNavigate) {
                  onNavigate('/contact');
                } else {
                  onOpenEnquiry();
                }
              }}
              className="inline-flex items-center space-x-2 text-[11px] tracking-[0.12em] uppercase font-sans px-4 py-2.5 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] transition-all duration-300 group font-medium shadow-xs rounded-xs whitespace-nowrap"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#E8DFD1] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation menu"
            className="lg:hidden p-2 text-[#29231F] hover:text-[#72563F] transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#29231F]/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#F5F1E9] p-8 flex flex-col justify-between transform transition-transform duration-500 ease-out border-l border-[#E8DFD1] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#E8DFD1]">
              <div className="flex items-center space-x-3">
                <img
                  src="/assets/kk-logo.png"
                  alt="KK Interior Design Studio Official Logo"
                  className="w-9 h-9 object-contain shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-serif text-base tracking-wider text-[#29231F]">
                    KK Interior Design
                  </span>
                  <span className="text-[9px] tracking-widest text-[#72563F] uppercase">
                    Nashik &bull; Mumbai &bull; Thane
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#29231F]/70 hover:text-[#29231F]"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav className="flex flex-col space-y-2 mt-8" aria-label="Mobile Navigation">
              {navLinks.map((link, idx) => {
                const active = isLinkActive(link.path);
                return (
                  <a
                    key={link.label}
                    href={link.path}
                    onClick={(e) => handleLinkClick(e, link)}
                    className={`group flex items-center justify-between text-base font-serif tracking-wide transition-colors py-3 border-b border-[#E8DFD1]/60 ${
                      active ? 'text-[#72563F] font-medium' : 'text-[#29231F] hover:text-[#72563F]'
                    }`}
                  >
                    <span className="flex items-center space-x-3">
                      <span className="text-xs font-sans text-[#A68B62] font-mono">0{idx + 1}</span>
                      <span className="text-lg">{link.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#72563F] group-hover:translate-x-0.5 transition-transform" />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer Details (PDF Contact) */}
          <div className="pt-6 border-t border-[#E8DFD1] space-y-4">
            <div className="space-y-1.5 text-xs font-sans text-[#29231F]/80">
              <p className="font-semibold text-[#29231F]">KK Interior Design Studio</p>
              <p className="text-[11px] leading-relaxed text-[#72563F]">
                15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik, Maharashtra
              </p>
              <p className="text-[11px] font-mono pt-1 text-[#29231F]">
                Tel: +91 97655 28013
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigate) onNavigate('/contact');
                else onOpenEnquiry();
              }}
              className="w-full py-3 bg-[#72563F] text-[#F5F1E9] text-xs uppercase tracking-widest font-sans font-medium flex items-center justify-center space-x-2 rounded-xs"
            >
              <span>Book Studio Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
