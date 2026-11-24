import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';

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
      if (window.scrollY > 30) {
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
    { label: 'Disciplines', path: '/services', isPage: true },
    { label: 'Portfolio', path: '/portfolio', isPage: true },
    { label: 'Materials', path: '/#materials', isPage: false, targetId: 'materials' },
    { label: 'Contact', path: '/contact', isPage: true },
  ];

  const handleLinkClick = (e: React.MouseEvent, item: typeof navLinks[0]) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (item.isPage) {
      if (onNavigate) {
        onNavigate(item.path);
      } else {
        window.history.pushState({}, '', item.path);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    } else if (item.targetId) {
      if (currentPath === '/') {
        const target = document.getElementById(item.targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        if (onNavigate) {
          onNavigate('/');
        } else {
          window.history.pushState({}, '', '/');
          window.dispatchEvent(new PopStateEvent('popstate'));
        }
        setTimeout(() => {
          const target = document.getElementById(item.targetId!);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
          }
        }, 150);
      }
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

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          !isVisible ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
        } ${
          isScrolled
            ? 'bg-[#FAF8F5]/92 backdrop-blur-md py-3.5 border-b border-[#DCD3C5]/70 text-[#26201C] shadow-[0_4px_20px_rgba(38,32,28,0.04)]'
            : 'bg-[#FAF8F5]/85 backdrop-blur-sm py-4 border-b border-[#DCD3C5]/40 text-[#26201C]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
          {/* Brand Identity / Monogram */}
          <a
            href="/"
            onClick={handleLogoClick}
            className="flex items-center space-x-3.5 group focus:outline-none"
            aria-label="KK Interiors & Designs - Return to top"
          >
            {/* Architectural Monogram Mark */}
            <div className="w-8 h-8 border border-[#26201C] bg-[#26201C] text-[#FAF8F5] flex items-center justify-center transition-colors shadow-xs group-hover:bg-[#B46B4E] group-hover:border-[#B46B4E]">
              <span className="font-serif text-xs tracking-wider font-medium">KK</span>
            </div>

            <div className="flex flex-col">
              <span className="font-serif text-[15px] sm:text-base tracking-[0.08em] font-medium uppercase leading-tight text-[#26201C]">
                KK Interiors
              </span>
              <span className="text-[9px] tracking-[0.24em] font-sans uppercase text-[#686F58] font-medium">
                &amp; Designs
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Clean & Editorial) */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main menu">
            {navLinks.map((link) => {
              const active = isLinkActive(link.path);
              return (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`relative text-[11px] tracking-[0.14em] uppercase font-sans py-1 transition-colors group ${
                    active
                      ? 'text-[#26201C] font-semibold'
                      : 'text-[#26201C]/75 hover:text-[#26201C] font-medium'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#B46B4E] transition-all duration-300 ${
                      active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Action Suite */}
          <div className="hidden sm:flex items-center space-x-3">
            {/* Replay Entrance Door Experience */}
            <button
              type="button"
              onClick={onReplayDoor}
              title="Experience 3D Architectural Entrance"
              className="flex items-center space-x-1.5 text-[11px] tracking-wider uppercase font-sans py-2 px-3 text-[#26201C]/70 hover:text-[#26201C] border border-[#DCD3C5] hover:border-[#26201C]/60 bg-white/40 hover:bg-white transition-all rounded-xs"
            >
              <Compass className="w-3.5 h-3.5 text-[#686F58]" />
              <span>Doorway</span>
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
              className="inline-flex items-center space-x-2 text-[11px] tracking-[0.12em] uppercase font-sans px-4 py-2.5 bg-[#26201C] text-[#FAF8F5] hover:bg-[#B46B4E] transition-all duration-300 group font-medium shadow-xs rounded-xs"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#DCD3C5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open mobile navigation menu"
            className="lg:hidden p-2 text-[#26201C] hover:text-[#B46B4E] transition-colors"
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
          className="absolute inset-0 bg-[#1F1B18]/60 backdrop-blur-xs"
          onClick={() => setMobileMenuOpen(false)}
        />

        <div
          className={`absolute top-0 right-0 bottom-0 w-full max-w-sm bg-[#FAF8F5] p-8 flex flex-col justify-between transform transition-transform duration-500 ease-out border-l border-[#DCD3C5] ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          {/* Drawer Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#DCD3C5]">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 border border-[#26201C] bg-[#26201C] text-[#FAF8F5] flex items-center justify-center font-serif text-xs">
                  KK
                </div>
                <div className="flex flex-col">
                  <span className="font-serif text-base tracking-wider text-[#26201C]">
                    KK Interiors
                  </span>
                  <span className="text-[9px] tracking-widest text-[#686F58] uppercase">
                    &amp; Designs
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 text-[#26201C]/70 hover:text-[#26201C]"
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
                    className={`group flex items-center justify-between text-base font-serif tracking-wide transition-colors py-2.5 border-b border-[#DCD3C5]/40 ${
                      active ? 'text-[#B46B4E] font-medium' : 'text-[#26201C] hover:text-[#B46B4E]'
                    }`}
                  >
                    <span className="flex items-center space-x-3">
                      <span className="text-xs font-sans text-[#686F58] font-mono">0{idx + 1}</span>
                      <span className="text-lg">{link.label}</span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#686F58] group-hover:translate-x-0.5 transition-transform" />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Drawer Footer Actions */}
          <div className="pt-6 border-t border-[#DCD3C5] flex flex-col space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onReplayDoor();
              }}
              className="flex items-center justify-center space-x-2 w-full py-2.5 border border-[#DCD3C5] text-[#26201C] text-xs tracking-wider uppercase font-sans hover:bg-white transition-colors"
            >
              <Compass className="w-4 h-4 text-[#686F58]" />
              <span>Re-enter 3D Doorway</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onNavigate) {
                  onNavigate('/contact');
                } else {
                  onOpenEnquiry();
                }
              }}
              className="flex items-center justify-center space-x-2 w-full py-3 bg-[#26201C] text-[#FAF8F5] text-xs tracking-wider uppercase font-sans hover:bg-[#B46B4E] transition-colors font-medium shadow-xs"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="text-center pt-2">
              <span className="text-[10px] tracking-wider uppercase font-sans text-[#686F58]">
                Architecture &bull; Interiors &bull; Craftsmanship
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
