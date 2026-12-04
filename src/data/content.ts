export const PROFILE = {
  name: 'Dr. Biruk Tesfaye Alemu',
  shortName: 'Dr. Biruk Tesfaye',
  title: 'Academic | Researcher | Entrepreneur | Business Leader | Climate Action Advocate',
  headline: 'Connecting Academic Excellence, Research, Entrepreneurship, Innovation, and Sustainable Development.',
  tagline:
    'Ethiopian academic, researcher, entrepreneur, and business leader working at the intersection of knowledge, innovation, and sustainable development.',
  email: 'info@africaclimateactions.com',
  phone: '+251-98384-2627',
  location: 'Addis Ababa, Ethiopia',
  linkedin: 'https://www.linkedin.com/',
  photo: '/image.png',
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
    { value: 6, suffix: '', label: 'Companies Led' },
    { value: 15, suffix: '+', label: 'Countries Engaged' },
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
  year: number;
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
    degree: "Master's",
    field: 'Project Management',
    institution: 'Postgraduate Studies',
    institutionMark: 'PG',
    country: 'Ethiopia',
    flagCode: 'et',
    year: 2018,
    description:
      'Advanced training in project planning, execution, monitoring, and evaluation for development and business projects.',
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
    title: 'Climate Adaptation Strategies for Smallholder Farmers in Ethiopia',
    type: 'Journal Article',
    year: 2023,
    venue: 'Doctoral Research, Selinus University',
    status: 'Published',
  },
  {
    title: 'Access to Finance and the Growth of SMEs in Developing Economies',
    type: 'Research Paper',
    year: 2024,
    venue: 'Working Paper',
    status: 'In Progress',
  },
  {
    title: 'Renewable Energy and Biogas Technology for Rural Transformation',
    type: 'Conference Paper',
    year: 'Forthcoming',
    venue: 'International Conference on Green Economy',
    status: 'Upcoming',
  },
  {
    title: 'Financial Inclusion and Digital Innovation in Africa',
    type: 'Journal Article',
    year: 'Forthcoming',
    venue: 'Under Preparation',
    status: 'Upcoming',
  },
];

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
};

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

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'international', label: 'International' },
  { id: 'business', label: 'Business' },
  { id: 'projects', label: 'Projects' },
  { id: 'partnerships', label: 'Partnerships' },
  { id: 'contact', label: 'Contact' },
];
