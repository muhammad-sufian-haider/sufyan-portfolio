// ─── Project ──────────────────────────────────────────────────────────────────
export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  coverImage: string;
  featured: boolean;
  publishedAt: string;
}

// ─── Skill ────────────────────────────────────────────────────────────────────
export interface Skill {
  name: string;
  category: "frontend" | "backend" | "devops" | "tools" | "other";
  proficiency: number; // 0–100
  icon?: string;
}

// ─── Experience ───────────────────────────────────────────────────────────────
export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  bullets: string[];
  techStack: string[];
  type: "full-time" | "part-time" | "internship" | "freelance" | "contract";
}

// ─── Education ────────────────────────────────────────────────────────────────
export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  institutionUrl?: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  honors?: string[];
  description?: string;
}

// ─── Testimonial ──────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatarUrl: string;
  quote: string;
  linkedInUrl?: string;
}

// ─── Blog Post ────────────────────────────────────────────────────────────────
export interface BlogPost {
  slug: string;
  title: string;
  summary: string;
  content: string;
  tags: string[];
  publishedAt: string;
  readingTime: number; // minutes
  coverImage?: string;
}

// ─── Nav Link ─────────────────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
}
