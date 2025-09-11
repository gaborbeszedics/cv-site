// Define the Content type to match the structure of the content object
type Highlight = { title: string; text: string };
type Experience = {
  title: string;
  company: string;
  period: string;
  location: string;
  logo?: string;
  achievements: string[];
  stack: string[];
};
type Education = { degree: string; school: string; period: string; details: string };
type Certification = { name: string, issuer: string, year: number };
type Role = { title: string; company: string };

type Content = {
  name: string;
  siteUrl: string;
  avatarUrl: string;
  headline: string;
  subhead: string;
  about: string;
  highlights: Highlight[];
  currentRole: Role;
  location: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  sameAs: string[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
};

export const content: Content = {
  name: 'Gábor Beszedics',
  siteUrl: 'https://gabor.beszedics.hu',
  avatarUrl: '/profile.jpg',
  headline: 'Senior Teszt Automatizáló Szoftvermérnök',
  subhead:
    'Cypress + TypeScript a jelenlegi fő stack-em és szívesen ismerkedek új technológiákkal (AI) is.',
  about:
    'Több éves tapasztalattal rendelkezem modern webes technológiákban (React/Vite, Next.js, NestJS), konténerizációban és adatvizualizációban. Szívesen építek átgondolt rendszereket – az egyszerűség és a megbízhatóság a fókusz.',
  highlights: [
    { title: 'Frontend', text: 'React, TypeScript, Tailwind, MUI, háromdimenziós vizualizációk three.js‑szel' },
    { title: 'Backend', text: 'Node.js, NestJS, Express, GraphQL/REST, Prisma/Sequelize, PostgreSQL/MariaDB' },
    { title: 'DevOps', text: 'Docker, GitHub Actions, Synology NAS, Home Assistant integrációk' },
    { title: 'Soft skillek', text: 'Üzleti fókusz, érthető kommunikáció, rendszeres refaktor és mérések' }
  ],
  currentRole: { title: 'Full‑stack fejlesztő', company: 'Freelance/Consulting' },
  location: 'Budapest, Magyarország',
  email: 'gabor.beszedics@gmail.com',
  phone: '',
  github: 'https://github.com/gaborbeszedics',
  linkedin: 'https://www.linkedin.com/in/g%C3%A1bor-beszedics-b0477ab1/',
  sameAs: [
    'https://www.linkedin.com/in/g%C3%A1bor-beszedics-b0477ab1/',
    'https://github.com/beszedics',
    'https://beszedics.hu'
  ],
  experience: [
    {
      title: 'Full‑stack fejlesztő',
      company: 'Szabadúszó / Portfólió projektek',
      period: '2019 – jelen',
      location: 'Budapest / remote',
      logo: '',
      achievements: [
        'React + Vite alapú, animált landing oldalak és admin felületek',
        'NestJS + Prisma / Sequelize API-k PostgreSQL/MariaDB‑hez',
        'CI/CD GitHub Actions-szel, Docker Compose deployment Synology NAS‑ra'
      ],
      stack: ['React', 'TypeScript', 'Tailwind', 'Next.js', 'NestJS', 'Prisma', 'GraphQL', 'Docker']
    },
    {
      title: 'Rendszerintegráció / IoT',
      company: 'Home Assistant & Zigbee projektek',
      period: '2021 – jelen',
      location: 'Budapest',
      achievements: [
        'Okosotthon‑automatizálások: Zigbee, ESPHome, MQTT, Node‑RED',
        'Egyedi vezérlőpanelek és energiamegfigyelés'
      ],
      stack: ['Home Assistant', 'MQTT', 'ESPHome', 'Node‑RED']
    }
  ],
  education: [
    { degree: 'BSc/oklevél (helyettesítsd valós adattal)', school: '—', period: '—', details: '' }
  ],
  certifications: [
    { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', year: 2023 },
  ]
};