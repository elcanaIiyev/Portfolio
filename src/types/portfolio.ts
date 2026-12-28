export type IconName =
  | "github"
  | "linkedin"
  | "x"
  | "mail"
  | "globe"
  | "menu"
  | "close"
  | "download"
  | "external-link"
  | "arrow-right"
  | "terminal"
  | "search"
  | "copy"
  | "check"
  | "star"
  | "command";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  navigation: NavItem[];
  resumeLabel: string;
  contactIntro: string;
  footerNote: string;
}

export interface Profile {
  name: string;
  role?: string;
  location: string;
  tagline: string;
  summary: string[];
  avatar?: ImageAsset;
  email: string;
  resumeUrl: string;
  socials: SocialLink[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface ArchitectureNode {
  label: string;
  detail: string;
}

export interface ProjectArchitecture {
  containerLabel?: string;
  nodes: ArchitectureNode[];
  footnote?: string;
}

export interface StackDecision {
  choice: string;
  rationale: string;
}

export interface Project {
  slug: string;
  title: string;
  category?: string;
  summary: string;
  description: string[];
  highlights: string[];
  architecture?: ProjectArchitecture;
  decisions?: StackDecision[];
  tech: string[];
  cover: ImageAsset;
  gallery?: ImageAsset[];
  links: {
    live?: string;
    repo?: string;
    caseStudy?: string;
  };
  featured: boolean;
  year?: string;
  role?: string;
}

export interface Experience {
  company: string;
  role: string;
  location?: string;
  start: string;
  end: string | "Present";
  summary: string;
  achievements: string[];
  tech?: string[];
  url?: string;
}

export interface Education {
  institution: string;
  degree: string;
  field?: string;
  start: string;
  end: string | "Present";
  details?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  category?: string;
  description?: string;
  date?: string;
  credentialUrl?: string;
  credentialId?: string;
}

export interface Portfolio {
  site: SiteConfig;
  profile: Profile;
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
