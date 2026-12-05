import Image from "next/image";
import type { CaseMedia } from "@/content/cases";

export function CaseMediaView({ media, priority = false, sizes }: { media: CaseMedia; priority?: boolean; sizes: string }) {
  if (media.type === "video") {
    return (
      <video
        src={media.src}
        poster={media.poster}
        aria-label={media.alt}
        className="h-full w-full object-cover"
        muted
        playsInline
        loop
        autoPlay
        preload="metadata"
      />
    );
  }
  return (
    <Image
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      sizes={sizes}
      priority={priority}
      className="h-full w-full object-cover"
    />
  );
}
