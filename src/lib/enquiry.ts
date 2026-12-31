/** The visitor's own email app, filled in: the way out when sending from the site fails */
export function enquiryEmailUrl(to: string, { name = "", email = "", details = "" }: Record<string, string>) {
  const subject = encodeURIComponent(`Equipment enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${details}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
