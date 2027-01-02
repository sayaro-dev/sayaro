"use client";

import { Globe, Store } from "lucide-react";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { socialIcons } from "@/lib/social-icons";
import { cn } from "@/lib/utils";

/** The social links from the Studio as round icon buttons. Shows nothing when there are none. */
export function SocialLinks({ className }: { className?: string }) {
  const { socialLinks } = useSiteSettings();
  if (!socialLinks.length) return null;

  return (
    <ul aria-label="Social links" className={cn("flex flex-wrap gap-2", className)}>
      {socialLinks.map(({ label, url }) => {
        const Fallback = label === "IndiaMART" ? Store : Globe;
        return (
          <li key={url}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="flex size-11 items-center justify-center rounded-full border border-neutral-200 text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {socialIcons[label] ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[18px]">
                  <path d={socialIcons[label]} />
                </svg>
              ) : (
                <Fallback aria-hidden className="size-5" strokeWidth={1.75} />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
