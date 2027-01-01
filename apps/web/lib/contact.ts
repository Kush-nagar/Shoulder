import "server-only";

/** Access-request link, or undefined until CONTACT_EMAIL is set (server-only). */
export function contactHref(): string | undefined {
  const email = process.env.CONTACT_EMAIL?.trim();
  return email
    ? `mailto:${email}?subject=${encodeURIComponent("Shoulder access request")}`
    : undefined;
}
