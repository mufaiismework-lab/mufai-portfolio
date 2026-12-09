export type ProjectCategory =
  | 'Film & Documentary'
  | 'Documentary Content'
  | 'Journalism & Editorial'
  | 'Social Impact & Advocacy'
  | 'Creative & Commercial Production'
  | 'Brand & Digital Communication'
  | 'Event & Activity Documentation'
  | 'Community & Creative Projects';

export type MediaSourceType =
  | 'youtube-video'
  | 'youtube-playlist'
  | 'google-drive'
  | 'instagram';

export interface MediaLink {
  label: string;
  url: string;
  type: MediaSourceType;
  youtubeId?: string;
  youtubePlaylistId?: string;
  driveFileId?: string;
  startSeconds?: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  year: number | null;
  yearLabel: string;
  category: ProjectCategory;
  sourceClassification: string;
  role: string;
  sourceRole: string;
  organization?: string;
  featured: boolean;
  status?: 'in-progress' | 'completed';
  statusLabel?: string;
  shortDescription: string;
  backgroundContext?: string;
  creativeApproach?: string;
  productionProcess?: string;
  finalOutput?: string;
  collaborators?: string[];
  primaryUrl: string;
  mediaLinks: MediaLink[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  employmentType: 'Full Time' | 'Freelance' | 'Contract' | 'Internship';
  location: string;
  period: string;
  note?: string;
  responsibilities: string[];
  selectedCredits?: string[];
}

export interface ExpertiseArea {
  id: string;
  index: string;
  title: string;
  summary: string;
  capabilities: string[];
  groundedRoles: string[];
}

export interface TeachingItem {
  id: string;
  role: string;
  title: string;
  organizer: string;
  date: string;
  documentationUrl?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ManagedAccount {
  name: string;
  platform: 'Instagram' | 'TikTok';
  handle: string;
  url: string;
}

export type LanguageCode = 'en' | 'id';
