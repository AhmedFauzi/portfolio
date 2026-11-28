/** Prefix a public asset URL with the GitHub Pages project path when configured. */
export function publicPath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  return `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
}
