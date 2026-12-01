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
    projectType: initialProjectType || 'Turnkey Project Execution',
    propertyLocation: '',
    approximateBudget: '₹25L – ₹50L',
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
      newErrors.phone = 'Please provide your contact number.';
    } else if (!/^[\d\s+\-()]{8,18}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number format.';
    }

    if (!formData.propertyLocation.trim()) {
      newErrors.propertyLocation = 'Please provide property city or location.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please share a brief summary of your project requirements (min 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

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
      projectType: 'Turnkey Project Execution',
      propertyLocation: '',
      approximateBudget: '₹25L – ₹50L',
      projectTimeline: 'Within 3 Months',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
    setSubmittedRecord(null);
  };

  const studioPhone = settings.phone || '+91 97655 28013';
  const studioEmail = settings.email || 'kkinteriordesign37@gmail.com';
  const studioAddress =
    settings.address ||
    '15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik, Maharashtra';

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsappNumber || '+919765528013',
    'Hello KK Interior Design Studio, I would like to discuss an interior project.'
  );

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#F5F1E9] text-[#29231F] relative overflow-hidden border-t border-[#E8DFD1]">
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Section Header */}
        <div className="max-w-3xl mb-14 md:mb-18">
          <div className="flex items-center space-x-2.5 text-xs tracking-[0.24em] uppercase font-sans text-[#72563F] mb-3 font-semibold">
            <span className="w-6 h-px bg-[#72563F]" />
            <span>Section 07 &bull; Direct Consultation</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#29231F] leading-tight">
            Start a conversation about your space.
          </h2>

          <p className="mt-3 font-sans text-sm sm:text-base text-[#29231F]/80 font-light leading-relaxed">
            Connect directly with founders Koyal Garud and Kunal Garud to discuss turnkey execution, design consultancy, or residential and commercial projects.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Architectural Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E8DFD1] p-7 sm:p-10 shadow-xs rounded-xs">
            {status === 'submitted' && submittedRecord ? (
              <div className="space-y-5 py-4 animate-fadeIn">
                <div className="w-10 h-10 bg-[#72563F] text-[#F5F1E9] flex items-center justify-center rounded-none mb-3">
                  <CheckCircle2 className="w-5 h-5 text-[#F5F1E9]" />
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#29231F] font-normal">
                    Thank you, {submittedRecord.fullName}.
                  </h3>
                  <span className="text-[10px] font-mono tracking-wider uppercase bg-[#E8DFD1] text-[#29231F] px-2 py-0.5 border border-[#A68B62]/40 rounded-2xs">
                    ID: {submittedRecord.id.substring(0, 10)}
                  </span>
                </div>

                <p className="font-sans text-xs sm:text-sm text-[#29231F]/80 leading-relaxed font-light">
                  Your project enquiry has been securely recorded. Our studio team will review your requirements for <strong>{submittedRecord.propertyLocation}</strong> and get in touch within 24 to 48 hours.
                </p>

                {/* Structured Dossier Summary */}
                <div className="bg-[#F5F1E9] border-l-2 border-[#72563F] p-4 text-xs font-sans space-y-1 text-[#29231F]/85">
                  <div><strong>Reference ID:</strong> <span className="font-mono">{submittedRecord.id}</span></div>
                  <div><strong>Service Scope:</strong> {submittedRecord.projectType}</div>
                  <div><strong>Location:</strong> {submittedRecord.propertyLocation}</div>
                  <div><strong>Budget:</strong> {submittedRecord.approximateBudget}</div>
                  <div><strong>Timeline:</strong> {submittedRecord.projectTimeline}</div>
                  <div><strong>Contact:</strong> {submittedRecord.email} &bull; {submittedRecord.phone}</div>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans text-[#72563F] border-b border-[#72563F]/40 pb-0.5 hover:text-[#29231F] transition-colors"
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
                  <label htmlFor="fullName" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                    Full Name <span className="text-[#A68B62]">*</span>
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
                    className={`w-full px-4 py-2.5 bg-[#F5F1E9]/40 border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none transition-colors rounded-xs ${
                      errors.fullName ? 'border-red-600 focus:border-red-600' : 'border-[#E8DFD1] focus:border-[#72563F]'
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
                    <label htmlFor="email" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                      Email Address <span className="text-[#A68B62]">*</span>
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
                      className={`w-full px-4 py-2.5 bg-[#F5F1E9]/40 border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none transition-colors rounded-xs ${
                        errors.email ? 'border-red-600 focus:border-red-600' : 'border-[#E8DFD1] focus:border-[#72563F]'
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
                    <label htmlFor="phone" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                      Phone Number <span className="text-[#A68B62]">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      placeholder="+91 97655 28013"
                      className={`w-full px-4 py-2.5 bg-[#F5F1E9]/40 border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none transition-colors rounded-xs ${
                        errors.phone ? 'border-red-600 focus:border-red-600' : 'border-[#E8DFD1] focus:border-[#72563F]'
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

                {/* Project Scope & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="projectType" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                      Service Scope
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F5F1E9]/40 border border-[#E8DFD1] text-sm text-[#29231F] font-sans focus:outline-none focus:border-[#72563F] rounded-xs"
                    >
                      <option value="Turnkey Project Execution">Turnkey Project Execution</option>
                      <option value="Consultancy with Drawings">Consultancy with Drawings</option>
                      <option value="Consultancy with Supervision">Consultancy with Supervision</option>
                      <option value="Residential Interior Architecture">Residential Interior Architecture</option>
                      <option value="Commercial & Salon Interiors">Commercial &amp; Salon Interiors</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="propertyLocation" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                      Property Location <span className="text-[#A68B62]">*</span>
                    </label>
                    <input
                      type="text"
                      id="propertyLocation"
                      value={formData.propertyLocation}
                      onChange={(e) => {
                        setFormData({ ...formData, propertyLocation: e.target.value });
                        if (errors.propertyLocation) setErrors({ ...errors, propertyLocation: undefined });
                      }}
                      placeholder="e.g. Nashik, Thane, Kalyan, Mumbai"
                      className={`w-full px-4 py-2.5 bg-[#F5F1E9]/40 border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none transition-colors rounded-xs ${
                        errors.propertyLocation ? 'border-red-600 focus:border-red-600' : 'border-[#E8DFD1] focus:border-[#72563F]'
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
                    <label htmlFor="approximateBudget" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                      Approximate Budget
                    </label>
                    <select
                      id="approximateBudget"
                      value={formData.approximateBudget}
                      onChange={(e) => setFormData({ ...formData, approximateBudget: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F5F1E9]/40 border border-[#E8DFD1] text-sm text-[#29231F] font-sans focus:outline-none focus:border-[#72563F] rounded-xs"
                    >
                      <option value="₹15L – ₹30L">₹15L – ₹30L</option>
                      <option value="₹30L – ₹60L">₹30L – ₹60L</option>
                      <option value="₹60L – ₹1.2 Cr">₹60L – ₹1.2 Cr</option>
                      <option value="Above ₹1.2 Cr">Above ₹1.2 Cr</option>
                      <option value="Custom / Undetermined">Custom / Undetermined</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="projectTimeline" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                      Expected Timeline
                    </label>
                    <select
                      id="projectTimeline"
                      value={formData.projectTimeline}
                      onChange={(e) => setFormData({ ...formData, projectTimeline: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#F5F1E9]/40 border border-[#E8DFD1] text-sm text-[#29231F] font-sans focus:outline-none focus:border-[#72563F] rounded-xs"
                    >
                      <option value="Immediate / Site Ready">Immediate / Site Ready</option>
                      <option value="Within 1–2 Months">Within 1–2 Months</option>
                      <option value="Within 3–6 Months">Within 3–6 Months</option>
                      <option value="Under Civil Construction">Under Civil Construction</option>
                    </select>
                  </div>
                </div>

                {/* Message / Requirements */}
                <div>
                  <label htmlFor="message" className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5">
                    Spatial Brief &amp; Requirements <span className="text-[#A68B62]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Tell us about your space, carpet area, lifestyle, specific room requirements, and design preferences..."
                    className={`w-full px-4 py-2.5 bg-[#F5F1E9]/40 border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none transition-colors rounded-xs ${
                      errors.message ? 'border-red-600 focus:border-red-600' : 'border-[#E8DFD1] focus:border-[#72563F]'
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
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-3.5 bg-[#72563F] text-[#F5F1E9] text-xs tracking-wider uppercase font-sans font-semibold hover:bg-[#29231F] disabled:opacity-50 transition-all duration-300 focus:outline-none rounded-xs shadow-xs"
                  >
                    <span>{status === 'submitting' ? 'Submitting Enquiry...' : 'Send Studio Enquiry'}</span>
                    <Send className="w-3.5 h-3.5 text-[#E8DFD1]" />
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Studio Information & Consultation Protocol */}
          <div className="lg:col-span-5 space-y-8 lg:pl-4">
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#29231F] font-light mb-3">
                Studio Engagements
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#29231F]/80 leading-relaxed font-light">
                To guarantee direct founder supervision, bespoke joinery precision, and uncompromising material provenance, KK Interior Design Studio handles every project with dedicated personal leadership.
              </p>
            </div>

            {/* Studio Contact Details */}
            <div className="space-y-5 pt-5 border-t border-[#E8DFD1]">
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-4 h-4 text-[#A68B62] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#72563F] font-semibold">
                    Studio Atelier
                  </span>
                  <span className="font-serif text-sm sm:text-base text-[#29231F] leading-snug block">
                    {studioAddress}
                  </span>
                  <p className="text-[11px] text-[#29231F]/60 font-sans mt-0.5">
                    Near BYK Signal, College Road, Nashik
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Mail className="w-4 h-4 text-[#A68B62] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#72563F] font-semibold">
                    Studio Inquiries
                  </span>
                  <a
                    href={`mailto:${studioEmail}`}
                    className="font-serif text-sm sm:text-base text-[#29231F] hover:text-[#72563F] transition-colors"
                  >
                    {studioEmail}
                  </a>
                  <p className="text-[11px] text-[#29231F]/60 font-sans mt-0.5">
                    Replies dispatched within 24 to 48 hours.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <Phone className="w-4 h-4 text-[#A68B62] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider font-sans text-[#72563F] font-semibold">
                    Direct Telephone
                  </span>
                  <a
                    href={`tel:${studioPhone.replace(/\s+/g, '')}`}
                    className="font-serif text-sm sm:text-base text-[#29231F] hover:text-[#72563F] transition-colors font-medium"
                  >
                    {studioPhone}
                  </a>
                  <p className="text-[11px] text-[#29231F]/60 font-sans mt-0.5">
                    Direct Studio Telephone
                  </p>
                </div>
              </div>

              {settings.businessHours && (
                <div className="flex items-start space-x-3.5">
                  <Clock className="w-4 h-4 text-[#A68B62] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider font-sans text-[#72563F] font-semibold">
                      Studio Hours
                    </span>
                    <span className="font-sans text-xs sm:text-sm text-[#29231F]">
                      {settings.businessHours}
                    </span>
                  </div>
                </div>
              )}

              {whatsappUrl && (
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 bg-[#72563F] text-[#F5F1E9] hover:bg-[#29231F] border border-[#72563F] text-xs tracking-wider uppercase font-sans font-medium transition-all duration-300 rounded-xs shadow-2xs"
                  >
                    <MessageCircle className="w-4 h-4 text-[#F5F1E9]" />
                    <span>WhatsApp Direct Consultation</span>
                  </a>
                </div>
              )}
            </div>

            {/* Architectural Quote Card */}
            <div className="p-5 bg-white border-l-2 border-[#72563F] border border-[#E8DFD1] rounded-xs shadow-2xs">
              <p className="font-serif italic text-sm sm:text-base text-[#29231F]">
                &ldquo;Architecture and interiors are the backdrop to your everyday memories and daily rituals.&rdquo;
              </p>
              <span className="block text-[10px] tracking-wider uppercase font-sans text-[#72563F] mt-2 font-semibold">
                Koyal Garud &amp; Kunal Garud &bull; Founders &amp; Interior Designers
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
