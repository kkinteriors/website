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
  ShieldCheck,
} from 'lucide-react';

interface ContactPageProps {
  settings?: SiteSettings;
  onOpenEnquiry?: (prefillType?: string) => void;
  onNavigate?: (path: string) => void;
  initialProjectType?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  settings = defaultSiteSettings,
  initialProjectType = '',
}) => {
  const formLoadedAtRef = useRef<number>(Date.now());
  const [formData, setFormData] = useState<EnquiryFormData>({
    fullName: '',
    email: '',
    phone: '',
    projectType: initialProjectType || 'Turnkey Project Execution',
    propertyLocation: '',
    approximateBudget: 'Custom / To Be Discussed',
    projectTimeline: 'Within 1–3 Months',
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

  const whatsappUrl = settings.whatsappEnabled
    ? buildWhatsAppUrl(
        settings.whatsappNumber || '+919765528013',
        'Hello KK Interior Design Studio, I would like to discuss an interior design project.'
      )
    : null;

  const studioPhone = settings.phone || '+91 97655 28013';
  const studioEmail =
    settings.email && settings.email !== 'inquiries@kkinterior.co'
      ? settings.email
      : 'kkinteriordesign37@gmail.com';
  const studioAddress =
    settings.address ||
    '15, 2nd Floor, SK Open Mall, Near BYK Signal, College Road, Nashik, Maharashtra';
  const verifiedBusinessHours = settings.businessHours?.trim() || '';

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof EnquiryFormData, string>> = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name (min 2 characters).';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim() || !/^[\d\s+\-()]{7,25}$/.test(formData.phone)) {
      newErrors.phone = 'Please provide a valid contact phone number.';
    }
    if (!formData.propertyLocation.trim() || formData.propertyLocation.trim().length < 2) {
      newErrors.propertyLocation = 'Please provide your property city or neighborhood.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please share a brief summary of your requirements (min 10 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot) return;

    if (Date.now() - formLoadedAtRef.current < 1200) {
      setStatus('error');
      setErrorMessage('Please take a moment to review your enquiry details before submitting.');
      return;
    }

    if (status === 'submitting' || !validate()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const result = await submitEnquiry(formData);
      if (result.success && result.data) {
        setStatus('submitted');
        setSubmittedRecord(result.data);
      } else {
        setStatus('error');
        setErrorMessage(
          result.error || 'Could not save enquiry. Please verify your details and try again.'
        );
      }
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err?.message || 'Unexpected error while submitting enquiry.');
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      projectType: 'Turnkey Project Execution',
      propertyLocation: '',
      approximateBudget: 'Custom / To Be Discussed',
      projectTimeline: 'Within 1–3 Months',
      message: '',
    });
    setErrors({});
    setStatus('idle');
    setErrorMessage('');
    setSubmittedRecord(null);
    formLoadedAtRef.current = Date.now();
  };

  const consultationSteps = [
    {
      step: '01',
      title: 'Brief Review',
      desc: 'Interior designers Koyal Garud and Kunal Garud review your location, service scope, and floor plan brief.',
    },
    {
      step: '02',
      title: 'Discovery Meeting',
      desc: 'Discuss your spatial needs, family or commercial workflow, and preferred engagement pathway.',
    },
    {
      step: '03',
      title: 'Site Evaluation',
      desc: 'Inspect lighting orientation, dimensions, and existing services before preparing drawings or turnkey proposals.',
    },
  ];

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#F5F1E9] text-[#29231F] min-h-screen relative">
      <div className="absolute inset-0 bg-plaster opacity-50 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-12 lg:px-20 xl:px-24">
        {/* Page Header */}
        <div className="flex items-center space-x-2.5 text-xs tracking-[0.22em] uppercase font-sans text-[#72563F] mb-5 pb-4 border-b border-[#E8DFD1] font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-[#72563F]" />
          <span>Contact Studio &bull; Start a Project</span>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#29231F] leading-[1.1] tracking-tight">
              Start an interior conversation with our studio.
            </h1>
            <p className="font-sans text-sm sm:text-base text-[#29231F]/80 font-light leading-relaxed max-w-2xl">
              Connect with founders Koyal Garud and Kunal Garud to discuss residential or commercial consultancy, architectural drawings, site supervision, or full turnkey execution.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={`tel:${studioPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center space-x-2 px-5 py-3 bg-white border border-[#E8DFD1] hover:border-[#72563F] text-xs font-sans uppercase tracking-wider text-[#29231F] font-medium rounded-xs transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#72563F]" />
              <span>Call {studioPhone}</span>
            </a>

            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-5 py-3 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] text-xs font-sans uppercase tracking-wider font-medium rounded-xs transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Studio</span>
              </a>
            )}
          </div>
        </div>

        {/* Balanced Full-Width Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN (5 cols): Studio Contact Details & Consultation Protocol */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E8DFD1] p-7 sm:p-8 rounded-xs space-y-6">
              <div className="border-b border-[#E8DFD1] pb-3 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#72563F] font-semibold">
                  Direct Studio Contact
                </span>
                <span className="font-mono text-[11px] text-[#A68B62]">NASHIK</span>
              </div>

              <div className="space-y-5 text-sm font-sans">
                <div className="flex items-start space-x-3.5">
                  <MapPin className="w-4 h-4 text-[#A68B62] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#72563F] font-semibold mb-0.5">
                      Office Address
                    </span>
                    <p className="text-[#29231F] leading-relaxed font-light text-xs sm:text-sm">
                      {studioAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Phone className="w-4 h-4 text-[#A68B62] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#72563F] font-semibold mb-0.5">
                      Office Telephone
                    </span>
                    <a
                      href={`tel:${studioPhone.replace(/\s+/g, '')}`}
                      className="text-[#29231F] hover:text-[#72563F] font-medium transition-colors"
                    >
                      {studioPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3.5">
                  <Mail className="w-4 h-4 text-[#A68B62] shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-wider text-[#72563F] font-semibold mb-0.5">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${studioEmail}`}
                      className="text-[#72563F] hover:text-[#29231F] underline underline-offset-2 transition-colors break-all"
                    >
                      {studioEmail}
                    </a>
                  </div>
                </div>

                {verifiedBusinessHours && (
                  <div className="flex items-start space-x-3.5">
                    <Clock className="w-4 h-4 text-[#A68B62] shrink-0 mt-1" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#72563F] font-semibold mb-0.5">
                        Studio Hours
                      </span>
                      <p className="text-xs sm:text-sm text-[#29231F]/85 font-light">
                        {verifiedBusinessHours}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {whatsappUrl && (
                <div className="pt-3 border-t border-[#E8DFD1] flex flex-col sm:flex-row gap-3">
                  <a
                    href={`tel:${studioPhone.replace(/\s+/g, '')}`}
                    className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3 border border-[#72563F]/40 hover:border-[#29231F] text-[#29231F] text-xs uppercase tracking-wider font-sans font-medium rounded-xs transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#72563F]" />
                    <span>Call Office</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center space-x-2 px-4 py-3 bg-[#72563F] hover:bg-[#29231F] text-[#F5F1E9] text-xs uppercase tracking-wider font-sans font-medium rounded-xs transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              )}
            </div>

            {/* Consultation Protocol Card */}
            <div className="bg-[#FAF8F5] border border-[#E8DFD1] p-7 sm:p-8 rounded-xs space-y-5">
              <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-3">
                <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#72563F] font-semibold">
                  Consultation Process
                </span>
                <span className="font-mono text-[11px] text-[#A68B62]">3 STEPS</span>
              </div>

              <div className="space-y-4">
                {consultationSteps.map((s) => (
                  <div key={s.step} className="flex items-start space-x-3.5">
                    <span className="font-mono text-sm text-[#72563F] font-semibold shrink-0 mt-0.5">
                      {s.step}
                    </span>
                    <div>
                      <h3 className="font-serif text-base text-[#29231F]">{s.title}</h3>
                      <p className="text-xs text-[#29231F]/75 font-sans font-light leading-relaxed mt-0.5">
                        {s.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E8DFD1] flex items-center space-x-2 text-[11px] text-[#72563F]">
                <ShieldCheck className="w-4 h-4 text-[#A68B62] shrink-0" />
                <span>Direct consultation with founders Koyal Garud &amp; Kunal Garud</span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Full-Sized Architectural Enquiry Form */}
          <div
            id="enquiry-form"
            className="lg:col-span-7 bg-white border border-[#E8DFD1] p-7 sm:p-10 rounded-xs"
          >
            <div className="border-b border-[#E8DFD1] pb-4 mb-6">
              <span className="text-xs uppercase tracking-[0.2em] font-sans text-[#72563F] font-semibold block mb-1">
                Project Enquiry Form
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#29231F]">
                Share Your Project Requirements
              </h2>
            </div>

            {status === 'submitted' && submittedRecord ? (
              <div className="space-y-5 py-4">
                <div className="w-11 h-11 bg-[#72563F] text-[#F5F1E9] flex items-center justify-center rounded-xs">
                  <CheckCircle2 className="w-6 h-6" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-serif text-2xl text-[#29231F] font-normal">
                    Thank you, {submittedRecord.fullName}.
                  </h3>
                  <span className="text-[11px] font-mono tracking-wider uppercase bg-[#F5F1E9] text-[#29231F] px-2.5 py-1 border border-[#E8DFD1] rounded-xs">
                    Ref: {submittedRecord.id.substring(0, 12)}
                  </span>
                </div>

                <p className="font-sans text-sm text-[#29231F]/80 leading-relaxed font-light">
                  Your project enquiry has been recorded. Our studio team will review your requirements for{' '}
                  <strong>{submittedRecord.propertyLocation}</strong> and reach out shortly.
                </p>

                <div className="bg-[#FAF8F5] border-l-2 border-[#72563F] p-5 text-xs font-sans space-y-1.5 text-[#29231F]/85">
                  <div>
                    <strong>Reference ID:</strong> <span className="font-mono">{submittedRecord.id}</span>
                  </div>
                  <div>
                    <strong>Service Scope:</strong> {submittedRecord.projectType}
                  </div>
                  <div>
                    <strong>Location:</strong> {submittedRecord.propertyLocation}
                  </div>
                  <div>
                    <strong>Budget Range:</strong> {submittedRecord.approximateBudget}
                  </div>
                  <div>
                    <strong>Timeline:</strong> {submittedRecord.projectTimeline}
                  </div>
                  <div>
                    <strong>Contact:</strong> {submittedRecord.email} &bull; {submittedRecord.phone}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center space-x-1.5 text-xs tracking-wider uppercase font-sans text-[#72563F] border-b border-[#72563F]/40 pb-0.5 hover:text-[#29231F] transition-colors"
                >
                  <span>Submit another enquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {status === 'error' && errorMessage && (
                  <div className="p-3.5 bg-red-50 border border-red-200 text-red-800 text-xs font-sans flex items-start space-x-2 rounded-xs">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Unable to Submit Enquiry</p>
                      <p className="mt-0.5 text-red-700">{errorMessage}</p>
                    </div>
                  </div>
                )}

                {/* Honeypot */}
                <div className="hidden" aria-hidden="true" style={{ display: 'none' }}>
                  <label htmlFor="company_nickname">Leave empty</label>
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

                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                  >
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
                    className={`w-full px-4 py-2.5 bg-[#FAF8F5] border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none rounded-xs ${
                      errors.fullName
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#E8DFD1] focus:border-[#72563F]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                    >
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
                      placeholder="name@example.com"
                      className={`w-full px-4 py-2.5 bg-[#FAF8F5] border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none rounded-xs ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#E8DFD1] focus:border-[#72563F]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                    >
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
                      placeholder="+91 98XXX XXXXX"
                      className={`w-full px-4 py-2.5 bg-[#FAF8F5] border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none rounded-xs ${
                        errors.phone
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#E8DFD1] focus:border-[#72563F]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                    >
                      Service Scope / Package
                    </label>
                    <select
                      id="projectType"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E8DFD1] text-sm text-[#29231F] font-sans focus:outline-none focus:border-[#72563F] rounded-xs"
                    >
                      <option value="Turnkey Project Execution">Turnkey Project Execution</option>
                      <option value="Consultancy with Drawings">Consultancy with Drawings</option>
                      <option value="Consultancy with Supervision">Consultancy with Supervision</option>
                      <option value="Silver Package">Silver Package Consultation</option>
                      <option value="Gold Package">Gold Package Consultation</option>
                      <option value="Platinum Package">Platinum Package Consultation</option>
                      <option value="Residential Interior Project">Residential Interior Project</option>
                      <option value="Commercial / Salon Project">Commercial / Salon Project</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="propertyLocation"
                      className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                    >
                      Property Location <span className="text-[#A68B62]">*</span>
                    </label>
                    <input
                      type="text"
                      id="propertyLocation"
                      value={formData.propertyLocation}
                      onChange={(e) => {
                        setFormData({ ...formData, propertyLocation: e.target.value });
                        if (errors.propertyLocation)
                          setErrors({ ...errors, propertyLocation: undefined });
                      }}
                      placeholder="City / Neighborhood (e.g. Nashik, Kalyan)"
                      className={`w-full px-4 py-2.5 bg-[#FAF8F5] border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none rounded-xs ${
                        errors.propertyLocation
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#E8DFD1] focus:border-[#72563F]'
                      }`}
                    />
                    {errors.propertyLocation && (
                      <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.propertyLocation}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="approximateBudget"
                      className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                    >
                      Estimated Budget
                    </label>
                    <select
                      id="approximateBudget"
                      value={formData.approximateBudget}
                      onChange={(e) =>
                        setFormData({ ...formData, approximateBudget: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E8DFD1] text-sm text-[#29231F] font-sans focus:outline-none focus:border-[#72563F] rounded-xs"
                    >
                      <option value="Custom / To Be Discussed">Custom / To Be Discussed</option>
                      <option value="₹15L – ₹30L">₹15L – ₹30L</option>
                      <option value="₹30L – ₹60L">₹30L – ₹60L</option>
                      <option value="₹60L – ₹1.2 Cr">₹60L – ₹1.2 Cr</option>
                      <option value="Above ₹1.2 Cr">Above ₹1.2 Cr</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectTimeline"
                      className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="projectTimeline"
                      value={formData.projectTimeline}
                      onChange={(e) =>
                        setFormData({ ...formData, projectTimeline: e.target.value })
                      }
                      className="w-full px-4 py-2.5 bg-[#FAF8F5] border border-[#E8DFD1] text-sm text-[#29231F] font-sans focus:outline-none focus:border-[#72563F] rounded-xs"
                    >
                      <option value="Immediate / Site Ready">Immediate / Site Ready</option>
                      <option value="Within 1–3 Months">Within 1–3 Months</option>
                      <option value="Within 3–6 Months">Within 3–6 Months</option>
                      <option value="Under Construction">Under Construction</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase font-sans tracking-wider text-[#72563F] font-semibold mb-1.5"
                  >
                    Project Brief &amp; Requirements <span className="text-[#A68B62]">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: undefined });
                    }}
                    placeholder="Share property type (residence, villa, salon, office), approximate rooms/scope, and any design requirements..."
                    className={`w-full px-4 py-2.5 bg-[#FAF8F5] border text-sm text-[#29231F] font-sans placeholder-[#29231F]/40 focus:outline-none rounded-xs ${
                      errors.message
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#E8DFD1] focus:border-[#72563F]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-red-600 flex items-center space-x-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 px-8 py-3.5 bg-[#72563F] text-[#F5F1E9] text-xs tracking-wider uppercase font-sans font-semibold hover:bg-[#29231F] disabled:opacity-50 transition-colors rounded-xs"
                  >
                    <span>
                      {status === 'submitting' ? 'Sending Enquiry...' : 'Submit Project Enquiry'}
                    </span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
