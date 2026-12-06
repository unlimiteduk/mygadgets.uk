import { useLocation } from "react-router";
import { SITE } from "@/data/site";
import { messageForPath, whatsappHref } from "@/lib/whatsapp";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function FloatingWhatsApp() {
  const { pathname } = useLocation();
  return (
    <a
      href={whatsappHref(messageForPath(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`WhatsApp us on ${SITE.whatsappDisplay}`}
      className="lg-floating-whatsapp"
    >
      <WhatsAppIcon size={25} />
    </a>
  );
}
