export type VisualTheme =
  | "design-system"
  | "ui-book"
  | "lean-system"
  | "news-feed"
  | "map-search"
  | "homepage-refresh"
  | "talk"
  | "mobile-app"
  | "emails"
  | "research"
  | "segment-builder"
  | "growth-site"
  | "ab-testing"
  | "marketplace"
  | "hr-platform"
  | "capital";

export interface BlogPost {
  slug: string;
  category: string;
  categoryLabel: string;
  title: string;
  excerpt: string;
  updatedAt: string;
  readTime: string;
  visualTheme: VisualTheme;
  accentColor: string;
  sections: {
    heading: string;
    body: string;
    tipNote?: string;
  }[];
}

export const SITE_AUTHOR = "Digvijay Vaghela";

export const NAV_LINKS = [
  { label: "designer", to: "/designer" },
  { label: "developer", to: "/developer" },
  { label: "portfolio", to: "/portfolio" },
  { label: "contact", to: "/contact" },
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "ui-design-tips-14",
    category: "ui-design",
    categoryLabel: "UI Design",
    title: "14 logic-driven UI design tips to improve any interface",
    excerpt:
      "Learn practical, repeatable adjustments for spacing, typography, contrast, and alignment that immediately elevate product interfaces.",
    updatedAt: "Last updated Mar 2026",
    readTime: "7 min read",
    visualTheme: "design-system",
    accentColor: "#2563EB",
    sections: [
      {
        heading: "1. Use space to group related elements",
        body: "Before adding borders or background cards everywhere, try tightening spacing between related items and widening spacing between distinct groups. Proximity alone creates effortless structure.",
        tipNote: "Rule of thumb: outer group gaps should be at least 2x inner item gaps.",
      },
      {
        heading: "2. Establish clear visual hierarchy with weight and contrast",
        body: "Avoid relying solely on font size to separate headings from metadata. Pair darker primary ink (#111111) with muted secondary ink (#757575) so users scan pages naturally.",
      },
      {
        heading: "3. Left-align body copy for faster reading",
        body: "Centered paragraphs force the eye to find a new starting edge on every line. Reserve center alignment for short section headings and hero statements.",
      },
      {
        heading: "4. Keep line lengths between 50 and 75 characters",
        body: "Constraining editorial columns (such as a 680px container) prevents eye fatigue when scanning across wide desktop monitors.",
      },
    ],
  },
  {
    slug: "ui-design-tips",
    category: "ui-design",
    categoryLabel: "UI Design",
    title: "16 little UI design tips that make a big impact",
    excerpt:
      "A visual breakdown of subtle typography, border, shadow, and button alignment tweaks that polish everyday web applications.",
    updatedAt: "Last updated Feb 2026",
    readTime: "8 min read",
    visualTheme: "ui-book",
    accentColor: "#2E5BFF",
    sections: [
      {
        heading: "1. Soften pure black shadows",
        body: "Subtle multi-layered shadows using low-opacity neutrals feel crisp and physical without muddying card edges.",
      },
      {
        heading: "2. Align icons optically with text baselines",
        body: "Center-aligning an icon next to uppercase or single-line labels often looks more balanced than mathematical bottom alignment.",
      },
      {
        heading: "3. Pair one primary action per view",
        body: "Make the primary action visually unmistakable while keeping secondary actions outlined or quiet.",
      },
    ],
  },
  {
    slug: "ux-design-books",
    category: "ux-design",
    categoryLabel: "UX Design",
    title: "UX design books worth reading for product thinkers",
    excerpt:
      "Foundational titles covering usability testing, information architecture, mental models, and everyday product craft.",
    updatedAt: "Last updated Jan 2026",
    readTime: "6 min read",
    visualTheme: "research",
    accentColor: "#4F46E5",
    sections: [
      {
        heading: "Understanding human mental models",
        body: "Great UX books teach you how to observe real users calmly, spot hidden friction, and validate assumptions before writing production code.",
      },
      {
        heading: "Bridging research and interface execution",
        body: "Pair usability classics with practical pattern guides so insights translate smoothly into clear flows.",
      },
    ],
  },
  {
    slug: "ui-design-books",
    category: "ui-design",
    categoryLabel: "UI Design",
    title: "Essential UI design books for visual craft",
    excerpt:
      "Recommended reading on grid systems, Swiss typography, color harmony, and systematic interface design.",
    updatedAt: "Last updated Jan 2026",
    readTime: "5 min read",
    visualTheme: "ui-book",
    accentColor: "#0284C7",
    sections: [
      {
        heading: "Typography as the backbone of UI",
        body: "Most interfaces are predominantly type. Mastering scale, rhythm, and measure solves half of visual design.",
      },
    ],
  },
  {
    slug: "how-to-build-a-design-system",
    category: "design-systems",
    categoryLabel: "Design Systems",
    title: "How to build a lean, maintainable design system",
    excerpt:
      "A step-by-step framework for auditing components, defining semantic tokens, and partnering closely with front-end engineers.",
    updatedAt: "Last updated Dec 2025",
    readTime: "9 min read",
    visualTheme: "lean-system",
    accentColor: "#0F766E",
    sections: [
      {
        heading: "Start with an interface inventory",
        body: "Screenshot every button, badge, and form input currently in production to expose inconsistencies before designing new primitives.",
      },
      {
        heading: "Agree on semantic naming early",
        body: "Tokens named by purpose (surface-subtle, text-muted) outlive color rebrands far better than literal names.",
      },
    ],
  },
  {
    slug: "design-system-examples",
    category: "design-systems",
    categoryLabel: "Design Systems",
    title: "Notable design system examples to study",
    excerpt:
      "What makes leading public design systems clear, well-documented, and genuinely helpful to product teams.",
    updatedAt: "Last updated Nov 2025",
    readTime: "6 min read",
    visualTheme: "design-system",
    accentColor: "#2563EB",
    sections: [
      {
        heading: "Clarity over exhaustive rules",
        body: "The best documentation pairs concise do/don't examples with accessible keyboard specifications.",
      },
    ],
  },
  {
    slug: "free-web-design-inspiration",
    category: "web-design",
    categoryLabel: "Web Design",
    title: "Curated web design inspiration galleries",
    excerpt:
      "Where to study layout pacing, responsive navigation patterns, and crisp editorial typography across modern websites.",
    updatedAt: "Last updated Oct 2025",
    readTime: "4 min read",
    visualTheme: "homepage-refresh",
    accentColor: "#E11D48",
    sections: [
      {
        heading: "Study structure, not just aesthetics",
        body: "Inspect how great sites handle mobile menus, whitespace ratios, and type hierarchy across breakpoints.",
      },
    ],
  },
  {
    slug: "landing-page-design-inspiration",
    category: "web-design",
    categoryLabel: "Web Design",
    title: "Landing page patterns that convert clearly",
    excerpt:
      "Breaking down hero clarity, social proof placement, and restrained call-to-action design for SaaS and creator pages.",
    updatedAt: "Last updated Sep 2025",
    readTime: "5 min read",
    visualTheme: "growth-site",
    accentColor: "#16A34A",
    sections: [
      {
        heading: "Answer what it is within three seconds",
        body: "Clear headlines paired with an authentic product visual consistently outperform abstract decorative graphics.",
      },
    ],
  },
  {
    slug: "free-icon-sets",
    category: "icons",
    categoryLabel: "Icons",
    title: "Clean open-source icon sets for UI design",
    excerpt:
      "A roundup of stroke-consistent, pixel-aligned icon libraries that pair effortlessly with modern sans-serif typography.",
    updatedAt: "Last updated Aug 2025",
    readTime: "4 min read",
    visualTheme: "mobile-app",
    accentColor: "#0284C7",
    sections: [
      {
        heading: "Match stroke weight to type weight",
        body: "A 1.5px or 2px icon stroke feels cohesive alongside regular and semibold interface labels.",
      },
    ],
  },
  {
    slug: "design-portfolio-inspiration",
    category: "web-design",
    categoryLabel: "Web Design",
    title: "Crafting a focused product design portfolio",
    excerpt:
      "How to structure case studies around problem clarity, iteration process, and scannable outcomes.",
    updatedAt: "Last updated Jul 2025",
    readTime: "6 min read",
    visualTheme: "talk",
    accentColor: "#7C3AED",
    sections: [
      {
        heading: "Lead with your strongest 3–4 projects",
        body: "Hiring managers scan quickly; clear titles, crisp thumbnails, and concise problem statements win attention.",
      },
    ],
  },
  {
    slug: "accessible-color-contrast-guide",
    category: "ui-design",
    categoryLabel: "UI Design",
    title: "Practical color contrast for everyday interfaces",
    excerpt:
      "Building neutral and accent scales that pass WCAG AA effortlessly without looking harsh or clinical.",
    updatedAt: "Last updated Jun 2025",
    readTime: "5 min read",
    visualTheme: "ab-testing",
    accentColor: "#0D9488",
    sections: [
      {
        heading: "Test muted grays against subtle surfaces",
        body: "Check `#757575` on `#fafafa` as well as `#ffffff` to guarantee legible helper text and captions.",
      },
    ],
  },
  {
    slug: "frontend-architecture-for-designers",
    category: "design-systems",
    categoryLabel: "Design Systems",
    title: "Writing clean semantic HTML & CSS for design fidelity",
    excerpt:
      "Why understanding layout boxes, CSS grid, and fluid spacing makes product designers stronger collaborators.",
    updatedAt: "Last updated May 2025",
    readTime: "6 min read",
    visualTheme: "segment-builder",
    accentColor: "#2563EB",
    sections: [
      {
        heading: "Think in responsive containers",
        body: "Designing with flexible constraints in mind eliminates awkward surprises between desktop mockups and mobile browsers.",
      },
    ],
  },
];
