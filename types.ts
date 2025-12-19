
export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  tags: string[];
  imageUrl: string;
  overview: string;
  problem: string;
  solution: string;
  tools: string[];
  codeHighlight: string;
  challenges: string;
  results: string;
  demoUrl?: string;
  githubUrl?: string;
  linkedinPostUrl?: string;
}

export interface SlideContent {
  slideNumber: number;
  title: string;
  content: string[];
  visuals: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}