export const SITE = {
  name: "Ved Chauhan",
  person: "Ved S. Chauhan",
  studio: "SNOWBROS",
  url: "https://ved.snowbros.me",
  /** Main, personal address: what the site shows and copies first. */
  email: "vedchauhan2107@gmail.com",
  /** The studio address, offered beside it. */
  studioEmail: "ved@snowbros.me",
  github: "https://github.com/VED2107",
  githubHandle: "VED2107",
  linkedin: "https://www.linkedin.com/in/ved-chauhan2107/",
  studioUrl: "https://snowbros.me",
  studioLinkedin: "https://www.linkedin.com/company/snowbros-studio/",
  resume: "/Ved_Chauhan_RESUME.pdf",
  location: "Patan, Gujarat, India",
} as const;

/** NOW. Edit this block when the work changes; `updated` is shown on the page. */
export type NowRow = { verb: string; what: string; detail: string; href?: string };

export const NOW: { updated: string; rows: NowRow[] } = {
  updated: "2026-10-30",
  rows: [
    {
      verb: "Launching",
      what: "SNOWBROS, rebranded",
      detail: "A new mark, a LinkedIn page and a twice-weekly series of real case studies.",
    },
    {
      verb: "Shipping",
      what: "NOVA 0.3.0",
      detail: "The Windows player, now on Android as a pre-release that updates itself.",
      href: "/work/nova",
    },
    {
      verb: "Building",
      what: "Snowbros Atlas",
      detail: "Growing the shared IR past JavaScript, TypeScript and Python.",
      href: "/work/snowbros-atlas",
    },
    {
      verb: "Running",
      what: "AMR docking campaign",
      detail: "7,044 AutoDock Vina jobs for a client, from a Postgres queue.",
      href: "/work/amr-drug-repurposing",
    },
    {
      verb: "Learning",
      what: "Systems and edge AI",
      detail: "Rust, parsers, language servers, and ML on microcontrollers.",
    },
  ],
};

/** Wording and dates come from the certificates themselves, in public/awards. The first one leads the section. */
export type Honor = { id: string; title: string; by: string; when: string; detail: string; href?: string; imgs?: { src: string; alt: string; w: number; h: number }[] };

export const HONORS: Honor[] = [
  {
    id: "research-conclave-2026",
    title: "First rank at Research Conclave 2026",
    by: "Ganpat University",
    when: "8 to 9 October 2026",
    detail:
      "Emerging Researchers, Engineering & Technology (Non-Core) track, for “AI Human Activity Recognition for On-board BAS Experiments”. Next stop: a research event in Mumbai.",
    imgs: [
      { src: "/awards/conclave-trophy.webp", alt: "The gold Research Conclave 2026 trophy: 1st rank, Engineering & Technology (Non-Core), Emerging Researchers category.", w: 582, h: 776 },
      { src: "/awards/conclave-certificate.webp", alt: "The certificate: Ved Sureshbhai Chauhan has secured 1st prize for the research project AI Human Activity Recognition for On-board BAS Experiments.", w: 798, h: 539 },
    ],
  },
  {
    id: "amr-letter-of-appreciation",
    title: "Letter of Appreciation",
    by: "Shree S. K. Patel College of Pharmaceutical Education & Research",
    when: "14 October 2026",
    detail:
      "For the AMR Drug Repurposing platform, built with Yash Prajapati: the software behind the pharmacy department's computational screening research.",
    href: "/work/amr-drug-repurposing",
    imgs: [{ src: "/awards/amr-letter-of-appreciation-2.webp", alt: "The letter of appreciation to Ved Sureshbhai Chauhan from the principal of Shree S. K. Patel College, signed and stamped.", w: 990, h: 1400 }],
  },
  {
    id: "arduino-edge-ai-bootcamp",
    title: "Arduino Edge AI Bootcamp",
    by: "Arduino",
    when: "29 September 2026",
    detail: "An IMU gesture classifier running on the Arduino UNO Q, watched for prediction confidence and inference latency.",
    imgs: [{ src: "/awards/arduino-certificate.webp", alt: "The Arduino completion certificate: Ved Chauhan has successfully completed the Arduino Edge AI Bootcamp, signed by co-founder David Cuartielles.", w: 590, h: 478 }],
  },
  {
    id: "forage-aws-deloitte",
    title: "Solutions Architecture and Data Analytics job simulations",
    by: "AWS and Deloitte Australia",
    when: "on Forage",
    detail: "Two virtual job simulations, completed and certified on Forage.",
  },
];

export const ROLES: { role: string; org: string; when?: string; href?: string }[] = [
  { role: "Founder & software engineer", org: "SNOWBROS", when: "Feb 2026 to now", href: "https://snowbros.me" },
  { role: "Student member", org: "IEEE GUNI Student Branch", when: "Jul 2024 to now" },
];

export const EDUCATION = {
  school: "U.V. Patel College of Engineering, Ganpat University",
  degree: "B.Tech, Computer Engineering",
  when: "2024 to 2028",
  coursework: "Data structures and algorithms, operating systems, database systems, software engineering, design and analysis of algorithms.",
} as const;

/** When each project first shipped, from the résumé. Oldest first. */
export const DISCOGRAPHY: { when: string; title: string; what: string; slug?: string; href?: string }[] = [
  { when: "Feb 2026", title: "SNOWBROS", what: "Founded the studio", href: "https://snowbros.me" },
  { when: "Feb 2026", title: "Vinny's Vogue", what: "Storefront for a bridal boutique", slug: "vinnys-vogue" },
  { when: "Mar 2026", title: "STC Academy", what: "Portal for an academy's students and staff", slug: "stc-academy" },
  { when: "Jun 2026", title: "An earlier portfolio", what: "The terminal-era version of this site", slug: "ved-exe" },
  { when: "Jul 2026", title: "Mentor", what: "Open-source AI orchestration skill", href: "https://github.com/snowbros-labs/mentor-skill" },
  { when: "Jul 2026", title: "Snowbros Atlas", what: "Rust static analysis, on npm and crates.io", slug: "snowbros-atlas" },
  { when: "Aug 2026", title: "Vinny's Atelier", what: "The till a boutique runs on", slug: "vinnys-atelier" },
  { when: "2026", title: "Accounic", what: "Multi-currency ledger, v1.16", slug: "accounic" },
  { when: "Oct 2026", title: "SwiftDrop", what: "Phone to PC over Wi-Fi, v1.1.0", slug: "swiftdrop" },
  { when: "Oct 2026", title: "AMR Drug Repurposing", what: "Research screening platform, co-led; a college's thanks", slug: "amr-drug-repurposing" },
  { when: "Oct 2026", title: "NOVA", what: "Media player, Windows and Android", slug: "nova" },
  { when: "Dec 2026", title: "Skill Deck", what: "Claude Code skills on one shortcut, open source", slug: "skill-deck" },
];

