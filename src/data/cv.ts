export const PERSON = {
  name: 'Gonzalo Esteban',
  phone: '699504678',
  email: 'gonzalo.esteban@gmail.com',
  linkedin: 'https://www.linkedin.com/in/gonzaloen',
  linkedinHandle: 'linkedin.com/in/gonzaloen',
  blog: 'https://neonized.net',
  blogHandle: 'neonized.net'
}

export const JOBS = [
  'ramblamanagement',
  'klever-seo',
  'neonized',
  'marfeel',
  'kleversoft',
  'fundacion-once',
  'bros-group',
  'accion-laboral',
  'diari-tarragona',
  'urv'
] as const

export const JOBS_FEATURED = new Set<string>(['ramblamanagement', 'neonized', 'kleversoft'])

export const SKILL_GROUPS = ['techops', 'ai', 'pm', 'web', 'marketing', 'languages'] as const