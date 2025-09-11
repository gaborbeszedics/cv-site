export type Skill = { name: string; level: number; tags?: string[] };
export const skills: Skill[] = [
  { name: 'TypeScript', level: 90, tags: ['React', 'Node'] },
  { name: 'React / Vite', level: 90, tags: ['SPA', 'CSR', 'MUI/Tailwind'] },
  { name: 'Next.js', level: 80, tags: ['SSR', 'ISR'] },
  { name: 'NestJS / Express', level: 80, tags: ['REST', 'GraphQL'] },
  { name: 'Prisma / Sequelize', level: 75, tags: ['ORM'] },
  { name: 'PostgreSQL / MariaDB', level: 75, tags: ['SQL'] },
  { name: 'Docker / CI', level: 70, tags: ['GitHub Actions'] }
];