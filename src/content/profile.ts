/**
 * All portfolio content lives here. Edit this file to update the site.
 * Only genuine details belong here: anything not yet supplied stays a clearly
 * labelled placeholder (null or an empty list), never invented content.
 */

export type Project = {
  id: string;
  title: string;
  area: string;
  topic: string;
  /** null until the real description is supplied */
  description: string | null;
  /** null until a public link (repo, report, demo) is supplied */
  link: string | null;
};

export type Skill = {
  name: string;
  /** Optional one-line description; leave out until the owner supplies one */
  note?: string;
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
};

export type ContactChannel = {
  label: string;
  /** null until a public, non-private link is supplied */
  href: string | null;
  placeholder: string;
};

export const profile = {
  name: "Saria Irfan",
  initials: "SI",
  program: "BS Cyber Security",
  semester: "First Semester",
  university: "Air University",
  city: "Islamabad",
  universityUrl: "https://www.au.edu.pk/",
  interests: ["Cyber AI security"],
  intro:
    "I'm a first-semester BS Cyber Security student at Air University, Islamabad. This site follows my learning journey as I explore how artificial intelligence and cyber security meet.",
  about: [
    "I have just started my degree in Cyber Security at Air University, Islamabad. I am at the beginning of the journey, building my foundations one course and one project at a time.",
    "My main interest is cyber AI security: how AI can help defend systems, and how AI systems themselves need to be kept safe.",
  ],
  /** Personal goals statement shown in About; null shows a placeholder instead. */
  goals:
    "My goal is to build a strong foundation in network security and digital forensics during my degree, and pursue a career protecting critical systems against AI-driven threats." as
      | string
      | null,
} as const;

export const education = {
  current: {
    degree: "BS Cyber Security",
    institution: "Air University, Islamabad",
    stage: "First Semester",
    status: "Currently enrolled",
    /** null until supplied */
    period: null as string | null,
  },
  /** null until supplied */
  previous: null as { title: string; institution: string; period: string } | null,
};

export const skills: Skill[] = [
  { name: "AI Prompt Engineering" },
  { name: "HTML & CSS" },
  { name: "Networking Fundamentals" },
  { name: "Linux Basics" },
];

/** Number of empty "to be added" slots shown beside the real skills. */
export const skillPlaceholders = 0;

export const projects: Project[] = [
  {
    id: "digital-forensics",
    title: "Digital Forensics",
    area: "Forensics",
    topic: "A learning project in the area of digital forensics.",
    description: null,
    link: null,
  },
  {
    id: "aegisai",
    title: "AegisAI for Cyber",
    area: "AI + Security",
    topic: "A learning project connecting AI with cyber security.",
    description: null,
    link: null,
  },
  {
    id: "net-scanning",
    title: "Net Scanning",
    area: "Networking",
    topic: "A learning project in the area of network scanning.",
    description: null,
    link: null,
  },
];

/**
 * Leave empty until genuine certificates or achievements exist.
 * The section and its navigation link appear automatically once this has entries.
 */
export const certifications: Certification[] = [];

export const contactChannels: ContactChannel[] = [
  { label: "Email", href: null, placeholder: "Public email to be added" },
  { label: "LinkedIn", href: null, placeholder: "Profile link to be added" },
  { label: "GitHub", href: null, placeholder: "Profile link to be added" },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  ...(certifications.length > 0 ? [{ id: "certifications", label: "Certifications" }] : []),
  { id: "contact", label: "Contact" },
];
