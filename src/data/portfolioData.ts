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
  isLandscape?: boolean;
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
  phones: ['+220 833148111'],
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
    programmes: ['After Lunch', 'Saturday Splash', "Let's Vibe"],
  },
  {
    id: 'qtv-decision-2026',
    organization: 'QTV – DECISION 2026 National Election Coverage',
    role: 'Production Assistant',
    period: '2026',
    location: 'The Gambia',
    summary:
      "Selected as a member of QTV's production team for its DECISION 2026 national election coverage.",
    highlights: [
      'Supported the planning and execution of election-related broadcast programming.',
      'Contributed to production coordination for election-day and post-election coverage.',
      'Worked alongside a multidisciplinary broadcast team supporting political analysis, regional reporting and live election coverage.',
      'Contributed to the delivery of a major national broadcast initiative focused on electoral processes and public engagement.',
    ],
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
  {
    id: 'lets-vibe-special-session',
    title: "Let's Vibe — Special Broadcast & Conversation",
    format: 'Special Feature · YouTube Embed',
    productionNote: 'Fandema Multimedia Collaboration · On-Location & Studio',
    description:
      "Extended broadcast feature from Let's Vibe with Churchill Baldeh, bringing candid creative dialogue, audience engagement and storytelling to life.",
    youtubeEmbedUrl: 'https://www.youtube.com/embed/7kmaAFkyd9I',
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
      'Formal red-carpet appearance in a tailored burgundy blazer, representing professional media presence, hosting and public engagement in The Gambia.',
    imageSrc: PORTRAIT_SRC,
    aspectClass: 'aspect-[3/4]',
    featured: true,
  },
  {
    id: 'qtv-5g-field-interview',
    title: 'Live QTV Field Interview at QCell 5G Launch Event',
    category: 'Interviews & Events',
    context: 'QTV Gambia · On-Location Event Coverage',
    description:
      'Churchill Baldeh conducting an on-location interview with a QTV branded microphone alongside a camera operator at the official QCell 5G event, capturing guest reactions and live event energy.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_22.01.48_cb8fa4e3.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'resort-lawn-panel-interview',
    title: 'Resort Lawn — Outdoor Three-Way Conversation',
    category: 'Interviews & Events',
    context: 'On-Location · Panel & Guest Dialogue',
    description:
      'Daytime outdoor panel conversation seated in rattan armchairs on a sunlit resort lawn, with Churchill Baldeh wearing a lapel microphone while moderating a relaxed discussion between two guests.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.52.19__1__6408def6.jpeg',
    aspectClass: 'aspect-[16/10]',
    isLandscape: true,
  },
  {
    id: 'resort-garden-post-interview',
    title: 'Resort Garden — Post-Interview Portrait',
    category: 'Interviews & Events',
    context: 'On-Location · Media & Guest Engagement',
    description:
      'Churchill Baldeh standing alongside his guest beneath palm trees by the resort poolside following an outdoor recording session.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_13.18.59_a5db9f39.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'outdoor-conversation-dialogue',
    title: 'Outdoor Conversation — Active Dialogue',
    category: 'Interviews & Events',
    context: 'On-Location · Hosting & Moderation',
    description:
      'Close-up frame of Churchill Baldeh wearing a wireless lapel microphone and gesturing thoughtfully as he guides an outdoor resort discussion.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_13.19.10_e5792ca9.jpeg',
    aspectClass: 'aspect-[16/10]',
    isLandscape: true,
  },
  {
    id: 'resort-lawn-guest-perspective',
    title: 'Resort Lawn Session — Guest Perspective',
    category: 'Interviews & Events',
    context: 'On-Location · Guest Feature',
    description:
      'Portrait of a featured guest seated in the outdoor studio setup wearing a wireless lapel microphone during a relaxed afternoon exchange.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_13.19.05_f7188e92.jpeg',
    aspectClass: 'aspect-[16/10]',
    isLandscape: true,
  },
  {
    id: 'poolside-dialogue-listening',
    title: 'Poolside Dialogue — Listening & Engagement',
    category: 'Interviews & Events',
    context: 'On-Location · Interviewing',
    description:
      'Medium shot of Churchill Baldeh seated at the interview table with a wireless lapel mic, engaging warmly with guests against the resort backdrop.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_13.19.06_94f206cd.jpeg',
    aspectClass: 'aspect-[16/10]',
    isLandscape: true,
  },
  {
    id: 'lets-vibe-outdoor-acoustic',
    title: "Let's Vibe — Outdoor Acoustic Artist Interview",
    category: "Let's Vibe",
    context: "Let's Vibe · On-Location Creative Conversation",
    description:
      "Seated outdoor interview session for Let's Vibe, featuring Churchill Baldeh and a recording artist equipped with lapel microphones alongside an acoustic guitar in a sunlit courtyard setting.",
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.56.44_9ec5cae9.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-maha-d-hammer',
    title: "Let's Vibe — Evening Terrace Talk with Maha D Hammer",
    category: "Let's Vibe",
    context: "Let's Vibe · Artist Feature",
    description:
      "Night-time outdoor terrace interview on Let's Vibe featuring Churchill Baldeh in conversation with Maha D Hammer, seated across woven armchairs with live audio playback.",
    imageSrc: '/assets/aistudio/MA_AND_MAHA_D_HAMMER_bf25dc99.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-aya-poolside',
    title: "Let's Vibe — Poolside Session with Aya",
    category: "Let's Vibe",
    context: "Let's Vibe · Poolside Artist Conversation",
    description:
      "Evening poolside dialogue on Let's Vibe between Churchill Baldeh and recording artist Aya, framed by illuminated tropical foliage and live sound equipment.",
    imageSrc: '/assets/aistudio/ME_AND_AYA_450a149a.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-fula-gangstar',
    title: "Let's Vibe — Daytime Terrace Feature with Fula Gangstar",
    category: "Let's Vibe",
    context: "Let's Vibe · On-Camera Artist Interview",
    description:
      "Daylight terrace broadcast interview on Let's Vibe with Fula Gangstar, captured with cinema camera framing in the foreground during an animated creative exchange.",
    imageSrc: '/assets/aistudio/ME_AND_FULA_GANGSTAR_a65a7266.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-t-barry',
    title: "Let's Vibe — Interview Wrap with T-Barry",
    category: "Let's Vibe",
    context: "Let's Vibe · Guest & Artist Engagement",
    description:
      "Warm post-interview handshake on the Let's Vibe outdoor stage between Churchill Baldeh and artist T-Barry under evening resort lights.",
    imageSrc: '/assets/aistudio/ME_AND_T-BARRY_00a57ab9.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-studio-varsity',
    title: "Let's Vibe — Creative Youth & Music Spotlight",
    category: "Let's Vibe",
    context: "Let's Vibe · Studio Guest Feature",
    description:
      "In-studio portrait with a featured creative artist following an interview segment focused on contemporary music, artistic identity and youth culture.",
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.55.51_fb463937.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-studio-sequin',
    title: "Let's Vibe — Entertainment & Talent Showcase",
    category: "Let's Vibe",
    context: "Let's Vibe · QTV Broadcast Studio",
    description:
      'On-set studio photograph with a featured entertainment guest in front of the broadcast LED wall, celebrating creative style, stage presence and audience engagement.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.45.50_04ee8dc6.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'lets-vibe-studio-trio',
    title: "Let's Vibe — Group Studio Conversation",
    category: "Let's Vibe",
    context: "Let's Vibe · Guest & Creative Engagement",
    description:
      'Churchill Baldeh standing centre stage with two featured studio guests following a lively group discussion on music, creative collaboration and entertainment.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.47.07_25462de6.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tv-after-lunch-neon',
    title: 'After Lunch — Studio Hosting with Featured Guest',
    category: 'Television & Presenting',
    context: 'QTV Gambia · After Lunch',
    description:
      'Captured on the After Lunch set at QTV Gambia, reflecting warm afternoon television presenting, conversational poise and authentic guest connection.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.47.06_5d0fc707.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tv-saturday-splash-cultural',
    title: 'Broadcast Studio — Cultural & National Pride Segment',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Studio Presenting',
    description:
      'On-set television studio appearance alongside a guest wearing Gambian national-flag colours, highlighting vibrant daytime broadcasting and community engagement.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.47.25_12152b1c.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tv-studio-backdrop-hoodie',
    title: 'QTV Studio — Youth & Creative Guest Feature',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Television Presenting',
    description:
      'Studio portrait of Churchill Baldeh alongside a featured creative guest and four gold trophies on set in front of the QTV studio LED wall and scenic river broadcast backdrop.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_14.08.26_6f7bf02e.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tv-studio-scorpion',
    title: 'QTV Studio — Entertainment & Festival Spotlight',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Programme Hosting',
    description:
      'Broadcast studio moment highlighting festival promotion, entertainment coverage and audience-driven storytelling on national television.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.50.29_08b73b77.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tv-chilled-studio-panel',
    title: 'QTV Studio — Chilled Programme Conversation',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Studio Discussion',
    description:
      'On-set television discussion in front of the QTV studio LED wall displaying "chilled", with Churchill Baldeh seated alongside featured guests during an engaging talk segment.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.52.19__2__0e10e12b.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'tv-studio-group-lineup',
    title: 'QTV Studio — Collective Guest & Creative Lineup',
    category: 'Television & Presenting',
    context: 'QTV Gambia · Broadcast Feature',
    description:
      'Full-length studio group portrait with Churchill Baldeh standing centre among four featured guests on the QTV broadcast floor after a collaborative youth and entertainment segment.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.52.19_08ce6e6e.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'bts-studio-reckless',
    title: 'Studio Floor — Pre-Broadcast & Set Wrap',
    category: 'Behind the Scenes',
    context: 'Behind the Scenes · QTV Studio',
    description:
      'Behind-the-scenes studio photograph in front of the vibrant geometric LED panels between live recording segments and camera resets.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.49.16_4eef49f5.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'bts-studio-jersey',
    title: 'Studio Production — National Pride & Brand Alignment',
    category: 'Behind the Scenes',
    context: 'Behind the Scenes · Marketing & Media',
    description:
      'Behind-the-scenes moment on the QTV studio floor wearing a Gambian national-team QCell jersey, uniting broadcast presenting with brand visibility and promotional support.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_21.48.33_6b750cff.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'bts-outdoor-moderation-candid',
    title: 'On-Location Moderation — Candid Moment',
    category: 'Behind the Scenes',
    context: 'Behind the Scenes · Outdoor Production',
    description:
      'Candid mid-conversation expression captured on set during the resort lawn shoot, highlighting natural delivery and conversational energy.',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-07_at_13.18.59__2__31ba30c8.jpeg',
    aspectClass: 'aspect-[16/10]',
    isLandscape: true,
  },
  {
    id: 'bts-lets-vibe-dual-camera-rig',
    title: "Let's Vibe — Night Set & Dual-Camera Production",
    category: 'Behind the Scenes',
    context: "Behind the Scenes · Fandema Multimedia Setup",
    description:
      "Wide behind-the-scenes production shot showing dual cinema cameras on tripods, live preview monitors and tall studio lighting illuminating Churchill Baldeh and Maha D Hammer on the Let's Vibe terrace stage.",
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-12-04_at_22.03.08_61225bf3.jpeg',
    aspectClass: 'aspect-[3/4]',
  },
];

export const YOUTUBE_CHANNEL_URL =
  'https://youtube.com/@churchillbaldeh7336?si=Krhrt_o3CvUeZMyx';

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    platform: 'YouTube',
    handlePlaceholder: '@churchillbaldeh7336',
    url: YOUTUBE_CHANNEL_URL,
    note: "Official YouTube channel for Churchill Baldeh & Let's Vibe",
  },
  {
    platform: 'Instagram',
    handlePlaceholder: '@churchill_baldeh',
    url: 'https://www.instagram.com/churchill_baldeh?utm_source=qr',
    note: 'Official Instagram profile for Churchill Baldeh',
  },
  {
    platform: 'Facebook',
    handlePlaceholder: 'facebook.com/churchill.baldeh',
    url: 'https://www.facebook.com/churchill.baldeh?mibextid=rS40aB7S9Ucbxw6v',
    note: 'Official Facebook profile for Churchill Baldeh',
  },
  {
    platform: 'TikTok',
    handlePlaceholder: '@churchillbaldeh',
    url: 'https://www.tiktok.com/@churchillbaldeh?_r=1&_t=ZS-9BxMmlo98ev',
    note: 'Official TikTok profile for Churchill Baldeh',
  },
  {
    platform: 'LinkedIn',
    handlePlaceholder: 'linkedin.com/in/churchill-baldeh',
    url: '',
    note: 'Add official LinkedIn profile URL',
  },
];
