export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:5005';

export function resolveImageUrl(path?: string | null): string | null {
  if (!path) {
    return null;
  }

  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }

  return `${API_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
