import type { SiteSettings } from "@/types/sanity";

/** The contact details as titled cards, skipping anything left empty in the Studio. */
export function contactCards({ email, phone, address, hours, socialLinks }: SiteSettings) {
  const tel = phone && { text: phone, href: `tel:${phone.replace(/[^+\d]/g, "")}` };
  return [
    { title: "Head Office", text: address },
    { title: "Phone", link: tel, text: hours },
    { title: "Email", link: { text: email.replace("@", "\u200B@"), href: `mailto:${email}` } },
    ...socialLinks.map(({ label, url }) => ({
      title: label,
      link: { text: url.replace(/^https?:\/\/(www\.)?|\/$/g, "").replace("/", "/\u200B"), href: url },
    })),
  ].filter((card) => card.text || ("link" in card && card.link)) as Array<{
    title: string;
    text?: string;
    link?: { text: string; href: string };
  }>;
}
