"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useSiteSettings } from "@/components/SiteSettingsProvider";

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/works" },
  { label: "Why Sayaro", href: "/#why-sayaro" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const { socialLinks } = useSiteSettings();

  return (
    <footer className="mx-auto max-w-[1400px] px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="shrink-0">
            <Logo className="h-16 w-auto lg:h-[80px]" />
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-sm text-neutral-400">Navigation</span>
            <ul className="flex flex-wrap gap-5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-heading text-[15px] tracking-tight hover:opacity-70 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {socialLinks.length > 0 && (
            <div className="flex flex-col gap-1">
              <span className="text-sm text-neutral-400">Socials</span>
              <ul className="flex flex-wrap gap-x-5">
                {socialLinks.map((social) => (
                  <li key={social.url}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-2 font-heading text-[15px] tracking-tight hover:opacity-70 transition-opacity"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </motion.div>

      <hr className="my-6 border-t border-neutral-200" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] as const }}
      >
        <div className="flex flex-col gap-3 text-sm text-neutral-400 md:flex-row md:items-center md:justify-between">
          <span>Chennai, India</span>
          <span>&copy;2026 Sayaro. All rights reserved.</span>
          <div className="flex gap-4">
            <Link
              href="/legal/privacy-policy"
              className="font-heading text-sm text-neutral-400 transition-colors hover:text-[#13171B]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/legal/terms-of-use"
              className="font-heading text-sm text-neutral-400 transition-colors hover:text-[#13171B]"
            >
              Terms of Use
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
