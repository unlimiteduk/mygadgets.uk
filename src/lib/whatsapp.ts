import { SITE } from "@/data/site";
import { DEVICE_HUBS, getService } from "@/data/services";

/** wa.me link with a prefilled message. The message is the only thing that changes per page. */
export function whatsappHref(message: string): string {
  return `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`;
}

/**
 * Quote request. The subject names the repair. Model and fault stay blank
 * so the customer can fill them in.
 */
export function repairQuoteMessage(subject: string): string {
  const job = subject.trim() || "a repair";
  return `Hi, I'd like a quote for ${job}. Model: … Fault: …`;
}

/** Booking URL. Paths stay the same; device and fault travel in the query. */
export function bookPath(device: string, extra?: { fault?: string; model?: string }): string {
  const params = new URLSearchParams({ device });
  if (extra?.fault) params.set("fault", extra.fault);
  if (extra?.model) params.set("model", extra.model);
  return `/book/?${params.toString()}`;
}

/** One prefilled WhatsApp message for the current path, used by the mobile bar and the desktop button. */
export function messageForPath(pathname: string): string {
  const repair = pathname.match(/^\/repairs\/([^/]+)\/([^/]+)\/?$/);
  if (repair) {
    const service = getService(`${repair[1]}/${repair[2]}`);
    if (service) {
      const job = `a ${service.deviceLabel} ${service.name.toLowerCase()}`;
      if (service.offerPrice) {
        return `Hi, I'd like to book ${job} (${service.fromPrice}). Model: … Fault: …`;
      }
      return repairQuoteMessage(job);
    }
  }
  const hubMatch = pathname.match(/^\/repairs\/([^/]+)\/?$/);
  if (hubMatch) {
    const hub = DEVICE_HUBS.find((item) => item.slug === hubMatch[1]);
    if (hub) return repairQuoteMessage(`a ${hub.label} repair`);
  }
  if (pathname.startsWith("/contact")) {
    return "Hi, I'd like to get in touch about a repair. Model: … Fault: …";
  }
  if (pathname.startsWith("/shop")) {
    return "Hi, I'd like to ask about a device in the Whitton shop.";
  }
  if (pathname.startsWith("/book")) {
    return repairQuoteMessage("a repair");
  }
  return repairQuoteMessage("a repair");
}
