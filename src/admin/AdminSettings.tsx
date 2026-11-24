import React, { useState, useEffect } from 'react';
import type { SiteSettings } from '../types';
import { buildWhatsAppUrl } from '../services/settingsService';
import {
  Save,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Globe,
  ExternalLink,
} from 'lucide-react';

interface AdminSettingsProps {
  settings: SiteSettings;
  onSaveSettings: (updates: Partial<SiteSettings>) => Promise<{ success: boolean; error?: string }>;
}

export const AdminSettings: React.FC<AdminSettingsProps> = ({ settings, onSaveSettings }) => {
  const [form, setForm] = useState<SiteSettings>(settings);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveStatus('idle');
    setErrorMessage('');

    const res = await onSaveSettings(form);
    setIsSaving(false);

    if (res.success) {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 3500);
    } else {
      setSaveStatus('error');
      setErrorMessage(res.error || 'Could not update studio settings.');
    }
  };

  const previewWhatsAppUrl = form.whatsappEnabled
    ? buildWhatsAppUrl(
        form.whatsappNumber,
        'Hello KK Interiors & Designs, I would like to discuss an interior design project.'
      )
    : null;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl text-espresso font-light">
            Website Settings &amp; Contact Information
          </h1>
          <p className="text-xs font-sans text-taupe-dark mt-1">
            Update your studio phone number, WhatsApp chat link, email address, location, and business hours shown across the website.
          </p>
        </div>
      </div>

      {/* Status Messages */}
      {saveStatus === 'saved' && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-sans flex items-center space-x-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Website settings saved and updated across your public Contact section, Footer, and WhatsApp button.</span>
        </div>
      )}

      {saveStatus === 'error' && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 text-xs font-sans flex items-center space-x-2.5">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Card 1: Direct Contact & WhatsApp */}
        <div className="bg-white border border-espresso/15 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="border-b border-espresso/10 pb-3">
            <h2 className="font-serif text-xl text-espresso font-normal">
              Direct Contact &amp; WhatsApp Integration
            </h2>
            <p className="text-xs text-taupe-dark mt-0.5">
              Enter real, verified contact numbers including country code (for example: +91 98110 00000).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Phone className="w-3.5 h-3.5 text-brass" />
                <span>Studio Telephone Number</span>
                {!form.phone && (
                  <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 border border-amber-200">
                    Pending Verification
                  </span>
                )}
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 98110 XXXXX"
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <MessageCircle className="w-3.5 h-3.5 text-brass" />
                <span>WhatsApp Business Number (with country code)</span>
              </label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                placeholder="e.g. +91 98110 XXXXX"
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
              <p className="text-[11px] text-taupe-dark mt-1">
                Leave blank until verified. When filled, visitors see a discrete WhatsApp button on your site.
              </p>
            </div>

            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Mail className="w-3.5 h-3.5 text-brass" />
                <span>Inquiries Email Address</span>
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="inquiries@kkinterior.co"
                required
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Clock className="w-3.5 h-3.5 text-brass" />
                <span>Business Operating Hours</span>
                {!form.businessHours && (
                  <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 border border-amber-200">
                    Pending Verification
                  </span>
                )}
              </label>
              <input
                type="text"
                value={form.businessHours}
                onChange={(e) => setForm({ ...form, businessHours: e.target.value })}
                placeholder="Monday — Friday: 10:00 AM – 6:30 PM IST"
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-espresso/10">
            <label className="flex items-center space-x-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.whatsappEnabled}
                onChange={(e) => setForm({ ...form, whatsappEnabled: e.target.checked })}
                className="w-4 h-4 accent-espresso"
              />
              <span className="text-xs font-sans text-espresso font-medium">
                Show WhatsApp direct chat button on public website (when number is configured)
              </span>
            </label>

            {previewWhatsAppUrl && (
              <a
                href={previewWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-sans text-brass hover:text-espresso underline underline-offset-4"
              >
                <span>Test WhatsApp Link</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>

        {/* Card 2: Studio Identity, Address & Social */}
        <div className="bg-white border border-espresso/15 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="border-b border-espresso/10 pb-3">
            <h2 className="font-serif text-xl text-espresso font-normal">
              Studio Identity, Address &amp; Social Profiles
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                Business Display Name
              </label>
              <input
                type="text"
                value={form.businessName}
                onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                required
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                Studio Tagline
              </label>
              <input
                type="text"
                value={form.tagline}
                onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
              <MapPin className="w-3.5 h-3.5 text-brass" />
              <span>Studio Address / Cities Served</span>
              {!form.address && (
                <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 border border-amber-200">
                  Pending Verification
                </span>
              )}
            </label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Full studio street address, city, state"
              className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Globe className="w-3.5 h-3.5 text-brass" />
                <span>Instagram Profile URL</span>
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
                placeholder="https://instagram.com/kkinteriors..."
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Globe className="w-3.5 h-3.5 text-brass" />
                <span>Pinterest / Press Profile URL</span>
              </label>
              <input
                type="url"
                value={form.pinterestUrl}
                onChange={(e) => setForm({ ...form, pinterestUrl: e.target.value })}
                placeholder="https://pinterest.com/..."
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Globe className="w-3.5 h-3.5 text-brass" />
                <span>Facebook Profile URL</span>
              </label>
              <input
                type="url"
                value={form.facebookUrl}
                onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
                placeholder="https://facebook.com/..."
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="flex items-center space-x-1.5 text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                <Globe className="w-3.5 h-3.5 text-brass" />
                <span>YouTube Channel URL</span>
              </label>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => setForm({ ...form, youtubeUrl: e.target.value })}
                placeholder="https://youtube.com/@..."
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                Other Social Platform Label
              </label>
              <input
                type="text"
                value={form.otherSocialLabel}
                onChange={(e) => setForm({ ...form, otherSocialLabel: e.target.value })}
                placeholder="e.g. LinkedIn or Houzz"
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
                Other Social Platform URL
              </label>
              <input
                type="url"
                value={form.otherSocialUrl}
                onChange={(e) => setForm({ ...form, otherSocialUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-espresso/10 space-y-4">
            <h3 className="font-serif text-lg text-espresso">
              Canonical Domain &amp; Search Engine Metadata
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Production Domain URL
                </label>
                <input
                  type="url"
                  value={form.websiteUrl}
                  onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
                  placeholder="https://kkinterior.co"
                  className="w-full px-4 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                  Homepage SEO Title
                </label>
                <input
                  type="text"
                  value={form.seoTitle}
                  onChange={(e) => setForm({ ...form, seoTitle: e.target.value })}
                  className="w-full px-4 py-2 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-1.5">
                Homepage Meta Description
              </label>
              <textarea
                rows={2}
                value={form.seoDescription}
                onChange={(e) => setForm({ ...form, seoDescription: e.target.value })}
                className="w-full p-3 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-ultra font-sans text-espresso mb-2">
              Footer Studio Introduction
            </label>
            <textarea
              rows={3}
              value={form.studioIntro}
              onChange={(e) => setForm({ ...form, studioIntro: e.target.value })}
              className="w-full p-3 bg-[#FAF8F5] border border-espresso/20 text-xs font-sans text-espresso focus:outline-none focus:border-espresso"
            />
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center space-x-2 px-8 py-3 bg-espresso hover:bg-espresso-light text-ivory text-xs font-sans uppercase tracking-ultra font-medium disabled:opacity-50 transition-colors"
          >
            <Save className="w-4 h-4 text-brass" />
            <span>{isSaving ? 'Saving Settings...' : 'Save Website Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
