/**
 * Testimonials. Only add real quotes, published with the client's permission.
 * Leave `name` empty to publish anonymously (e.g. "מתאמנת בליווי האישי").
 * Entries with `isPlaceholder: true` render as clearly marked empty slots.
 */
export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  context: string;
  isPlaceholder: boolean;
};

export const testimonials: Testimonial[] = [
  { id: "t1", quote: "", name: "", context: "", isPlaceholder: true },
  { id: "t2", quote: "", name: "", context: "", isPlaceholder: true },
  { id: "t3", quote: "", name: "", context: "", isPlaceholder: true },
];
