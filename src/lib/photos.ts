export const hasResized = (src: string) => /^\/(?!media\/)/.test(src);

export function resized(src: string, width: 400 | 800 | 1200): string {
  return hasResized(src) ? `/resized/${width}${src.replace(/\.\w+(\?.*)?$/, ".webp")}` : src;
}
