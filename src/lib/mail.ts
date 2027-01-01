// Contact address for the homepage mail buttons. It is put together when a
// visitor uses a button, so it does not sit in the page markup as plain text.
const USER = "dieterbalmer";
const DOMAIN = "gmail.com";

export function mailAddress(): string {
  return `${USER}@${DOMAIN}`;
}

/** Builds a mailto: link, optionally with a prefilled subject and body. */
export function mailtoHref(subject?: string, body?: string): string {
  const params: string[] = [];
  // encodeURIComponent (not URLSearchParams) so spaces become %20; mail
  // programs show a "+" literally. Line breaks must be CRLF in a mailto body.
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) {
    params.push(`body=${encodeURIComponent(body.replace(/\r?\n/g, "\r\n"))}`);
  }
  const query = params.length > 0 ? `?${params.join("&")}` : "";
  return `mailto:${mailAddress()}${query}`;
}

export function openMail(subject?: string, body?: string): void {
  window.location.href = mailtoHref(subject, body);
}
