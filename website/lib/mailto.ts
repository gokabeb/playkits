import { site } from "./site"

export type Inquiry = { name: string; org: string; message: string }

/** A mailto: link to Karan with the partner inquiry pre-filled. */
export function buildMailto({ name, org, message }: Inquiry): string {
  const who = org.trim() || name.trim()
  const subject = `Partner inquiry — ${who}`
  const body = `Name: ${name.trim()}\nOrganization: ${org.trim()}\n\n${message.trim()}`
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
