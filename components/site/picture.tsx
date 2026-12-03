import Image, { type ImageProps } from "next/image";
import manifest from "@/lib/image-manifest.json";

type Entry = { width: number; height: number; widths: number[]; top?: string; blur: string };
const images = manifest as Record<string, Entry>;

type PictureProps = Omit<ImageProps, "src" | "width" | "height" | "placeholder" | "blurDataURL"> & {
  /** Manifest key, e.g. /images/photos/profile */
  src: string;
  alt: string;
  /** Show the blurred placeholder while loading (default true). */
  blur?: boolean;
};

/**
 * next/image backed by the pre-generated WebP set. Width, height and a blur
 * placeholder come from the manifest, so layout never shifts.
 */
export function Picture({ src, alt, blur = true, sizes = "100vw", ...props }: PictureProps) {
  const entry = images[src];
  if (!entry) throw new Error(`Image not in manifest: ${src}. Run npm run images.`);
  return (
    <Image
      src={src}
      alt={alt}
      width={entry.width}
      height={entry.height}
      sizes={sizes}
      placeholder={blur ? "blur" : "empty"}
      blurDataURL={blur ? entry.blur : undefined}
      {...props}
    />
  );
}

export function imageSize(src: string) {
  const entry = images[src];
  return entry ? { width: entry.width, height: entry.height } : null;
}

/** The average colour along the image's top edge, as #rrggbb. */
export function imageTop(src: string) {
  return images[src]?.top ?? null;
}
