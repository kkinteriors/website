import React from 'react';
import { ContactSection } from '../components/ContactSection';
import type { SiteSettings } from '../types';
import { Mail, Clock, MessageCircle, MapPin, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl } from '../services/settingsService';

interface ContactPageProps {
  settings?: SiteSettings;
  onOpenEnquiry?: (prefillType?: string) => void;
  onNavigate?: (path: string) => void;
  initialProjectType?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  settings,
  initialProjectType,
}) => {
  const whatsappUrl = settings?.whatsappEnabled
    ? buildWhatsAppUrl(
        settings.whatsappNumber,
        'Hello KK Interiors & Designs, I would like to discuss an interior architecture commission.'
      )
    : null;

  const consultationSteps = [
    {
      step: '01',
      title: 'Inquiry Review',
      desc: 'Our design leadership reviews your floorplans, site location, and requirements within 24 hours.',
    },
    {
      step: '02',
      title: 'Discovery Dialogue',
      desc: 'A dedicated 30-minute consultation to understand your aesthetic aspirations, lifestyle rhythms, and timeline.',
    },
    {
      step: '03',
      title: 'Spatial Site Appraisal',
      desc: 'On-site structural evaluation to study natural daylight orientation, ceiling heights, and civil opportunities.',
    },
    {
      step: '04',
      title: 'Architectural Proposal',
      desc: 'Itemized design proposal outlining scope of practice, 3D simulation milestones, and transparent fees.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F5] text-[#26201C] min-h-screen">
      {/* Background Plaster Texture */}
      <div className="absolute inset-0 bg-plaster opacity-60 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Page Header */}
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.24em] uppercase font-sans text-[#686F58] mb-6 pb-4 border-b border-[#DCD3C5]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B46B4E]" />
          <span>Atelier Inquiries &bull; Private Consultations</span>
        </div>

        <div className="max-w-4xl space-y-6 mb-16 sm:mb-20">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#26201C] leading-[1.12] tracking-tight">
            Start an architectural conversation with KK Interiors &amp; Designs.
          </h1>
          <p className="font-sans text-base sm:text-lg text-[#26201C]/80 font-light leading-relaxed max-w-3xl">
            Whether embarking on a full residential transformation, a bespoke penthouse, or custom artisan millwork, our atelier welcomes your inquiry.
          </p>
        </div>

        {/* 4-Step Consultation Process Cards */}
        <div className="mb-20">
          <div className="flex items-center justify-between pb-3 mb-8 border-b border-[#DCD3C5]">
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium">
              Consultation Protocol &bull; What to Expect
            </span>
            <span className="text-xs font-mono text-[#686F58]">STEPS 01 — 04</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {consultationSteps.map((s) => (
              <div
                key={s.step}
                className="bg-white/70 border border-[#DCD3C5] p-6 rounded-xs shadow-xs space-y-3"
              >
                <span className="font-mono text-xl text-[#B46B4E] font-light">{s.step}</span>
                <h3 className="font-serif text-lg text-[#26201C]">{s.title}</h3>
                <p className="text-xs text-[#26201C]/75 font-sans font-light leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Direct Reach & Commitments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          <div className="lg:col-span-4 bg-[#F4EFE6] border border-[#DCD3C5] p-8 rounded-xs space-y-6">
            <span className="text-[10px] uppercase tracking-[0.2em] font-sans text-[#686F58] font-medium block">
              Direct Atelier Contacts
            </span>

            <div className="space-y-4 text-xs font-sans">
              <div className="flex items-start space-x-3 text-[#26201C]/80">
                <Mail className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-[#26201C]">Studio Email</span>
                  <a
                    href={`mailto:${settings?.email || 'inquiries@kkinterior.co'}`}
                    className="text-[#26201C] hover:text-[#B46B4E] transition-colors underline underline-offset-2"
                  >
                    {settings?.email || 'inquiries@kkinterior.co'}
                  </a>
                </div>
              </div>

              {whatsappUrl && (
                <div className="flex items-start space-x-3 text-[#26201C]/80">
                  <MessageCircle className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-medium text-[#26201C]">Verified WhatsApp</span>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#B46B4E] hover:text-[#26201C] transition-colors font-medium underline underline-offset-2"
                    >
                      Connect on WhatsApp &rarr;
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start space-x-3 text-[#26201C]/80">
                <Clock className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-[#26201C]">Atelier Working Hours</span>
                  <span>{settings?.businessHours || 'Monday – Saturday: 10:00 AM – 7:00 PM'}</span>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-[#26201C]/80">
                <MapPin className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-[#26201C]">Studio Appointments</span>
                  <span>{settings?.address || 'Private studio meetings arranged upon confirmed consultation.'}</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCD3C5] flex items-center space-x-2 text-[11px] text-[#686F58]">
              <ShieldCheck className="w-4 h-4 text-[#B46B4E] shrink-0" />
              <span>Strict client privacy &amp; NDA available on request</span>
            </div>
          </div>

          <div className="lg:col-span-8">
            {/* The Verified Contact & Consultation Form */}
            <ContactSection
              initialProjectType={initialProjectType || 'Residential Interiors'}
              settings={settings}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
