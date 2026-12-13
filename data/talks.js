/**
 * talks.js — Central data store for the speaker portfolio.
 *
 * ─────────────────────────────────────────────────────────────
 * QUICK-EDIT GUIDE
 * ─────────────────────────────────────────────────────────────
 * SITE_CONFIG   — global settings: dev portfolio URL, hero banner,
 *                 speaker reel
 * TALKS         — speaking engagements (cards with photos)
 * FEATURED_VIDEOS — four YouTube embeds
 * OPEN_SOURCE   — GSoC, LFX and other programs
 * WORKSHOPS     — mentoring, judging, workshops
 * PROJECTS      — selected technical work
 *
 * Set any field to null and a clean placeholder renders instead.
 * ─────────────────────────────────────────────────────────────
 */

// ── Site-wide config ─────────────────────────────────────────────
const SITE_CONFIG = {

  /**
   * Link shown as "Development Portfolio ↗" in the navigation.
   * Replace with the URL of your software dev portfolio.
   */
  devPortfolioUrl: "#", // e.g. "https://chinmayi.dev"

  /**
   * Hero banner — wide stage/event photo behind the hero text.
   * Place the image at assets/hero-banner.jpg (landscape, ≥1600px wide).
   * Set `src` to null to show the illustrated placeholder instead.
   */
  heroBanner: {
    src: "assets/hero-banner.jpeg",
    alt: "Chinmayi D S speaking on stage",
  },

  /**
   * Speaker reel — short intro video in the hero.
   *
   * type: "local"   → MP4 file hosted alongside the site
   *                   src: "assets/speaker-reel.mp4"
   *
   * type: "youtube" → YouTube embed (no autoplay, privacy-enhanced)
   *                   youtubeId: "VIDEO_ID"
   *
   * poster: shown as a thumbnail before the user clicks play.
   *         Place at assets/reel-poster.jpg.
   *         Set to null to show the default illustrated placeholder.
   *
   * enabled: false  → hides the reel entirely; the hero still looks complete.
   */
  speakerReel: {
    enabled: false,
  },
};

// ── Speaking engagements ─────────────────────────────────────────
/**
 * photo: place image at assets/ and set the path here.
 *        Recommended size: 800×533px (3:2 ratio), JPG or WebP.
 */
const TALKS = [
  {
    id: "gdg-cloud-bengaluru",
    title: "MCP Authorization",
    event: "DevFest GDG Cloud Bengaluru",
    date: "21st November 2026",
    location: "Bengaluru, India",
    description: null,
    tags: ["Cloud", "GDG", "DevFest"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/DevFestGDGCloudBengaluru.jpeg",
    featured: true,
  },
  {
    id: "cloud-community-days-pune",
    title: "Beyond API Endpoint:Kuadrant",
    event: "Cloud Community Days Pune",
    date: "6th December 2026",
    location: "Pune, India",
    description: null,
    tags: ["Cloud", "Community", "GDG"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/CloudCommunityDaysPune.jpeg",
    featured: true,
  },
  {
    id: "drupal-mumbai-meetup",
    title: "Entity Display Manager Module",
    event: "Drupal Mumbai Meetup",
    date: "24th October 2026",
    location: "Mumbai, India",
    description: null,
    tags: ["Drupal", "Open Source", "Meetup"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/Drupal.jpeg",
    featured: false,
  },
  {
    id: "devcon-8",
    title: "Open Source Contributions",
    event: "DevCon 8",
    date: "6th November 2026",
    location: "Mumbai, India",
    description: null,
    tags: ["Developer Conference"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/DevCon.jpeg",
    featured: false,
  },
  {
    id: "codex",
    title: "Finlens",
    event: "CodeX",
    date: "10th October 2026",
    location: "Mumbai, India",
    description: null,
    tags: ["Developer Conference", "Community"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/codex.jpeg",
    featured: false,
  },
  {
    id: "cloud-native-mumbai",
    title: "ShoppyAI",
    event: "Cloud Native Mumbai",
    date: "August 2026",
    location: "Mumbai, India",
    description: null,
    tags: ["Cloud Native", "CNCF", "Community"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/cloudnativemumbai.jpeg",
    featured: false,
  },
  {
    id: "apex",
    title: "Run OpenSource AI Models locally",
    event: "Apex",
    date: null,
    location: "Mumbai, India",
    description: null,
    tags: ["Developer Conference"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/apex.jpeg",
    featured: false,
  },
  {
    id: "hacktoberfest",
    title: "Hacktoberfest Mentoring",
    event: "Hacktoberfest",
    date: null,
    location: null,
    description: null,
    tags: ["Open Source", "Hacktoberfest", "Mentoring"],
    youtubeId: null,
    slidesUrl: null,
    photo: "assets/hacktoberfest.jpeg",
    featured: false,
  },
];

// ── Featured YouTube videos ───────────────────────────────────────
/**
 * thumbnail: a custom thumbnail shown before the YouTube iframe loads.
 *            YouTube auto-thumbnails are used if null.
 *            Place at assets/ e.g. "assets/thumb-20SraqgHPo4.jpg"
 */
const FEATURED_VIDEOS = [
  {
    youtubeId: "20SraqgHPo4",
    title: "How to Crack LFX (Linux Foundation Mentorship)? | Everything Explained",
    event: "Girls Leading Tech",
    date: null,
    description: "A full walkthrough of the LFX Mentorship application process — how to pick the right project, write a strong proposal, stand out to mentors, and make the most of the program. From my own experience as an LFX 2024 mentee at Hyperledger Fabric.",
    thumbnail: null,
  },
  {
    youtubeId: "QlycAQiW1ms",
    title: "VS Code Debugger Plugin for Hyperledger Fabric Chaincode",
    event: "LF Decentralized Trust",
    date: null,
    description: "A deep dive into the VS Code debugger extension I built during LFX Mentorship 2024 — enabling breakpoint debugging and state database initialisation for Hyperledger Fabric chaincode directly inside the IDE.",
    thumbnail: null,
  },
  {
    youtubeId: "LqUsr8zHFso",
    title: "Mechanical Engineering Student → Open Source Developer | GSoC & LFX Journey",
    event: "techtechtech",
    date: null,
    description: "My journey from a Mechanical Engineering background at NITK Surathkal to open-source development through LFX Mentorship and Google Summer of Code — what I learned, what I'd do differently, and how to get started.",
    thumbnail: null,
  },
  {
    youtubeId: "fLUorIh9iP8",
    title: "Google Summer of Code 2026 Roadmap | GSoC 2026 Guide",
    event: "Arsh Goyal",
    date: null,
    description: "A recommended resource for understanding the GSoC application process and timeline.",
    thumbnail: null,
  },
];

// ── Open source contributions ─────────────────────────────────────
const OPEN_SOURCE = [
  {
    id: "gsoc-2025",
    program: "Google Summer of Code 2025",
    organization: "Drupal Association",
    role: "GSoC Contributor",
    year: "2025",
    description: "Built the Entity Display Manager module for Drupal — a UI-driven system that lets site builders manage field rendering, HTML wrapper control, field rewrites, and entity view mode configurations without writing custom theme code or preprocess hooks. 350-hour intermediate project.",
    projectUrl: "https://www.drupal.org/project/gsoc/issues/3507246",
    tags: ["Drupal", "PHP", "Open Source", "GSoC"],
  },
  {
    id: "lfx-2024",
    program: "LFX Mentorship 2024",
    organization: "Hyperledger Fabric (Linux Foundation)",
    role: "LFX Mentee",
    year: "2024",
    description: "Built a VS Code debugger extension for Hyperledger Fabric chaincode. The extension enables breakpoint debugging, state database initialisation, and a familiar IDE-native workflow for Fabric developers — reducing the setup friction that makes chaincode development hard to approach.",
    projectUrl: null,
    tags: ["Hyperledger Fabric", "Go", "VS Code", "Blockchain", "Open Source"],
  },
];

// ── Workshops & mentoring ─────────────────────────────────────────
const WORKSHOPS = [
  {
    id: "how-to-crack-lfx",
    title: "How to Crack LFX — Workshop",
    type: "workshop",
    date: "June 2025",
    description: "An online session sharing the journey, application strategy, and contribution tips for landing the LFX Mentorship program — covering how to choose the right project, craft a strong application, stand out to mentors, and make the most of the open-source ecosystem.",
    tags: ["LFX", "Open Source", "Mentorship", "Hyperledger"],
  },
  {
    id: "ghci-mentorship",
    title: "GHCI Mentorship",
    type: "mentorship",
    date: "2025",
    description: null,
    tags: ["Mentorship", "Women in Tech", "GHCI"],
  },
  {
    id: "hacktoberfest-mentoring",
    title: "Hacktoberfest Mentoring",
    type: "mentorship",
    date: null,
    description: null,
    photo: "assets/hacktoberfest.jpeg",
    tags: ["Open Source", "Hacktoberfest", "Mentoring"],
  },
  {
    id: "hackathon-judging",
    title: "Hackathon Judging",
    type: "judging",
    date: null,
    description: null,
    tags: ["Hackathon", "Judging"],
  },
];

// ── Projects ──────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: "finlens",
    title: "FinLens",
    description: "An open-source AI agent that transforms financial news into short, beginner-friendly explanations using tool calling, open-weight LLMs (Ollama), and a retrieval layer. Built to explore agent-based architectures for real-world understanding problems.",
    url: "https://github.com/chinmayi-ds",
    tags: ["AI Agent", "Python", "Ollama", "Open Source", "Fintech"],
  },
  {
    id: "hyperledger-vscode-debugger",
    title: "VS Code Debugger for Hyperledger Fabric",
    description: "A VS Code extension enabling breakpoint debugging and state database initialisation for Hyperledger Fabric chaincode — built as part of LFX Mentorship 2024 to reduce setup friction for Fabric developers.",
    url: "https://github.com/chinmayi-ds",
    tags: ["VS Code Extension", "Go", "Hyperledger Fabric", "Developer Tooling"],
  },
  {
    id: "drupal-entity-display-manager",
    title: "Entity Display Manager — Drupal Module",
    description: "A Drupal module built during GSoC 2025 that gives site builders fine-grained control over field rendering, HTML wrappers, field rewrites, and entity view modes — all from the UI, without custom theme code.",
    url: "https://www.drupal.org/project/gsoc/issues/3507246",
    tags: ["Drupal", "PHP", "Open Source", "GSoC 2025"],
  },
];

// Expose globally
window.PORTFOLIO_DATA = {
  SITE_CONFIG,
  TALKS,
  FEATURED_VIDEOS,
  OPEN_SOURCE,
  WORKSHOPS,
  PROJECTS,
};
