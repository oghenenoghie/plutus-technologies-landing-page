import Image from "next/image";
import { cn } from "@/lib/utils";

type Crop = [number, number, number, number];

/**
 * Part of an app screenshot from public/docs/screens, cropped so its text stays readable.
 * `crop` is in pixels of the original: [x, y, width, height]. Defaults to the whole image.
 * `phoneCrop` is a tighter crop for phones; the hidden copy is lazy, so it is never downloaded.
 */
export function ProductShot({
  name,
  size = [1600, 1000],
  crop,
  phoneCrop,
  alt,
  caption,
  sizes,
  deep,
  className,
}: {
  name: string;
  size?: [number, number];
  crop?: Crop;
  phoneCrop?: Crop;
  alt: string;
  caption: string;
  /** Rendered width of the uncropped image, for srcset selection. */
  sizes: string;
  deep?: boolean;
  className?: string;
}) {
  const [w, h] = size;
  const frame = ([x, y, cw, ch]: Crop, imageSizes: string, visibility?: string) => (
    <div
      className={cn("relative overflow-hidden rounded-card border", deep ? "border-deep-line" : "border-line-strong", visibility)}
      style={{ aspectRatio: `${cw} / ${ch}` }}
    >
      <Image
        src={`/docs/screens/${name}.webp`}
        width={w}
        height={h}
        alt={alt}
        sizes={imageSizes}
        className="absolute h-auto max-w-none"
        style={{ width: `${(w / cw) * 100}%`, left: `${(-x / cw) * 100}%`, top: `${(-y / ch) * 100}%` }}
      />
    </div>
  );
  return (
    <figure className={cn("grid content-start gap-3", className)}>
      {frame(crop ?? [0, 0, w, h], sizes, phoneCrop && "max-sm:hidden")}
      {phoneCrop ? frame(phoneCrop, `${Math.round((w / phoneCrop[2]) * 92)}vw`, "sm:hidden") : null}
      <figcaption className={cn("text-[13.5px]", deep ? "text-deep-soft" : "text-ink-soft")}>
        {caption} Sample data.
      </figcaption>
    </figure>
  );
}
