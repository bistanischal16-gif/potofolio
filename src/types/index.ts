export type PublishStatus = 'published' | 'draft';

export interface TimelineEntry {
  id: string;
  type: 'education' | 'experience';
  title: string;
  organization: string;
  period: string;
  description: string;
  isPlaceholder?: boolean;
}

export interface ProfileData {
  name: string;
  professionalTitle: string;
  typingTitles: string[];
  location: string;
  introduction: string;
  biography: string;
  developmentJourney: string;
  currentlyExploring: string;
  interests: string[];
  profileImageUrl: string;
  cvUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  email: string;
  timeline: TimelineEntry[];
  updatedAt?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  iconName: string;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  coverImageUrl: string;
  githubUrl: string;
  liveDemoUrl: string;
  featured: boolean;
  status: PublishStatus;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  category: string;
  tags: string[];
  featured: boolean;
  status: PublishStatus;
  readingTimeMinutes: number;
  seoTitle: string;
  seoDescription: string;
  publishedAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ContactMessageStatus = 'unread' | 'read' | 'archived';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: ContactMessageStatus;
  createdAt: string;
}

export interface WebsiteSettings {
  siteTitle: string;
  siteTagline: string;
  defaultSeoDescription: string;
  footerText: string;
  availabilityStatus: string;
  githubUrl: string;
  linkedinUrl: string;
  contactEmail: string;
  showLightModeToggle: boolean;
  showBlogSection: boolean;
  showTimelineSection: boolean;
  updatedAt?: string;
}

export interface AdminUserRecord {
  uid: string;
  email: string;
  displayName?: string;
  role: 'admin' | 'viewer';
}
