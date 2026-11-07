/**
 * All site content lives here. Edit this file to update the website and the
 * resume PDF; nothing else needs to change for a content update.
 *
 * - `person`, `site`, `hero`, `about`, `highlights`, `principles` feed the home page.
 * - `experience`, `skills`, `education`, `resumeSummary` feed both the home
 *   page and the printable resume at /resume (and its PDF).
 */

export const person = {
  name: 'Daren Larson',
  title: 'Senior Software Engineer · Technical Lead',
  location: 'Chicago, IL',
  relocation: 'Open to relocation',
  email: 'hello@darenlarson.com',
  url: 'https://darenlarson.com',
  linkedin: 'https://www.linkedin.com/in/darenlarson',
  github: 'https://github.com/darenlarson',
  resumePdf: '/daren-larson-resume.pdf',
} as const;

export const site = {
  title: 'Daren Larson — Senior Software Engineer & Technical Lead',
  description:
    'Technical lead with nearly seven years at HubSpot, leading the teams behind product-led growth: in-app upgrade flows, a shared component library, content and analytics. Based in Chicago.',
  availability: 'Open to Senior, Staff and Tech Lead roles · Chicago or relocation',
  repo: 'https://github.com/darenlarson/darenlarson.com',
} as const;

export const hero = {
  pitch:
    'I lead the engineering teams that turn product usage into revenue. For nearly seven years at HubSpot, that meant the upgrade flows, component library, content and analytics behind its product-led growth strategy.',
};

export const about: string[] = [
  "I'm a technical lead who spent nearly seven years at HubSpot, most recently leading teams of 3–5 engineers alongside a product manager and a designer. We owned the apps, component library and internal tools behind HubSpot's product-led growth strategy: the moments in the product where a customer finds a feature they don't have yet and decides whether to buy it.",
  'Before I wrote software, I spent more than five years as an investment analyst at Wealth Enhancement Group, helping build the systems that monitored thousands of client portfolios and vetting investments for $10 billion in client assets. I moved into engineering through Lambda School in 2019 and joined HubSpot that December.',
  "The finance background still shows in how I work. I want to know the number a feature is supposed to move, I run experiments to find out whether it did, and I'm comfortable walking people who don't write code through the results.",
];

export type Highlight = {
  title: string;
  tags: string[];
  body: string;
  result: string;
};

export const highlights: Highlight[] = [
  {
    title: 'The platform behind every in-app upgrade point',
    tags: ['System design', 'Tech lead', 'Company-wide'],
    body: "Led the system design and overhaul of HubSpot's internal platform for in-app upgrade points, used by product teams across the company. It has three parts: a component library that standardizes design and tracking, a content library of optimized copy and imagery for every feature, and analytics rolled up by feature and product line for leadership.",
    result: 'Built, with rollout to product teams underway as of October 2026.',
  },
  {
    title: 'An upgrade page that starts with what you clicked',
    tags: ['Product concept', 'Conversion'],
    body: 'Came up with and built a focused upgrade page. When a customer clicks a locked feature, it leads with that feature and the single product that unlocks it, so they can buy, start a trial or talk to sales in one place instead of landing on the general pricing page.',
    result: 'Improved conversion.',
  },
  {
    title: 'A drag-and-drop feature-table builder in under a month',
    tags: ['Internal tools', 'AI-assisted'],
    body: 'Designed and built the tool product marketing managers use to choose which features appear on customer-facing pages. To meet a deadline, I used AI for most of the code, and held the code that shapes back-end data to a stricter standard of review.',
    result: '10,000+ lines shipped in under a month.',
  },
  {
    title: 'A faster upgrade page outside North America',
    tags: ['Performance'],
    body: 'Restructured critical requests to fire before render, decoupled slow APIs from the page, and cached shared data across the customer journey.',
    result: 'Significantly cut load time for international customers and helped the page meet its strict latency SLAs.',
  },
  {
    title: 'Upgrades for HubSpot on Credits',
    tags: ['Pricing & packaging', 'Cross-team'],
    body: 'Owned the in-app upgrade experience for a major pricing and packaging change, piloted in Europe, that shifts revenue from high-cost subscription tiers to usage-based credits. Coordinated the pricing, back-end and navigation teams.',
    result: 'Delivered on a compressed timeline.',
  },
];

export const principles = [
  {
    title: 'Build the system, not just the screen',
    body: 'Shared components, content and tracking let many teams ship faster and measure their work the same way.',
  },
  {
    title: 'Let experiments decide',
    body: 'I design and ship A/B tests on monetization flows, and use the results, wins and losses alike, to decide what ships next.',
  },
  {
    title: 'Use AI with judgement',
    body: 'AI writes much of my code. I decide where it can move fast and where it needs a stricter review, like code that shapes back-end data.',
  },
];

export type Role = { title: string; start: string; end: string };
export type RoleGroup = { roles: Role[]; scope?: string; bullets: string[] };
export type Job = {
  company: string;
  start: string;
  end: string;
  /** Short version for the home page. */
  summary: string[];
  /** Full resume version, by role group. */
  groups: RoleGroup[];
};

export const experience: Job[] = [
  {
    company: 'HubSpot',
    start: 'Dec 2019',
    end: 'Oct 2026',
    summary: [
      'Technical lead for teams of 3–5 engineers, partnering with a product manager and a designer.',
      "Owned the apps, component library and internal tools behind HubSpot's product-led growth strategy.",
      'Designed and shipped a steady stream of A/B monetization experiments on upgrade flows.',
      'Earlier, built the HubSpot for Startups purchase flows and a partner portal that let VC and incubator partners verify which startups qualified for the program.',
    ],
    groups: [
      {
        roles: [
          { title: 'Technical Lead II', start: 'Sep 2026', end: 'Oct 2026' },
          { title: 'Technical Lead I', start: 'Nov 2022', end: 'Aug 2026' },
        ],
        scope:
          "Technical lead for teams of 3–5 engineers, partnering with a PM and a designer; owned the apps, component library and internal tools behind HubSpot's product-led growth (PLG) strategy.",
        bullets: [
          "Led the system design and overhaul of HubSpot's internal platform for in-app upgrade points, used by product teams company-wide: a component library that standardized design and tracking, a content library of optimized copy and imagery for every feature, and analytics rolled up by feature and product line for leadership. Built; rollout underway as of Oct 2026.",
          'Developed the concept for and built a focused in-app upgrade page that leads with the locked feature a customer clicked and the single product that unlocks it, letting them buy, start a trial or talk to sales in one place instead of the general pricing page, improving conversion.',
          'Designed and built a drag-and-drop feature-table builder that product marketing managers use to choose which features appear on customer-facing pages. Shipped 10,000+ lines in under a month to meet a deadline, using AI for most of the code while holding the code that shapes back-end data to a stricter standard of review.',
          'Significantly cut load time for customers outside North America by restructuring critical requests to fire before render, decoupling slow APIs and caching shared data across the customer journey, helping the upgrade page meet its stringent latency SLAs.',
          'Owned the in-app upgrade experience for HubSpot on Credits, a major pricing and packaging change piloted in Europe that shifts revenue from high-cost subscription tiers to usage-based credits; delivered it on a compressed timeline, coordinating the pricing, back-end and navigation teams.',
          'Designed and shipped a steady stream of A/B monetization experiments on upgrade flows, building the variants and exposure tracking, and used the results, wins and losses alike, to inform what the team shipped.',
        ],
      },
      {
        roles: [
          { title: 'Senior Software Engineer I', start: 'Feb 2022', end: 'Nov 2022' },
          { title: 'Software Engineer', start: 'Dec 2019', end: 'Feb 2022' },
        ],
        bullets: [
          'Built the HubSpot for Startups purchase flows and ran a steady cadence of conversion experiments.',
          "Built a partner portal for HubSpot for Startups that let VC and incubator partners verify which startups qualified for the program's steep discounts, curbing false eligibility claims; added referral links that fast-track a partner's startups into the program.",
        ],
      },
    ],
  },
  {
    company: 'Wealth Enhancement Group',
    start: 'Mar 2013',
    end: 'Sep 2018',
    summary: [
      'Co-developed the monitoring systems that tracked thousands of client portfolios, keeping market exposures within expected ranges.',
      'Sourced and vetted investment opportunities for $10 billion in client assets, presenting the analysis to clients and colleagues.',
    ],
    groups: [
      {
        roles: [{ title: 'Investment Analyst', start: 'Mar 2013', end: 'Sep 2018' }],
        bullets: [
          'Co-developed the monitoring systems that tracked thousands of client portfolios, keeping market exposures within expected ranges.',
          'Sourced and vetted investment opportunities for $10 billion in client assets, presenting the analysis to clients and colleagues.',
        ],
      },
    ],
  },
];

export const resumeSummary =
  'Technical lead with nearly 7 years at HubSpot. Led teams of 3–5 engineers building the systems, components, content management and analytics that powered the product-led growth (PLG) strategy.';

export const skills = [
  {
    label: 'Engineering',
    items: ['TypeScript', 'JavaScript', 'React', 'React Testing Library', 'System design'],
  },
  { label: 'Product & analytics', items: ['A/B experiment design', 'Amplitude', 'Figma'] },
  { label: 'AI tools', items: ['Claude Code', 'Codex', 'Cursor', 'OpenCode'] },
];

/** Skills exactly as grouped on the resume PDF. */
export const resumeSkills = [
  {
    label: 'Tech',
    items: ['System design', 'TypeScript', 'JavaScript', 'React', 'React Testing Library', 'Figma', 'Claude Code', 'Codex', 'Cursor', 'OpenCode'],
  },
  { label: 'Analytics', items: ['A/B experiment design', 'Amplitude'] },
];

export const education = [
  { school: 'Lambda School', detail: 'Full Stack Web Development', year: '2019' },
  { school: 'University of Wisconsin–La Crosse', detail: 'BS, Finance and Economics', year: '2009' },
];
