// app/types/index.ts
export type TechStack = {
  name: string;
  level: number; // 1-5
  category: 'frontend' | 'backend' | 'database' | 'ai' | 'mobile' | 'devops';
};

export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  impact: string;
  aiFeature: string;
  demoLink?: string;
  githubLink?: string;
  image?: string;
};

export type Service = {
  id: string;
  title: string;
  description: string;
  features: string[];
  price: string;
  icon: string;
  color: string;
};

export type Experience = {
  id: string;
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  content: string;
  project: string;
  avatar: string;
  color: string;
};

export type Stat = {
  id: string;
  value: string;
  label: string;
  icon: string;
};