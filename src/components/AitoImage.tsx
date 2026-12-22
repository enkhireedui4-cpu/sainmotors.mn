import type { AitoPhoto } from "@/content/aito";
import type { Locale } from "@/lib/i18n";
import { Image } from "./Image";

export function AitoImage({ photo, locale, priority = false }: {
  photo: AitoPhoto; locale: Locale; priority?: boolean;
}) {
  return <picture>
    {photo.mobile && <source media="(max-width: 640px)" srcSet={photo.mobile} />}
    <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt[locale]} fetchPriority={priority ? "high" : undefined} />
  </picture>;
}
