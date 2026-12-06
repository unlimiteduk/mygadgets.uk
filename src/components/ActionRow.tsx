import { Link } from 'react-router';
import { MapPin, Phone } from 'lucide-react';
import { SITE } from '@/data/site';
import { whatsappHref } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

export default function ActionRow({
  bookLabel,
  bookTo = '/book/',
  whatsappLabel,
  whatsappMessage,
  visitLabel,
}: {
  bookLabel?: string;
  bookTo?: string;
  whatsappLabel?: string;
  whatsappMessage?: string;
  visitLabel?: string;
}) {
  return (
    <div className="action-row">
      {bookLabel && (
        <Link to={bookTo} className="btn btn-signal">
          {bookLabel}
        </Link>
      )}
      {whatsappLabel && (
        <a href={whatsappMessage ? whatsappHref(whatsappMessage) : SITE.whatsappHref} className="btn btn-ghost" target="_blank" rel="noopener">
          <WhatsAppIcon size={18} /> {whatsappLabel}
        </a>
      )}
      {visitLabel && (
        <Link to="/contact/" className="btn btn-ghost">
          {visitLabel}
        </Link>
      )}
      <div className="repair-contact-links">
        <a href={SITE.landlineHref}>
          <Phone size={18} aria-hidden="true" /> Landline {SITE.landlineDisplay}
        </a>
        <a href={SITE.mobileHref}>
          <Phone size={18} aria-hidden="true" /> Mobile {SITE.mobileDisplay}
        </a>
        <a href={SITE.directionsHref} target="_blank" rel="noopener">
          <MapPin size={18} aria-hidden="true" /> Get directions
        </a>
      </div>
    </div>
  );
}
