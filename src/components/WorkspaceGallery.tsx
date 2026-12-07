export function WorkspaceGallery({ images, title }: { images?: readonly string[]; title: string }) {
  if (!images?.length) return null;
  return (
    <ul className="my-3 grid grid-cols-2 gap-2 sm:grid-cols-3" role="list">
      {images.map((src, index) => (
        <li key={src}>
          <img src={src} alt={`${title} (${index + 1})`} className="aspect-video w-full object-cover" loading="lazy" decoding="async" />
        </li>
      ))}
    </ul>
  );
}
