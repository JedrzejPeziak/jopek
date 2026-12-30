import { getCollection } from 'astro:content';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link/asset that respects the base path (needed for GitHub Pages project sites). */
export function url(path = '/'): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return BASE + (path.startsWith('/') ? path : '/' + path);
}

/** Image from public/images/ */
export const img = (path: string) => url('/images/' + path.replace(/^\/+/, ''));

export async function getObszary() {
  const all = await getCollection('obszary');
  return all.sort((a, b) => a.data.order - b.data.order);
}
