export type GalleryCategory = 'Agriculture & Fieldwork' | 'Academic & Events' | 'International & Professional';
export type GalleryFilter = GalleryCategory | 'All';
export const GALLERY_CATEGORIES = [
  'All',
  'Agriculture & Fieldwork',
  'Academic & Events',
  'International & Professional',
] as const;

export type StoryPhoto = { image: string; alt: string };
export type GalleryStory = {
  title: string;
  description: string;
  category: GalleryCategory;
  photos: StoryPhoto[];
};

export const GALLERY: GalleryStory[] = [
  {
    title: 'LIUTEBM Doctoral Milestone',
    description: 'Academic achievement and doctoral regalia marking Dr. Biruk’s engagement with higher education and business administration.',
    category: 'Academic & Events',
    photos: [
      { image: '/gallery/liutebm-graduation-main.jpeg', alt: 'Dr. Biruk at LIUTEBM in doctoral regalia' },
      { image: '/gallery/biruk48.jpeg', alt: 'Dr. Biruk wearing academic regalia' },
    ],
  },
  {
    title: 'University Celebration',
    description: 'Celebrating academic community, scholarly achievement, and the shared journey of graduates and faculty.',
    category: 'Academic & Events',
    photos: [
      { image: '/gallery/biruk25.jpeg', alt: 'Dr. Biruk with attendees at a university celebration' },
      { image: '/gallery/biruk20.jpeg', alt: 'Attendees in academic regalia at a ceremony' },
      { image: '/gallery/biruk8.jpeg', alt: 'Dr. Biruk with attendees at an academic gathering' },
    ],
  },
  {
    title: 'Professional & Academic Gatherings',
    description: 'Conversations and networking moments with colleagues across academic, professional, and institutional forums.',
    category: 'Academic & Events',
    photos: [
      { image: '/gallery/biruk37.jpeg', alt: 'Dr. Biruk with colleagues at an event' },
      { image: '/gallery/biruk36.jpeg', alt: 'Dr. Biruk and colleagues at a gathering' },
      { image: '/gallery/biruk18.jpeg', alt: 'Participants at a professional meeting' },
      { image: '/gallery/biruk7.jpeg', alt: 'Attendees gathered at a professional event' },
    ],
  },
  {
    title: 'International Institutions in Belgium',
    description: 'Professional visits and institutional engagement in Brussels, Belgium.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk-brussels.jpeg', alt: 'Dr. Biruk in Brussels' },
      { image: '/gallery/biruk-belgium-institution.jpeg', alt: 'Dr. Biruk outside an institutional building in Belgium' },
      { image: '/gallery/biruk27.jpeg', alt: 'Dr. Biruk visiting a European institutional building' },
      { image: '/gallery/biruk26.jpeg', alt: 'Dr. Biruk at an international institutional site' },
    ],
  },
  {
    title: 'Paris & European Engagement',
    description: 'International travel and professional exchange connecting academic and institutional interests across Europe.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk-eiffel-tower.jpeg', alt: 'Dr. Biruk near the Eiffel Tower in Paris' },
      { image: '/biruk-paris.png', alt: 'Dr. Biruk visiting the Eiffel Tower in Paris' },
      { image: '/gallery/biruk-international-street.jpeg', alt: 'Dr. Biruk in an international city street' },
    ],
  },
  {
    title: 'European City Visits',
    description: 'Street scenes and landmarks from Dr. Biruk’s travels across European cities.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/travel-city-01.jpeg', alt: 'Dr. Biruk on a tree-lined European street' },
      { image: '/gallery/travel-city-02.jpeg', alt: 'Dr. Biruk beside a historic church in a European city' },
      { image: '/gallery/travel-city-03.jpeg', alt: 'Dr. Biruk visiting a European city square' },
      { image: '/gallery/travel-city-04.jpeg', alt: 'Dr. Biruk on a Brussels avenue' },
      { image: '/gallery/travel-city-05.jpeg', alt: 'Dr. Biruk among city buildings in Europe' },
      { image: '/gallery/travel-city-06.jpeg', alt: 'Dr. Biruk in a historic European square' },
      { image: '/gallery/travel-city-07.jpeg', alt: 'Dr. Biruk at the Eiffel Tower in Paris' },
      { image: '/gallery/travel-city-08.jpeg', alt: 'Dr. Biruk on a leafy European street' },
      { image: '/gallery/travel-city-09.jpeg', alt: 'Dr. Biruk outside a church in a European city' },
      { image: '/gallery/travel-city-10.jpeg', alt: 'Dr. Biruk on a tree-lined city street' },
      { image: '/gallery/travel-city-11.jpeg', alt: 'Dr. Biruk on a European street at sunset' },
    ],
  },
  {
    title: 'United States Institutional Visit',
    description: 'Engagement in Washington, D.C., including visits connected to public policy and international professional exchange.',
    category: 'International & Professional',
    photos: [
      { image: '/biruk-capitol.png', alt: 'Dr. Biruk visiting the United States Capitol' },
      { image: '/biruk-capitol-portrait.png', alt: 'Dr. Biruk in front of the United States Capitol' },
    ],
  },
  {
    title: 'International Professional Forums',
    description: 'Participation in exhibitions, professional events, and international networking opportunities.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk-international-event.jpeg', alt: 'Dr. Biruk at an international professional event' },
      { image: '/gallery/biruk46.jpeg', alt: 'Dr. Biruk at an agribusiness exhibition' },
      { image: '/biruk-professional-event.png', alt: 'Dr. Biruk at a professional event' },
      { image: '/gallery/biruk35.jpeg', alt: 'Dr. Biruk during an international visit' },
      { image: '/gallery/biruk24.jpeg', alt: 'Dr. Biruk on a visit to London' },
    ],
  },
  {
    title: 'Trade & Agribusiness Exhibition',
    description: 'Exploring trade, coffee, technology, and agribusiness partnerships through international exhibition engagement.',
    category: 'International & Professional',
    photos: [
      { image: '/gallery/biruk23.jpeg', alt: 'Dr. Biruk at a coffee trade exhibition' },
      { image: '/gallery/biruk22.jpeg', alt: 'Attendees at an agribusiness trade exhibition' },
      { image: '/gallery/biruk21.jpeg', alt: 'Dr. Biruk at a business exhibition booth' },
    ],
  },
  {
    title: 'Poultry & Integrated Farming',
    description: 'Field visits documenting poultry enterprises and integrated agricultural production systems.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk49.jpeg', alt: 'Poultry-farm building' },
      { image: '/gallery/biruk47.jpeg', alt: 'Poultry production buildings' },
      { image: '/gallery/biruk29.jpeg', alt: 'Poultry production facility' },
    ],
  },
  {
    title: 'Rural Landscape & Environmental Visits',
    description: 'Field engagement across rural landscapes, water resources, environmental restoration, and community settings.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk45.jpeg', alt: 'Dr. Biruk on an environmental site visit' },
      { image: '/gallery/biruk44.jpeg', alt: 'Field team gathered outdoors' },
      { image: '/gallery/biruk43.jpeg', alt: 'Rural road and development site' },
      { image: '/gallery/biruk42.jpeg', alt: 'Team visiting a landscape restoration site' },
      { image: '/gallery/biruk31.jpeg', alt: 'Dr. Biruk at a rural site near water' },
    ],
  },
  {
    title: 'Crop Production & Field Assessment',
    description: 'Direct crop inspection, seed review, and field assessment supporting sustainable and productive agriculture.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk41.jpeg', alt: 'Dr. Biruk visiting an agricultural field' },
      { image: '/gallery/biruk40.jpeg', alt: 'Close view of seeds for agricultural work' },
      { image: '/gallery/biruk39.jpeg', alt: 'Field team standing among crops' },
      { image: '/gallery/biruk5.jpeg', alt: 'Dr. Biruk inspecting crops in a field' },
      { image: '/biruk-crop-inspection.png', alt: 'Dr. Biruk inspecting crops in a field' },
    ],
  },
  {
    title: 'Agricultural Mechanization & Land Development',
    description: 'Observing mechanized farming, land preparation, rural infrastructure, and practical farm development work.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk28.jpeg', alt: 'Agricultural land prepared for cultivation' },
      { image: '/gallery/biruk4.jpeg', alt: 'Agricultural land prepared for cultivation' },
      { image: '/gallery/biruk2.jpeg', alt: 'Dr. Biruk at a land preparation site' },
      { image: '/gallery/biruk1.jpeg', alt: 'Dr. Biruk with a team at an agricultural site' },
      { image: '/gallery/biruk.jpeg', alt: 'Dr. Biruk visiting a cultivated field' },
      { image: '/biruk-fieldwork-soil.png', alt: 'Dr. Biruk standing in a freshly cultivated field' },
    ],
  },
  {
    title: 'Community Fieldwork',
    description: 'Working alongside teams and communities to observe rural livelihoods and development opportunities.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biruk19.jpeg', alt: 'Community members gathered outdoors' },
      { image: '/gallery/biruk16.jpeg', alt: 'Rural road visited during fieldwork' },
      { image: '/gallery/biruk14.jpeg', alt: 'Dr. Biruk crossing a rural stream' },
      { image: '/gallery/biruk12.jpeg', alt: 'Dr. Biruk observing a river and surrounding landscape' },
      { image: '/gallery/biruk11.jpeg', alt: 'Green crops growing across a field' },
      { image: '/gallery/biruk10.jpeg', alt: 'Field team walking through a rural area' },
    ],
  },
  {
    title: 'Biogas & Community Renewable Energy',
    description: 'Photos document biogas construction and community site work, from excavation to digester assembly and field review. The project highlights an opportunity for locally appropriate renewable-energy infrastructure and investment in resilient rural services.',
    category: 'Agriculture & Fieldwork',
    photos: [
      { image: '/gallery/biogas-project-01.jpeg', alt: 'Biogas digester and outlet channel at the project site' },
      { image: '/gallery/biogas-project-02.jpeg', alt: 'Dr. Biruk reviewing construction materials at the biogas site' },
      { image: '/gallery/biogas-project-03.jpeg', alt: 'Dr. Biruk and community members reviewing the excavation' },
      { image: '/gallery/biogas-project-04.jpeg', alt: 'Project team gathered at the biogas construction site' },
      { image: '/gallery/biogas-project-05.jpeg', alt: 'Community worker digging at the biogas project site' },
      { image: '/gallery/biogas-project-06.jpeg', alt: 'Construction work underway at the biogas site' },
    ],
  },
];
