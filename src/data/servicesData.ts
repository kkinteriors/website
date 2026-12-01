import type { Service } from '../types';

export const studioServices: Service[] = [
  {
    id: 'service-1',
    number: '01',
    title: 'Consultancy with Drawings',
    tagline: 'Complete architectural blueprints, layouts, and 3D interior design packages.',
    description:
      'Ideal for homeowners, developers, and commercial clients who already have their own contractors but require flawless architectural planning, space choreography, and detailed technical drawings.',
    scopeItems: [
      'Comprehensive 2D spatial layouts and partition plans',
      'High-resolution 3D photorealistic visualization perspectives',
      'Complete working drawings (civil, carpentry, and false ceiling details)',
      'Services drawings (electrical layouts, plumbing choreography, and HVAC conduit planning)',
    ],
    image: '/assets/projects/lw-salon-03-styling-perspective.jpg',
  },
  {
    id: 'service-2',
    number: '02',
    title: 'Consultancy with Supervision',
    tagline: 'Design blueprints paired with on-site milestone inspections and quality control.',
    description:
      'Combines complete drawing sets with dedicated on-site visits and material curation to ensure every detail drawn on paper is executed with precision by contractors.',
    scopeItems: [
      'Full 2D spatial floor plans and 3D perspective models',
      'Regular on-site supervision and execution milestone audits',
      'Material specification schedules (laminates, veneers, tiles, marbles, and glass)',
      'Hardware, lighting, and sanitaryware brand curation and approvals',
    ],
    image: '/assets/projects/lw-salon-06-wash-bay-wide.jpg',
  },
  {
    id: 'service-3',
    number: '03',
    title: 'Turnkey Project Execution',
    tagline: 'End-to-end design, material procurement, craftsmanship, and guaranteed handover.',
    description:
      'Our flagship full-spectrum service. From bare shell to hand-over, KK Interior Design Studio assumes 100% single-point accountability for materials, labour contracting, timelines, and craftsmanship.',
    scopeItems: [
      'Comprehensive 2D working drawings and 3D architectural renders',
      'Full-time site supervision and project manager assignment',
      'Premium material procurement with genuine quality assurance',
      'Guaranteed fixed completion timeline with strict delivery commitments',
      'Comprehensive labour contracting across carpentry, electrical, civil, and painting',
    ],
    image: '/assets/projects/lw-salon-12-reception-and-logo.jpg',
  },
  {
    id: 'service-4',
    number: '04',
    title: 'Residential Architecture & Interiors',
    tagline: 'Private villas, duplex penthouses, and residences designed for everyday living.',
    description:
      'Bespoke living environments crafted for private families. From grand entrance foyers with slatted teakwood paneling to master bedrooms with fluted acoustic headboards and modular kitchen workspaces.',
    scopeItems: [
      'Living room pavilions with custom media walls and acoustic wall treatments',
      'Master suites, guest retreats, and children study/loft bedrooms',
      'Modular kitchens with quartz/marble countertops and tall pantry cabinetry',
      'Pooja room sanctuaries with backlit mandir jaali and sacred niches',
      'Private terrace balcony gardens and custom bar counters',
    ],
    image: '/assets/projects/naturitual-01-main-salon-floor.jpg',
  },
  {
    id: 'service-5',
    number: '05',
    title: 'Commercial, Salons & Corporate Spaces',
    tagline: 'Atmospheric salons, boutique cafes, and executive commercial headquarters.',
    description:
      'High-traffic commercial interiors engineered for brand prestige and smooth customer flow. Trusted by Lookwell Salon, Panache Salon, The One Salon, Cafe House, and corporate executive suites.',
    scopeItems: [
      'Luxury salon ergonomics: halo-lit styling bays, wash recliners, and spa treatment suites',
      'Boutique cafes with linear ceiling lighting channels and customer seating planning',
      'Executive corporate offices with Calacatta marble desks and acoustic slatted partitions',
      'Apothecary product display towers and illuminated brand signage',
    ],
    image: '/assets/projects/lw-salon-02-styling-color-bar.jpg',
  },
];
