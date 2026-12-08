import {
  faCss3Alt,
  faGithub,
  faHtml5,
  faJs,
  faLinkedin,
  faReact,
} from '@fortawesome/free-brands-svg-icons';
import type { NavItem, SocialLink, TechItem } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Início', shortLabel: 'Início', href: '#hero' },
  { id: 'aboutMe', label: 'Sobre Mim', shortLabel: 'Sobre', href: '#aboutMe' },
  {
    id: 'technologies',
    label: 'Tecnologias',
    shortLabel: 'Tech',
    href: '#technologies',
  },
  {
    id: 'personal-projects',
    label: 'Projetos Pessoais',
    shortLabel: 'Pessoais',
    href: '#personal-projects',
  },
  {
    id: 'academic-projects',
    label: 'Projetos Acadêmicos',
    shortLabel: 'Acadêmico',
    href: '#academic-projects',
  },
];

export const ABOUT_SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/JoaoSzlachta',
    icon: faGithub,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/joão-pedro-brustolin-szlachta-b076b419b/',
    icon: faLinkedin,
  },
];

export const PRIMARY_TECHNOLOGIES: TechItem[] = [
  {
    id: 'mendix',
    name: 'Mendix',
    image: 'assets/logos/mendix-logo.png',
    imageAlt: 'Mendix logo',
  },
  {
    id: 'html',
    name: 'HTML',
    icon: faHtml5,
    iconColor: '#e44d26',
  },
  {
    id: 'css',
    name: 'CSS',
    icon: faCss3Alt,
    iconColor: '#1572b6',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: faJs,
    iconColor: '#eab308',
  },
  {
    id: 'p5js',
    name: 'P5.js',
    image: 'assets/logos/p5-log.png',
    imageAlt: 'P5.js logo',
  },
];

export const OTHER_TECHNOLOGIES: TechItem[] = [
  {
    id: 'java',
    name: 'Java',
    image: 'assets/logos/java-logo.png',
    imageAlt: 'Java logo',
  },
  {
    id: 'python',
    name: 'Python',
    image: 'assets/logos/python-logo.png',
    imageAlt: 'Python logo',
  },
  {
    id: 'outsystems',
    name: 'Outsystems',
    image: 'assets/logos/outsystems-logo.png',
    imageAlt: 'Outsystems logo',
  },
  {
    id: 'react',
    name: 'React',
    icon: faReact,
    iconColor: '#06b6d4',
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    image: 'assets/logos/tailwindcss-logo.png',
    imageAlt: 'Tailwind CSS logo',
  },
  {
    id: 'figma',
    name: 'Figma',
    image: 'assets/logos/figma.png',
    imageAlt: 'Figma logo',
  },
];
