import React, { useState, useEffect, useRef } from 'react';
import type { EnquiryFormData, EnquiryRecord, SiteSettings } from '../types';
import { submitEnquiry } from '../services/enquiriesService';
import { buildWhatsAppUrl, defaultSiteSettings } from '../services/settingsService';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  MapPin,
  Mail,
  Clock,
  Phone,
  MessageCircle,
} from 'lucide-react';

interface ContactSectionProps {
  initialProjectType?: string;
  settings?: SiteSettings;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialProjectType = '',
  settings = defaultSiteSettings,
}) => {
  const formLoadedAtRef = useRef<number>(Date.now());
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    projectType: initialProjectType || 'Residential Interiors',
    propertyLocation: '',
    approximateBudget: '₹50L – ₹1 Cr',
    projectTimeline: 'Within 3 Months',
    message: '',
  });

  useEffect(() => {
    if (initialProjectType) {
      setFormData((prev) => ({ ...prev, projectType: initialProjectType }));
    }
  }, [initialProjectType]);

  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedRecord, setSubmittedRecord] = useState<EnquiryRecord | null>(null);
  const [honeypot, setHoneypot] = useState<string>('');

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof EnquiryFormData, string>> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your phone or mobile number.';
    } else if (!/^[\d\s+\-()]{8,18}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number format.';
    }

    if (!formData.propertyLocation.trim()) {
      newErrors.propertyLocation = 'Please state your property city or neighborhood.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please share a brief summary of your spatial requirements (minimum 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Spam protection check (honeypot field & minimum human interaction dwell time)
    if (honeypot) {
      console.warn('Spam detected via honeypot.');
      return;
    }

    if (Date.now() - formLoadedAtRef.current < 1500) {
      setStatus('error');
      setErrorMessage('Please take a moment to review your enquiry details before submitting.');
      return;
    }

    if (status === 'submitting') {
      return;
    }

    if (!validate()) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const result = await submitEnquiry(formData);
      if (result.success && result.data) {
        setStatus('submitted');
        setSubmittedRecord(result.data);
      } else {
        setStatus('error');
        setErrorMessage(result.error || 'Failed to record your enquiry. Please check your connection and try again.');
      }
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err.message || 'An unexpected error occurred while connecting to the database.');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      projectType: 'Residential Interiors',
      propertyLocation: '',
      approximateBudget: '₹50L – ₹1 Cr',
      projectTimeline: 'Within 3 Months',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
    setSubmittedRecord(null);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#FAF8F5] text-[#26201C] relative overflow-hidden border-t border-[#DCD3C5]">
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 md:mb-18">
          <div className="flex items-center space-x-2.5 text-xs tracking-[0.2em] uppercase font-sans text-[#686F58] mb-3 font-medium">
            <span className="w-5 h-px bg-[#B46B4E]" />
            <span>Section 07 &bull; Initiate Dialogue</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#26201C] leading-tight">
            Start a conversation about your space.
          </h2>

          <p className="mt-3 font-sans text-sm sm:text-base text-[#26201C]/75 font-light leading-relaxed">
            Tell us about your property, your spatial brief, and the living environment you want to shape.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Architectural Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#DCD3C5] p-7 sm:p-10 shadow-sm rounded-xs">
            {status === 'submitted' && submittedRecord ? (
              <div className="space-y-5 py-4 animate-fadeIn">
                <div className="w-10 h-10 bg-[#26201C] text-[#FAF8F5] flex items-center justify-center rounded-none mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[#B46B4E]" />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#26201C] font-normal">
                    Thank you, {submittedRecord.fullName}.
                  </h3>
                  <span className="text-[10px] font-mono tracking-wider uppercase bg-[#B46B4E]/15 text-[#26201C] px-2 py-0.5 border border-[#B46B4E]/30 rounded-2xs">
                    ID: {submittedRecord.id.substring(0, 10)}
                  </span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#26201C]/80 leading-relaxed font-light">
                  Your project enquiry has been recorded in our database under status <span className="text-[#B46B4E] font-medium">&ldquo;{submittedRecord.status}&rdquo;</span>. Our studio team will review your requirements for <strong>{submittedRecord.propertyLocation}</strong> and be in touch within 24 to 48 hours.
                </p>

                {/* Structured Dossier Summary */}
                <div className="bg-[#FAF8F5] border-l-2 border-[#B46B4E] p-3.5 text-xs font-sans space-y-1 text-[#26201C]/85">
                  <div><strong>Reference ID:</strong> <span className="font-mono">{submittedRecord.id}</span></div>
                  <div><strong>Project Type:</strong> {submittedRecord.projectType}</div>
                  <div><strong>Location:</strong> {submittedRecord.propertyLocation}</div>
                  <div><strong>Approx. Budget:</strong> {submittedRecord.approximateBudget}</div>
                  <div><strong>Timeline:</strong> {submittedRecord.projectTimeline}</div>
                  <div><strong>Contact:</strong> {submittedRecord.email} &bull; {submittedRecord.phone}</div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans text-[#26201C] border-b border-[#26201C]/40 pb-0.5 hover:text-[#B46B4E] transition-colors"
                  >
                    <span>Submit another inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Error Banner */}
                {status === 'error' && errorMessage && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs font-sans flex items-start space-x-2 rounded-xs">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Enquiry Notice</p>
                      <p className="mt-0.5 text-red-700">{errorMessage}</p>
                    </div>
                  </div>
                )}

                {/* Honeypot anti-spam hidden field */}
                <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                  <label htmlFor="company_nickname">Do not fill this field</label>
                  <input
                    type="text"
                    id="company_nickname"
                    name="company_nickname"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                    Full Name <span className="text-[#B46B4E]">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                    }}
                    placeholder="Enter your full name"
                    className={`w-full px-3.5 py-2.5 bg-[#FAF8F5] border text-sm text-[#26201C] font-sans placeholder-[#26201C]/40 focus:outline-none transition-colors rounded-xs ${
                      errors.fullName ? 'border-red-600 focus:border-red-600' : 'border-[#DCD3C5] focus:border-[#B46B4E]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 font-sans flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Email & Phone Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                      Email Address <span className="text-[#B46B4E]">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: undefined });
                      }}
                      placeholder="e.g. name@domain.com"
                      className={`w-full px-3.5 py-2.5 bg-[#FAF8F5] border text-sm text-[#26201C] font-sans placeholder-[#26201C]/40 focus:outline-none transition-colors rounded-xs ${
                        errors.email ? 'border-red-600 focus:border-red-600' : 'border-[#DCD3C5] focus:border-[#B46B4E]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 font-sans flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                      Phone Number <span className="text-[#B46B4E]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 98765 43210"
                      className={`w-full px-3.5 py-2.5 bg-[#FAF8F5] border text-sm text-[#26201C] font-sans placeholder-[#26201C]/40 focus:outline-none transition-colors rounded-xs ${
                        errors.phone ? 'border-red-600 focus:border-red-600' : 'border-[#DCD3C5] focus:border-[#B46B4E]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 font-sans flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Type & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="projectType" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                      Project Type
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DCD3C5] text-sm text-[#26201C] font-sans focus:outline-none focus:border-[#B46B4E] rounded-xs"
                    >
                      <option value="Residential Interiors">Residential Interiors</option>
                      <option value="Living & Dining Spaces">Living &amp; Dining Spaces</option>
                      <option value="Master Bedroom Suites">Master Bedroom Suites</option>
                      <option value="Penthouse Architecture">Penthouse Architecture</option>
                      <option value="Bespoke Architectural Millwork">Bespoke Architectural Millwork</option>
                      <option value="Commercial / Boutique Studio">Commercial / Boutique Studio</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="propertyLocation" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                      Property Location <span className="text-[#B46B4E]">*</span>
                    </label>
                    <input
                      type="text"
                      id="propertyLocation"
                      value={formData.propertyLocation}
                      onChange={(e) => {
                        setFormData({ ...formData, propertyLocation: e.target.value });
                        if (errors.propertyLocation) setErrors({ ...errors, propertyLocation: undefined });
                      }}
                      placeholder="e.g. South Delhi, Gurgaon, Mumbai"
                      className={`w-full px-3.5 py-2.5 bg-[#FAF8F5] border text-sm text-[#26201C] font-sans placeholder-[#26201C]/40 focus:outline-none transition-colors rounded-xs ${
                        errors.propertyLocation ? 'border-red-600 focus:border-red-600' : 'border-[#DCD3C5] focus:border-[#B46B4E]'
                      }`}
                    />
                    {errors.propertyLocation && (
                      <p className="mt-1 text-xs text-red-600 font-sans flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.propertyLocation}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Budget & Timeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="approximateBudget" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                      Approximate Budget
                    </label>
                    <select
                      id="approximateBudget"
                      value={formData.approximateBudget}
                      onChange={(e) => setFormData({ ...formData, approximateBudget: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DCD3C5] text-sm text-[#26201C] font-sans focus:outline-none focus:border-[#B46B4E] rounded-xs"
                    >
                      <option value="₹25L – ₹50L">₹25L – ₹50L</option>
                      <option value="₹50L – ₹1 Cr">₹50L – ₹1 Cr</option>
                      <option value="₹1 Cr – ₹2.5 Cr">₹1 Cr – ₹2.5 Cr</option>
                      <option value="Above ₹2.5 Cr">Above ₹2.5 Cr</option>
                      <option value="Custom / Undetermined">Custom / Undetermined</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="projectTimeline" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                      Expected Timeline
                    </label>
                    <select
                      id="projectTimeline"
                      value={formData.projectTimeline}
                      onChange={(e) => setFormData({ ...formData, projectTimeline: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DCD3C5] text-sm text-[#26201C] font-sans focus:outline-none focus:border-[#B46B4E] rounded-xs"
                    >
                      <option value="Immediate / Ready for site">Immediate / Ready for site</option>
                      <option value="Within 3 Months">Within 3 Months</option>
                      <option value="3 to 6 Months">3 to 6 Months</option>
                      <option value="Early Planning / Under Construction">Early Planning / Under Construction</option>
                    </select>
                  </div>
                </div>

                {/* Message / Requirements */}
                <div>
                  <label htmlFor="message" className="block text-xs uppercase font-sans tracking-wider text-[#686F58] font-medium mb-1.5">
                    Spatial Brief &amp; Requirements <span className="text-[#B46B4E]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell us about the space, room layout, lifestyle preferences, and specific requirements..."
                    className={`w-full px-3.5 py-2.5 bg-[#FAF8F5] border text-sm text-[#26201C] font-sans placeholder-[#26201C]/40 focus:outline-none transition-colors rounded-xs ${
                      errors.message ? 'border-red-600 focus:border-red-600' : 'border-[#DCD3C5] focus:border-[#B46B4E]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 font-sans flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-3.5 bg-[#26201C] text-[#FAF8F5] text-xs tracking-wider uppercase font-sans font-medium hover:bg-[#B46B4E] disabled:opacity-50 transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#B46B4E] rounded-xs shadow-xs"
                  >
                    <span>{status === 'submitting' ? 'Submitting Enquiry...' : 'Send Enquiry'}</span>
                    <Send className="w-3.5 h-3.5 text-[#DCD3C5]" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Studio Information & Consultation Protocol */}
          <div className="lg:col-span-5 space-y-8 lg:pl-3">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#26201C] font-light mb-3">
                Studio Engagements
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#26201C]/75 leading-relaxed font-light">
                To maintain our uncompromising standard of craftsmanship and bespoke material detailing, KK Interiors &amp; Designs accepts a limited number of commissions each quarter.
              </p>
            </div>

            {/* Studio Contact Details */}
            <div className="space-y-5 pt-5 border-t border-[#DCD3C5]">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                    Studio Atelier
                  </span>
                  <span className="font-serif text-sm sm:text-base text-[#26201C]">
                    {settings.address && !settings.address.toLowerCase().includes('verify')
                      ? settings.address
                      : 'Studio consultations arranged by private appointment'}
                  </span>
                  <p className="text-[11px] text-[#26201C]/60 font-sans mt-0.5">
                    Consultations arranged by private appointment.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Mail className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                    Studio Inquiries
                  </span>
                  <a
                    href={`mailto:${settings.email}`}
                    className="font-serif text-sm sm:text-base text-[#26201C] hover:text-[#B46B4E] transition-colors"
                  >
                    {settings.email}
                  </a>
                  <p className="text-[11px] text-[#26201C]/60 font-sans mt-0.5">
                    Replies dispatched within 24 to 48 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Phone className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                    Telephone
                  </span>
                  {settings.phone &&
                  !settings.phone.toLowerCase().includes('placeholder') &&
                  !settings.phone.toLowerCase().includes('verify') &&
                  settings.phone.trim().length >= 7 ? (
                    <a
                      href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                      className="font-serif text-sm sm:text-base text-[#26201C] hover:text-[#B46B4E] transition-colors"
                    >
                      {settings.phone}
                    </a>
                  ) : (
                    <span className="font-sans text-xs sm:text-sm text-[#26201C]/70 italic">
                      Direct telephone provided upon consultation request
                    </span>
                  )}
                  <p className="text-[11px] text-[#26201C]/60 font-sans mt-0.5">
                    Available during consultation hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Clock className="w-4 h-4 text-[#B46B4E] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#686F58] font-medium">
                    Studio Hours
                  </span>
                  <span className="font-sans text-xs sm:text-sm text-[#26201C]">
                    {settings.businessHours && !settings.businessHours.toLowerCase().includes('placeholder')
                      ? settings.businessHours
                      : 'By scheduled appointment'}
                  </span>
                </div>
              </div>

              {(() => {
                const waUrl = settings.whatsappEnabled
                  ? buildWhatsAppUrl(
                      settings.whatsappNumber,
                      'Hello KK Interiors & Designs, I would like to discuss an interior design project.'
                    )
                  : null;
                if (!waUrl) return null;
                return (
                  <div className="pt-2">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 bg-[#FAF8F5] hover:bg-[#26201C] text-[#26201C] hover:text-[#FAF8F5] border border-[#DCD3C5] hover:border-[#26201C] text-xs tracking-wider uppercase font-sans font-medium transition-all duration-300 rounded-xs shadow-2xs"
                    >
                      <MessageCircle className="w-4 h-4 text-[#B46B4E]" />
                      <span>Direct WhatsApp Message</span>
                    </a>
                  </div>
                );
              })()}
            </div>

            {/* Architectural Quote Card */}
            <div className="p-5 bg-white border-l-2 border-[#B46B4E] border border-[#DCD3C5] rounded-xs shadow-2xs">
              <p className="font-serif italic text-sm sm:text-base text-[#26201C]/90">
                &ldquo;Architecture and interiors are the backdrop to your everyday memories and daily rituals.&rdquo;
              </p>
              <span className="block text-[10px] tracking-wider uppercase font-sans text-[#686F58] mt-2 font-medium">
                KK Interiors &amp; Designs &bull; Studio Direction
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
