"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSiteSettings } from "@/components/SiteSettingsProvider";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { useScroll } from "@/components/ui/use-scroll";

const links = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Why Sayaro", href: "/#why-sayaro" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const { email, socialLinks } = useSiteSettings();
  const [open, setOpen] = React.useState(false);
  const scrolled = useScroll(10);

  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-2 z-50 mx-auto mt-4 w-[calc(100%-2rem)] rounded-2xl border bg-background px-2 md:px-4 lg:w-[calc(100%-3rem)] shadow-sm transition-all duration-500 ease-out",
        scrolled && !open
          ? "max-w-[1100px] border-neutral-200/60 bg-background/80 shadow-md backdrop-blur-lg md:top-4"
          : "max-w-[1400px] border-neutral-200"
      )}
    >
      <nav
        className={cn(
          "flex w-full items-center justify-between transition-all duration-500 ease-out",
          scrolled ? "h-[56px] px-2 md:px-4" : "h-[72px] px-2 md:px-6"
        )}
      >
        <Link href="/" aria-label="Sayaro home">
          <Logo
            className={cn(
              "w-auto transition-[height] duration-500 ease-out",
              scrolled ? "h-10" : "h-12"
            )}
          />
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              className="rounded-lg px-4 py-2 font-heading text-base font-medium text-neutral-700 transition-colors hover:bg-foreground hover:text-white"
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Button
          size="icon"
          variant="outline"
          onClick={() => setOpen(!open)}
          className="size-11 md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <MenuToggleIcon open={open} className="size-5" duration={300} />
        </Button>
      </nav>

      <div
        className={cn(
          "absolute inset-x-0 top-full z-50 mt-2 max-h-[calc(100dvh-7.5rem)] overflow-y-auto rounded-2xl border border-neutral-200 bg-white shadow-lg md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <div
          data-slot={open ? "open" : "closed"}
          className={cn(
            "data-[slot=open]:animate-in data-[slot=open]:zoom-in-95 data-[slot=closed]:animate-out data-[slot=closed]:zoom-out-95 ease-out",
            "flex w-full flex-col gap-y-6 p-4"
          )}
        >
          <div className="grid gap-y-1">
            {links.map((link) => (
              <Link
                key={link.label}
                className="rounded-lg px-5 py-4 font-heading text-lg font-medium text-neutral-800 transition-colors hover:bg-neutral-100"
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <p className="text-sm text-neutral-500">
                Stay Updated on Our Latest Equipment
              </p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full min-w-0 flex-1 rounded-full border border-neutral-200 px-5 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-black/10"
                />
                <button className="rounded-full bg-primary px-5 py-2.5 font-heading text-sm font-medium text-white transition-opacity hover:opacity-80">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <a
                href={`mailto:${email}`}
                className="font-heading transition-opacity hover:opacity-60"
              >
                {email}
              </a>
              <div className="flex flex-wrap items-center gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.url}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading transition-opacity hover:opacity-60"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
