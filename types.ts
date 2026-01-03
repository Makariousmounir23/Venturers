
export enum ProjectCategory {
  EDUCATION = 'Education',
  ENVIRONMENT = 'Environment',
  ANIMAL_WELFARE = 'Animal Welfare',
  COMMUNITY_DEV = 'Community Development',
  AGRICULTURE = 'Agriculture',
  HEALTHCARE = 'Healthcare'
}

export enum VolunteerType {
  SOLO = 'Solo',
  COUPLE = 'Couple',
  GROUP = 'Group'
}

export enum UserRole {
  VOLUNTEER = 'Volunteer',
  HOST = 'Host'
}

export interface Project {
  id: string;
  title: string;
  description: string;
  location: string;
  category: ProjectCategory;
  imageUrl: string;
  verified: boolean;
  minDuration: string;
  availableSlots: number;
  rating: number;
  tags: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  skills: string[];
  interests: string[];
  pastProjects: string[]; // Project IDs
}

export interface ImpactStats {
  volunteers: number;
  projects: number;
  hoursContributed: number;
  communitiesReached: number;
}
