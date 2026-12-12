export type Lang = 'es' | 'en';
export const langs: Lang[] = ['es', 'en'];
export const defaultLang: Lang = 'en';

/** Every page exists in both languages. The ES/EN toggle and hreflang tags use this map. */
export const routes = {
  home: { en: '/', es: '/es/' },
} as const;

export type RouteKey = keyof typeof routes;

/** Sections of the one-page home, by language. The nav links jump to them. */
export const sections = {
  projects: { es: 'proyectos', en: 'projects' },
  writing: { es: 'escritos', en: 'writing' },
} as const;

export type SectionKey = keyof typeof sections;
export const navKeys: SectionKey[] = ['projects', 'writing'];

export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const locales: Record<Lang, string> = { es: 'es-PY', en: 'en-US' };

/** "es/projects/my-project" -> { lang: "es", slug: "my-post" } */
export function splitId(id: string) {
  const parts = id.split('/');
  return { lang: parts[0] as Lang, slug: parts[parts.length - 1] };
}
