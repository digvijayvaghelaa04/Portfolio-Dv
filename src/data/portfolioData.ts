import profileImg from "../assets/images/avatar-3d.webp";
import profileImgSm from "../assets/images/avatar-3d-440.webp";
import profileImgMd from "../assets/images/avatar-3d-620.webp";
import vatsumiImg from "../assets/images/vatsumi.webp";
import vatsumiImgSm from "../assets/images/vatsumi-680.webp";
import socialsImg from "../assets/images/socials.webp";
import socialsImgSm from "../assets/images/socials-680.webp";
import studio97Img from "../assets/images/studio97.webp";
import studio97ImgSm from "../assets/images/studio97-680.webp";
import bathouseImg from "../assets/images/bathouse.webp";
import bathouseImgSm from "../assets/images/bathouse-680.webp";
import floraImg from "../assets/images/flora.webp";
import floraImgSm from "../assets/images/flora-680.webp";
import turtlelimeImg from "../assets/images/turtlelime.webp";
import turtlelimeImgSm from "../assets/images/turtlelime-680.webp";
import portfolioImg from "../assets/images/portfolio.webp";
import portfolioImgSm from "../assets/images/portfolio-680.webp";
import cvPdf from "../assets/documents/Digvijay_Vaghela_CV.pdf";

export interface ProjectItem {
  id: number;
  title: string;
  roleType: string;
  category: string;
  description: string;
  problem: string;
  solution: string;
  image: string;
  imageSrcSet?: string;
  imageFit?: "cover" | "contain";
  imageBg?: string;
  technologies: string[];
  liveLink: string;
  githubLink: string;
  featured: boolean;
}

export const portfolioData = {
  personal: {
    name: "Digvijay Vaghela",
    role: "React.js & Frontend Developer",
    roles: [
      "React.js Developer",
      "Frontend Developer",
      "Web Application Engineer",
    ],
    tagline:
      "Building responsive, maintainable web applications with React.js and TypeScript.",
    description:
      "MCA (2026) graduate and former Junior Software Developer at HN Techno with hands-on experience shipping 7 live websites—pairing clean frontend interfaces with Python and FastAPI backends.",
    email: "digvijayvaghelaa04@gmail.com",
    phone: "+91 63560 43003",
    telHref: "tel:+916356043003",
    whatsapp: "https://wa.me/916356043003",
    location: "Anand, Gujarat, India",
    mapsUrl: "https://maps.app.goo.gl/UZaEWEJfKCtRnght6",
    avatar: profileImg,
    avatarSrcSet: `${profileImgSm} 440w, ${profileImgMd} 620w, ${profileImg} 760w`,
    cvUrl: cvPdf,
  },

  social: {
    github: "https://github.com/digvijayvaghelaa04",
    linkedin: "https://www.linkedin.com/in/digvijay-vaghelaa/",
    instagram: "https://www.instagram.com/digvijaysinh.io/",
  },

  about: {
    bio: "Based in Anand, Gujarat, India, I earned my BCA in 2023 (Sardar Patel University) and completed my MCA in 2026 (CVM University). My core focus is full-time React.js and frontend engineering—writing modular components, accessible layouts, and cleanly typed TypeScript interfaces.",
    mission:
      "Across independent builds like VATSUMI and collaborative team products like The Social's, I pair React frontends with practical Python and FastAPI API integration to deliver dependable software.",
    highlights: [
      {
        title: "React.js & TypeScript UI",
        description:
          "Modular component systems, Hooks, responsive grids, and accessible interfaces styled with Tailwind CSS.",
      },
      {
        title: "API & FastAPI Integration",
        description:
          "Practical Python and FastAPI REST development supporting authentication, document flows, and notifications.",
      },
      {
        title: "Production Delivery",
        description:
          "Shipped 7 live websites spanning e-commerce catalogs, studio portfolios, and multi-tenant ordering platforms.",
      },
      {
        title: "Solo & Team Ownership",
        description:
          "Experienced owning independent end-to-end builds as well as shipping shared repositories alongside teammates.",
      },
    ],
  },

  skills: {
    frontend: [
      {
        name: "React.js",
        detail: "Reusable components, Hooks, SPAs, state & routing",
      },
      {
        name: "TypeScript",
        detail: "Typed props, data models, and safer refactoring",
      },
      {
        name: "JavaScript",
        detail: "ES6+, asynchronous API handling, interactive logic",
      },
      {
        name: "HTML",
        detail: "Semantic markup and accessible form/landmark structure",
      },
      {
        name: "CSS",
        detail: "Responsive Grid/Flexbox layouts and custom properties",
      },
      {
        name: "Tailwind CSS",
        detail: "Utility-first responsive design systems and dark mode",
      },
    ],
    backend: [
      {
        name: "Python",
        detail: "Application logic and structured API development",
      },
      {
        name: "FastAPI",
        detail: "REST endpoints, validation, and auth workflows (VATSUMI)",
      },
    ],
    database: [
      {
        name: "MongoDB",
        detail: "Document data modeling and backend persistence",
      },
      {
        name: "Firebase",
        detail: "Authentication and push-notification token integration",
      },
      {
        name: "Supabase",
        detail: "Hosted database, auth, and storage workflows",
      },
    ],
    tools: [
      {
        name: "Git",
        detail: "Version control, branching, and safe history management",
      },
      {
        name: "GitHub",
        detail: "Remote repository hosting and workflow tracking",
      },
      {
        name: "VS Code",
        detail: "Primary editor for TypeScript, React, and Python",
      },
      {
        name: "Postman",
        detail: "REST API request testing and response inspection",
      },
    ],
  },

  projects: [
    {
      id: 1,
      title: "VATSUMI",
      roleType: "Independent Build",
      category: "Full-Stack Humanitarian Platform",
      description:
        "Independently built bilingual (English and Hindi) humanitarian web platform connecting help-seekers with accredited NGOs, verified volunteers, and verified city emergency requests.",
      problem:
        "Communities and social organizations needed one coordinated channel to handle urgent assistance and onboard verified volunteers and NGOs without exposing personal phone numbers publicly or allowing spam.",
      solution:
        "Built the responsive React and Tailwind CSS frontend alongside a Python/FastAPI REST backend and Firebase push-notification integration—implementing separate NGO and volunteer registration with presigned document-verification uploads, admin approval workflows, and ₹5 spam-deterrent emergency requests that keep contact numbers masked until verified responders engage.",
      image: vatsumiImg,
      imageSrcSet: `${vatsumiImgSm} 680w, ${vatsumiImg} 1280w`,
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Framer Motion",
        "Python",
        "FastAPI",
        "Firebase",
      ],
      liveLink: "https://vatsumi-steel.vercel.app/",
      githubLink: "",
      featured: true,
    },
    {
      id: 2,
      title: "The Social's",
      roleType: "Collaborative Build (With a Friend)",
      category: "Multi-Shop Ordering Platform",
      description:
        "Built collaboratively with a friend to unify approximately 15 food-court kitchens on one centralized ordering platform with customer browsing, Shop Admin, and Super Admin dashboards.",
      problem:
        "Food-court kitchens operating in one venue needed a shared online storefront so visitors could browse and order across kitchens without switching menus, while each kitchen required independent menu and order management.",
      solution:
        "Co-built the Next.js and React ordering platform featuring centralized multi-stall discovery, dish search, cart, and order-tracking flows for customers, paired with per-kitchen Shop Admin dashboards and a unified Super Admin dashboard.",
      image: socialsImg,
      imageSrcSet: `${socialsImgSm} 680w, ${socialsImg} 1280w`,
      technologies: [
        "Next.js",
        "React.js",
        "Tailwind CSS",
        "Multi-Admin Dashboards",
      ],
      liveLink: "https://www.socialsvvn.in/",
      githubLink: "",
      featured: true,
    },
    {
      id: 3,
      title: "Studio97",
      roleType: "Independent Build",
      category: "Photography Studio Showcase",
      description:
        "Independently developed responsive website for a wedding photography and cinematic film studio, showcasing editorial galleries, photography packages, event coverage, and inquiry links.",
      problem: "",
      solution: "",
      image: studio97Img,
      imageSrcSet: `${studio97ImgSm} 680w, ${studio97Img} 1280w`,
      imageFit: "contain",
      imageBg: "#11120E",
      technologies: ["React.js", "Tailwind CSS", "Vite", "Responsive Design"],
      liveLink: "https://www.studio97.in/",
      githubLink: "",
      featured: false,
    },
    {
      id: 4,
      title: "VK Bat House",
      roleType: "Independent Build",
      category: "E-Commerce Storefront",
      description:
        "Independently engineered handcrafted cricket bat e-commerce storefront for Vishwakarma Bat House, featuring blade-series catalogs, filtering, crafting details, cart/wishlist state, bulk inquiries, and Razorpay checkout integration.",
      problem: "",
      solution: "",
      image: bathouseImg,
      imageSrcSet: `${bathouseImgSm} 680w, ${bathouseImg} 1280w`,
      imageFit: "contain",
      imageBg: "#0B0C09",
      technologies: ["React.js", "Tailwind CSS", "Vite", "Razorpay"],
      liveLink: "https://www.vishwakarmabathouse.in/",
      githubLink: "",
      featured: false,
    },
    {
      id: 5,
      title: "Flora Clean & Care",
      roleType: "Collaborative Build (With a Friend)",
      category: "E-Commerce Storefront",
      description:
        "Built collaboratively with a friend—an e-commerce storefront enabling retail and institutional buyers to compare pack sizes, review offers, manage cart and orders, and reach support.",
      problem: "",
      solution: "",
      image: floraImg,
      imageSrcSet: `${floraImgSm} 680w, ${floraImg} 1280w`,
      technologies: ["Next.js", "React.js", "Tailwind CSS", "E-Commerce"],
      liveLink: "https://www.floracleancare.in/",
      githubLink: "",
      featured: false,
    },
    {
      id: 6,
      title: "Turtlelime",
      roleType: "Collaborative Build (With a Friend)",
      category: "Creative Studio Website",
      description:
        "Built collaboratively with a friend for independent creative studio Turtlelime, presenting brand identity, packaging, graphic design, and UI/UX case showcases with expressive motion and typography.",
      problem: "",
      solution: "",
      image: turtlelimeImg,
      imageSrcSet: `${turtlelimeImgSm} 680w, ${turtlelimeImg} 1280w`,
      imageFit: "contain",
      imageBg: "#0A1E1A",
      technologies: ["HTML", "CSS", "JavaScript", "Responsive UI"],
      liveLink: "https://www.turtlelime.com/",
      githubLink: "",
      featured: false,
    },
    {
      id: 7,
      title: "Personal Portfolio",
      roleType: "Independent Build",
      category: "Developer Portfolio",
      description:
        "Independently built personal portfolio pairing React, TypeScript, and Tailwind CSS with an editorial cursor system, Jarvis assistant, command palette, resume modal, and validated Resend contact API.",
      problem: "",
      solution: "",
      image: portfolioImg,
      imageSrcSet: `${portfolioImgSm} 680w, ${portfolioImg} 1280w`,
      technologies: [
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Motion",
        "Vite",
      ],
      liveLink: "https://digvijayvaghela.vercel.app/",
      githubLink: "https://github.com/digvijayvaghelaa04/Portfolio-Dv",
      featured: false,
    },
  ] as ProjectItem[],

  experience: [
    {
      id: 1,
      position: "Junior Software Developer",
      company: "HN Techno",
      location: "Ahmedabad, Gujarat",
      period: "2025 – 2026",
      type: "work",
      description:
        "Worked on frontend engineering (role designation: Junior Software Developer), building responsive web screens and modular UI components.",
      achievements: [
        "Built responsive layouts and reusable UI components with React.js, TypeScript, JavaScript, HTML, CSS, and Tailwind CSS.",
        "Collaborated with team members on interactive state flows, API integration, and visual polish across device breakpoints.",
      ],
      skills: ["React.js", "TypeScript", "JavaScript", "HTML & CSS", "Tailwind CSS"],
    },
    {
      id: 2,
      position: "MCA — Master of Computer Applications",
      company: "CVM University",
      location: "Anand, Gujarat",
      period: "Completed 2026",
      type: "education",
      description:
        "Postgraduate degree in Computer Applications focused on software engineering, web architectures, REST APIs, and database design.",
      achievements: [
        "Applied React.js, TypeScript, Python, FastAPI, and modern databases across shipped web applications.",
        "Strengthened frontend engineering, API integration, and problem-solving fundamentals.",
      ],
      skills: ["React.js", "TypeScript", "Python", "FastAPI", "Databases"],
    },
    {
      id: 3,
      position: "BCA — Bachelor of Computer Applications",
      company: "Sardar Patel University",
      location: "Anand, Gujarat",
      period: "Completed 2023",
      type: "education",
      description:
        "Undergraduate degree in Computer Applications covering programming fundamentals, relational databases, and web technologies.",
      achievements: [
        "Developed foundational proficiency in structured programming, SQL databases, and core web standards.",
      ],
      skills: ["Programming Basics", "SQL", "HTML & CSS", "JavaScript"],
    },
  ],

  services: [
    {
      id: "react-frontend",
      title: "React & TypeScript Frontend",
      description:
        "Maintainable, responsive interfaces built with React.js, TypeScript, and Tailwind CSS across desktop and mobile.",
    },
    {
      id: "business-portfolio",
      title: "Business & Studio Websites",
      description:
        "Clean, fast showcase websites for studios and businesses structured around authentic visual identity and clear navigation.",
    },
    {
      id: "ecommerce",
      title: "E-Commerce Storefronts",
      description:
        "Product catalogs, search and category filtering, cart/wishlist flows, order tracking, and Razorpay checkout integration.",
    },
    {
      id: "fullstack",
      title: "Python & FastAPI Web Apps",
      description:
        "Full-stack applications pairing React frontends with Python/FastAPI REST APIs, authentication, and MongoDB, Firebase, or Supabase storage.",
    },
  ],
};
