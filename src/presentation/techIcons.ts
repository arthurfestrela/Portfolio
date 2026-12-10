const ICONS: Record<string, string> = {
  Python: 'python',
  Java: 'java',
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  'C++': 'cplusplus',
  HTML5: 'html5',
  HTML: 'html5',
  CSS3: 'css3',
  CSS: 'css3',
  MySQL: 'mysql',
  PostgreSQL: 'postgresql',
  React: 'react',
  Git: 'git',
  'Node.js': 'nodejs',
  Prisma: 'prisma',
  'Next.js': 'nextjs',
  Supabase: 'supabase',
}

export function techIcon(name: string): string | undefined {
  const slug = ICONS[name]
  return slug ? `/icons/tech/${slug}.svg` : undefined
}
