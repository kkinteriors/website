import type { EnquiryRecord } from '../types';
import { studioServices } from '../data/servicesData';

export const initialEnquiriesSeed: EnquiryRecord[] = [
  {
    id: 'enq-001',
    fullName: 'Ananya Singhania',
    email: 'ananya.s@singhaniagroup.com',
    phone: '+91 98110 44219',
    projectType: 'Residential Interiors',
    propertyLocation: 'Jor Bagh, New Delhi',
    approximateBudget: '₹1 Cr – ₹2.5 Cr',
    projectTimeline: 'Within 3 Months',
    message:
      'We recently acquired a 6,000 sq.ft duplex in Jor Bagh and want a calm, architectural interior emphasizing natural stone, custom walnut millwork, and subdued ambient lighting. Would love to schedule an introductory consultation with your creative director.',
    status: 'New',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
    admin_notes: 'High priority. Family residence. Reach out directly via phone.',
  },
  {
    id: 'enq-002',
    fullName: 'Vikramaditya Roy',
    email: 'v.roy@alibaugvillas.in',
    phone: '+91 98200 91820',
    projectType: 'Penthouse',
    propertyLocation: 'Worli Sea Face, Mumbai',
    approximateBudget: 'Above ₹2.5 Cr',
    projectTimeline: 'Within 6 Months',
    message:
      'Seeking full-scope architectural interior design for a triplex penthouse overlooking the Arabian Sea. We admire your use of raw lime plaster, travertine, and seamless floor transitions.',
    status: 'Meeting Scheduled',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(), // yesterday
    admin_notes: 'Meeting set for Thursday 4:00 PM at Mumbai studio office.',
  },
  {
    id: 'enq-003',
    fullName: 'Meera & Rohan Kothari',
    email: 'rohan.kothari@kothariart.org',
    phone: '+91 99201 55678',
    projectType: 'Living & Dining Spaces',
    propertyLocation: 'Koregaon Park, Pune',
    approximateBudget: '₹50L – ₹1 Cr',
    projectTimeline: 'Immediate',
    message:
      'We are looking to remodel our main formal living and dining pavilion (approx 1,800 sq.ft) with bespoke low-profile seating, custom brass lighting fixtures, and integrated art displays.',
    status: 'In Progress',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    admin_notes: 'Concept presentation prepared. Awaiting client feedback on wood finishes.',
  },
  {
    id: 'enq-004',
    fullName: 'Devendra Patel',
    email: 'devendra@patelholdings.ae',
    phone: '+971 50 482 9912',
    projectType: 'Commercial',
    propertyLocation: 'Bandra Kurla Complex, Mumbai',
    approximateBudget: 'Above ₹2.5 Cr',
    projectTimeline: 'Within 6 Months',
    message:
      'Private family office headquarters spanning 4,200 sq.ft. Needs discrete executive suites, board room with acoustic oak paneling, and an art-collector style lounge.',
    status: 'Contacted',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 120).toISOString(),
    admin_notes: 'Introductory phone call completed. Floor plans sent for initial study.',
  },
  {
    id: 'enq-005',
    fullName: 'Suhani Oberoi',
    email: 'suhani.oberoi@gmail.com',
    phone: '+91 97114 88320',
    projectType: 'Bespoke Architectural Millwork',
    propertyLocation: 'Golf Links, New Delhi',
    approximateBudget: '₹50L – ₹1 Cr',
    projectTimeline: 'Within 3 Months',
    message:
      'Enquiring about custom entrance doorways and architectural partition screens similar to the grand double entrance shown on your studio website.',
    status: 'Completed',
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 240).toISOString(),
    admin_notes: 'Design delivered and installed. Excellent client testimonial received.',
  },
];

export const initialProjectsSeed: any[] = [];

export const initialServicesSeed = studioServices.map((s, idx) => ({
  ...s,
  is_published: false,
  display_order: idx + 1,
  created_at: new Date(Date.now() - idx * 86400000 * 10).toISOString(),
  updated_at: new Date().toISOString(),
}));
