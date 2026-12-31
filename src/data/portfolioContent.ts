import vatsumiImg from "../assets/projects/vatsumi.webp";
import vatsumiImgSm from "../assets/projects/vatsumi-680.webp";
import socialsImg from "../assets/projects/socials.webp";
import socialsImgSm from "../assets/projects/socials-680.webp";
import studio97Img from "../assets/projects/studio97.webp";
import studio97ImgSm from "../assets/projects/studio97-680.webp";
import bathouseImg from "../assets/projects/bathouse.webp";
import bathouseImgSm from "../assets/projects/bathouse-680.webp";
import floraImg from "../assets/projects/flora.webp";
import floraImgSm from "../assets/projects/flora-680.webp";
import turtlelimeImg from "../assets/projects/turtlelime.webp";
import turtlelimeImgSm from "../assets/projects/turtlelime-680.webp";
import portfolioImg from "../assets/projects/portfolio.webp";
import portfolioImgSm from "../assets/projects/portfolio-680.webp";

import conceptLogoImg from "../assets/concepts/concept-logo-monogram.webp";
import conceptBrandImg from "../assets/concepts/concept-brand-identity.webp";
import conceptPosterSwissImg from "../assets/concepts/concept-poster-swiss.webp";
import conceptPosterBauhausImg from "../assets/concepts/concept-poster-bauhaus.webp";
import conceptSocialImg from "../assets/concepts/concept-social-creatives.webp";
import conceptFigmaImg from "../assets/concepts/concept-figma-ui.webp";

import resumePdf from "../assets/documents/Digvijay_Vaghela_Full_Stack_Developer_Resume.pdf";

export type DesignDiscipline =
  | "Logo & Brand"
  | "Graphic Posters"
  | "Social Creatives"
  | "Figma & UI/UX";

export interface DesignWorkItem {
  id: string;
  title: string;
  discipline: DesignDiscipline;
  category: string;
  shortLine: string;
  description: string;
  deliverables: string[];
  palette: string[];
  image: string;
  imageSrcSet?: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  aspectRatio: "3/4" | "1/1" | "4/3" | "16/10";
  liveLink?: string;
  featuredOnShowcase?: boolean;
  isConceptDemo: boolean;
  attributionLabel: string;
}

export type ProjectCategory =
  | "E-commerce"
  | "Web Applications"
  | "Social Platforms"
  | "Business Websites"
  | "Portfolio Websites";

export interface DeveloperProject {
  slug: string;
  title: string;
  roleType: "Independent Build" | "Collaborative Build (With a Friend)";
  category: ProjectCategory;
  dateNote: string;
  shortDescription: string;
  overview: string;
  problem: string;
  whyCreated: string;
  roleAndContribution: string;
  howDeveloped: string;
  features: string[];
  challengesAndSolutions: string[];
  technologies: string[];
  image: string;
  imageSrcSet?: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  liveLink: string;
  githubLink?: string;
  githubNote?: string;
  featuredOnHome?: boolean;
}

export const IDENTITY_SPLIT = {
  designerPercent: 40,
  coderPercent: 60,
  note: "40% Designer / 60% Coder discipline balance across brand UI systems and full-stack software development.",
} as const;

export const PERSONAL_PROFILE = {
  name: "Digvijay Vaghela",
  headline: "Full-Stack Developer & Visual Designer",
  location: "Anand, Gujarat, India",
  mapsUrl: "https://maps.app.goo.gl/UZaEWEJfKCtRnght6",
  email: "digvijayvaghelaa04@gmail.com",
  phone: "+91 63560 43003",
  telHref: "tel:+916356043003",
  whatsapp: "https://wa.me/916356043003",
  github: "https://github.com/digvijayvaghelaa04",
  linkedin: "https://www.linkedin.com/in/digvijay-vaghelaa/",
  instagram: "https://www.instagram.com/digvijaysinh.io/",
  cvUrl: resumePdf,
  summary:
    "MCA graduate from ISTAR, CVM University (2024 – 2026) and Full-Stack Developer with hands-on production experience building React.js, TypeScript, and Next.js interfaces alongside Python, FastAPI, Firebase, and payment-integrated backends across shipped live websites.",
  introStory:
    "I work across both sides of digital product creation—shaping visual identity, typography, and responsive UI layouts while engineering end-to-end applications in React.js, TypeScript, Python, FastAPI, and Firebase.",
  experience: [
    {
      title: "Jr. Software Developer",
      organization: "HN Techno",
      location: "Ahmedabad, Gujarat",
      period: "2025 – 2026",
      type: "Work Experience",
      description:
        "Worked on web application engineering (role designation: Jr. Software Developer), building responsive UI screens, interactive state flows, and API-connected components.",
      highlights: [
        "Developed responsive components and views with React.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, and Bootstrap.",
        "Collaborated on REST API integration, React Hooks, React Router, form validation, and cross-device UI polish.",
      ],
      tags: ["React.js", "TypeScript", "JavaScript", "HTML5 & CSS3", "Tailwind CSS", "Bootstrap"],
    },
  ],
  education: [
    {
      degree: "MCA — Master of Computer Applications",
      institution: "ISTAR, CVM University",
      location: "Anand, Gujarat",
      period: "2024 – 2026",
      description:
        "Postgraduate degree focused on software engineering, full-stack web architectures, REST APIs, and database design.",
      tags: ["React.js", "TypeScript", "Python", "FastAPI", "Databases"],
    },
    {
      degree: "BCA — Bachelor of Computer Applications",
      institution: "Sardar Patel University",
      location: "Anand, Gujarat",
      period: "2020 – 2023",
      description:
        "Undergraduate degree covering programming fundamentals, relational databases, and core web technologies.",
      tags: ["SQL", "HTML & CSS", "JavaScript", "Programming Fundamentals"],
    },
  ],
  skillGroups: [
    {
      title: "Frontend Development",
      items: [
        "React.js",
        "TypeScript",
        "JavaScript (ES6+)",
        "Next.js",
        "HTML5 & CSS3",
        "Tailwind CSS",
        "Bootstrap",
        "React Router & Hooks",
        "Responsive Design",
      ],
    },
    {
      title: "Backend Development",
      items: [
        "Python",
        "FastAPI",
        "REST APIs",
        "Node.js / Vercel Serverless",
        "Razorpay Integration",
        "Resend API",
      ],
    },
    {
      title: "Databases & Storage",
      items: ["Firebase", "MongoDB", "Supabase"],
    },
    {
      title: "UI/UX & Visual Design",
      items: [
        "UI/UX Design",
        "Figma",
        "Brand Identity & Monograms",
        "Typography & Color Systems",
        "Storefront Art Direction",
      ],
    },
    {
      title: "Tools & Workflow",
      items: ["Git", "GitHub", "VS Code", "Postman", "Vite", "Vercel"],
    },
  ],
  partDesigner: [
    "Brand Identity",
    "UI/UX Design",
    "Figma Systems",
    "Graphic Posters",
    "Color & Type",
  ],
  partCoder: [
    "React.js & TS",
    "Next.js & CSS3",
    "Python & FastAPI",
    "Firebase & REST",
    "Tailwind CSS",
  ],
};

export const DESIGN_WORKS: DesignWorkItem[] = [
  {
    id: "concept-logo-monogram",
    title: "Geometric Monogram Concept",
    discipline: "Logo & Brand",
    category: "Logo Design",
    shortLine: "Temporary logo exploration built on radial grid proportions.",
    description:
      "Concept logo presentation pairing an interlocking geometric emblem on matte charcoal stock with its underlying grid construction sheet.",
    deliverables: ["Monogram Mark", "Grid Construction", "Presentation Card"],
    palette: ["#1F1F1F", "#EAE6DC", "#8C887E"],
    image: conceptLogoImg,
    aspectRatio: "1/1",
    featuredOnShowcase: true,
    isConceptDemo: true,
    attributionLabel: "Concept Exploration (Temporary Placeholder)",
  },
  {
    id: "concept-poster-swiss",
    title: "Swiss Grid Study 01",
    discipline: "Graphic Posters",
    category: "Graphic Poster",
    shortLine: "Asymmetric monochrome poster balancing mass, circle, and terracotta.",
    description:
      "Concept print poster exploring modular grid subdivisions, high-contrast black geometric forms, and a single terracotta accent block.",
    deliverables: ["Poster Composition", "Modular Grid", "Print Study"],
    palette: ["#111111", "#F5F3EC", "#C86D51"],
    image: conceptPosterSwissImg,
    aspectRatio: "3/4",
    featuredOnShowcase: true,
    isConceptDemo: true,
    attributionLabel: "Concept Exploration (Temporary Placeholder)",
  },
  {
    id: "vk-bat-house-identity",
    title: "VK Bat House — Luxury Product Identity",
    discipline: "Logo & Brand",
    category: "Brand & E-Commerce Direction",
    shortLine: "Dark-luxury storefront direction with gold typography and crimson actions.",
    description:
      "Brand presentation and storefront art direction for Vishwakarma Bat House featuring dark charcoal surfaces, gold accents, and blade-crest framing.",
    deliverables: ["Brand Palette", "Hero Composition", "Catalog UI"],
    palette: ["#0B0C09", "#D4AF37", "#B8292F", "#F5F2EB"],
    image: bathouseImg,
    imageSrcSet: `${bathouseImgSm} 680w, ${bathouseImg} 1280w`,
    imageFit: "contain",
    imageBg: "#0B0C09",
    aspectRatio: "16/10",
    liveLink: "https://www.vishwakarmabathouse.in/",
    featuredOnShowcase: true,
    isConceptDemo: false,
    attributionLabel: "Shipped Project Visual",
  },
  {
    id: "concept-brand-identity",
    title: "Minimalist Identity Guidelines",
    discipline: "Logo & Brand",
    category: "Brand Identity Board",
    shortLine: "Stationery, type specimen, and restrained four-swatch color system.",
    description:
      "Concept brand identity board demonstrating geometric line marks, sans-serif weight pairings, and balanced paper stationery layouts.",
    deliverables: ["Identity Board", "Color System", "Type Specimen"],
    palette: ["#111111", "#F7F6F2", "#5FB2A8", "#E0AD38"],
    image: conceptBrandImg,
    aspectRatio: "4/3",
    isConceptDemo: true,
    attributionLabel: "Concept Exploration (Temporary Placeholder)",
  },
  {
    id: "concept-poster-bauhaus",
    title: "Spatial Geometry Study 02",
    discipline: "Graphic Posters",
    category: "Graphic Poster",
    shortLine: "Layered architectural print study in sage, ochre, coral, and ink.",
    description:
      "Concept gallery print balancing half-circle, circle, and rectangular tonal planes anchored by crisp Swiss crosshairs.",
    deliverables: ["Print Layout", "Color Balance", "Geometric Composition"],
    palette: ["#181818", "#5FB2A8", "#E0AD38", "#CF5E4E"],
    image: conceptPosterBauhausImg,
    aspectRatio: "3/4",
    isConceptDemo: true,
    attributionLabel: "Concept Exploration (Temporary Placeholder)",
  },
  {
    id: "concept-social-creatives",
    title: "Editorial Social Carousel Set",
    discipline: "Social Creatives",
    category: "Social Media Creatives",
    shortLine: "Coordinated five-card visual system for campaign and studio posts.",
    description:
      "Concept social creative suite designed around consistent framing, bold geometric focal points, and high-contrast editorial typography.",
    deliverables: ["Carousel Templates", "Visual Rhythm", "Color Variations"],
    palette: ["#141414", "#FAF8F3", "#5FB2A8", "#CF5E4E"],
    image: conceptSocialImg,
    aspectRatio: "1/1",
    isConceptDemo: true,
    attributionLabel: "Concept Exploration (Temporary Placeholder)",
  },
  {
    id: "vatsumi-ui-ux",
    title: "VATSUMI — Bilingual Humanitarian UI",
    discipline: "Figma & UI/UX",
    category: "UI/UX & Web Design",
    shortLine: "English & Hindi interface built around clarity and verified action flows.",
    description:
      "Bilingual humanitarian web platform pairing warm serif storytelling with clear verification workflows and emergency action paths.",
    deliverables: ["Bilingual Hierarchy", "Workflow UI", "Responsive Screens"],
    palette: ["#141A15", "#EA580C", "#FAF6EE"],
    image: vatsumiImg,
    imageSrcSet: `${vatsumiImgSm} 680w, ${vatsumiImg} 1280w`,
    aspectRatio: "16/10",
    liveLink: "https://vatsumi-steel.vercel.app/",
    isConceptDemo: false,
    attributionLabel: "Shipped Project Visual",
  },
  {
    id: "concept-figma-ui",
    title: "Modular UI Component Board",
    discipline: "Figma & UI/UX",
    category: "Figma Design System",
    shortLine: "Tokenized status badges, alerts, switches, and color primitives.",
    description:
      "Concept Figma component presentation demonstrating accessible status indicators, input controls, and semantic color tokens.",
    deliverables: ["Component Library", "Color Tokens", "Interactive States"],
    palette: ["#2563EB", "#10B981", "#64748B", "#F4F5F7"],
    image: conceptFigmaImg,
    aspectRatio: "16/10",
    isConceptDemo: true,
    attributionLabel: "Concept Exploration (Temporary Placeholder)",
  },
  {
    id: "studio97-visual-direction",
    title: "Studio97 — Editorial Cinema UI",
    discipline: "Figma & UI/UX",
    category: "Visual & Web Direction",
    shortLine: "Full-bleed wedding cinema showcase with minimal serif masthead.",
    description:
      "Atmospheric photography studio website pairing restrained display typography with edge-to-edge visual story frames.",
    deliverables: ["Masthead UI", "Full-Bleed Frame", "Gallery Flow"],
    palette: ["#11120E", "#FFFFFF", "#C9A86A"],
    image: studio97Img,
    imageSrcSet: `${studio97ImgSm} 680w, ${studio97Img} 1280w`,
    imageFit: "contain",
    imageBg: "#11120E",
    aspectRatio: "4/3",
    liveLink: "https://www.studio97.in/",
    isConceptDemo: false,
    attributionLabel: "Shipped Project Visual",
  },
  {
    id: "the-socials-ux",
    title: "The Social's — Multi-Kitchen UX",
    discipline: "Figma & UI/UX",
    category: "Marketplace UI/UX",
    shortLine: "Multi-kitchen discovery storefront on warm parchment surfaces.",
    description:
      "Co-designed food-court ordering interface featuring unified kitchen browsing, dish cards, cart bar, and vendor dashboards.",
    deliverables: ["Menu Grid", "Discovery UX", "Admin Screens"],
    palette: ["#FBF9F5", "#18181B", "#E07A2B"],
    image: socialsImg,
    imageSrcSet: `${socialsImgSm} 680w, ${socialsImg} 1280w`,
    aspectRatio: "16/10",
    liveLink: "https://www.socialsvvn.in/",
    isConceptDemo: false,
    attributionLabel: "Shipped Project Visual",
  },
  {
    id: "turtlelime-direction",
    title: "Turtlelime — Studio Case Index",
    discipline: "Logo & Brand",
    category: "Creative Studio Visual",
    shortLine: "Co-built showcase for branding, packaging, and UI highlights.",
    description:
      "Collaborative creative studio website presenting packaging and identity case studies over rich ocean textures.",
    deliverables: ["Case Index UI", "Studio Art Direction"],
    palette: ["#0A1E1A", "#A3E635", "#FAF9F5"],
    image: turtlelimeImg,
    imageSrcSet: `${turtlelimeImgSm} 680w, ${turtlelimeImg} 1280w`,
    imageFit: "contain",
    imageBg: "#0A1E1A",
    aspectRatio: "4/3",
    liveLink: "https://www.turtlelime.com/",
    isConceptDemo: false,
    attributionLabel: "Shipped Project Visual",
  },
  {
    id: "flora-storefront-ui",
    title: "Flora Clean & Care — Retail UI",
    discipline: "Figma & UI/UX",
    category: "Commerce UI",
    shortLine: "Clean retail pack-size selector and product hero layout.",
    description:
      "Co-built retail and institutional catalog UI highlighting product photography, variant pills, and inquiry calls to action.",
    deliverables: ["Product Hero", "Variant Pills", "Retail Grid"],
    palette: ["#FFFFFF", "#166534", "#F4F4F5"],
    image: floraImg,
    imageSrcSet: `${floraImgSm} 680w, ${floraImg} 1280w`,
    aspectRatio: "4/3",
    liveLink: "https://www.floracleancare.in/",
    isConceptDemo: false,
    attributionLabel: "Shipped Project Visual",
  },
];

export const HOME_LOGO_SHOWCASE = DESIGN_WORKS[0];

export const DEV_PROJECTS: DeveloperProject[] = [
  {
    slug: "vatsumi",
    title: "VATSUMI",
    roleType: "Independent Build",
    category: "Web Applications",
    dateNote: "Live full-stack application",
    shortDescription:
      "Bilingual (English & Hindi) humanitarian web platform connecting help-seekers with accredited NGOs, verified volunteers, and masked emergency requests.",
    overview:
      "VATSUMI is a full-stack bilingual humanitarian platform connecting people seeking urgent aid with accredited NGOs and verified volunteers through structured approval and privacy-preserving request flows.",
    problem:
      "Communities and social organizations needed one coordinated channel to handle urgent assistance and onboard verified volunteers and NGOs without exposing personal phone numbers publicly or allowing spam.",
    whyCreated:
      "Created independently to establish a reliable, verified coordination layer between citizens in need and trusted local NGOs and volunteers.",
    roleAndContribution:
      "Independent full-stack build—designed the bilingual English/Hindi UI, built the React + Tailwind CSS frontend, and developed the Python/FastAPI backend with Firebase push-notification integration.",
    howDeveloped:
      "Paired a responsive React.js and Tailwind CSS frontend (with Framer Motion transitions) with a Python/FastAPI REST API, presigned document-verification uploads, and Firebase notification tokens.",
    features: [
      "Bilingual English and Hindi interface support",
      "Separate NGO and volunteer onboarding with presigned document-verification uploads",
      "Admin verification workflow and ₹5 spam-deterrent emergency requests with phone masking",
      "Firebase push-notification integration",
    ],
    challengesAndSolutions: [
      "Protected personal phone numbers on public emergency listings by masking contact details until verified responders accept a request.",
      "Implemented separate multi-step verification paths for NGOs vs individual volunteers backed by FastAPI validation.",
    ],
    technologies: ["React.js", "Tailwind CSS", "Framer Motion", "Python", "FastAPI", "Firebase"],
    image: vatsumiImg,
    imageSrcSet: `${vatsumiImgSm} 680w, ${vatsumiImg} 1280w`,
    liveLink: "https://vatsumi-steel.vercel.app/",
    githubNote: "Repository link pending confirmation",
    featuredOnHome: true,
  },
  {
    slug: "vk-bat-house",
    title: "VK Bat House",
    roleType: "Independent Build",
    category: "E-commerce",
    dateNote: "Live e-commerce storefront",
    shortDescription:
      "Handcrafted cricket bat e-commerce storefront featuring blade-series catalogs, filtering, crafting specs, cart/wishlist state, and Razorpay checkout.",
    overview:
      "VK Bat House (Vishwakarma Bat House) is a dedicated e-commerce storefront built independently to showcase handcrafted cricket bats, enable buyers to browse blade series and specs, manage cart and wishlist state, submit bulk inquiries, and complete online purchases.",
    problem:
      "Handcrafted sports equipment makers often rely on static PDFs or manual messaging for orders, making it hard for customers to compare willow grades, weights, and pricing online.",
    whyCreated:
      "Built to give Vishwakarma Bat House a direct-to-player digital storefront with an editorial brand aesthetic and streamlined online checkout.",
    roleAndContribution:
      "Independent end-to-end build—designed the visual art direction, structured the responsive React catalog and filtering state, and integrated Razorpay checkout and inquiry workflows.",
    howDeveloped:
      "Built with React.js, Tailwind CSS, and Vite using modular product card components, client-side cart/wishlist state management, series filters, and Razorpay checkout integration.",
    features: [
      "Blade-series product catalog with filtering and crafting specifications",
      "Cart and wishlist state management across views",
      "Razorpay online checkout integration & bulk workshop inquiry flow",
    ],
    challengesAndSolutions: [
      "Balanced dark-luxury product imagery with fast loading and clear pricing hierarchy across desktop and mobile.",
      "Structured reusable product detail and cart state logic so filtering and checkout stay responsive without page reloads.",
    ],
    technologies: ["React.js", "Tailwind CSS", "Vite", "Razorpay"],
    image: bathouseImg,
    imageSrcSet: `${bathouseImgSm} 680w, ${bathouseImg} 1280w`,
    imageFit: "contain",
    imageBg: "#0B0C09",
    liveLink: "https://www.vishwakarmabathouse.in/",
    githubNote: "Repository link pending confirmation",
  },
  {
    slug: "the-socials",
    title: "The Social's",
    roleType: "Collaborative Build (With a Friend)",
    category: "Social Platforms",
    dateNote: "Live multi-kitchen platform",
    shortDescription:
      "Multi-shop food-court ordering platform unifying ~15 kitchens with centralized discovery, dish search, cart/order tracking, Shop Admin, and Super Admin dashboards.",
    overview:
      "The Social's brings approximately 15 food-court kitchens together under one centralized online storefront so diners can explore kitchens and order seamlessly while each vendor manages their own menu and orders.",
    problem:
      "Food-court kitchens operating in one venue needed a shared online storefront so visitors could browse and order across kitchens without switching menus, while each kitchen required independent menu and order management.",
    whyCreated:
      "Co-developed to unify multi-kitchen food discovery for venue guests alongside dedicated operational dashboards for kitchen owners and venue administrators.",
    roleAndContribution:
      "Collaborative build with a friend—co-built the Next.js and React customer ordering storefront, dish search/cart flows, and role-based Shop Admin and Super Admin UI views.",
    howDeveloped:
      "Engineered with Next.js, React.js, and Tailwind CSS separating customer discovery/cart flows, per-shop menu & order management, and centralized Super Admin oversight.",
    features: [
      "Centralized food-court browsing across ~15 kitchens with dish search",
      "Cart management and live customer order tracking",
      "Per-kitchen Shop Admin and venue-wide Super Admin dashboards",
    ],
    challengesAndSolutions: [
      "Designed clear discovery across ~15 menus without overwhelming mobile food-court visitors.",
      "Separated role-specific views cleanly across Customer, Shop Admin, and Super Admin journeys.",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "Multi-Admin Dashboards"],
    image: socialsImg,
    imageSrcSet: `${socialsImgSm} 680w, ${socialsImg} 1280w`,
    liveLink: "https://www.socialsvvn.in/",
    githubNote: "Repository link pending confirmation",
  },
  {
    slug: "flora-clean-and-care",
    title: "Flora Clean & Care",
    roleType: "Collaborative Build (With a Friend)",
    category: "E-commerce",
    dateNote: "Live e-commerce storefront",
    shortDescription:
      "Retail and institutional e-commerce storefront enabling buyers to compare pack sizes, review offers, manage cart and orders, and reach support.",
    overview:
      "Flora Clean & Care is a collaborative Next.js & React e-commerce storefront supporting both retail shoppers and institutional buyers comparing product pack sizes and bulk offers.",
    problem:
      "Detailed client brief and business metrics are pending confirmation.",
    whyCreated:
      "Co-built to provide an accessible online catalog and ordering experience for cleaning and care product lines.",
    roleAndContribution:
      "Collaborative build with a friend—contributed to responsive storefront UI, product catalog presentation, and cart/order flows.",
    howDeveloped:
      "Built with Next.js, React.js, and Tailwind CSS with structured product cards, pack-size options, and direct support paths.",
    features: [
      "Retail and institutional catalog with pack-size comparison",
      "Promotional offer display and cart/order management",
      "Direct customer inquiry & support integration",
    ],
    challengesAndSolutions: [
      "Organized multi-size product variants clearly so both everyday consumers and bulk buyers can compare options quickly.",
    ],
    technologies: ["Next.js", "React.js", "Tailwind CSS", "E-Commerce"],
    image: floraImg,
    imageSrcSet: `${floraImgSm} 680w, ${floraImg} 1280w`,
    liveLink: "https://www.floracleancare.in/",
    githubNote: "Repository link pending confirmation",
  },
  {
    slug: "studio97",
    title: "Studio97",
    roleType: "Independent Build",
    category: "Business Websites",
    dateNote: "Live studio website",
    shortDescription:
      "Responsive website for a wedding photography and cinematic film studio showcasing editorial galleries, photography packages, event coverage, and inquiry links.",
    overview:
      "Studio97 is a responsive showcase website built independently for a wedding photography and cinematic film studio to present visual stories, service packages, and client inquiry paths.",
    problem:
      "Detailed client brief and business metrics are pending confirmation.",
    whyCreated:
      "Built to give the photography and film studio an atmospheric, fast-loading web presence matching its editorial visual style.",
    roleAndContribution:
      "Independent end-to-end build covering responsive UI implementation, gallery showcase layout, package presentation, and inquiry flows.",
    howDeveloped:
      "Developed using React.js, Tailwind CSS, and Vite with responsive image framing and clean editorial navigation.",
    features: [
      "Editorial photography and film gallery showcase",
      "Structured wedding & event package presentation",
      "Responsive layout tuned for mobile and desktop inquiry conversion",
    ],
    challengesAndSolutions: [
      "Maintained fast initial load and clean framing for photography-heavy sections across mobile and desktop screens.",
    ],
    technologies: ["React.js", "Tailwind CSS", "Vite", "Responsive Design"],
    image: studio97Img,
    imageSrcSet: `${studio97ImgSm} 680w, ${studio97Img} 1280w`,
    imageFit: "contain",
    imageBg: "#11120E",
    liveLink: "https://www.studio97.in/",
    githubNote: "Repository link pending confirmation",
  },
  {
    slug: "turtlelime",
    title: "Turtlelime",
    roleType: "Collaborative Build (With a Friend)",
    category: "Business Websites",
    dateNote: "Live creative studio site",
    shortDescription:
      "Responsive website for independent creative studio Turtlelime presenting brand identity, packaging, graphic design, and UI/UX case showcases.",
    overview:
      "Turtlelime is a collaborative creative studio website showcasing branding, packaging, and UI/UX design case work with expressive motion and typography.",
    problem:
      "Detailed project brief and technical notes are pending confirmation.",
    whyCreated:
      "Co-built to showcase Turtlelime's creative portfolio work online across desktop and mobile devices.",
    roleAndContribution:
      "Collaborative build with a friend—contributed to responsive HTML/CSS/JavaScript layout, visual polish, and case showcase presentation.",
    howDeveloped:
      "Implemented using semantic HTML, custom CSS, and JavaScript with responsive UI layout rules.",
    features: [
      "Brand identity, packaging, and UI/UX case showcase index",
      "Expressive typography and visual pacing",
      "Responsive layout across mobile, tablet, and desktop",
    ],
    challengesAndSolutions: [
      "Preserved bold editorial typography and case card framing cleanly across smaller viewports.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "Responsive UI"],
    image: turtlelimeImg,
    imageSrcSet: `${turtlelimeImgSm} 680w, ${turtlelimeImg} 1280w`,
    imageFit: "contain",
    imageBg: "#0A1E1A",
    liveLink: "https://www.turtlelime.com/",
    githubNote: "Repository link pending confirmation",
  },
  {
    slug: "personal-portfolio",
    title: "Personal Portfolio",
    roleType: "Independent Build",
    category: "Portfolio Websites",
    dateNote: "2026",
    shortDescription:
      "Dual-identity React, TypeScript & Vite portfolio uniting an interactive split-portrait landing page, Designer gallery, Developer case studies, and validated Resend contact API.",
    overview:
      "This website itself is built independently as a dual-identity Designer + Developer portfolio, structured with clean React Router pages, custom responsive CSS, optimized WebP imagery, and a serverless/local-adapted Resend contact endpoint.",
    problem:
      "Needed a distinctive, fast-loading portfolio that presents both creative visual design and full-stack software engineering clearly without generic template bloat.",
    whyCreated:
      "Built to give recruiters, engineering teams, and freelance clients direct paths into either creative design work (/designer) or technical case studies (/developer), backed by a unified profile (/portfolio).",
    roleAndContribution:
      "100% independent build—architecture, custom CSS design system, interactive Zeno-eased split-hero component, responsive pages, and Resend contact API integration.",
    howDeveloped:
      "Engineered with React 18, TypeScript, React Router v6, Vite 6, custom CSS, and a Vercel serverless function (/api/contact) with local Vite middleware parity.",
    features: [
      "Interactive 60fps Zeno-eased split-portrait Hero (/) routing to Designer and Developer tracks",
      "Studio97-inspired Designer visual showcase (/designer) with lightbox preview",
      "Alternating editorial Developer showcases (/developer) and full case studies (/developer/:slug)",
      "Validated Contact form (/contact) with honeypot spam guard and Resend email delivery",
    ],
    challengesAndSolutions: [
      "Synchronized dual full-face WebP portraits using clipPath and mix-blend-mode so pointer tracking glides seamlessly without stretching or edge clipping.",
      "Maintained /api/contact local testing parity via a custom Vite dev/preview middleware adapter alongside Vercel serverless rewrites.",
    ],
    technologies: ["React.js", "TypeScript", "React Router", "Vite", "CSS3", "Resend API"],
    image: portfolioImg,
    imageSrcSet: `${portfolioImgSm} 680w, ${portfolioImg} 1280w`,
    liveLink: "https://digvijayvaghela.vercel.app/",
    githubLink: "https://github.com/digvijayvaghelaa04/Portfolio-Dv",
  },
];
