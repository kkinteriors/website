import type { ProcessStage } from '../types';

export const designProcessStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Discover',
    duration: 'Week 1 – 2',
    description:
      'We begin with an in-depth dialogue to understand your daily rituals, aesthetic affinities, functional requirements, and investment parameters. We conduct on-site laser measurements, evaluate natural daylight trajectories, and define the design scope.',
    deliverables: [
      'Lifestyle & functional brief documentation',
      'Site analysis & architectural solar path audit',
      'Feasibility & estimated timeline roadmap',
      'Initial spatial constraints & opportunities outline',
    ],
  },
  {
    step: '02',
    title: 'Conceptualise',
    duration: 'Week 3 – 5',
    description:
      'Developing the cohesive design narrative. We explore layout options through scaled 2D spatial plans, tactile material boards, and architectural sketches that capture the emotional atmosphere and flow of each space.',
    deliverables: [
      'Comprehensive 2D spatial zoning & furniture arrangements',
      'Art-directed mood boards & textural narratives',
      'Preliminary material board & hard finish selections',
      'Spatial lighting concept & atmosphere sketches',
    ],
  },
  {
    step: '03',
    title: 'Design & Detail',
    duration: 'Week 6 – 9',
    description:
      'Transforming concept into meticulous architectural drawings. Every joinery junction, stone seam, electrical outlet, and ceiling recess is drafted to millimeter precision, eliminating ambiguities during fabrication.',
    deliverables: [
      'Comprehensive architectural drawing set (GFC)',
      'Custom millwork, wardrobe & kitchen construction drawings',
      '3D photorealistic architectural visualizations',
      'Detailed Bill of Quantities (BOQ) & itemized specifications',
    ],
  },
  {
    step: '04',
    title: 'Execute',
    duration: 'Timeline varies by scope',
    description:
      'Translating drawings into physical reality. We coordinate closely with trusted contractors, specialized stone artisans, and master carpenters, conducting stringent periodic site quality audits at every milestone.',
    deliverables: [
      'Contractor coordination & technical design supervision',
      'Material sample approvals & joinery mock-up reviews',
      'Periodic on-site quality benchmarks & snagging inspections',
      'Budget tracking & procurement schedule monitoring',
    ],
  },
  {
    step: '05',
    title: 'Complete',
    duration: 'Final 2 Weeks',
    description:
      'The poetic culmination. Once primary installations are verified, our styling team installs bespoke furniture, positions curated decorative lighting, drapes hand-woven textiles, and styles original artworks for a seamless turnkey handover.',
    deliverables: [
      'Full white-glove styling & furniture placement',
      'Art hanging, acoustic tuning & botanical curation',
      'Comprehensive home maintenance & materials care manual',
      'Post-occupancy warranty & studio walk-through handover',
    ],
  },
];
