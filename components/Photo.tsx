import { photoShape, photoWidths } from "@/content/photos";
import type { Photo as PhotoData } from "@/content/types";

type PhotoProps = {
  photo: PhotoData;
  /** How wide the photo is drawn at each window width, so the browser can pick the smallest file that is sharp. */
  sizes: string;
  className?: string;
};

/**
 * A photo from public/photos. The files are saved at several widths ahead of time, so the photo
 * needs no image service and works on any host. The box it sits in sets its shape; the photo
 * fills the box and keeps its focus point in view.
 */
export function Photo({ photo, sizes, className }: PhotoProps) {
  const files = (extension: string) =>
    photoWidths.map((width) => `/photos/${photo.file}-${width}.${extension} ${width}w`).join(", ");

  return (
    <picture className={className ? `photo ${className}` : "photo"}>
      <source type="image/webp" srcSet={files("webp")} sizes={sizes} />
      <img
        src={`/photos/${photo.file}-800.jpg`}
        srcSet={files("jpg")}
        sizes={sizes}
        width={photoShape.width}
        height={photoShape.height}
        alt={photo.alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: photo.focus }}
      />
    </picture>
  );
}
