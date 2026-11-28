/**
 * Single source of truth for all portfolio content.
 * Add new projects, services, testimonials or tools here — no component
 * changes required.
 */

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  video: string;
  poster?: string;
  description: string;
  aspect?: "portrait" | "landscape" | "square";
};

export type PublishedCampaign = {
  id: string;
  title: string;
  category: string;
  filterGroup: "brand" | "ai" | "cinematic";
  platform: "Instagram";
  account: string;
  collaboration?: string;
  viewsValue: number;
  viewsSuffix: string;
  viewsLabel: string;
  description: string;
  /** Published Instagram reel URL. */
  url: string;
  /** Instagram reel shortcode for in-portfolio embed playback. */
  reelId: string;
  /** Optional local MP4 path if you want native HTML5 playback instead of embed. */
  video?: string;
  featured?: boolean;
};

export type Service = {
  id: string;
  title: string;
  description: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  /** Optional official logo URL (SVG preferred). Falls back to a wordmark. */
  logo?: string;
  tags?: string[];
};

export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
};

export type Tool = {
  id: string;
  name: string;
  logo?: string;
};

export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  label: string;
};

export const PERSON = {
  name: "H N Krupaal",
  shortName: "HN",
  title: "Cinematic Video Editor • AI Visual Storyteller",
  tagline: "Crafting visuals that hold attention and drive reach.",
  subtitle:
    "High-retention commercial reels, brand films, and AI-assisted edits — 620K+ organic views and counting.",
  about:
    "I'm a freelance video editor and AI creative crafting high-retention reels, commercial campaigns, and cinematic films for brands, agencies, and creators. By combining deliberate pacing, sound design, and AI-assisted visual sequences, I build edits that stop the scroll and deliver measurable reach.",
  email: "hnkrupaal@gmail.com",
  socials: {
    instagram: "https://www.instagram.com/hnkrupaal/",
    linkedin: "https://www.linkedin.com/in/h-n-krupaal/",
    github: "https://github.com/HNK69",
  },
} as const;

export const DISCIPLINES = [
  "Cinematic Video Editing",
  "Color Grading",
  "Travel Videos",
  "Short-form Content",
  "Event Films",
  "Commercial Videos",
  "Motion Graphics",
  "AI-Assisted Visual Creation",
] as const;

export const NAV_LINKS = [
  { id: "work", label: "Social Work" },
  { id: "showreel", label: "Showreel" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
] as const;

export const PUBLISHED_CAMPAIGNS: PublishedCampaign[] = [
  {
    id: "we-bangalore-lulu-mall",
    title: "We Bangalore × Lulu Mall Bengaluru",
    category: "Cultural Brand Campaign",
    filterGroup: "brand",
    platform: "Instagram",
    account: "@we.bangalore",
    collaboration: "Lulu Mall Bengaluru",
    viewsValue: 100,
    viewsSuffix: "K+",
    viewsLabel: "100K+ Views",
    description:
      "High-retention cultural campaign edit for Lulu Mall Bengaluru, blending rhythmic pacing and community storytelling to celebrate Karnataka's heritage.",
    url: "https://www.instagram.com/share/GdxupJlvA",
    reelId: "DfNMj7mh7wX",
    featured: true,
  },
  {
    id: "beyond-bangalore-nandi-temple",
    title: "Beyond Bangalore – Basavanagudi Nandi Temple",
    category: "Heritage & Cultural Storytelling",
    filterGroup: "cinematic",
    platform: "Instagram",
    account: "@beyond.bangalore",
    viewsValue: 100,
    viewsSuffix: "K+",
    viewsLabel: "100K+ Views",
    description:
      "Cultural storytelling reel exploring the legend of Bengaluru's Basavanagudi Nandi Temple and the historic Kadalekai Parishe groundnut fair.",
    url: "https://www.instagram.com/share/EIjmc0HUi",
    reelId: "DfD53vpTl-Q",
    featured: true,
  },
  {
    id: "beyond-bangalore-anushree",
    title: "Beyond Bangalore – City Portrait",
    category: "Editorial City Reel",
    filterGroup: "cinematic",
    platform: "Instagram",
    account: "@beyond.bangalore",
    viewsValue: 90,
    viewsSuffix: "K+",
    viewsLabel: "90K+ Views",
    description:
      "Fast-paced editorial reel capturing Bengaluru's energy and personality, edited for high organic shareability and retention.",
    url: "https://www.instagram.com/share/F91bU2DAy",
    reelId: "De9fxmbRtYb",
  },
  {
    id: "nam-bengaluru-organic-world",
    title: "NAM Bengaluru × The Organic World",
    category: "Promotional Campaign",
    filterGroup: "brand",
    platform: "Instagram",
    account: "@nam.bengaluru",
    collaboration: "@theorganicworldindia",
    viewsValue: 75,
    viewsSuffix: "K+",
    viewsLabel: "75K+ Views",
    description:
      "Commercial brand reel for sustainable retailer The Organic World — structured with fast visual hooks, clean product framing, and crisp sound sync.",
    url: "https://www.instagram.com/share/DqgHzobJ2",
    reelId: "DfR0ohgTxrC",
  },
  {
    id: "beyond-bangalore-traffic",
    title: "Beyond Bangalore – Bengaluru Traffic",
    category: "AI-Assisted Motion Storytelling",
    filterGroup: "ai",
    platform: "Instagram",
    account: "@beyond.bangalore",
    viewsValue: 75,
    viewsSuffix: "K+",
    viewsLabel: "75K+ Views",
    description:
      "AI-assisted edit and motion-led visual storytelling breaking down Bengaluru's urban traffic and adaptive signal systems for mass social reach.",
    url: "https://www.instagram.com/share/Gdm3UU5I3",
    reelId: "Df1lSrrRRTA",
  },
  {
    id: "beyond-bangalore-pink-line",
    title: "Beyond Bangalore – Pink Line Metro",
    category: "AI-Assisted Explainer",
    filterGroup: "ai",
    platform: "Instagram",
    account: "@beyond.bangalore",
    viewsValue: 65,
    viewsSuffix: "K+",
    viewsLabel: "65K+ Views",
    description:
      "AI-assisted visual explainer covering 5 key facts about Bengaluru's Pink Line Metro, pairing generated visual sequences with tight informational pacing.",
    url: "https://www.instagram.com/share/FRsoCwT7U",
    reelId: "Df1A0ayx4Qc",
  },
  {
    id: "beyond-bangalore-history",
    title: "Beyond Bangalore – Bengaluru History",
    category: "AI-Assisted Visual Storytelling",
    filterGroup: "ai",
    platform: "Instagram",
    account: "@beyond.bangalore",
    viewsValue: 60,
    viewsSuffix: "K+",
    viewsLabel: "60K+ Views",
    description:
      "AI-assisted visual narrative tracing Bengaluru's origins through its two historic urban centres — built to make complex local history binge-worthy.",
    url: "https://www.instagram.com/share/H_3gXIoyF",
    reelId: "Df3uhAJx6lr",
  },
  {
    id: "beyond-bangalore-cinematic",
    title: "Beyond Bangalore – Cinematic Bengaluru",
    category: "Cinematic City Film",
    filterGroup: "cinematic",
    platform: "Instagram",
    account: "@beyond.bangalore",
    viewsValue: 55,
    viewsSuffix: "K+",
    viewsLabel: "55K+ Views",
    description:
      "Atmospheric cinematic reel showcasing Bengaluru's mood, architecture, and rhythm through deliberate color grading and sound design.",
    url: "https://www.instagram.com/share/GphAf0s6H",
    reelId: "Df6uhNvoAfX",
  },
];

/** Replace each `video` file with the real export of the same name. */
export const PROJECTS: Project[] = [
  {
    id: "travel-film-i",
    title: "Travel Film I — Dawn Reflections",
    category: "Travel Film",
    year: "2026",
    video: "/videos/travel-film-i.mp4",
    poster: "/thumbnails/travel-film-i.jpg",
    aspect: "landscape",
    description: "Cinematic sunrise boat journey capturing morning golden light, gentle water reflections, and contemplative atmosphere.",
  },
  {
    id: "travel-film-ii",
    title: "Travel Film II — Sacred River",
    category: "Documentary",
    year: "2026",
    video: "/videos/travel-film-ii.mp4",
    poster: "/thumbnails/travel-film-ii.jpg",
    aspect: "landscape",
    description: "Atmospheric evening narrative capturing ancient riverbank rituals, flickering pyres, and intense nocturnal rhythm.",
  },
  {
    id: "brx-college-fest",
    title: "Live Concert Coverage",
    category: "Event & Fest",
    year: "2026",
    video: "/videos/brx-college-fest.mp4",
    poster: "/thumbnails/brx-college-fest.jpg",
    aspect: "landscape",
    description: "High-octane college festival performance coverage edited on beat to live drums and roaring crowd energy.",
  },
  {
    id: "paritrana-teaser",
    title: "Paritrana — MBA Fest Teaser",
    category: "3D Motion",
    year: "2026",
    video: "/videos/paritrana-teaser.mp4",
    poster: "/thumbnails/paritrana-teaser.jpg",
    aspect: "landscape",
    description: "Emblem title reveal and cinematic motion sequence crafted for RNSIT Department of MBA flagship event.",
  },
  {
    id: "wayanad-safar",
    title: "Wayanad Safar",
    category: "Travel Reel",
    year: "2026",
    video: "/videos/wayanad-safar.mp4",
    poster: "/thumbnails/wayanad-safar.jpg",
    aspect: "portrait",
    description: "High-energy motorcycle expedition across misty forest hills, graded with punchy tones in full 9:16 portrait format.",
  },
  {
    id: "hamleys-brand-reel",
    title: "Hamleys — Brand Reel",
    category: "Commercial",
    year: "2026",
    video: "/videos/hamleys.mp4",
    poster: "/thumbnails/hamleys.jpg",
    aspect: "portrait",
    description: "Vibrant vertical commercial reel for Hamleys featuring dynamic pacing, playful retail storytelling, and crisp sound sync.",
  },
  {
    id: "brocode-commercial",
    title: "Bro Code — Product Edit",
    category: "Commercial",
    year: "2025",
    video: "/videos/brocode-commercial.mp4",
    poster: "/thumbnails/brocode-commercial.jpg",
    aspect: "square",
    description: "Snappy commercial product edit pairing split review formats, sharp graphic callouts, and clean sound sync.",
  },
];

export const STATS: Stat[] = [
  { id: "views", value: 620, suffix: "K+", label: "Organic views across featured reels" },
  { id: "projects", value: 50, suffix: "+", label: "Projects delivered" },
  { id: "brands", value: 6, suffix: "+", label: "Brands, agencies & platforms" },
  { id: "college", value: 6, suffix: "+", label: "Official college productions" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "growthschool",
    company: "GrowthSchool",
    role: "Video Editor",
    period: "2024 — 2025",
    description:
      "Created high-converting performance video creatives, masterclass promos, and engaging short-form content for top industry programs with fast turnaround times.",
    logo: "/logos/growthschool-white.svg",
    tags: ["Performance Ads", "Masterclass Promos", "Short-Form Edits"],
  },
  {
    id: "emptycup",
    company: "EmptyCup",
    role: "Video Editor & Creative Specialist",
    period: "2025 — 2026",
    description:
      "Produced architectural walkthroughs, short-form reels, and brand films for an interior design tech platform, built around calm pacing, sound design, and material texture.",
    logo: "/logos/emptycup-official.png",
    tags: ["3D Interior Walkthroughs", "Spatial Storytelling", "Reels & Brand Films"],
  },
  {
    id: "sharp-cuttzz",
    company: "Sharp Cuttzz",
    role: "Creative Editor",
    period: "2024 — 2025",
    description:
      "Agency editing across commercial cuts, dynamic motion graphics, and cinematic color grading for diverse brand campaigns.",
    tags: ["Commercial Edits", "Dynamic Motion Graphics", "Color Grading"],
  },
  {
    id: "southside-studio",
    company: "SouthSide Studio",
    role: "Video Editor — Film Marketing & Campaigns",
    period: "Campaign Collaborations",
    description:
      "Collaborated with SouthSide Studio, a Bengaluru-based film marketing and digital publicity agency, crafting high-impact video edits and social campaign creatives.",
    logo: "/logos/southside-studio.webp",
    tags: ["Film Marketing", "Social Campaigns", "Promotional Edits"],
  },
  {
    id: "we-bangalore-lulu",
    company: "We Bangalore × Lulu Mall Bengaluru",
    role: "Campaign Video Editor",
    period: "Published Collaboration",
    description:
      "Edited a cultural brand campaign for @we.bangalore in collaboration with Lulu Mall Bengaluru, celebrating Karnataka's heritage and community (100K+ views).",
    logo: "/logos/lulu-mall.png",
    tags: ["Cultural Campaign", "Brand Collaboration", "100K+ Views"],
  },
  {
    id: "nam-bengaluru-organic",
    company: "NAM Bengaluru × The Organic World",
    role: "Promotional Video Editor",
    period: "Published Collaboration",
    description:
      "Edited a promotional brand campaign for @nam.bengaluru in collaboration with @theorganicworldindia, built around crisp commercial pacing (75K+ views).",
    tags: ["Promotional Campaign", "Retail Brand", "75K+ Views"],
  },
  {
    id: "beyond-bangalore",
    company: "Beyond Bangalore",
    role: "AI-Assisted Video Editor & Storyteller",
    period: "Published Series",
    description:
      "Produced AI-assisted visual, heritage, and cinematic reels for @beyond.bangalore across Bengaluru's culture, metro, traffic, and history (445K+ combined views).",
    tags: ["AI-Assisted Editing", "Cinematic Reels", "445K+ Combined Views"],
  },
  {
    id: "rns-mba",
    company: "RNSIT (MBA Department)",
    role: "Lead Video Production & Editor",
    period: "2023 — 2026",
    description:
      "Directed aftermovies, official teasers, and high-energy live event coverage for flagship collegiate festivals and departmental programs.",
    logo: "/logos/rnsit-crest.png",
    tags: ["Event Aftermovies", "Official Teasers", "Festival Coverage"],
  },
  {
    id: "freelance",
    company: "Independent Freelance",
    role: "Cinematic Editor & AI Creative",
    period: "2023 — Present",
    description:
      "Travel films, commissioned product reels, and AI-assisted visual narratives for independent creators and emerging brands.",
    tags: ["Travel Films", "AI Visual Effects", "Narrative Storytelling"],
  },
];

export const SERVICES: Service[] = [
  {
    id: "cinematic-editing",
    title: "Cinematic Editing",
    description: "Narrative-led cuts with deliberate rhythm, sound design and restraint.",
  },
  {
    id: "travel-films",
    title: "Travel Films",
    description: "Place-driven storytelling that holds a frame long enough to feel it.",
  },
  {
    id: "color-grading",
    title: "Color Grading",
    description: "Considered palettes, film emulation and consistent looks across a cut.",
  },
  {
    id: "commercial-editing",
    title: "Commercial Editing",
    description: "Product and brand edits engineered for attention and recall.",
  },
  {
    id: "motion-graphics",
    title: "Motion Graphics",
    description: "Typography, transitions and graphic systems designed per project.",
  },
  {
    id: "ai-visual-creation",
    title: "AI Visual Creation",
    description: "Generated plates and elements composited into real footage seamlessly.",
  },
];

export const PROCESS = [
  {
    id: "plan",
    title: "Plan",
    description: "Reference, structure, and the emotional arc before a single cut.",
  },
  {
    id: "edit",
    title: "Edit",
    description: "Assembly, rhythm and story — the frame count that matters.",
  },
  {
    id: "enhance",
    title: "Enhance",
    description: "Graphics, AI elements and sound layered with intent.",
  },
  {
    id: "refine",
    title: "Refine",
    description: "Grade, polish, and the final ten percent that reads as craft.",
  },
  {
    id: "deliver",
    title: "Deliver",
    description: "Formats, aspect ratios and masters for every platform.",
  },
] as const;

export const TOOLS: Tool[] = [
  { id: "davinci", name: "DaVinci Resolve" },
  { id: "premiere", name: "Adobe Premiere Pro" },
  { id: "kling", name: "Kling" },
  { id: "veo", name: "Google Veo" },
  { id: "luma", name: "Luma AI" },
  { id: "runway", name: "Runway" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "emptycup",
    quote:
      "Professional, on time, and a remarkably fast learner. Krupaal understood our visual aesthetic quickly, delivering polished interior walkthrough edits and brand videos with consistent precision.",
    name: "EmptyCup Team",
    role: "EmptyCup — 3D Interior Platform",
  },
  {
    id: "rns-mba",
    quote:
      "Creative, fast, and remarkably detail-oriented. Krupaal elevated our department's event promotions and teasers with cinematic pacing and high-impact motion visuals that engaged our entire audience.",
    name: "Media & Event Cell",
    role: "Department of Management Studies (MBA), RNSIT",
  },
];
