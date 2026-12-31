"use client";

import Image, { type ImageLoaderProps, type ImageProps } from "next/image";
import { r2ImageUrl } from "@/lib/r2-image";

const r2Loader = ({ src, width }: ImageLoaderProps) => r2ImageUrl(src, width) ?? src;

/** Loads converted uploads straight from R2. Older uploads and bundled images still use the Next optimizer. */
export function CmsImage({ alt, ...props }: ImageProps) {
  const inR2 = typeof props.src === "string" && r2ImageUrl(props.src, 0);
  return <Image {...props} alt={alt} loader={inR2 ? r2Loader : undefined} />;
}
