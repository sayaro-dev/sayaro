"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import { r2ImageUrl } from "@/lib/r2-image";

const r2Loader = ({ src, width }: ImageLoaderProps) => r2ImageUrl(`${src}.webp`, width) ?? src;

/** Loads converted uploads straight from R2. Older uploads and bundled images still use the Next optimizer. */
export function CmsImage({ src, alt, ...props }: ImageProps) {
  if (typeof src === "string" && r2ImageUrl(src, 0)) {
    // The loader adds .webp back: Next warns when a loader returns its input, as single-size images would
    return <Image {...props} src={src.slice(0, -".webp".length)} alt={alt} loader={r2Loader} />;
  }
  return <Image {...props} src={src} alt={alt} />;
}
