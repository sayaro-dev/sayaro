"use client";

import * as m from "framer-motion/m";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SocialLinks } from "@/components/SocialLinks";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Why Sayaro", href: "/#why-sayaro" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="mx-auto max-w-[1400px] px-6 py-8 lg:py-10">
      <m.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <div className="flex flex-col items-center gap-6 lg:flex-row lg:justify-between">
          <Logo className="h-16 w-auto shrink-0 lg:h-[80px]" />

          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-5 lg:gap-x-8">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-2.5 font-heading text-[15px] tracking-tight transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <SocialLinks className="justify-center" />
        </div>
      </m.div>

      <hr className="my-6 border-t border-neutral-200" />

      <m.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <div className="flex flex-col items-center gap-2 text-center text-sm text-neutral-500 lg:flex-row lg:justify-between">
          <span>Chennai, India</span>
          <span>&copy;2026 Sayaro. All rights reserved.</span>
          <div className="flex gap-4">
            <Link
              href="/legal/privacy-policy"
              className="inline-block py-2 font-heading text-sm transition-colors hover:text-foreground"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms-of-use"
              className="inline-block py-2 font-heading text-sm transition-colors hover:text-foreground"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </m.div>
    </footer>
  );
}
