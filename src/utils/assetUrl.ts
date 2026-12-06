export function resolveAssetUrl(url?: string): string {
  if (!url) return '';
  if (url.startsWith('/assets/')) {
    const base = import.meta.env.BASE_URL || '/';
    const normalizedBase = base.endsWith('/') ? base : `${base}/`;
    return `${normalizedBase}${url.slice(1)}`;
  }
  return url;
}
