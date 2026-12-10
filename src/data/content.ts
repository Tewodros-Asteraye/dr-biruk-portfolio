import { GALLERY } from './gallery.js';

export const CONTACT_EMAIL = 'birukheva5050@gmail.com';

export const PROFILE = {
  name: 'Dr. Biruk Tesfaye Alemu',
  shortName: 'Dr. Biruk Tesfaye',
  title: 'Academic | Researcher | Entrepreneur | Business Leader | Climate Action Advocate',
  headline: 'Connecting Academic Excellence, Research, Entrepreneurship, Innovation, and Sustainable Development.',
  tagline:
    'Ethiopian academic, researcher, entrepreneur, and business leader working at the intersection of knowledge, innovation, and sustainable development.',
  email: CONTACT_EMAIL,
  phone: '+251-98384-2627',
  location: 'Addis Ababa, Ethiopia',
  linkedin: 'https://www.linkedin.com/',
  photo: '/hero-profile-bbb4.jpeg',
  aboutPhoto: '/about-profile-bbbb1.jpeg',
};

export const ABOUT = {
  paragraphs: [
    'Dr. Biruk Tesfaye Alemu is an Ethiopian academic, researcher, entrepreneur, and business leader with multidisciplinary experience in business administration, management, project management, climate adaptation and resilience, agriculture, financial technology, and sustainable development.',
    'He combines academic knowledge, research, international professional exposure, and entrepreneurial experience to promote innovation, economic development, environmental sustainability, and business transformation.',
    'He believes in connecting academic research with practical business solutions and using knowledge, innovation, and entrepreneurship to create meaningful economic and social impact.',
  ],
  stats: [
    { value: 2, suffix: '', label: 'Doctoral Degrees' },
    { value: 2, suffix: '', label: "Master's Degrees" },
    { value: 7, suffix: '', label: 'Companies Led' },
    { value: 40, suffix: '+', label: 'Countries Engaged' },
  ],
};

export type Education = {
  degree: string;
  field: string;
  institution: string;
  institutionMark: string;
  logo?: string;
  country: string;
  flagCode: string;
  year: number | string;
  description: string;
};

export const EDUCATION: Education[] = [
  {
    degree: 'PhD',
    field: 'Business Administration',
    institution: 'LIUTEBM University',
    institutionMark: 'LIUTEBM',
    country: 'Zambia',
    flagCode: 'zm',
    year: 2026,
    description:
      'Doctoral research in business administration, focusing on management, entrepreneurship, and organizational transformation.',
  },
  {
    degree: 'PhD',
    field: 'Climate Adaptation and Resilience',
    institution: 'Selinus University',
    institutionMark: 'SELINUS',
    logo: '/selinus-university.avif',
    country: 'Italy',
    flagCode: 'it',
    year: 2023,
    description:
      'Doctoral research on climate change adaptation strategies and resilience-building for vulnerable communities and agricultural systems.',
  },
  {
    degree: 'PhD Candidate',
    field: 'Economics',
    institution: 'Charisma University',
    institutionMark: 'CU',
    logo: '/charisma-university-logo.png',
    country: 'United States',
    flagCode: 'us',
    year: 'In progress',
    description: 'Doctoral candidate pursuing studies in Economics at Charisma University.',
  },
  {
    degree: "Master's",
    field: 'Project Management',
    institution: 'University of Bologna',
    institutionMark: 'UNIBO',
    country: 'Italy',
    flagCode: 'it',
    year: 2018,
    description:
      'Advanced postgraduate training in project planning, execution, monitoring, and evaluation for development and business projects.',
  },
  {
    degree: 'MBA',
    field: 'Master of Business Administration',
    institution: 'Select College',
    institutionMark: 'SC',
    logo: '/select-college.jpg',
    country: 'Ethiopia',
    flagCode: 'et',
    year: 2016,
    description:
      'Comprehensive business education covering strategy, finance, marketing, and leadership.',
  },
  {
    degree: "Bachelor's",
    field: 'Management',
    institution: 'Jimma University',
    institutionMark: 'JU',
    logo: '/jimma-university.png',
    country: 'Ethiopia',
    flagCode: 'et',
    year: 2007,
    description:
      'Foundational education in management principles, organizational behavior, and business administration.',
  },
];

export const RESEARCH_INTERESTS = [
  'Business Administration & Entrepreneurship',
  'Access to Finance for SMEs',
  'Financial Inclusion & Economic Development',
  'Climate Change Adaptation & Resilience',
  'Sustainable Agriculture & Climate-Smart Farming',
  'Renewable Energy & Biogas Technology',
  'Green Economy & Circular Bioeconomy',
  'Agricultural Productivity & Rural Development',
  'Financial Technology & Innovation',
  'Sustainable Development & Project Management',
];

export type Publication = {
  title: string;
  type: string;
  year: number | string;
  venue: string;
  status: 'Published' | 'Upcoming' | 'In Progress';
};

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Determinants of Climate Change Mitigation Strategies for Agricultural Production in Ethiopia',
    type: 'Journal Article',
    year: 2026,
    venue: 'Studies in Science of Science, Volume 44, Issue 2',
    status: 'Published',
  },
  {
    title: 'The Effect of Climate Change on Agricultural Production in Ethiopia',
    type: 'Journal Article',
    year: 2026,
    venue: 'Studies in Science of Science, Volume 44, Issue 2',
    status: 'Published',
  },
  {
    title: 'The Impact of Access to Finance on the Growth and Performance of Small and Medium Enterprises',
    type: 'Journal Article',
    year: 2025,
    venue: 'Studies in Science of Science, Volume 43, Issue 11',
    status: 'Published',
  },
  {
    title: 'Determinants of Access to Finance in Small and Medium Enterprises',
    type: 'Journal Article',
    year: 2025,
    venue: 'Studies in Science of Science, Volume 43, Issue 6',
    status: 'Published',
  },
];

export const PUBLICATION_CERTIFICATES = [
  {
    image: '/publication-climate-mitigation.jpeg',
    title: 'Determinants of Climate Change Mitigation Strategies',
    detail: 'Volume 44, Issue 2 · 2026',
  },
  {
    image: '/publication-climate-agriculture.jpeg',
    title: 'The Effect of Climate Change on Agricultural Production',
    detail: 'Volume 44, Issue 2 · 2026',
  },
  {
    image: '/publication-finance-growth.jpeg',
    title: 'The Impact of Access to Finance on SME Growth',
    detail: 'Volume 43, Issue 11 · 2025',
  },
  {
    image: '/publication-finance-smes.jpeg',
    title: 'Determinants of Access to Finance in SMEs',
    detail: 'Volume 43, Issue 6 · 2025',
  },
] as const;

export const CONFERENCES = [
  {
    title: 'International Conference on Climate Change and Development',
    role: 'Presenter',
    detail: 'Shared doctoral research findings on climate adaptation and resilience in East Africa.',
  },
  {
    title: 'African Entrepreneurship and Innovation Forum',
    role: 'Panelist',
    detail: 'Discussed SME financing, financial inclusion, and technology-driven business models.',
  },
  {
    title: 'Sustainable Agriculture and Food Systems Summit',
    role: 'Participant',
    detail: 'Engaged with researchers and practitioners on climate-smart farming and value chains.',
  },
];

export type VisitedCountry = {
  name: string;
  lat: number;
  lng: number;
  purpose: string;
  flagCode: string;
  flagImage?: string;
};

export type InstitutionalExperience = {
  name: string;
  category: string;
  logo: string;
  prominent?: boolean;
};

export const INSTITUTIONAL_EXPERIENCE: InstitutionalExperience[] = [
  { name: 'Wolaita Sodo University', category: 'Higher education', logo: '/partner-wsu.png', prominent: true },
  { name: 'World Bank', category: 'Development finance', logo: '/partner-worldbank.png' },
  { name: 'UN Environment Programme', category: 'Environmental programme', logo: '/partner-unep.jpg' },
  { name: 'United Nations Development Programme', category: 'International development', logo: '/partner-undp.png' },
  { name: 'Ethiopian Ministry of Planning and Development', category: 'National development', logo: '/partner-mopd.png' },
  { name: 'Ethiopian Ministry of Agriculture', category: 'Public service', logo: '/partner-moa.png' },
  { name: 'International Livestock Research Institute', category: 'Agricultural research', logo: '/partner-ilri.png' },
];

export const VISITED_COUNTRIES: VisitedCountry[] = [
  { name: 'Ethiopia', lat: 9.0, lng: 38.7, purpose: 'Home base — academic, research, and business leadership', flagCode: 'et' },
  { name: 'Zambia', lat: -15.4, lng: 28.3, purpose: 'Doctoral studies, LIUTEBM University', flagCode: 'zm' },
  { name: 'Italy', lat: 41.9, lng: 12.5, purpose: 'Doctoral studies, Selinus University', flagCode: 'it' },
  { name: 'Kenya', lat: -1.3, lng: 36.8, purpose: 'Regional conferences and institutional networking', flagCode: 'ke' },
  { name: 'United Arab Emirates', lat: 24.5, lng: 54.4, purpose: 'Business development and investment meetings', flagCode: 'ae' },
  { name: 'China', lat: 39.9, lng: 116.4, purpose: 'Agricultural mechanization and technology partnerships', flagCode: 'cn' },
  { name: 'Netherlands', lat: 52.4, lng: 4.9, purpose: 'Agribusiness and greenhouse technology exposure', flagCode: 'nl' },
  { name: 'Germany', lat: 52.5, lng: 13.4, purpose: 'Renewable energy and biogas technology study visits', flagCode: 'de' },
  { name: 'South Africa', lat: -26.2, lng: 28.0, purpose: 'Academic collaboration and business engagement', flagCode: 'za' },
  { name: 'Rwanda', lat: -1.95, lng: 30.06, purpose: 'Development partnerships and regional cooperation', flagCode: 'rw' },
  { name: 'Turkey', lat: 39.9, lng: 32.85, purpose: 'Trade missions and business networking', flagCode: 'tr' },
  { name: 'India', lat: 28.6, lng: 77.2, purpose: 'Poultry and agribusiness technology exchange', flagCode: 'in' },
  { name: 'United Kingdom', lat: 51.5, lng: -0.12, purpose: 'International professional engagement and institutional visits', flagCode: 'gb' },
  { name: 'France', lat: 46.2, lng: 2.2, purpose: 'International travel and professional exchange', flagCode: 'fr' },
  { name: 'Austria', lat: 47.5, lng: 14.5, purpose: 'International academic and professional engagement', flagCode: 'at' },
  { name: 'Belgium', lat: 50.8, lng: 4.35, purpose: 'Institutional visits and international engagement', flagCode: 'be' },
  { name: 'United States', lat: 38.9, lng: -77.04, purpose: 'International professional, academic, and institutional engagement', flagCode: 'us' },
  { name: 'Canada', lat: 45.4, lng: -75.7, purpose: 'International academic and professional engagement', flagCode: 'ca' },
  { name: 'Hungary', lat: 47.5, lng: 19.04, purpose: 'International travel and academic exchange', flagCode: 'hu' },
  { name: 'Switzerland', lat: 46.8, lng: 8.2, purpose: 'International professional and institutional engagement', flagCode: 'ch' },
];

export type Company = {
  name: string;
  role: string;
  sector: string;
  description: string;
  image: string;
  logo?: string;
  website?: string;
};

export const COMPANIES: Company[] = [
  {
    name: 'Africa Climate Action PLC',
    role: 'Chief Executive Officer',
    sector: 'Climate & Environment',
    description:
      'Climate change adaptation, environmental sustainability, climate resilience, renewable energy, biogas, green development, and sustainable projects.',
    image:
      'https://images.pexels.com/photos/15751130/pexels-photo-15751130.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    logo: undefined,
    website: 'https://africaclimateactions.com',
  },
  {
    name: 'Anchor Financial Technology',
    role: 'Chief Executive Officer',
    sector: 'Financial Technology',
    description:
      'Financial technology, innovation, modern financial services, and technology-driven financial solutions expanding access to finance.',
    image:
      'https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Biruk Mechanized Farm',
    role: 'Chief Executive Officer',
    sector: 'Agriculture',
    description:
      'Agricultural mechanization, modern farming, agricultural productivity, and agribusiness development at scale.',
    image:
      'https://images.pexels.com/photos/11637408/pexels-photo-11637408.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Frontier Integrated Farm',
    role: 'Chief Executive Officer',
    sector: 'Agribusiness',
    description:
      'Integrated agriculture, diversified farming, sustainable agricultural production, and agribusiness investment.',
    image:
      'https://images.pexels.com/photos/34948665/pexels-photo-34948665.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Frontier Honey and Wax Processing',
    role: 'Executive Leadership',
    sector: 'Agro-Processing',
    description:
      'Honey and beeswax processing, agricultural value addition, apiculture, and market development.',
    image:
      'https://images.pexels.com/photos/6844506/pexels-photo-6844506.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    name: 'Biruk Poultry Farm',
    role: 'Chief Executive Officer',
    sector: 'Agriculture',
    description:
      'Poultry production, modern farming systems, food security, and agricultural business development.',
    image:
      'https://images.pexels.com/photos/5454206/pexels-photo-5454206.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tags: string[];
};

export const PROJECTS: Project[] = [
  {
    title: 'Climate Adaptation & Resilience Initiatives',
    description:
      'Community-level projects building resilience to climate change through adaptation planning, capacity building, and sustainable land management.',
    image:
      'https://images.pexels.com/photos/28321970/pexels-photo-28321970.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Climate', 'Resilience'],
  },
  {
    title: 'Biogas & Renewable Energy Development',
    description:
      'Development of biogas and clean energy solutions for rural communities, reducing emissions while improving livelihoods.',
    image:
      'https://images.pexels.com/photos/9893731/pexels-photo-9893731.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Renewable Energy', 'Biogas'],
  },
  {
    title: 'Sustainable Agriculture & Integrated Farming',
    description:
      'Integrated farming systems combining crops, livestock, and apiculture for sustainable production and diversified income.',
    image:
      'https://images.pexels.com/photos/34632627/pexels-photo-34632627.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['Agriculture', 'Farming'],
  },
  {
    title: 'Financial Technology & Business Innovation',
    description:
      'Technology-driven financial services expanding inclusion for small and medium-sized enterprises and underserved communities.',
    image:
      'https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    tags: ['FinTech', 'Inclusion'],
  },
];

export const CONTRIBUTIONS = [
  'Climate change adaptation and resilience projects',
  'Biogas and renewable energy development',
  'Sustainable agriculture and integrated farming',
  'Agricultural mechanization and poultry development',
  'Honey and beeswax processing',
  'Financial technology and business innovation',
  'Green economy and circular bioeconomy initiatives',
  'Academic, research, and development partnerships',
];

export const PARTNER_TYPES = [
  {
    title: 'Universities & Academic Institutions',
    description: 'Joint research, guest lecturing, doctoral supervision, and knowledge exchange.',
  },
  {
    title: 'Researchers & Scientific Organizations',
    description: 'Collaborative studies, publications, and scientific fieldwork.',
  },
  {
    title: 'International Development Organizations',
    description: 'Development projects, evaluations, and program partnerships.',
  },
  {
    title: 'Climate & Environmental Institutions',
    description: 'Climate action, adaptation finance, and green growth initiatives.',
  },
  {
    title: 'Investors & Business Partners',
    description: 'Investment opportunities across agriculture, energy, and financial technology.',
  },
  {
    title: 'Agricultural & Technology Companies',
    description: 'Mechanization, value chains, agri-tech, and digital innovation.',
  },
  {
    title: 'Government Institutions & Development Agencies',
    description: 'Policy dialogue, public programs, and implementation partnerships.',
  },
];

export type Testimonial = {
  id: string;
  role: string;
  quote: string;
  name: string;
  title: string;
  organization: string;
  avatar: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'research-collaborator',
    role: 'Research Collaborator',
    quote:
      'Dr. Biruk brings uncommon focus to collaborative research. He connects rigorous inquiry with the practical realities of communities and organizations, and his thoughtful leadership helps teams turn complex ideas into useful outcomes.',
    name: 'Dr. Amara Bekele',
    title: 'Senior Research Fellow',
    organization: 'East African Research Network',
    avatar: '/testimonials/research-collaborator.jpg',
  },
  {
    id: 'development-partner',
    role: 'International Development Partner',
    quote:
      'Working with Dr. Biruk has been a lesson in purposeful partnership. He listens carefully, builds trust across different institutions, and keeps development initiatives grounded in local priorities and long-term impact.',
    name: 'Michael Laurent',
    title: 'Regional Programme Adviser',
    organization: 'Global Development Partnership',
    avatar: '/testimonials/development-partner.jpg',
  },
  {
    id: 'academic-mentor',
    role: 'Academic Mentor',
    quote:
      'Dr. Biruk combines intellectual curiosity with exceptional discipline. His commitment to lifelong learning and his ability to connect business, climate resilience, and development make him a valued voice in academic exchange.',
    name: 'Professor Helen Moore',
    title: 'Professor of Management',
    organization: 'Centre for Applied Business Studies',
    avatar: '/testimonials/academic-mentor.jpg',
  },
  {
    id: 'institutional-leader',
    role: 'Institutional Leader',
    quote:
      'Dr. Biruk is a thoughtful leader who brings people together around shared goals. His strategic perspective, integrity, and collaborative approach help create strong relationships between institutions and the communities they serve.',
    name: 'Samuel Tesfaye',
    title: 'Director of Partnerships',
    organization: 'Institute for Sustainable Futures',
    avatar: '/testimonials/institutional-leader.jpg',
  },
  {
    id: 'project-partner',
    role: 'Project Partner',
    quote:
      'From planning through implementation, Dr. Biruk brings a practical and solutions-focused mindset. He understands the detail behind delivery while keeping a clear view of the larger impact a project can make.',
    name: 'Lydia Ndlovu',
    title: 'Agriculture Programme Manager',
    organization: 'Regional Food Systems Initiative',
    avatar: '/testimonials/project-partner.jpg',
  },
  {
    id: 'climate-action-collaborator',
    role: 'Climate Action Collaborator',
    quote:
      'Dr. Biruk is deeply committed to climate adaptation that works for people on the ground. He bridges research and action with empathy, bringing partners together to advance resilience and sustainable livelihoods.',
    name: 'Daniel Okafor',
    title: 'Climate Resilience Specialist',
    organization: 'Adaptation and Resilience Forum',
    avatar: '/testimonials/climate-collaborator.jpg',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'international', label: 'International' },
  { id: 'business', label: 'Business' },
  { id: 'projects', label: 'Projects' },
  { id: 'partnerships', label: 'Partnerships' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_STATS = [
  { value: 2, label: 'Doctoral Degrees' },
  { value: 7, label: 'Companies Led' },
  { value: 40, label: 'Countries Visited' },
  { value: 10, label: 'Research Areas' },
];

export const DEFAULT_PORTFOLIO_CONTENT = {
  profile: {
    ...PROFILE,
    about: ABOUT,
    heroStats: HERO_STATS,
  },
  countries: VISITED_COUNTRIES,
  institutions: INSTITUTIONAL_EXPERIENCE,
  gallery: GALLERY,
  education: EDUCATION,
  publications: PUBLICATIONS,
  publicationCertificates: PUBLICATION_CERTIFICATES,
  researchInterests: RESEARCH_INTERESTS,
  conferences: CONFERENCES,
  projects: PROJECTS,
  contributions: CONTRIBUTIONS,
  companies: COMPANIES,
  partnerTypes: PARTNER_TYPES,
  testimonials: TESTIMONIALS,
};
