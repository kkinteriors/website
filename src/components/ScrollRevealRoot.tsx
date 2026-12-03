import { useEffect, useRef, type FC, type ReactNode } from 'react';

interface ScrollRevealRootProps {
  children: ReactNode;
}

export const ScrollRevealRoot: FC<ScrollRevealRootProps> = ({ children }) => {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const sections = root.querySelectorAll<HTMLElement>('section');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (motionPreference.matches || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    sections.forEach((section, index) => {
      section.classList.add('scroll-reveal-target');
      section.style.setProperty('--reveal-delay', `${Math.min((index % 4) * 70, 210)}ms`);
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="scroll-reveal-root">
      {children}
    </div>
  );
};
