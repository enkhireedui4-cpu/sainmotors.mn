import type { ComponentProps } from "react";
import { hasResized, resized } from "@/lib/photos";

type Props = ComponentProps<"img"> & {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  tile?: boolean;
};

// The phone widths are understated so that 3x screens stop at the 400, 800 and 1200px files.
export function Image({ src, alt, width = 0, height, fill, tile, sizes, style, loading, fetchPriority, ...props }: Props) {
  const main = fetchPriority === "high";
  const smaller = hasResized(src) ? (tile ? [400, 800] as const : [800, 1200] as const).filter(size => size < width) : [];
  return (
    <img
      {...props}
      alt={alt}
      width={width || undefined}
      height={height}
      loading={loading ?? (main ? "eager" : "lazy")}
      fetchPriority={fetchPriority}
      decoding="async"
      style={fill ? { position: "absolute", inset: 0, width: "100%", height: "100%", ...style } : style}
      sizes={smaller.length ? sizes ?? `(max-width: 767px) ${tile ? 30 : main ? 100 : 60}vw, ${tile ? "33vw" : `${width}px`}` : undefined}
      srcSet={smaller.length ? [...smaller.map(size => `${resized(src, size)} ${size}w`), `${src} ${width}w`].join(", ") : undefined}
      src={src}
    />
  );
}
