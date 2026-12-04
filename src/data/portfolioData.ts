export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  programmes?: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  qualification: string;
  period: string;
  isCurrent?: boolean;
  focus?: string;
}

export interface LanguageItem {
  name: string;
  proficiency: string;
  note?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface VideoPlaceholder {
  id: string;
  title: string;
  format: string;
  productionNote: string;
  description: string;
  youtubeEmbedUrl: string;
}

export type GalleryCategory =
  | 'All'
  | 'Television & Presenting'
  | "Let's Vibe"
  | 'Interviews & Events'
  | 'Behind the Scenes';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  context: string;
  description: string;
  imageSrc?: string;
  aspectClass: string;
  featured?: boolean;
}

export interface SocialChannel {
  platform: string;
  handlePlaceholder: string;
  url: string;
  note: string;
}

export const PORTRAIT_SRC =
  '/assets/aistudio/33C64210-1340-4DD1-BC74-916491FA3098_ac6bc583.JPG';

export const PROFILE = {
  name: 'Churchill Baldeh',
  title: 'Marketing & Media Professional',
  subtitle: 'Strategic Communications | Broadcasting | Corporate Affairs',
  fullTitle: 'Marketing & Media Professional | Strategic Communications | Corporate Affairs',
  location: 'The Gambia',
  email: 'churboy7@gmail.com',
  phones: ['+220 833148111', '+220 877005050'],
  tagline:
    'Beyond the Microphone. Beyond the Marketplace. Building Influence Through Communication, Knowledge and Impact.',
  heroIntro: [
    'I am a Gambian marketing and media professional with over seven years of experience spanning television broadcasting, marketing, customer relations and public communication. My professional journey combines creative storytelling, audience engagement, brand promotion and relationship management.',
    'Beyond broadcasting, I am passionate about strategic communications, corporate affairs, governance and the role of effective communication in shaping institutions and society.',
  ],
};

export const EXECUTIVE_HIGHLIGHTS = [
  {
    label: 'Industry Experience',
    value: '7+ Years',
    detail: 'Marketing, Broadcasting & Public Communication',
  },
  {
    label: 'Current Role',
    value: 'QTV Gambia',
    detail: 'Marketing Assistant / TV Presenter & Host',
  },
  {
    label: 'Flagship Production',
    value: "Let's Vibe",
    detail: 'Creator & Host · Fandema Multimedia & QTV',
  },
  {
    label: 'Academic Pursuit',
    value: 'BSc Political Science',
    detail: 'University of The Gambia (In Progress)',
  },
];

export const ABOUT_PARAGRAPHS = [
  'With over seven years of progressive experience across marketing, television broadcasting, customer relations and public communication, I bring a versatile blend of on-air presence, promotional execution and stakeholder engagement.',
  'In my current role at QTV Gambia as Marketing Assistant and Television Presenter & Host, I bridge commercial visibility with audience-focused broadcasting—presenting programmes, conducting interviews, supporting brand promotion and collaborating closely with production and marketing teams.',
  "I am also the concept creator and host of Let's Vibe, an independent media and entertainment programme developed in production collaboration with Fandema Multimedia and broadcast through QTV, featuring conversations with artists, creatives and guests.",
  'Alongside my media and marketing career, I am currently studying for a Bachelor of Science in Political Science at the University of The Gambia. This academic foundation deepens my commitment to strategic communications, corporate affairs, governance, public policy and international relations—positioning communication as a catalyst for institutional clarity and societal impact.',
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'qtv',
    organization: 'QTV Gambia',
    role: 'Marketing Assistant / TV Presenter & Host',
    period: '2019 – Present',
    location: 'The Gambia',
    summary:
      'Dual commercial and broadcast role combining marketing coordination, brand visibility, live presenting and stakeholder engagement.',
    highlights: [
      'Marketing and promotional activities supporting station and programme visibility.',
      'Television presenting and programme hosting across live and recorded formats.',
      'Interviews and audience-focused discussions with guests and public contributors.',
      'Client, guest and stakeholder engagement.',
      'Programme visibility and content development.',
      'Public representation and collaboration with production and marketing teams.',
    ],
    programmes: ['After Lunch', 'Saturday Splash'],
  },
  {
    id: 'qcell',
    organization: 'QCell',
    role: 'Customer Care / Call Centre Operator',
    period: '2018 – 2019',
    location: 'The Gambia',
    summary:
      'Frontline telecommunications customer relations focused on clear communication, service continuity and resolution.',
    highlights: [
      'Customer relations and service delivery.',
      'Handling enquiries and complaints professionally and efficiently.',
      'Identifying customer needs and guiding callers to appropriate solutions.',
      'Communication, active listening and structured problem resolution.',
    ],
  },
  {
    id: 'gamtel',
    organization: 'Gamtel',
    role: 'IT Department Intern',
    period: '2014 – 2018',
    location: 'The Gambia',
    summary:
      'Extended foundational technical internship supporting IT operations and applying networking principles.',
    highlights: [
      'Exposure to IT department operations within a national telecommunications environment.',
      'Technical support activities for internal teams and systems.',
      'IT and networking-related tasks.',
      'Applied foundational networking knowledge gained through CCNA studies.',
    ],
  },
];

export const LETS_VIBE_DETAILS = {
  title: "Let's Vibe with Churchill Baldeh",
  kicker: 'Featured Media Project · Concept Creator & Host',
  summary:
    "An independent media and entertainment programme conceived and hosted by Churchill Baldeh, created to showcase conversations with artists, creatives and guests while bridging digital storytelling with national television reach.",
  pillars: [
    {
      heading: 'Programme Concept Creation',
      detail: 'Originated the format, editorial tone, segment structure and audience experience from the ground up.',
    },
    {
      heading: 'Hosting & On-Screen Presentation',
      detail: 'Lead host guiding interviews, moderating cultural conversations and maintaining studio energy.',
    },
    {
      heading: 'Fandema Multimedia Collaboration',
      detail: 'Production collaboration with Fandema Multimedia to deliver visual storytelling and broadcast readiness.',
    },
    {
      heading: 'Television Exposure via QTV',
      detail: 'Secured television broadcast exposure through QTV, extending the programme to wider national audiences.',
    },
    {
      heading: 'Artist & Creative Interviews',
      detail: 'Curated conversations with artists, creatives and guests highlighting talent, perspectives and craft.',
    },
    {
      heading: 'Programme Development & Engagement',
      detail: 'Ongoing audience engagement, promotional outreach and episode development across broadcast and digital media.',
    },
  ],
};

export const VIDEO_PLACEHOLDERS: VideoPlaceholder[] = [
  {
    id: 'lets-vibe-ep-1',
    title: "Let's Vibe — Feature Episode Showcase",
    format: 'Featured Video · YouTube Embed',
    productionNote: 'Fandema Multimedia Collaboration · QTV Broadcast',
    description:
      "Featured video presentation from Let's Vibe with Churchill Baldeh, highlighting on-screen hosting, creative interviews and broadcast storytelling.",
    youtubeEmbedUrl: 'https://www.youtube.com/embed/1XkPGi2xKho',
  },
  {
    id: 'lets-vibe-interviews',
    title: 'Artists, Creatives & Guest Conversations',
    format: 'Interview Highlight · YouTube Embed',
    productionNote: 'On-Screen Hosting & Interviewing',
    description:
      'Dedicated video showcase for studio interviews and creative conversations hosted by Churchill Baldeh.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/UiaOZTm601s',
  },
  {
    id: 'lets-vibe-bts',
    title: 'Production & Broadcast Highlights',
    format: 'Behind the Scenes · YouTube Embed',
    productionNote: 'Programme Development & Studio Preparation',
    description:
      "Behind-the-scenes clips, promotional teasers and broadcast preparation highlights from Let's Vibe with Churchill Baldeh.",
    youtubeEmbedUrl: 'https://www.youtube.com/embed/TF1YCMrZzwQ',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'utg',
    institution: 'University of The Gambia',
    qualification: 'BSc Political Science',
    period: 'Currently Pursuing',
    isCurrent: true,
    focus:
      'Strengthening analytical foundations in governance, public policy, strategic communications, corporate affairs and international relations.',
  },
  {
    id: 'sebec',
    institution: 'SEBEC International College',
    qualification: 'Networking (CCNA)',
    period: '2013 – 2014',
  },
  {
    id: 'quantum',
    institution: 'Quantum Net',
    qualification: 'Computer Literacy',
    period: '2012 – 2013',
  },
  {
    id: 'sos',
    institution: 'SOS High School',
    qualification: 'WASSCE',
    period: '2009 – 2012',
  },
  {
    id: 'ndows',
    institution: "Ndow's Lower Basic School",
    qualification: 'GABECE',
    period: '2006 – 2009',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Communications & Brand Strategy',
    skills: [
      'Strategic Communication',
      'Marketing and Promotional Support',
      'Brand and Programme Promotion',
      'Content Development and Promotion',
    ],
  },
  {
    category: 'Broadcasting & Public Presence',
    skills: [
      'Television Presenting and Hosting',
      'Public Speaking and Interviewing',
      'Audience Engagement',
      'Professional Representation',
    ],
  },
  {
    category: 'Stakeholder, Service & Operations',
    skills: [
      'Client and Stakeholder Relations',
      'Customer Service',
      'Teamwork and Collaboration',
      'Basic IT and Networking',
    ],
  },
];

export const LANGUAGES: LanguageItem[] = [
  { name: 'English', proficiency: 'Fluent' },
  { name: 'Wolof', proficiency: 'Fluent' },
  { name: 'Mandinka', proficiency: 'Conversational / Working Proficiency' },
  { name: 'French', proficiency: 'Beginner', note: 'Currently Studying' },
];

export const PROFESSIONAL_INTERESTS = [
  'Strategic Communications',
  'Corporate Affairs',
  'Public Relations',
  'Marketing and Brand Management',
  'Media Relations',
  'Governance and Public Policy',
  'International Relations',
  'Institutional Development',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'portrait-event',
    title: 'Red Carpet & Formal Media Appearance',
    category: 'Interviews & Events',
    context: 'Churchill Baldeh · Public Representation',
    description:
      'Formal appearance representing professional media, hosting and public engagement in The Gambia.',
    imageSrc: PORTRAIT_SRC,
    aspectClass: 'md:col-span-2 md:row-span-2',
    featured: true,
  },
  {
    id: 'tv-after-lunch',
    title: 'After Lunch — Studio Presentation',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Upload Slot',
    description:
      'Placeholder frame for television presenting and live hosting stills from After Lunch on QTV Gambia.',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'tv-saturday-splash',
    title: 'Saturday Splash — Broadcast Hosting',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Upload Slot',
    description:
      'Placeholder frame for weekend programme hosting and audience engagement photography from Saturday Splash.',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'lets-vibe-set',
    title: "Let's Vibe — Production & Guest Set",
    category: "Let's Vibe",
    context: 'Fandema Multimedia & QTV · Upload Slot',
    description:
      "Placeholder frame for Let's Vibe studio interviews, artist features and creative guest conversations.",
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'guest-interviews',
    title: 'Interviews & Guest Engagements',
    category: 'Interviews & Events',
    context: 'Media & Stakeholder Engagement · Upload Slot',
    description:
      'Placeholder frame for panel moderation, formal interviews and corporate or public event appearances.',
    aspectClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'bts-media',
    title: 'Behind-the-Scenes Media Activities',
    category: 'Behind the Scenes',
    context: 'Production & Marketing Teams · Upload Slot',
    description:
      'Placeholder frame for pre-broadcast preparation, production planning and marketing collaboration on set.',
    aspectClass: 'md:col-span-2 md:row-span-1',
  },
];

export const YOUTUBE_CHANNEL_URL =
  'https://youtube.com/@churchillbaldeh7336?si=Krhrt_o3CvUeZMyx';

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    platform: 'LinkedIn',
    handlePlaceholder: 'linkedin.com/in/churchill-baldeh',
    url: '',
    note: 'Add official LinkedIn profile URL',
  },
  {
    platform: 'YouTube',
    handlePlaceholder: '@churchillbaldeh7336',
    url: YOUTUBE_CHANNEL_URL,
    note: "Official YouTube channel for Churchill Baldeh & Let's Vibe",
  },
  {
    platform: 'Instagram',
    handlePlaceholder: '@churchillbaldeh',
    url: '',
    note: 'Add official Instagram profile URL',
  },
  {
    platform: 'Facebook',
    handlePlaceholder: 'facebook.com/churchillbaldeh',
    url: '',
    note: 'Add official Facebook page URL',
  },
];
