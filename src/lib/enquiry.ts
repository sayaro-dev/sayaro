// shortcut: relies on the visitor having a mail app, move to a server-side email/CRM endpoint when one is chosen
export function openEnquiryEmail(to: string, name: string, email: string, details: string) {
  const subject = encodeURIComponent(`Equipment enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${details}`);
  window.location.assign(
    `mailto:${to}?subject=${subject}&body=${body}`
  );
}
