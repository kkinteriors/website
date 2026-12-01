export interface Project {
  id: string;
  slug: string;
  title: string;
  category: 'Residential' | 'Living & Dining' | 'Penthouse' | 'Commercial' | 'Bespoke';
  location: string;
  year: string;
  completionDate?: string;
  area: string;
  tagline: string;
  shortOverview?: string;
  description: string;
  concept: string;
  materials: string[];
  keyFeatures?: string[];
  heroImage: string;
  beforeImage?: string;
  afterImage?: string;
  videoUrl?: string;
  galleryImages: {
    url: string;
    caption: string;
    aspectRatio?: 'landscape' | 'portrait' | 'square';
  }[];
  featured: boolean;
  is_published?: boolean;
  display_order?: number;
  isArchivalRecord?: boolean;
  missingInformationNote?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  startingPrice?: string;
  scopeItems: string[];
  image: string;
  is_published?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  finish: string;
  image: string;
  tactileDescription: string;
  designRole: string;
  pairingNotes: string;
  is_published?: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  location: string;
  reviewDate: string;
  projectType: string;
  rating: number; // 1 to 5
  reviewText: string;
  projectId?: string;
  clientPhoto?: string;
  photoPermissionGranted?: boolean;
  isSampleTemplate?: boolean;
  is_published: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export interface StudioInfo {
  id: string;
  headline: string;
  introParagraph: string;
  philosophyText: string;
  approachText: string;
  commitmentText: string;
  whyChooseUsEnabled: boolean;
  whyChooseUsItems: WhyChooseItem[];
  updated_at?: string;
}

export interface ProjectVideo {
  id: string;
  title: string;
  projectId?: string;
  category: 'Before & After' | 'Room Transformation' | 'Site Walkthrough' | 'Material Showcase';
  aspectRatio: '16:9' | '9:16' | '1:1';
  videoUrl: string;
  thumbnailUrl: string;
  caption: string;
  durationLabel?: string;
  is_published: boolean;
  display_order?: number;
  created_at?: string;
  updated_at?: string;
}

export interface PackageFeature {
  id: string;
  packageId: string;
  featureText: string;
  included: boolean;
  note?: string;
  display_order?: number;
}

export interface PackageTier {
  id: string;
  slug: 'silver' | 'gold' | 'platinum' | string;
  name: string;
  subtitle: string;
  description: string;
  priceLabel: string;
  showPrice: boolean;
  statusNote?: string;
  scopeNote?: string;
  highlighted?: boolean;
  is_published: boolean;
  display_order?: number;
  features: PackageFeature[];
  updated_at?: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverables: string[];
}

export interface EnquiryFormData {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  propertyLocation: string;
  approximateBudget: string;
  projectTimeline: string;
  message: string;
}

export type EnquiryStatus =
  | 'New'
  | 'Contacted'
  | 'Meeting Scheduled'
  | 'In Progress'
  | 'Completed'
  | 'Not Proceeding';

export interface EnquiryRecord extends EnquiryFormData {
  id: string;
  created_at: string;
  status: EnquiryStatus;
  admin_notes?: string;
  updated_at?: string;
}

export interface AdminUser {
  id: string;
  email: string;
  role?: string;
}

export interface SiteSettings {
  id: string;
  businessName: string;
  websiteUrl: string;
  tagline: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  instagramUrl: string;
  pinterestUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  otherSocialLabel: string;
  otherSocialUrl: string;
  seoTitle: string;
  seoDescription: string;
  studioIntro: string;
  businessHours: string;
  whatsappEnabled: boolean;
  updated_at?: string;
}
