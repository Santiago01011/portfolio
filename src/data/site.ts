export const EMAIL = 'santiagozapata2002@gmail.com';
export const GITHUB_URL = 'https://github.com/Santiago01011';
export const IEF_REPO_URL = 'https://github.com/Santiago01011/integration-events-framework';
export const LOCATION = 'Buenos Aires, Argentina';

/**
 * Resolves a public asset path cleanly whether the app is hosted at `/`
 * or under a subpath like `/portfolio/` on GitHub Pages.
 */
export function assetUrl(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = relativePath.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}
