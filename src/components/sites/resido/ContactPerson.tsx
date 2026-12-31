"use client";

import { CmsImage } from "@/components/CmsImage";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { cn } from "@/lib/utils";

export function PersonPhoto({ className }: { className?: string }) {
  const { personName, personImageUrl } = useSiteSettings();
  return personImageUrl ? (
    <CmsImage
      src={personImageUrl}
      alt={personName ?? ""}
      width={56}
      height={56}
      className={cn("shrink-0 rounded-full object-cover", className)}
    />
  ) : (
    <div className={cn("shrink-0 rounded-full bg-neutral-200", className)} />
  );
}

export function PersonGreeting() {
  const { personName, personRole } = useSiteSettings();
  if (!personName) return <>Talk to Sayaro.</>;
  return (
    <>
      Hi, I&apos;m {personName}
      {personRole ? `, ${personRole} of Sayaro.` : " from Sayaro."}
    </>
  );
}
