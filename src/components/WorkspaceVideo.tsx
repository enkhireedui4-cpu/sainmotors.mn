export function WorkspaceVideo({ src, title, poster, className }: {
  src?: string | null;
  title: string;
  poster?: string;
  className?: string;
}) {
  if (!src) return null;
  return <video src={src} controls playsInline preload="none" aria-label={title} poster={poster} className={className ?? "my-3 aspect-video w-full"} />;
}
