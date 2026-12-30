import ktHeroShowcase from '../assets/images/kt_hero_showcase_1798539102930.jpg';
import ktSvcWebDev from '../assets/images/kt_svc_web_dev_1798539103100.jpg';
import ktSvcEcommerce from '../assets/images/kt_svc_ecommerce_1798539104153.jpg';
import ktSvcSoftwareErp from '../assets/images/kt_svc_software_erp_1798539105365.jpg';
import ktSvcMobileApk from '../assets/images/kt_svc_mobile_apk_1798539103557.jpg';
import ktSvcGraphicDesign from '../assets/images/kt_svc_graphic_design_1798539122122.jpg';
import ktSvcMarketingSeo from '../assets/images/kt_svc_marketing_seo_1798539104301.jpg';
import ktSvcCodeApi from '../assets/images/kt_svc_code_api_1798539143620.jpg';
import ktPortSchool from '../assets/images/kt_port_school_1798539124166.jpg';
import ktPortClinic from '../assets/images/kt_port_clinic_1798539124097.jpg';
import ktPortTemple from '../assets/images/kt_port_temple_1798539125115.jpg';

export const SITE = {
  name: 'KT Web Tech',
  tagline: 'Web · APK · Software · Technology',
  city: 'Nagpur',
  addressLines: [
    '45, Kirtidhar Housing Society,',
    'Arya Nagar, Koradi Road,',
    'Nagpur, Maharashtra, India',
  ],
  addressFull:
    '45, Kirtidhar Housing Society, Arya Nagar, Koradi Road, Nagpur, Maharashtra, India',
  phonePrimary: '+91 92254 05902',
  phonePrimaryHref: 'tel:+919225405902',
  phoneSecondary: '+91 86689 14801',
  phoneSecondaryHref: 'tel:+918668914801',
  whatsappNumber: '919225405902',
  logoPath: './assets/site/kt-logo.jpeg',
  heroImagePath: ktHeroShowcase,
  mapEmbedUrl:
    'https://www.google.com/maps?q=21.2042286,79.0827260&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=21.2042286,79.0827260',
  googleScriptUrl:
    'https://script.google.com/macros/s/AKfycbxaajvEBoL4gKDkZFAmE2unOkYcSo24PXNpFoaugA_0-NlAMpy2oQdP2CldzGhI-A1G/exec',
};

export function getWhatsAppUrl(message?: string): string {
  const defaultMsg =
    'Hello KT Web Tech, I would like to know more about your digital services.';
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message || defaultMsg)}`;
}

export interface ServiceItem {
  id: string;
  num: string;
  name: string;
  formValue: string;
  desc: string;
  feat: string;
  image: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'design',
    num: '01',
    name: 'Website Design',
    formValue: 'Website Design',
    desc: 'Modern, UX-focused, responsive designs built for clarity and conversion.',
    feat: 'UI/UX · Mobile-first · Landing pages',
    image: ktSvcWebDev,
  },
  {
    id: 'dev',
    num: '02',
    name: 'Website Development',
    formValue: 'Website Development',
    desc: 'Business, school, clinic, temple and custom websites tailored to your goals.',
    feat: 'CMS · Dashboards · API integration',
    image: ktHeroShowcase,
  },
  {
    id: 'shop',
    num: '03',
    name: 'E-Commerce Development',
    formValue: 'E-Commerce Development',
    desc: 'Online stores with catalogue, cart, payments and order management.',
    feat: 'Checkout · Inventory · Reports',
    image: ktSvcEcommerce,
  },
  {
    id: 'soft',
    num: '04',
    name: 'Custom Software / ERP',
    formValue: 'Custom Software',
    desc: 'Business automation and management systems for growing teams.',
    feat: 'Modules · Roles · Reports',
    image: ktSvcSoftwareErp,
  },
  {
    id: 'app',
    num: '05',
    name: 'Mobile App Development',
    formValue: 'Mobile App',
    desc: 'Android & cross-platform APK and business apps connected to your web systems.',
    feat: 'UI · API · Play Store ready',
    image: ktSvcMobileApk,
  },
  {
    id: 'graphic',
    num: '06',
    name: 'Graphic Design',
    formValue: 'Graphic Design',
    desc: 'Brand identity, logos, promotional creatives and marketing visuals.',
    feat: 'Logo · Social · Print',
    image: ktSvcGraphicDesign,
  },
  {
    id: 'seo',
    num: '07',
    name: 'SEO Services',
    formValue: 'SEO Services',
    desc: 'On-page structure, technical and local SEO guidance for better visibility.',
    feat: 'Keywords · Meta · Local',
    image: ktSvcMarketingSeo,
  },
  {
    id: 'market',
    num: '08',
    name: 'Digital Marketing',
    formValue: 'Digital Marketing',
    desc: 'Campaign planning, local outreach and measurable performance tracking.',
    feat: 'Ads · Social · Analytics',
    image: ktSvcMarketingSeo,
  },
  {
    id: 'code',
    num: '09',
    name: 'Custom Programming',
    formValue: 'Custom Software',
    desc: 'Tailored backend features, workflow scripts and third-party integrations.',
    feat: 'APIs · Scripts · Automation',
    image: ktSvcCodeApi,
  },
  {
    id: 'biz',
    num: '10',
    name: 'Business Solutions',
    formValue: 'Business Website',
    desc: 'End-to-end digital setup covering domain, hosting, build and support.',
    feat: 'Strategy · Build · Support',
    image: ktSvcSoftwareErp,
  },
];

export interface ServiceDropdownItem {
  label: string;
  href: string;
}

export const SERVICE_DROPDOWN_LINKS: ServiceDropdownItem[] = [
  { label: 'Website Design', href: '#services' },
  { label: 'Website Development', href: '#services' },
  { label: 'E-Commerce', href: '#services' },
  { label: 'School Website', href: '#portfolio' },
  { label: 'Clinic Website', href: '#portfolio' },
  { label: 'Temple Website', href: '#portfolio' },
  { label: 'Business Website', href: '#portfolio' },
  { label: 'Web Application', href: '#portfolio' },
  { label: 'Custom Software & ERP', href: '#services' },
  { label: 'Mobile App (APK)', href: '#services' },
  { label: 'Graphic Design', href: '#services' },
  { label: 'Digital Marketing & SEO', href: '#services' },
];

export type PortfolioFilter =
  | 'all'
  | 'websites'
  | 'ecommerce'
  | 'school'
  | 'clinic'
  | 'temple'
  | 'business'
  | 'apps';

export interface PortfolioItem {
  id: string;
  name: string;
  formValue: string;
  categoryLabel: string;
  desc: string;
  details: string;
  tags: PortfolioFilter[];
  highlights: string[];
  image: string;
  timelineLabel: string;
}

export const PORTFOLIO_FILTERS: { id: PortfolioFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'websites', label: 'Websites' },
  { id: 'business', label: 'Business' },
  { id: 'school', label: 'School' },
  { id: 'clinic', label: 'Clinic' },
  { id: 'temple', label: 'Temple' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'apps', label: 'Apps & ERP' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'business-site',
    name: 'Business Website',
    formValue: 'Business Website',
    categoryLabel: 'Corporate & Local Business',
    desc: 'Professional multi-page site for a local business with enquiry form and service pages.',
    details:
      'Designed to build trust for local businesses with crisp service sections, direct WhatsApp/call actions, Google Maps directions, and a lead-ready enquiry form.',
    tags: ['websites', 'business'],
    highlights: ['Multi-page structure', 'Lead enquiry form', 'Mobile responsive'],
    image: ktSvcWebDev,
    timelineLabel: '2–3 weeks',
  },
  {
    id: 'school-site',
    name: 'School Website',
    formValue: 'School Website',
    categoryLabel: 'Education Portal',
    desc: 'Institution site with courses, gallery, notices and admission contact flow.',
    details:
      'Clean institutional layout covering school profile, admissions enquiry, notice board, event gallery, results section and optional portal readiness.',
    tags: ['websites', 'school'],
    highlights: ['Notices & events', 'Photo gallery', 'Admissions enquiry'],
    image: ktPortSchool,
    timelineLabel: '3–4 weeks',
  },
  {
    id: 'clinic-site',
    name: 'Clinic Website',
    formValue: 'Clinic Website',
    categoryLabel: 'Healthcare Website',
    desc: 'Healthcare site with services, doctor profiles and appointment enquiry.',
    details:
      'Patient-friendly experience highlighting treatments, doctor qualifications, clinic timings, location map, and one-tap appointment requests.',
    tags: ['websites', 'clinic'],
    highlights: ['Doctor profiles', 'Clinic timings', 'Appointment request'],
    image: ktPortClinic,
    timelineLabel: '2–4 weeks',
  },
  {
    id: 'temple-site',
    name: 'Temple Website',
    formValue: 'Temple Website',
    categoryLabel: 'Trust & Community',
    desc: 'Trust/temple site with events, puja schedule, donations info and gallery.',
    details:
      'Respectful, easy-to-navigate site sharing daily darshan/puja timings, festival schedules, trust announcements, photo gallery and donation details.',
    tags: ['websites', 'temple'],
    highlights: ['Puja schedule', 'Events & notices', 'Donation info'],
    image: ktPortTemple,
    timelineLabel: '2–3 weeks',
  },
  {
    id: 'ecommerce-store',
    name: 'E-Commerce Store',
    formValue: 'E-Commerce Development',
    categoryLabel: 'Online Storefront',
    desc: 'Online store layout with catalogue, cart and checkout flow (demo structure).',
    details:
      'Modern storefront concept supporting product categories, search, shopping cart, payment gateway integration, and order tracking dashboards.',
    tags: ['websites', 'ecommerce'],
    highlights: ['Catalogue & filters', 'Cart & checkout', 'Admin order tools'],
    image: ktSvcEcommerce,
    timelineLabel: '4–6 weeks',
  },
  {
    id: 'webapp-ui',
    name: 'Web Application & ERP UI',
    formValue: 'ERP Development',
    categoryLabel: 'Software & Android Connected',
    desc: 'Admin dashboard concept for business operations, roles, and reporting.',
    details:
      'Scalable dashboard architecture designed for ERP modules, inventory control, staff roles, analytics reporting, and paired Android APK workflows.',
    tags: ['apps', 'business'],
    highlights: ['Role-based access', 'Operations dashboard', 'API / App ready'],
    image: ktSvcSoftwareErp,
    timelineLabel: '6–10 weeks',
  },
];

export const CLIENT_TYPES = [
  { label: 'Retail Shops', sub: 'Local stores & showrooms' },
  { label: 'Schools', sub: 'Academies & institutes' },
  { label: 'Clinics', sub: 'Doctors & healthcare' },
  { label: 'Temples & Trusts', sub: 'Community organizations' },
  { label: 'E-Commerce', sub: 'D2C & online sellers' },
  { label: 'Startups', sub: 'New digital ventures' },
  { label: 'SMEs', sub: 'Growing enterprises' },
  { label: 'Professionals', sub: 'Consultants & services' },
];

export interface EstimatorOption {
  label: string;
  weeks: number;
  weight: number;
}

export const ESTIMATOR_OPTIONS: EstimatorOption[] = [
  { label: 'Business Website', weeks: 2, weight: 1 },
  { label: 'E-Commerce Store', weeks: 3, weight: 2 },
  { label: 'School / Clinic / Temple Site', weeks: 2, weight: 1 },
  { label: 'Admin Panel', weeks: 2, weight: 2 },
  { label: 'Payment Gateway', weeks: 1, weight: 1 },
  { label: 'Appointment System', weeks: 1, weight: 1 },
  { label: 'Mobile App (APK)', weeks: 4, weight: 3 },
  { label: 'SEO Setup', weeks: 1, weight: 1 },
  { label: 'Maintenance Plan', weeks: 0, weight: 1 },
  { label: 'Custom Features', weeks: 2, weight: 2 },
];

export interface PricingPlan {
  name: string;
  priceLabel: string;
  audience: string;
  featured?: boolean;
  ctaLabel: string;
  formService: string;
  features: string[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    priceLabel: 'Contact for Pricing',
    audience: 'Individuals, small shops, simple online presence',
    ctaLabel: 'Select Starter',
    formService: 'Website Design',
    features: [
      'Professional multi-page website',
      'Responsive design across devices',
      'Contact & enquiry form',
      'Basic SEO setup',
      'WhatsApp & call integration',
    ],
  },
  {
    name: 'Business',
    priceLabel: 'Contact for Pricing',
    audience: 'Growing businesses, clinics, schools',
    featured: true,
    ctaLabel: 'Select Business',
    formService: 'Business Website',
    features: [
      'Everything in Starter',
      'Custom sections & enquiry forms',
      'Service or product detail pages',
      'Portfolio or photo gallery',
      'Google Maps integration',
    ],
  },
  {
    name: 'Premium',
    priceLabel: 'Contact for Pricing',
    audience: 'E-commerce, portals, advanced workflows',
    ctaLabel: 'Select Premium',
    formService: 'E-Commerce Development',
    features: [
      'Everything in Business',
      'E-commerce or advanced modules',
      'Admin panel options',
      'Custom business functionality',
      'API integrations as needed',
    ],
  },
  {
    name: 'Custom',
    priceLabel: 'Tell Us Your Scope',
    audience: 'Software, ERP, mobile apps, unique projects',
    ctaLabel: 'Plan Custom Scope',
    formService: 'Custom Software',
    features: [
      'Fully tailored project scope',
      'Custom software or Android APK apps',
      'ERP modules & role access',
      'Complex system integrations',
      'Phased delivery options',
    ],
  },
];

export interface BlogPost {
  id: string;
  title: string;
  cat: string;
  date: string;
  readTime: string;
  excerpt: string;
  image: string;
  body: string[];
  takeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'local-business-website',
    title: 'Why a Professional Website Helps Local Businesses',
    cat: 'Business',
    date: '2026-01-15',
    readTime: '3 min read',
    excerpt:
      'How a fast, trustworthy website turns local searches into direct WhatsApp enquiries and phone calls.',
    image: ktSvcWebDev,
    body: [
      'Most local customers check a business online before calling or visiting. Even if your shop or service already gets strong word-of-mouth referrals, a clean, mobile-friendly website confirms your credibility in seconds.',
      'Combining clear service descriptions, genuine contact details, Google Maps directions, and one-tap WhatsApp or call buttons removes friction and helps visitors reach you at the exact moment they need your service.',
    ],
    takeaways: [
      'Keep your phone number and WhatsApp button easy to tap on mobile.',
      'Clearly explain what you offer, where you operate, and how to enquire.',
      'Pair your website with an accurate Google Maps location link.',
    ],
  },
  {
    id: 'school-website-features',
    title: 'Key Features of a Useful School Website',
    cat: 'Web Development',
    date: '2026-02-02',
    readTime: '4 min read',
    excerpt:
      'From notice boards to admission enquiry forms, what parents and students actually look for online.',
    image: ktPortSchool,
    body: [
      'Parents evaluating a school look for clarity first: academic overview, admission process, campus facilities, upcoming events, and quick ways to talk to the school office.',
      'Adding organized notice boards, photo galleries, and a structured admission enquiry form saves administrative staff hours of repetitive phone calls every season.',
    ],
    takeaways: [
      'Place admission enquiries and latest notices right near the top.',
      'Use clean mobile layouts since most parents browse on phones.',
      'Plan optional portal modules when you are ready for results or fees.',
    ],
  },
  {
    id: 'local-seo-nagpur',
    title: 'Getting Started with Local SEO in Nagpur',
    cat: 'SEO',
    date: '2026-02-20',
    readTime: '3 min read',
    excerpt:
      'Practical on-page foundations and local listing steps to strengthen visibility for nearby customers.',
    image: ktSvcMarketingSeo,
    body: [
      'Local SEO starts with clear, honest page structure: accurate service titles, local city and area context, fast loading speed, and consistent business contact information across your website.',
      'While search rankings depend on many external factors and can never be guaranteed, strong technical hygiene and helpful content make it far easier for nearby customers to discover your business.',
    ],
    takeaways: [
      'Write unique page titles and meta descriptions for your core services.',
      'Keep your business name, address, and phone number consistent everywhere.',
      'Compress images and design mobile-first layouts for better speed.',
    ],
  },
  {
    id: 'web-vs-mobile-app',
    title: 'Website or Mobile App: Choosing What Fits',
    cat: 'Mobile Apps',
    date: '2026-03-05',
    readTime: '4 min read',
    excerpt:
      'Comparing responsive web apps and Android APKs so you invest in the right platform first.',
    image: ktSvcMobileApk,
    body: [
      'A responsive website is usually the fastest, most affordable starting point when your goal is visibility, lead generation, and easy sharing across WhatsApp or Google.',
      'An Android APK or mobile app shines when customers or staff return frequently—for order tracking, push updates, field operations, or offline-friendly workflows connected to a central dashboard.',
    ],
    takeaways: [
      'Start with a responsive web platform when attracting new visitors.',
      'Choose an Android APK for repeat customer engagement or staff tools.',
      'Use shared APIs so your website and app stay seamlessly in sync.',
    ],
  },
];

export const FAQS = [
  {
    q: 'What services does KT Web Tech provide?',
    a: 'Website design and development, e-commerce, school/clinic/temple websites, web apps, custom software, mobile apps (APK), graphic design, digital marketing, SEO, ERP, maintenance and related digital solutions.',
  },
  {
    q: 'Do you develop business websites?',
    a: 'Yes. Professional business and corporate websites focused on clarity, credibility and lead generation.',
  },
  {
    q: 'Do you develop e-commerce websites?',
    a: 'Yes. Online stores with catalogue, cart, checkout, payment gateway integration and admin tools based on requirements.',
  },
  {
    q: 'Can you create school websites?',
    a: 'Yes. Including profile, admissions, notices, events, gallery, results and optional portal features.',
  },
  {
    q: 'Can you create clinic websites?',
    a: 'Yes. Doctor profiles, services, timings, appointment enquiry, maps and contact options.',
  },
  {
    q: 'Can you create temple websites?',
    a: 'Yes. Information, schedule, puja details, events, gallery, donation information and enquiry forms.',
  },
  {
    q: 'Do you develop mobile applications?',
    a: 'Yes. Android (APK) and business-focused apps, including apps connected to dashboards or websites.',
  },
  {
    q: 'Do you provide graphic design?',
    a: 'Yes. Logo, business cards, banners, social creatives, brochures and promotional graphics.',
  },
  {
    q: 'Do you provide SEO?',
    a: 'Yes. On-page, technical and local SEO assistance. Rankings depend on many factors and are never guaranteed.',
  },
  {
    q: 'Do you provide digital marketing?',
    a: 'Yes. Social presence, content strategy, local promotion and campaign planning.',
  },
  {
    q: 'Can you develop ERP software?',
    a: 'Yes. Custom ERP and management modules for schools, clinics, shops, businesses and organizations.',
  },
  {
    q: 'Do you provide website maintenance?',
    a: 'Yes. Updates, security checks, content changes, performance improvements and technical help.',
  },
  {
    q: 'How can I request a quote?',
    a: 'Use the Get a Free Quote form, call us, or message on WhatsApp. Share your requirements and we will respond with next steps.',
  },
  {
    q: 'How can I contact KT Web Tech?',
    a: 'Call +91 92254 05902 or +91 86689 14801, message on WhatsApp, or use the forms on this website. Address: 45, Kirtidhar Housing Society, Arya Nagar, Koradi Road, Nagpur, Maharashtra, India.',
  },
];

export const TESTIMONIALS = [
  {
    initials: 'RS',
    name: 'Ramesh S.',
    role: 'Small Business · Nagpur (Sample)',
    text: 'Clear discussion on website structure and a simple enquiry form. Sample feedback for layout preview.',
    rating: 5,
  },
  {
    initials: 'PK',
    name: 'Priya K.',
    role: 'Clinic Admin · Sample',
    text: 'Service pages and contact options were easy to understand. This is placeholder testimonial text.',
    rating: 4,
  },
  {
    initials: 'AM',
    name: 'Amit M.',
    role: 'Startup Founder · Sample',
    text: 'Helpful planning before development started. Sample review for website design demonstration.',
    rating: 5,
  },
  {
    initials: 'SD',
    name: 'Sneha D.',
    role: 'School Coordinator · Sample',
    text: 'Simple pages for notices and contact suited our needs. Sample content only — not a real review.',
    rating: 4,
  },
];

export const WHY_CHOOSE = [
  { title: 'Custom Solutions', desc: 'Tailored around your exact workflow and goals.' },
  { title: 'Modern Technology', desc: 'Clean, maintainable web and Android stacks.' },
  { title: 'Responsive Design', desc: 'Sharp layouts across phones, tablets, and desktops.' },
  { title: 'Performance Focus', desc: 'Fast loading pages built for real users.' },
  { title: 'Professional UI/UX', desc: 'Clear visual hierarchy that builds trust.' },
  { title: 'Client-Focused', desc: 'Direct communication from kickoff to launch.' },
  { title: 'Transparent Process', desc: 'Defined scope and realistic delivery steps.' },
  { title: 'Ongoing Support', desc: 'Reliable maintenance and updates post-launch.' },
];

export const PROCESS_STEPS = [
  { num: '01', title: 'Discuss', desc: 'Understand requirements' },
  { num: '02', title: 'Plan', desc: 'Prepare structure' },
  { num: '03', title: 'Design', desc: 'Create UI/UX' },
  { num: '04', title: 'Develop', desc: 'Build the solution' },
  { num: '05', title: 'Test', desc: 'Functionality & responsive' },
  { num: '06', title: 'Launch', desc: 'Deploy the project' },
  { num: '07', title: 'Support', desc: 'Maintenance & updates' },
];

export const TECHNOLOGIES = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'Bootstrap',
  'Tailwind CSS',
  'React',
  'Node.js',
  'PHP',
  'MySQL',
  'Supabase',
  'Cloud Services',
  'Android (APK)',
  'REST APIs',
];

export const SERVICE_FORM_OPTIONS = [
  'Website Design',
  'Website Development',
  'E-Commerce Development',
  'School Website',
  'Clinic Website',
  'Temple Website',
  'Business Website',
  'Web Application',
  'Custom Software',
  'Graphic Design',
  'Mobile App',
  'Digital Marketing',
  'SEO Services',
  'ERP Development',
  'Other',
];

export const CONSULT_SERVICE_OPTIONS = [
  'Website',
  'E-Commerce',
  'Mobile App',
  'Custom Software / ERP',
  'SEO / Marketing',
  'Other',
];

export const MARQUEE_CAPABILITIES = [
  'Website Design',
  'Android APK Development',
  'E-Commerce Stores',
  'Custom ERP Software',
  'School & Clinic Portals',
  'Temple Websites',
  'SEO & Local Growth',
  'Graphic Design',
  'REST APIs & Automation',
  'Maintenance & Support',
];
