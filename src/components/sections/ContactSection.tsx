import { CONTACT_CONTENT, SOCIAL_LINKS } from "@/lib/data";
import { ContactCarouselClient } from "@/components/sections/ContactCarouselClient";

export function ContactSection() {
  return (
    <ContactCarouselClient
      content={CONTACT_CONTENT}
      links={SOCIAL_LINKS}
    />
  );
}
