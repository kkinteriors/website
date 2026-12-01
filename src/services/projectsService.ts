import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import type { Project } from '../types';

const LOCAL_STORAGE_KEY = 'kk_projects_store_v4';

export const defaultRealProjects: Project[] = [
  {
    id: 'project-lookwell-mulund',
    slug: 'lookwell-salon-mulund',
    title: 'Lookwell Luxury Salon & Spa — Mulund',
    category: 'Commercial',
    location: 'Mulund, Thane, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Arched brass-framed mirrors, warm timber rafters, and luxury marble salon floor.',
    shortOverview: 'Commercial salon and spa interior for Lookwell in Mulund featuring arched halo mirrors, hexagonal illuminated reception desk, and private spa treatment suites.',
    description: 'Designed and executed for Lookwell Salon & Spa in Mulund, Thane. Features full-height arched brass mirrors with warm perimeter halo lighting, custom geometric jaali dividers, an illuminated hexagonal reception counter, Naturitual glass partition suite, twin shampoo wash recliners, and calm treatment rooms.',
    concept: 'Luminous contemporary commercial elegance uniting veined white marble flooring with arched brass silhouettes and warm oak rafters.',
    materials: ['Veined White Marble Tile', 'Brushed Brass Mirror Frames', 'Warm Timber Rafters', 'Geometric Lattice Screen'],
    keyFeatures: [
      'Tall arched brass styling mirrors with perimeter halo illumination',
      'Custom illuminated hexagonal geometric reception counter & oak canopy rafters',
      'Naturitual acoustic glass salon suite & twin hair wash recliners',
      'Private aesthetic & spa rooms with warm patterned wallcoverings and floating walnut shelves'
    ],
    heroImage: '/assets/extracted_pdf/page_65_img_01.jpg',
    beforeImage: '',
    afterImage: '/assets/extracted_pdf/page_66_img_02.jpg',
    videoUrl: '',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_65_img_01.jpg', caption: 'Lookwell Mulund — Arched Brass Mirrors, Wash Bay & Salon Floor' },
      { url: '/assets/extracted_pdf/page_62_img_01.jpg', caption: 'Lookwell Mulund — Illuminated Storefront Facade & Timber Rafters' },
      { url: '/assets/extracted_pdf/page_63_img_01.jpg', caption: 'Lookwell Mulund — Hexagonal Backlit Reception Counter & LW Signage' },
      { url: '/assets/extracted_pdf/page_63_img_02.jpg', caption: 'Lookwell Mulund — Waiting Lounge Corner & Pendant Chandelier' },
      { url: '/assets/extracted_pdf/page_64_img_01.jpg', caption: 'Lookwell Mulund — Main Styling Floor & Naturitual Glass Partition' },
      { url: '/assets/extracted_pdf/page_66_img_01.jpg', caption: 'Lookwell Mulund — Entrance Lattice Partition & Styling Zone' },
      { url: '/assets/extracted_pdf/page_67_img_01.jpg', caption: 'Lookwell Mulund — Private Treatment Room & Walnut Floating Shelves' },
      { url: '/assets/extracted_pdf/page_67_img_02.jpg', caption: 'Lookwell Mulund — Private Therapy Bed & Vanity Counter' },
    ],
    featured: true,
    is_published: true,
    display_order: 1,
  },
  {
    id: 'project-aditya-kelkar-empirior',
    slug: 'the-empirior-mr-aditya-kelkar',
    title: 'Mr. Aditya Kelkar — The Empirior',
    category: 'Residential',
    location: 'The Empirior, Nashik, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Tufted classical upholstery, travertine marble floors, and custom illuminated joinery.',
    shortOverview: 'Complete residential interior commission for Mr. Aditya Kelkar at The Empirior, Nashik.',
    description: 'Sculpted around generous natural daylight and refined family living at The Empirior in Nashik. Features formal chesterfield living seating, moulded ivory wall panels with a backlit circular mirror, custom illuminated under-stair home bar, sleek gloss modular kitchen, study nook, and tailored bedroom suites.',
    concept: 'Neoclassical wall mouldings harmonized with contemporary linear illumination and warm timber accents.',
    materials: ['Polished Travertine Marble', 'Ivory Wall Mouldings', 'Bronze Bevelled Mirror', 'Warm Oak Veneer'],
    keyFeatures: [
      'Formal living room with moulded wall panelling and backlit circular mirror',
      'Custom illuminated bar and crockery showcase integrated beside the staircase',
      'Upper family lounge with linear recessed ceiling lights and fluted TV console',
      'Sleek taupe modular kitchen, study alcove, and upholstered bedroom suites'
    ],
    heroImage: '/assets/extracted_pdf/page_07_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_07_img_01.jpg', caption: 'The Empirior — Formal Living Pavilion & Chesterfield Seating' },
      { url: '/assets/extracted_pdf/page_08_img_01.jpg', caption: 'The Empirior — Backlit Circular Mirror & Moulded Wall Elevation' },
      { url: '/assets/extracted_pdf/page_06_img_02.jpg', caption: 'The Empirior — Foyer Lounge with Diamond Bronze Mirror & Fluted Wall' },
      { url: '/assets/extracted_pdf/page_09_img_01.jpg', caption: 'The Empirior — Illuminated Home Bar & Display Crockery Unit' },
      { url: '/assets/extracted_pdf/page_10_img_01.jpg', caption: 'The Empirior — Upper Family Lounge & Linear Ceiling Lighting' },
      { url: '/assets/extracted_pdf/page_11_img_02.jpg', caption: 'The Empirior — Cane-Back Lounge Chairs & Slatted Timber Ceiling' },
      { url: '/assets/extracted_pdf/page_12_img_01.jpg', caption: 'The Empirior — U-Shaped Modular Kitchen & Built-In Appliance Tower' },
      { url: '/assets/extracted_pdf/page_13_img_01.jpg', caption: 'The Empirior — Kids Study Desk & Floor-to-Ceiling Mirror Wall' },
      { url: '/assets/extracted_pdf/page_14_img_01.jpg', caption: 'The Empirior — Master Bedroom with Vertical-Channelled Headboard' },
      { url: '/assets/extracted_pdf/page_15_img_01.jpg', caption: 'The Empirior — Guest Bedroom with Pendant Luminaires' },
    ],
    featured: true,
    is_published: true,
    display_order: 2,
  },
  {
    id: 'project-pavanpreet-villa',
    slug: 'pavanpreet-villa-estate',
    title: 'Pavanpreet Villa (Bunglow)',
    category: 'Residential',
    location: 'Nashik, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Brass-framed bronze mirrors, velvet living suites, and bespoke residential joinery.',
    shortOverview: 'Complete residential bungalow interior in Nashik showcasing custom metalwork partitions, curated wall art, and tailored bedrooms.',
    description: 'Designed as a vibrant multi-room residential bungalow in Nashik, Pavanpreet Villa unites warm recessed ceiling coves, brass-framed mirror console partitions, deep forest-green and teal living seating, bespoke bedroom headboards, and an integrated mandir unit.',
    concept: 'Bold jewel-toned textiles balanced against crisp ivory surfaces, botanical wallcoverings, and brass accents.',
    materials: ['Brushed Brass Partitions', 'Bronze-Tinted Mirror', 'Velvet Upholstery', 'Fluted Wall Panels'],
    keyFeatures: [
      'Grand foyer brass-framed mirror console and sage fluted TV wall',
      'Formal dining bay with vertical mirror screens and sculptural wall art',
      'Multiple customized bedroom suites with under-bed lighting and study units',
      'Dedicated backlit pooja mandir integrated cleanly within storage joinery'
    ],
    heroImage: '/assets/extracted_pdf/page_29_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_29_img_01.jpg', caption: 'Pavanpreet Villa — Living Pavilion & Brass Mirror Console' },
      { url: '/assets/extracted_pdf/page_30_img_01.jpg', caption: 'Pavanpreet Villa — Formal Lounge & Dining Threshold' },
      { url: '/assets/extracted_pdf/page_28_img_01.jpg', caption: 'Pavanpreet Villa — Dining Bay & Vertical Mirror Screen' },
      { url: '/assets/extracted_pdf/page_27_img_02.jpg', caption: 'Pavanpreet Villa — Sage Fluted Media Wall & Console' },
      { url: '/assets/extracted_pdf/page_33_img_01.jpg', caption: 'Pavanpreet Villa — Guest Bedroom with Wall Mouldings & Tray Ceiling' },
      { url: '/assets/extracted_pdf/page_31_img_01.jpg', caption: 'Pavanpreet Villa — Master Bedroom Suite with Moulded Backdrop' },
      { url: '/assets/extracted_pdf/page_32_img_01.jpg', caption: 'Pavanpreet Villa — Study Suite with Track Spotlights & Desk' },
      { url: '/assets/extracted_pdf/page_34_img_01.jpg', caption: 'Pavanpreet Villa — Mauve Upholstered Bedhead & Lit Side Niches' },
      { url: '/assets/extracted_pdf/page_35_img_02.jpg', caption: 'Pavanpreet Villa — Integrated Pooja Mandir & Full-Height Cabinetry' },
    ],
    featured: true,
    is_published: true,
    display_order: 3,
  },
  {
    id: 'project-atul-sargar-hari-vihar',
    slug: 'hari-vihar-mr-atul-sargar',
    title: 'Mr. Atul Sargar — Hari Vihar',
    category: 'Residential',
    location: 'Hari Vihar, Kalyan, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Slatted timber ceilings, marble-clad TV wall, backlit bar counter, and tailored rooms.',
    shortOverview: 'Complete apartment interior for Mr. Atul Sargar at Hari Vihar, Kalyan.',
    description: 'Comprehensive residential transformation at Hari Vihar featuring a louvered timber entrance vestibule, slatted wood ceiling flowing into a veined marble TV wall, illuminated home bar counter, bevelled diamond-mirror dining bay, and custom bedrooms.',
    concept: 'Warm timber battens and luminous marble surfaces paired with classic moulded reception seating.',
    materials: ['Slatted Timber Battens', 'Veined Marble Cladding', 'Bevelled Diamond Mirror', 'Warm LED Cove Strips'],
    keyFeatures: [
      'Louvered entrance foyer with vertical mirror accents and recessed display niches',
      'Floor-to-ceiling slatted wood paneling & marble TV feature wall',
      'Backlit home bar counter with brass shelving and bar seating',
      'Diamond-mirror formal dining space and bay-window seated bedrooms'
    ],
    heroImage: '/assets/extracted_pdf/page_24_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_24_img_01.jpg', caption: 'Hari Vihar — Formal Dining Suite & Diamond Mirror Wall' },
      { url: '/assets/extracted_pdf/page_20_img_01.jpg', caption: 'Hari Vihar — Louvered Entrance Foyer & Illuminated Display Niches' },
      { url: '/assets/extracted_pdf/page_21_img_01.jpg', caption: 'Hari Vihar — Slatted Wood Ceiling & Marble-Clad Media Wall' },
      { url: '/assets/extracted_pdf/page_21_img_02.jpg', caption: 'Hari Vihar — Backlit Marble Home Bar Counter' },
      { url: '/assets/extracted_pdf/page_22_img_01.jpg', caption: 'Hari Vihar — Lounge & Study Room with Bay-Window Seating' },
      { url: '/assets/extracted_pdf/page_23_img_01.jpg', caption: 'Hari Vihar — Bedroom Suite with Glossy Sliding Wardrobe' },
      { url: '/assets/extracted_pdf/page_25_img_01.jpg', caption: 'Hari Vihar — Master Bedroom & Window Lounger' },
      { url: '/assets/extracted_pdf/page_26_img_01.jpg', caption: 'Hari Vihar — Formal Living Room & Patterned Wall Mouldings' },
    ],
    featured: true,
    is_published: true,
    display_order: 4,
  },
  {
    id: 'project-panache-salon-malad',
    slug: 'panache-luxury-salon-malad',
    title: 'Panache Salon — Malad',
    category: 'Commercial',
    location: 'Malad, Mumbai, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Bright contemporary salon floor with custom backlit mirrors and tranquil warm-timber spa rooms.',
    shortOverview: 'Complete turnkey salon and spa interior designed for Panache Salon in Malad, Mumbai.',
    description: 'Executed for Panache Salon in Malad, Mumbai. Pairs an energetic, high-gloss white main styling floor—with bold backlit contour mirrors, retail color shelves, reception desk, and LED-lit stairwell—with serene warm-walnut private spa and treatment suites.',
    concept: 'Clean contemporary studio ergonomics contrasting luminous glossy styling zones with restorative timber therapy chambers.',
    materials: ['Polished White Floor Tiles', 'Walnut Laminate & Veneer', 'Backlit Contour Mirrors', 'Warm Recessed LEDs'],
    keyFeatures: [
      'Contoured styling mirrors and ergonomic hydraulic styling bays',
      'Dedicated shampoo lounge and illuminated color retail display unit',
      'Custom wooden & white reception counter beneath dropped HVAC soffit',
      'Private spa treatment chambers with recessed lit display niches'
    ],
    heroImage: '/assets/extracted_pdf/page_49_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_49_img_01.jpg', caption: 'Panache Salon — Main Styling Floor & Wash Lounge Overview' },
      { url: '/assets/extracted_pdf/page_48_img_01.jpg', caption: 'Panache Salon — Contoured Styling Mirrors & Styling Stations' },
      { url: '/assets/extracted_pdf/page_50_img_01.jpg', caption: 'Panache Salon — Wash Bay, Portrait Wall & Reception Floor' },
      { url: '/assets/extracted_pdf/page_51_img_01.jpg', caption: 'Panache Salon — Reception Counter & Graphic Wall' },
      { url: '/assets/extracted_pdf/page_52_img_01.jpg', caption: 'Panache Salon — Private Therapy Suite with Lit Niche Boxes' },
      { url: '/assets/extracted_pdf/page_53_img_01.jpg', caption: 'Panache Salon — Spa Treatment Bed & Wood Ceiling Drop' },
      { url: '/assets/extracted_pdf/page_54_img_01.jpg', caption: 'Panache Salon — Aesthetic Room Mirror & Vanity Millwork' },
    ],
    featured: true,
    is_published: true,
    display_order: 5,
  },
  {
    id: 'project-kothmire-residence',
    slug: 'meenakshi-kothmire-residence',
    title: 'Mrs. Meenakshi Kothmire Residence',
    category: 'Residential',
    location: 'Nashik, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Coffered timber ceilings, teal lounge chairs, and bespoke multi-room joinery.',
    shortOverview: 'Complete residential interior commission in Nashik for the Kothmire family.',
    description: 'A balanced Nashik family residence featuring a coffered wood ceiling over the formal living space, velvet wingback seating against classic wall mouldings, dark walnut TV panelling, customized wardrobe & study alcoves, and a playful children’s bedroom.',
    concept: 'Warm residential comfort blending classic picture-frame wall mouldings with practical storage carpentry.',
    materials: ['Warm Walnut Veneer', 'Ivory Wall Mouldings', 'Teal Velvet Upholstery', 'Textured Brick Tile'],
    keyFeatures: [
      'Living space with dark timber coffered ceiling and mustard accent moulding',
      'Full-wall walnut TV unit with integrated vertical mirror strips',
      'Bespoke bedroom suites with under-bed cove light and built-in study desks',
      'Playful red-and-blue children bedroom with house-gable shelving loft'
    ],
    heroImage: '/assets/extracted_pdf/page_36_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_36_img_01.jpg', caption: 'Kothmire Residence — Living Room & Coffered Wooden Ceiling' },
      { url: '/assets/extracted_pdf/page_37_img_01.jpg', caption: 'Kothmire Residence — Dark Walnut TV Console & Mirror Strips' },
      { url: '/assets/extracted_pdf/page_38_img_01.jpg', caption: 'Kothmire Residence — Wingback Seating & Wall Moulding Elevation' },
      { url: '/assets/extracted_pdf/page_39_img_01.jpg', caption: 'Kothmire Residence — Master Bed with Warm Under-Bed Glow' },
      { url: '/assets/extracted_pdf/page_40_img_01.jpg', caption: 'Kothmire Residence — Wardrobe & Integrated Illuminated Desk' },
      { url: '/assets/extracted_pdf/page_41_img_02.jpg', caption: 'Kothmire Residence — Vertical-Channelled Headboard & Lounge Corner' },
      { url: '/assets/extracted_pdf/page_42_img_02.jpg', caption: 'Kothmire Residence — Vibrant Kids Bedroom & Storage Joinery' },
    ],
    featured: true,
    is_published: true,
    display_order: 6,
  },
  {
    id: 'project-lookwell-kalyan',
    slug: 'lookwell-salon-kalyan',
    title: 'Lookwell Salon — Kalyan',
    category: 'Commercial',
    location: 'Kalyan, Thane, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Warm oak joinery, backlit LW branding, biophilic planter soffits, and under-stair pedicure lounge.',
    shortOverview: 'Complete commercial salon execution for Lookwell Salon in Kalyan, Thane.',
    description: 'Turnkey commercial interior executed for Lookwell Salon in Kalyan. Features oak-framed styling mirrors topped by hanging greenery shelves, custom backlit L’Oréal Serie Expert & INOA color dispensary bars, twin reclining wash stations, and an under-stair diamond-quilted pedicure nook.',
    concept: 'Organic warmth pairing natural oak carpentry and biophilic greenery with sleek black styling hardware.',
    materials: ['Natural Warm Oak', 'Backlit Brand Signage', 'Boxwood Greenery Soffit', 'Grey Ceramic Tile'],
    keyFeatures: [
      'Three styling mirror bays with overhead oak planter shelf',
      'Backlit LW reception wall and illuminated retail product shelving',
      'Twin reclining shampoo bay with illuminated L’Oréal Serie Expert backboard',
      'Under-stair triangular storage joinery and diamond-quilted pedicure chair'
    ],
    heroImage: '/assets/projects/lw-salon-01-styling-overview.jpg',
    galleryImages: [
      { url: '/assets/projects/lw-salon-01-styling-overview.jpg', caption: 'Lookwell Kalyan — Main Styling Floor & Hanging Greenery Shelf' },
      { url: '/assets/projects/lw-salon-12-reception-and-logo.jpg', caption: 'Lookwell Kalyan — Backlit LW Reception & Retail Display' },
      { url: '/assets/projects/lw-salon-02-styling-color-bar.jpg', caption: 'Lookwell Kalyan — Styling Bays & Custom INOA Color Dispensary' },
      { url: '/assets/projects/lw-salon-06-wash-bay-wide.jpg', caption: 'Lookwell Kalyan — Twin Reclining Hair Wash Lounge' },
      { url: '/assets/projects/lw-salon-07-under-stair-pedicure.jpg', caption: 'Lookwell Kalyan — Under-Stair Pedicure Alcove & Cabinetry' },
      { url: '/assets/projects/lw-salon-08-shampoo-station-front.jpg', caption: 'Lookwell Kalyan — Illuminated Serie Expert Timber Backboard' },
      { url: '/assets/projects/lw-salon-09-shampoo-station-linear.jpg', caption: 'Lookwell Kalyan — Linear Ceiling Lighting Over Wash Zone' },
    ],
    featured: true,
    is_published: true,
    display_order: 7,
  },
  {
    id: 'project-the-one-salon-kalyan',
    slug: 'the-one-salon-kalyan',
    title: 'The One Salon — Kalyan',
    category: 'Commercial',
    location: 'Kalyan, Thane, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Signature Y-shaped linear ceiling luminaire, matte-black facade, and bamboo privacy screen.',
    shortOverview: 'Modern salon architecture executed for The One Salon in Kalyan, Thane.',
    description: 'Commercial salon, spa, and bridal studio interior in Kalyan. Features a matte-black aluminum storefront, tiled white reception counter beneath warm Edison filament bulbs, bamboo divider beside the dual wash station, and a custom Y-shaped geometric ceiling light fixture.',
    concept: 'Graphic monochrome minimalism enlivened with natural bamboo textures and geometric linear illumination.',
    materials: ['Matte Black Storefront Cladding', 'Ceramic Tile Reception', 'Natural Bamboo Screen', 'Geometric Linear LEDs'],
    keyFeatures: [
      'Street-facing matte-black storefront with illuminated "the ONE" signage',
      'Tiled white reception desk and backlit L’Oréal retail display rack',
      'Custom Y-shaped ceiling suspension light over styling stations',
      'Black bamboo divider separating styling floor from dual shampoo wash bay'
    ],
    heroImage: '/assets/extracted_pdf/page_55_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_55_img_01.jpg', caption: 'The One Salon — Matte-Black Storefront & Illuminated Signage' },
      { url: '/assets/extracted_pdf/page_56_img_01.jpg', caption: 'The One Salon — Tiled Reception Desk & Filament Pendants' },
      { url: '/assets/extracted_pdf/page_57_img_01.jpg', caption: 'The One Salon — Bamboo Partition & Dual Shampoo Lounge' },
      { url: '/assets/extracted_pdf/page_57_img_02.jpg', caption: 'The One Salon — Geometric Linear Ceiling Fixture & Styling Stations' },
    ],
    featured: true,
    is_published: true,
    display_order: 8,
  },
  {
    id: 'project-cafe-house-college-road',
    slug: 'cafe-house-college-road',
    title: 'Cafe House — College Road',
    category: 'Commercial',
    location: 'College Road, Nashik, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Geometric linear LED ceiling tracks, warm timber flooring, and vibrant cafe seating.',
    shortOverview: 'Hospitality cafe interior located on College Road, Nashik.',
    description: 'Executed for Cafe House on College Road, Nashik. Combines an illuminated backlit street entrance, warm wood-grain flooring, signature dark ceiling beams traced with continuous zig-zag linear LED strips, coffee wall murals, and energetic seating.',
    concept: 'Warm nocturnal hospitality atmosphere anchored by graphic linear ceiling light geometry.',
    materials: ['Linear LED Ceiling Channels', 'Wood-Grain Flooring', 'Mirrored Pillar Cladding', 'Warm Dark Wall Finish'],
    keyFeatures: [
      'Backlit Cafe House glass storefront and double-level seating layout',
      'Signature dark ceiling with continuous angular linear LED light tracks',
      'Mirrored structural column reflecting mezzanine rail and warm lighting',
      'Coffee typography graphics and vibrant seating layout'
    ],
    heroImage: '/assets/extracted_pdf/page_59_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_59_img_01.jpg', caption: 'Cafe House — Angular Linear LED Ceiling & Dining Floor' },
      { url: '/assets/extracted_pdf/page_58_img_01.jpg', caption: 'Cafe House — Illuminated Storefront & Ground-Level Cafe Bar' },
      { url: '/assets/extracted_pdf/page_60_img_01.jpg', caption: 'Cafe House — Coffee Wall Mural & Intimate Table Seating' },
      { url: '/assets/extracted_pdf/page_61_img_02.jpg', caption: 'Cafe House — Continuous Ceiling Light Tracks & Framed Quotes' },
    ],
    featured: true,
    is_published: true,
    display_order: 9,
  },
  {
    id: 'project-ashish-goud-hawre',
    slug: 'hawre-dahaliya-mr-ashish-goud',
    title: 'Mr. Ashish Goud — Hawre Dahaliya',
    category: 'Residential',
    location: 'Hawre Dahaliya, Thane, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Fluted charcoal paneling, blue velvet lounge seating, and custom sliding-door wardrobes.',
    shortOverview: 'Complete contemporary apartment interior for Mr. Ashish Goud at Hawre Dahaliya in Thane.',
    description: 'Designed and executed in Thane, pairing cool charcoal fluted accent walls and angular wooden TV panelling with blue velvet seating, full-height frosted-glass & wood sliding wardrobes, tray cove ceilings, and an integrated CNC jaali pooja mandir.',
    concept: 'Disciplined urban storage combined with tactile fluted surfaces and warm cove illumination.',
    materials: ['Grey Fluted Panelling', 'Natural Wood Veneer', 'Frosted Glass Wardrobes', 'CNC Lattice Pooja Screen'],
    keyFeatures: [
      'Living lounge with charcoal fluted wall and illuminated wooden TV console',
      'Bedroom with geometric cream wall panelling and sliding wardrobe',
      'Wood-and-frosted-glass wardrobe beside angled recessed ceiling cove',
      'Integrated backlit CNC jaali pooja mandir alongside full-height storage'
    ],
    heroImage: '/assets/extracted_pdf/page_17_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_17_img_01.jpg', caption: 'Hawre Dahaliya — Living Lounge, Grey Fluted Wall & Timber Media Unit' },
      { url: '/assets/extracted_pdf/page_18_img_02.jpg', caption: 'Hawre Dahaliya — Bedroom Feature Headboard & Frosted Wardrobe' },
      { url: '/assets/extracted_pdf/page_19_img_01.jpg', caption: 'Hawre Dahaliya — Wood & Frosted Glass Wardrobe & Tray Ceiling' },
      { url: '/assets/extracted_pdf/page_19_img_02.jpg', caption: 'Hawre Dahaliya — Full-Height White Wardrobe & CNC Jaali Pooja Mandir' },
    ],
    featured: true,
    is_published: true,
    display_order: 10,
  },
  {
    id: 'project-contractor-office',
    slug: 'contractor-office-kalyan',
    title: 'Contractor Office — Kalyan',
    category: 'Commercial',
    location: 'Kalyan, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Executive cabin with tufted walnut desk, slatted wood partitions, and pebble-planter glass.',
    shortOverview: 'Turnkey commercial office interior executed for Contractor Office in Kalyan.',
    description: 'Features a quiet executive cabin with a custom tufted white-and-walnut director desk, warm pendant lighting, and custom-crafted timber partitions incorporating frosted glass slats, green foliage strips, and full-height pebble-filled display glass panels.',
    concept: 'Warm wood craftsmanship and subtle biophilic divider screens creating private yet open commercial zones.',
    materials: ['Walnut Wood Veneer', 'Tufted Executive Desk', 'Vertical Boxwood Strips', 'Pebble Display Glass'],
    keyFeatures: [
      'Executive director cabin with custom white & tufted black-panel desk',
      'Staggered timber-slat glass partition framed with vertical greenery strips',
      'Full-height transparent divider panel housing white river pebbles & botanical stems',
      'Slatted wood front reception desk and compact wall storage'
    ],
    heroImage: '/assets/extracted_pdf/page_69_img_02.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_69_img_02.jpg', caption: 'Contractor Office Kalyan — Slatted Wood Partition & Reception' },
      { url: '/assets/extracted_pdf/page_68_img_01.jpg', caption: 'Contractor Office Kalyan — Executive Cabin & Custom Director Desk' },
      { url: '/assets/extracted_pdf/page_68_img_02.jpg', caption: 'Contractor Office Kalyan — Timber & Biophilic Divider Framing' },
      { url: '/assets/extracted_pdf/page_69_img_01.jpg', caption: 'Contractor Office Kalyan — Pebble Glass Inlay & Work Zone' },
    ],
    featured: true,
    is_published: true,
    display_order: 11,
  },
  {
    id: 'project-aditya-enterprises',
    slug: 'aditya-enterprises-kalyan',
    title: 'Aditya Enterprises — Kalyan',
    category: 'Commercial',
    location: 'Kalyan, Maharashtra',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Marble-clad executive desk with brass inlay, wooden display grid, and slatted office screens.',
    shortOverview: 'Commercial office interior executed for Aditya Enterprises in Kalyan.',
    description: 'Designed for Aditya Enterprises in Kalyan, pairing rich dark walnut woodwork and overhead high-gloss white storage cabinets with a signature Calacatta-look executive desk accented with a brass inlay stripe, grid showcase wall, and slotted timber partitions.',
    concept: 'Clean corporate organization balancing dark wood gravitas with crisp marble desk surfaces.',
    materials: ['Dark Walnut Veneer', 'White Marble Laminate', 'Brass Inlay Strip', 'Pebble Glass Divider'],
    keyFeatures: [
      'Dual-seat workstation counter with continuous overhead white storage',
      'Executive desk clad in marble finish with inlaid brass detail',
      'Full-height dark wood display grid behind the director chair',
      'Vertical timber louver partition with glass & foliage accent columns'
    ],
    heroImage: '/assets/extracted_pdf/page_70_img_01.jpg',
    galleryImages: [
      { url: '/assets/extracted_pdf/page_70_img_01.jpg', caption: 'Aditya Enterprises — Workstation Zone & Slatted Timber Divider' },
      { url: '/assets/extracted_pdf/page_71_img_01.jpg', caption: 'Aditya Enterprises — Marble-Clad Executive Desk & Display Grid' },
      { url: '/assets/extracted_pdf/page_71_img_02.jpg', caption: 'Aditya Enterprises — Executive Cabin & Glass Divider Elevation' },
    ],
    featured: true,
    is_published: true,
    display_order: 12,
  },
  {
    id: 'project-gp-infra',
    slug: 'gp-infra-corporate',
    title: 'GP Infra',
    category: 'Commercial',
    location: 'Location Pending Studio Confirmation',
    year: '',
    completionDate: '',
    area: '',
    tagline: 'Commercial portfolio commission recorded in the official studio profile (Pages 5 & 43).',
    shortOverview: 'Listed in the KK Interiors Company Profile PDF under Commercial Projects (#02 GP Infra). No separate project presentation or photographs appear in the profile PDF.',
    description: 'GP Infra is recorded as Commercial Project 02 in the KK Interior Design Studio Company Profile (Pages 5 and 43). In accordance with studio accuracy guidelines, no project photographs, location specifics, or technical specifications have been invented for this record until released from studio archives.',
    concept: 'Official Commercial Portfolio Record — Detailed Photography & Scope Pending Studio Release.',
    materials: [],
    keyFeatures: [
      'Listed on Pages 5 & 43 of the KK Interior Design Studio Company Profile PDF',
      'Project photographs, built scope, and location details awaiting studio archive upload'
    ],
    heroImage: '/assets/projects/gp-infra-archival-record.jpg',
    galleryImages: [],
    featured: false,
    is_published: true,
    display_order: 13,
    isArchivalRecord: true,
    missingInformationNote: 'Listed on Pages 5 & 43 of the official KK Interior Design Studio PDF profile as Commercial Project #02, without a separate presentation spread. Photographs and verified project details require studio confirmation.',
  },
];

const getLocalProjects = (): Project[] => {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultRealProjects));
      return defaultRealProjects;
    }
    const parsed: Project[] = JSON.parse(raw);
    const mulund = parsed.find((p) => p.id === 'project-lookwell-mulund');
    if (
      !Array.isArray(parsed) ||
      parsed.length < 13 ||
      !parsed.some((p) => p.id === 'project-gp-infra') ||
      !parsed.some((p) => p.id === 'project-contractor-office') ||
      !mulund ||
      mulund.heroImage !== '/assets/extracted_pdf/page_65_img_01.jpg'
    ) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(defaultRealProjects));
      return defaultRealProjects;
    }
    return parsed;
  } catch {
    return defaultRealProjects;
  }
};

const saveLocalProjects = (records: Project[]) => {
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(records));
    window.dispatchEvent(new Event('kk_projects_updated'));
  } catch (err) {
    console.error('Failed to save projects to localStorage:', err);
  }
};

const mapRowToProject = (row: Record<string, any>): Project => {
  const isArchival =
    Boolean(row.is_archival_record ?? row.isArchivalRecord) ||
    row.id === 'project-gp-infra' ||
    String(row.hero_image || '').includes('gp-infra-archival-record');

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category,
    location: row.location,
    year: row.year ?? '',
    completionDate: row.completion_date || '',
    area: row.area ?? '',
    tagline: row.tagline || '',
    shortOverview: row.short_overview || '',
    description: row.description,
    concept: row.concept || '',
    materials: row.materials || [],
    keyFeatures: row.key_features || [],
    heroImage: row.hero_image,
    beforeImage: row.before_image || '',
    afterImage: row.after_image || '',
    videoUrl: row.video_url || '',
    galleryImages: row.gallery_images || [],
    featured: row.featured ?? false,
    is_published: row.is_published ?? true,
    display_order: row.display_order ?? 0,
    isArchivalRecord: isArchival,
    missingInformationNote:
      row.missing_information_note ||
      row.missingInformationNote ||
      (isArchival
        ? 'Listed in the official KK Interior Design Studio company profile. Photographs are pending final confirmation from the studio archive.'
        : ''),
  };
};

/**
 * Fetch published projects for the public website (Supabase single source of truth when configured)
 */
export const getPublishedProjects = async (): Promise<Project[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_published', true)
      .order('display_order', { ascending: true });

    if (error) {
      throw new Error(`Unable to load portfolio projects from Supabase: ${error.message}`);
    }

    return (data || []).map(mapRowToProject);
  }

  return getLocalProjects().filter((p) => p.is_published !== false);
};

/**
 * Fetch all projects (including unpublished drafts) for Admin (Supabase single source of truth when configured)
 */
export const getAllProjects = async (): Promise<Project[]> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('display_order', { ascending: true });

    if (error) {
      throw new Error(`Unable to load admin projects from Supabase: ${error.message}`);
    }

    return (data || []).map(mapRowToProject);
  }

  return getLocalProjects();
};

/**
 * Fetch single project by slug
 */
export const getProjectBySlug = async (slug: string): Promise<Project | null> => {
  const all = await getPublishedProjects();
  return all.find((p) => p.slug === slug) || null;
};

const toSupabaseProjectPayload = (project: Project) => ({
  id: project.id,
  slug: project.slug,
  title: project.title,
  category: project.category,
  location: project.location,
  year: project.year ?? '',
  completion_date: project.completionDate || '',
  area: project.area ?? '',
  tagline: project.tagline || '',
  short_overview: project.shortOverview || '',
  description: project.description,
  concept: project.concept || '',
  materials: project.materials || [],
  key_features: project.keyFeatures || [],
  hero_image: project.heroImage,
  before_image: project.beforeImage || '',
  after_image: project.afterImage || '',
  video_url: project.videoUrl || '',
  gallery_images: project.galleryImages || [],
  featured: project.featured ?? false,
  is_published: project.is_published ?? false,
  display_order: project.display_order ?? 0,
  updated_at: new Date().toISOString(),
});

/**
 * Save / Upsert full project (Admin)
 */
export const saveProject = async (
  projectData: Partial<Project>
): Promise<{ success: boolean; data?: Project; error?: string }> => {
  const supabase = getSupabaseClient();

  const isNew = !projectData.id;
  const generatedSlug =
    projectData.slug ||
    (projectData.title
      ? projectData.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')
      : `proj-${Date.now()}`);

  const currentLocal = !isSupabaseConfigured() ? getLocalProjects() : [];
  const projectToSave: Project = {
    id: projectData.id || `proj_${Date.now()}`,
    slug: isNew ? `${generatedSlug}-${Date.now().toString(36).slice(-4)}` : generatedSlug,
    title: projectData.title || 'Untitled Project',
    category: projectData.category || 'Residential',
    location: projectData.location || '',
    year: projectData.year ?? '',
    completionDate: projectData.completionDate || '',
    area: projectData.area ?? '',
    tagline: projectData.tagline || '',
    shortOverview: projectData.shortOverview || '',
    description: projectData.description || '',
    concept: projectData.concept || '',
    materials: projectData.materials || [],
    keyFeatures: projectData.keyFeatures || [],
    heroImage: projectData.heroImage || '',
    beforeImage: projectData.beforeImage || '',
    afterImage: projectData.afterImage || '',
    videoUrl: projectData.videoUrl || '',
    galleryImages: projectData.galleryImages || [],
    featured: projectData.featured ?? false,
    is_published: projectData.is_published ?? false,
    display_order: projectData.display_order ?? (currentLocal.length + 1),
    isArchivalRecord: projectData.isArchivalRecord ?? false,
    missingInformationNote: projectData.missingInformationNote || '',
    updated_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured() && supabase) {
    try {
      const dbPayload = toSupabaseProjectPayload(projectToSave);

      const { data, error } = await supabase
        .from('projects')
        .upsert(dbPayload, { onConflict: 'id' })
        .select()
        .single();

      if (error) {
        return { success: false, error: `Supabase save failed: ${error.message}` };
      }

      if (data) {
        window.dispatchEvent(new Event('kk_projects_updated'));
        return { success: true, data: mapRowToProject(data) };
      }

      return { success: false, error: 'Supabase returned no project record after saving.' };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Could not save project to Supabase.' };
    }
  }

  // Local fallback only when Supabase is NOT configured
  const updatedList = isNew
    ? [...currentLocal, projectToSave]
    : currentLocal.map((p) => (p.id === projectToSave.id ? projectToSave : p));
  saveLocalProjects(updatedList);
  return { success: true, data: projectToSave };
};

/**
 * Delete project (Admin)
 */
export const deleteProject = async (id: string): Promise<{ success: boolean; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase.from('projects').delete().eq('id', id);
      if (error) {
        return { success: false, error: `Supabase delete failed: ${error.message}` };
      }
      window.dispatchEvent(new Event('kk_projects_updated'));
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Could not delete project from Supabase.' };
    }
  }

  const currentLocal = getLocalProjects();
  const updated = currentLocal.filter((p) => p.id !== id);
  saveLocalProjects(updated);
  return { success: true };
};

export const createProject = async (
  project: Omit<Project, 'id'>
): Promise<{ success: boolean; data?: Project; error?: string }> => {
  return saveProject(project);
};

/**
 * Partial update for project fields (preserves untouched columns such as title/images)
 */
export const updateProject = async (
  id: string,
  updates: Partial<Project>
): Promise<{ success: boolean; data?: Project; error?: string }> => {
  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    const dbPatch: Record<string, any> = {
      updated_at: new Date().toISOString(),
    };

    if ('slug' in updates) dbPatch.slug = updates.slug;
    if ('title' in updates) dbPatch.title = updates.title;
    if ('category' in updates) dbPatch.category = updates.category;
    if ('location' in updates) dbPatch.location = updates.location;
    if ('year' in updates) dbPatch.year = updates.year ?? '';
    if ('completionDate' in updates) dbPatch.completion_date = updates.completionDate || '';
    if ('area' in updates) dbPatch.area = updates.area ?? '';
    if ('tagline' in updates) dbPatch.tagline = updates.tagline || '';
    if ('shortOverview' in updates) dbPatch.short_overview = updates.shortOverview || '';
    if ('description' in updates) dbPatch.description = updates.description || '';
    if ('concept' in updates) dbPatch.concept = updates.concept || '';
    if ('materials' in updates) dbPatch.materials = updates.materials || [];
    if ('keyFeatures' in updates) dbPatch.key_features = updates.keyFeatures || [];
    if ('heroImage' in updates) dbPatch.hero_image = updates.heroImage || '';
    if ('beforeImage' in updates) dbPatch.before_image = updates.beforeImage || '';
    if ('afterImage' in updates) dbPatch.after_image = updates.afterImage || '';
    if ('videoUrl' in updates) dbPatch.video_url = updates.videoUrl || '';
    if ('galleryImages' in updates) dbPatch.gallery_images = updates.galleryImages || [];
    if ('featured' in updates) dbPatch.featured = Boolean(updates.featured);
    if ('is_published' in updates) dbPatch.is_published = Boolean(updates.is_published);
    if ('display_order' in updates) dbPatch.display_order = updates.display_order;

    try {
      const { data, error } = await supabase
        .from('projects')
        .update(dbPatch)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        return { success: false, error: `Supabase update failed: ${error.message}` };
      }

      window.dispatchEvent(new Event('kk_projects_updated'));
      return { success: true, data: data ? mapRowToProject(data) : undefined };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Could not update project in Supabase.' };
    }
  }

  const currentLocal = getLocalProjects();
  const existing = currentLocal.find((p) => p.id === id);
  if (!existing) {
    return { success: false, error: 'Project not found.' };
  }
  const merged = { ...existing, ...updates, id, updated_at: new Date().toISOString() };
  saveLocalProjects(currentLocal.map((p) => (p.id === id ? merged : p)));
  return { success: true, data: merged };
};

export const toggleProjectPublish = async (
  id: string,
  isPublished: boolean
): Promise<{ success: boolean; error?: string }> => {
  const res = await updateProject(id, { is_published: isPublished });
  return { success: res.success, error: res.error };
};

/**
 * Migrate / synchronize all 13 verified PDF archive projects into Supabase
 * without creating duplicates (matches existing slug or canonical id).
 */
export const syncVerifiedArchiveToSupabase = async (): Promise<{
  success: boolean;
  beforeCount: number;
  afterCount: number;
  syncedCount: number;
  error?: string;
}> => {
  const supabase = getSupabaseClient();
  if (!isSupabaseConfigured() || !supabase) {
    return {
      success: false,
      beforeCount: 0,
      afterCount: 0,
      syncedCount: 0,
      error: 'Supabase is not configured.',
    };
  }

  try {
    const { data: existingRows, error: fetchError } = await supabase
      .from('projects')
      .select('id, slug');

    if (fetchError) {
      return {
        success: false,
        beforeCount: 0,
        afterCount: 0,
        syncedCount: 0,
        error: `Failed to inspect existing Supabase projects: ${fetchError.message}`,
      };
    }

    const beforeCount = existingRows?.length || 0;
    const bySlug = new Map<string, string>((existingRows || []).map((r) => [r.slug, r.id]));
    let syncedCount = 0;

    for (let idx = 0; idx < defaultRealProjects.length; idx++) {
      const verified = defaultRealProjects[idx];
      const payload = toSupabaseProjectPayload({
        ...verified,
        display_order: verified.display_order ?? idx + 1,
        is_published: true,
      });

      const matchedIdBySlug = bySlug.get(payload.slug);
      if (matchedIdBySlug && matchedIdBySlug !== payload.id) {
        const { id: _ignoredId, ...patchWithoutId } = payload;
        const { error: updateErr } = await supabase
          .from('projects')
          .update(patchWithoutId)
          .eq('id', matchedIdBySlug);
        if (updateErr) {
          return {
            success: false,
            beforeCount,
            afterCount: beforeCount,
            syncedCount,
            error: `Failed updating existing record "${verified.title}": ${updateErr.message}`,
          };
        }
      } else {
        const { error: upsertErr } = await supabase
          .from('projects')
          .upsert(payload, { onConflict: 'id' });
        if (upsertErr) {
          return {
            success: false,
            beforeCount,
            afterCount: beforeCount,
            syncedCount,
            error: `Failed syncing "${verified.title}": ${upsertErr.message}`,
          };
        }
      }
      syncedCount++;
    }

    const { data: afterRows, error: afterErr } = await supabase.from('projects').select('id');
    const afterCount = afterErr ? beforeCount : afterRows?.length || 0;

    window.dispatchEvent(new Event('kk_projects_updated'));
    return { success: true, beforeCount, afterCount, syncedCount };
  } catch (err: any) {
    return {
      success: false,
      beforeCount: 0,
      afterCount: 0,
      syncedCount: 0,
      error: err?.message || 'Unexpected error during Supabase archive sync.',
    };
  }
};

export const uploadProjectPhotograph = async (
  file: File,
  onProgress?: (percent: number) => void
): Promise<{ success: boolean; url?: string; error?: string }> => {
  const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
  const ext = (file.name.split('.').pop() || '').toLowerCase().trim();
  const ALLOWED_EXT = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

  const isMimeOk = ALLOWED_MIME.includes(file.type);
  const isExtOk = ALLOWED_EXT.includes(ext);

  if (!isMimeOk && !isExtOk) {
    return { success: false, error: 'Please upload an image file (JPG, PNG, WebP, or AVIF).' };
  }

  if (file.size > 10 * 1024 * 1024) {
    return { success: false, error: 'File size exceeds 10MB. Please upload an optimized image.' };
  }

  const supabase = getSupabaseClient();

  if (isSupabaseConfigured() && supabase) {
    try {
      if (onProgress) onProgress(20);

      const cleanFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const fileName = `${Date.now()}-${cleanFileName}`;
      const filePath = `projects/${fileName}`;

      if (onProgress) onProgress(50);

      const { data, error } = await supabase.storage.from('project-images').upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

      if (error) {
        return { success: false, error: `Storage upload failed: ${error.message}` };
      }

      if (onProgress) onProgress(90);

      const { data: publicUrlData } = supabase.storage.from('project-images').getPublicUrl(data.path);

      if (onProgress) onProgress(100);

      return { success: true, url: publicUrlData.publicUrl };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Storage upload failed.' };
    }
  }

  return new Promise((resolve) => {
    if (onProgress) onProgress(40);
    const reader = new FileReader();
    reader.onload = () => {
      if (onProgress) onProgress(100);
      resolve({ success: true, url: reader.result as string });
    };
    reader.onerror = () => {
      resolve({ success: false, error: 'Could not process photograph file.' });
    };
    reader.readAsDataURL(file);
  });
};
