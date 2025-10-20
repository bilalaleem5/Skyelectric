export type Page = 'home' | 'about' | 'systems' | 'residential' | 'commercial' | 'projects' | 'referral' | 'contact' | 'ai-quotron' | 'dashboard';

export interface NavigationItem {
  name: string;
  href: Page;
}

export interface Project {
  id: string;
  name: string;
  capacity: string;
  type: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  image: string;
  systemType: string;
}
