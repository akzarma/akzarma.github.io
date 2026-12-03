"use client";

import { Picture } from "@/components/site/picture";
import { Lens } from "@/components/ui/lens";
import { useFinePointer } from "@/hooks/use-media";

/** A screenshot with Magic UI's Lens (MIT): hover to magnify the detail. */
export function LensShot({ src, alt, sizes }: { src: string; alt: string; sizes: string }) {
  const fine = useFinePointer();
  const image = <Picture src={src} alt={alt} sizes={sizes} className="block h-auto w-full" />;
  if (!fine) return image;
  return (
    <Lens zoomFactor={1.9} lensSize={220} lensColor="var(--ink)" ariaLabel="Magnified detail of the screenshot">
      {image}
    </Lens>
  );
}
