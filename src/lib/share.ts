/**
 * WhatsApp share link with no recipient: WhatsApp asks which chat to send to,
 * so visitors can send a result to themselves (the "message yourself" chat).
 */
export function whatsAppShareUrl(lines: string[]) {
  return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
}
