import { useLocation } from "react-router";
import { MapPin, Phone } from "lucide-react";
import { SITE } from "@/data/site";
import { messageForPath, whatsappHref } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function StickyBar() {
  const { pathname } = useLocation();
  return (
    <nav className="lg-mobile-dock" aria-label="Quick actions">
      <a href={whatsappHref(messageForPath(pathname))} target="_blank" rel="noopener">
        <WhatsAppIcon size={20} />
        WhatsApp
      </a>
      <a href={SITE.phoneHref}>
        <Phone size={20} />
        Call
      </a>
      <a href={SITE.directionsHref} target="_blank" rel="noopener">
        <MapPin size={20} />
        Directions
      </a>
    </nav>
  );
}
