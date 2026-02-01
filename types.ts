
export interface Project {
  id: string;
  title: string;
  problem: string;
  features: string[];
  techStack: string[];
  backendExplanation?: string;
  dbSchema?: string;
  roleLearnings?: string;
  imageUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level: number }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  subjects: string[];
}
