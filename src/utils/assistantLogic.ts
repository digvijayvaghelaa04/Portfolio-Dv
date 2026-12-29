import { portfolioData } from "../data/portfolioData";

export type Message = {
  id: string;
  sender: "user" | "ai";
  text: string;
  links?: { url: string; label: string }[];
  timestamp: Date;
};

export type ConversationContext = {
  lastTopic:
    | "about"
    | "projects"
    | "freelance"
    | "contact"
    | "skills"
    | "experience"
    | "hire"
    | null;
};

const GREETING = "Hi, I'm Jarvis. I can tell you everything about Digvijay.";
const DEFAULT_RESPONSE =
  "I can help with Digvijay's React.js skills, 7 live projects (including VATSUMI and The Social's), HN Techno experience, MCA/BCA education, services, resume, and contact details. What would you like to know?";

export const generateResponse = (
  input: string,
  context: ConversationContext
): {
  response: string;
  links?: { url: string; label: string }[];
  newContext: ConversationContext;
} => {
  const text = input.toLowerCase().replace(/[^\w\s]/g, "");
  let response = DEFAULT_RESPONSE;
  let links: { url: string; label: string }[] | undefined = undefined;
  const newContext: ConversationContext = { ...context };

  // 1. Why hire Digvijay
  if (
    text.includes("why hire") ||
    text.includes("why should i hire") ||
    text.includes("strength") ||
    text.includes("recruit")
  ) {
    response =
      "Digvijay is focused on full-time React.js and Frontend Developer opportunities—and also holds MCA (2026) and BCA (2023) degrees alongside frontend experience at HN Techno (Junior Software Developer, 2025–2026) and 7 live web builds including VATSUMI (independent Python/FastAPI + React) and The Social's (collaborative multi-shop platform).";
    links = [
      { label: "View 7 Live Projects", url: "#projects" },
      { label: "Contact Digvijay", url: "#contact" },
    ];
    newContext.lastTopic = "hire";
  }

  // 2. Identity & Intro
  else if (
    text.includes("who is digvijay") ||
    text.includes("tell me about") ||
    text.includes("about him") ||
    text.includes("who are you") ||
    text.includes("introduce")
  ) {
    response = `${portfolioData.personal.name} is a ${portfolioData.personal.role} based in ${portfolioData.personal.location}. ${portfolioData.about.bio}`;
    links = [{ label: "Read About Section", url: "#about" }];
    newContext.lastTopic = "about";
  }

  // 3. Skills
  else if (
    text.includes("skill") ||
    text.includes("technology") ||
    text.includes("technologies") ||
    text.includes("stack") ||
    text.includes("what does he know") ||
    text.includes("what do you know") ||
    text.includes("tools")
  ) {
    const fe = portfolioData.skills.frontend.map((s) => s.name).join(", ");
    const be = portfolioData.skills.backend.map((s) => s.name).join(", ");
    const db = portfolioData.skills.database.map((s) => s.name).join(", ");
    const tools = portfolioData.skills.tools.map((s) => s.name).join(", ");
    response = `Digvijay's verified stack:\n• Frontend: ${fe}\n• Backend: ${be}\n• Database & Storage: ${db}\n• Tools: ${tools}`;
    links = [{ label: "View Skills Section", url: "#skills" }];
    newContext.lastTopic = "skills";
  }

  // 4. Projects
  else if (
    text.includes("project") ||
    text.includes("built") ||
    text.includes("vatsumi") ||
    text.includes("socials") ||
    text.includes("studio97") ||
    text.includes("bat house") ||
    text.includes("flora") ||
    text.includes("turtlelime") ||
    text.includes("work")
  ) {
    const list = portfolioData.projects
      .map((p, idx) => `${idx + 1}. ${p.title} (${p.roleType})`)
      .join("\n");
    response = `Digvijay has shipped ${portfolioData.projects.length} live web projects:\n${list}`;
    links = [
      { label: "View All 7 Projects", url: "#projects" },
      { label: "VATSUMI Live", url: portfolioData.projects[0].liveLink },
      { label: "The Social's Live", url: portfolioData.projects[1].liveLink },
    ];
    newContext.lastTopic = "projects";
  }

  // 5. Experience
  else if (
    text.includes("experience") ||
    text.includes("internship") ||
    text.includes("hn techno") ||
    text.includes("job") ||
    text.includes("work history")
  ) {
    const work = portfolioData.experience[0];
    response = `Digvijay worked at ${work.company} (${work.period}, certificate designation: ${work.position}), where his hands-on work focused on frontend development using React.js, TypeScript, JavaScript, HTML, CSS, and Tailwind CSS. He currently works as a Freelance Web Developer while seeking full-time software engineering roles.`;
    links = [{ label: "View Experience", url: "#experience" }];
    newContext.lastTopic = "experience";
  }

  // 6. Education
  else if (
    text.includes("education") ||
    text.includes("degree") ||
    text.includes("study") ||
    text.includes("bca") ||
    text.includes("mca") ||
    text.includes("college") ||
    text.includes("university")
  ) {
    response =
      "Digvijay completed his BCA in 2023 at Sardar Patel University and completed his MCA in 2026 at CVM University (Anand, Gujarat).";
    links = [{ label: "View Education", url: "#experience" }];
    newContext.lastTopic = "about";
  }

  // 7. Freelance / Hiring / Services
  else if (
    text.includes("freelance") ||
    text.includes("hire") ||
    text.includes("services") ||
    text.includes("available")
  ) {
    const serviceTitles = portfolioData.services.map((s) => s.title).join(", ");
    response = `Digvijay's primary goal is a full-time React.js / Frontend Developer role, and he is also available for selective freelance web projects (${serviceTitles}).`;
    links = [
      { label: "Contact Digvijay", url: "#contact" },
      { label: "WhatsApp", url: portfolioData.personal.whatsapp },
    ];
    newContext.lastTopic = "freelance";
  }

  // 8. Contact
  else if (
    text.includes("contact") ||
    text.includes("email") ||
    text.includes("phone") ||
    text.includes("whatsapp") ||
    text.includes("call") ||
    text.includes("reach")
  ) {
    response = `You can reach ${portfolioData.personal.name} at ${portfolioData.personal.email}, via WhatsApp/phone at ${portfolioData.personal.phone}, or from ${portfolioData.personal.location}.`;
    links = [
      { label: "Email Digvijay", url: `mailto:${portfolioData.personal.email}` },
      { label: "WhatsApp", url: portfolioData.personal.whatsapp },
      { label: "Instagram", url: portfolioData.social.instagram },
    ];
    newContext.lastTopic = "contact";
  }

  // 9. Resume / CV
  else if (
    text.includes("resume") ||
    text.includes("cv") ||
    text.includes("download") ||
    text.includes("pdf")
  ) {
    response = "You can download or preview Digvijay's CV using the button below.";
    links = [{ label: "Download CV (PDF)", url: portfolioData.personal.cvUrl }];
    newContext.lastTopic = "about";
  }

  // 10. Follow-ups
  else if (
    (text.includes("tell me more") ||
      text.includes("more") ||
      text.includes("details")) &&
    context.lastTopic
  ) {
    if (context.lastTopic === "projects") {
      response = `${portfolioData.projects[0].solution}\n\n${portfolioData.projects[1].solution}`;
      links = [{ label: "Explore Projects", url: "#projects" }];
    } else if (context.lastTopic === "skills") {
      response =
        "He pairs React.js, TypeScript, and Tailwind CSS on the frontend with Python and FastAPI APIs, Firebase notifications, and MongoDB/Supabase persistence.";
    } else if (context.lastTopic === "hire" || context.lastTopic === "freelance") {
      response =
        "You can review his 7 live websites in the Projects section, preview his CV, or send an inquiry directly via the Contact form or WhatsApp.";
      links = [{ label: "Open Contact Section", url: "#contact" }];
    }
  }

  // 11. Greetings
  else if (
    text === "hi" ||
    text === "hello" ||
    text === "hey" ||
    text === "greetings"
  ) {
    response = GREETING;
  }

  return { response, links, newContext };
};

export const getGreeting = () => GREETING;
