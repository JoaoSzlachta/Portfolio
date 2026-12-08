import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

export type ThemeMode = 'light' | 'dark';

export type NavSectionId =
  | 'hero'
  | 'aboutMe'
  | 'technologies'
  | 'personal-projects'
  | 'academic-projects';

export type DescriptionSegment =
  | { type: 'text'; text: string }
  | { type: 'link'; text: string; href: string }
  | { type: 'emphasis'; text: string }
  | { type: 'underline'; text: string };

export interface Project {
  id: string;
  title: string;
  image: string;
  altText: string;
  link?: string;
  unavailableLabel?: string;
  description: DescriptionSegment[];
}

export interface ProjectCategory {
  id: string;
  section: string;
  projects: Project[];
}

export interface TechItem {
  id: string;
  name: string;
  image?: string;
  imageAlt?: string;
  icon?: IconDefinition;
  iconColor?: string;
}

export interface NavItem {
  id: NavSectionId;
  label: string;
  shortLabel: string;
  href: `#${NavSectionId}`;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconDefinition;
}

export interface GreetingTheme {
  message: string;
  accentColor: string;
}
