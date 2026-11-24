import React, { useEffect } from 'react';
import { ArrowLeft, Shield, FileText } from 'lucide-react';
import type { SiteSettings } from '../types';

const CURRENT_YEAR = new Date().getFullYear();

interface LegalPageProps {
  type: 'privacy' | 'terms';
  settings: SiteSettings;
  onBackToSite: () => void;
  onSwitchType: (type: 'privacy' | 'terms') => void;
}

export const LegalPage: React.FC<LegalPageProps> = ({
  type,
  settings,
  onBackToSite,
  onSwitchType,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [type]);

  const isPrivacy = type === 'privacy';
  const contactEmail = settings.email || 'inquiries@kkinterior.co';
  const businessName = settings.businessName || 'KK Interiors & Designs';

  return (
    <div className="min-h-screen bg-[#F3F0E8] text-[#40352D] font-sans flex flex-col justify-between">
      {/* Sticky Minimal Top Header */}
      <header className="sticky top-0 z-30 bg-[#F3F0E8]/95 backdrop-blur-md border-b border-[#40352D]/12 px-6 sm:px-10 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#40352D] hover:text-[#777B65] transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Studio</span>
          </button>

          <div className="flex items-center space-x-4 text-xs tracking-wider uppercase font-sans">
            <button
              type="button"
              onClick={() => onSwitchType('privacy')}
              className={`pb-0.5 transition-colors ${
                isPrivacy
                  ? 'text-[#40352D] border-b border-[#777B65] font-medium'
                  : 'text-[#40352D]/60 hover:text-[#40352D]'
              }`}
            >
              Privacy Policy
            </button>
            <span className="text-[#40352D]/30">|</span>
            <button
              type="button"
              onClick={() => onSwitchType('terms')}
              className={`pb-0.5 transition-colors ${
                !isPrivacy
                  ? 'text-[#40352D] border-b border-[#777B65] font-medium'
                  : 'text-[#40352D]/60 hover:text-[#40352D]'
              }`}
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Legal Document Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 sm:px-10 py-12 sm:py-16">
        <div className="mb-8 pb-6 border-b border-[#40352D]/12">
          <div className="flex items-center space-x-2 text-xs tracking-wider uppercase font-sans text-[#777B65] mb-2.5">
            {isPrivacy ? (
              <Shield className="w-4 h-4 text-[#777B65]" />
            ) : (
              <FileText className="w-4 h-4 text-[#777B65]" />
            )}
            <span>{businessName} &bull; Legal Governance</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#40352D] font-light">
            {isPrivacy ? 'Privacy & Data Governance' : 'Terms & Conditions of Practice'}
          </h1>
          <p className="mt-2 text-xs text-[#40352D]/60 font-mono">
            Document Version 2026.1 &bull; Applicable Domain: https://kkinterior.co
          </p>
        </div>

        {isPrivacy ? (
          <div className="space-y-8 text-sm text-[#40352D]/85 leading-relaxed font-light">
            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                1. Information We Collect
              </h2>
              <p>
                When you submit an architectural or interior design enquiry through kkinterior.co, we collect the details you voluntarily provide: your full name, email address, telephone number, property location, project type, approximate budget, timeline, and spatial brief.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                2. Purpose &amp; Confidentiality
              </h2>
              <p>
                Your submitted spatial brief is treated with strict confidentiality. Information is used exclusively by KK Interiors &amp; Designs principal architects and project directors to evaluate project feasibility, prepare initial concept briefs, and contact you directly. We do not sell, rent, or trade client information to any third parties.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                3. Data Storage &amp; Security
              </h2>
              <p>
                Project enquiries are transmitted using HTTPS encryption and stored securely within our hosted PostgreSQL database protected by Row Level Security (RLS). Only authenticated studio administrators possess authorization to view customer enquiry records.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                4. Client Testimonials &amp; Imagery Consent
              </h2>
              <p>
                Client photographs and verified reflections published on our website are displayed solely with explicit written permission granted by the respective client upon completion of their residence.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                5. Contact Regarding Your Data
              </h2>
              <p>
                To request modification or deletion of your submitted project records, please contact our studio at{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[#40352D] underline decoration-[#777B65] underline-offset-4 hover:text-[#777B65]"
                >
                  {contactEmail}
                </a>{' '}
                or write to our registered studio atelier at {settings.address}.
              </p>
            </section>
          </div>
        ) : (
          <div className="space-y-8 text-sm text-[#40352D]/85 leading-relaxed font-light">
            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                1. Studio Engagement Terms
              </h2>
              <p>
                All spatial portfolios, project photographs, drawings, material boards, and architectural text presented on kkinterior.co are the intellectual property of KK Interiors &amp; Designs. They may not be reproduced without prior written studio consent.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                2. Estimates &amp; Project Consultations
              </h2>
              <p>
                Information and starting scopes on this website represent standard studio benchmarks. Definitive architectural proposals, fee schedules, project milestones, and deliverables are formalized through bespoke client agreements following an initial site consultation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                3. Demonstration Project Notices
              </h2>
              <p>
                Certain residential monographs on this platform serve demonstrative architectural purposes to illustrate studio design methodologies and spatial proportions, and are tailored to individual commissioned residences upon formal engagement.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="font-serif text-xl sm:text-2xl text-[#40352D] font-normal">
                4. Studio Contact for Legal Inquiries
              </h2>
              <p>
                For questions regarding these terms or studio intellectual property, contact{' '}
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[#40352D] underline decoration-[#777B65] underline-offset-4 hover:text-[#777B65]"
                >
                  {contactEmail}
                </a>{' '}
                at {settings.address}.
              </p>
            </section>
          </div>
        )}
      </main>

      {/* Minimal Legal Footer */}
      <footer className="bg-[#302E2A] text-[#D8CFC1]/70 py-5 px-6 border-t border-[#40352D]">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <span>
            &copy; {CURRENT_YEAR} {businessName}. All rights reserved.
          </span>
          <button
            type="button"
            onClick={onBackToSite}
            className="text-[#777B65] hover:text-[#F3F0E8] uppercase tracking-wider text-[11px]"
          >
            Back to Website
          </button>
        </div>
      </footer>
    </div>
  );
};
