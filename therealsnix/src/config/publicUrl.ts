/** Resolve a public/ asset path against Vite's base, including GitHub Pages subpaths. */
export function publicUrl(path: string) {
  const trimmed = path.trim();
  if (!trimmed) return "";
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(trimmed)) return trimmed;

  const base = import.meta.env.BASE_URL;
  if (trimmed.startsWith(base)) return trimmed;

  return `${base}${trimmed.replace(/^\/+/, "")}`;
}
