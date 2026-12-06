import Docket from "@/components/Docket";
import { SITE } from "@/data/site";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { faultHasPublishedPrice, type BookingState } from "./types";

export default function ConfirmationScreen({ state }: { state: BookingState }) {
  const ticket = state.ticket;
  const priced =
    !state.needsDiagnosis &&
    state.faults.length > 0 &&
    state.faults.every(faultHasPublishedPrice);
  const faultText = state.needsDiagnosis
    ? "not sure — need diagnosis"
    : state.faults
        .map((fault) =>
          faultHasPublishedPrice(fault) ? `${fault.label} (${fault.price})` : fault.label,
        )
        .join(", ");

  const waText = encodeURIComponent(
    `Hi, I'd like ${priced ? "to book a repair" : "a repair quote"}. My request reference is ${ticket}.\n` +
      `Device: ${state.deviceLabel}\n` +
      `Model: ${state.modelUnsure ? "not sure" : state.modelName || "not sure"}\n` +
      `Fault: ${faultText}\n` +
      `${state.fulfilment === "pickup" ? "Pickup requested" : "Walking in"}\n` +
      `Name: ${state.name}\n` +
      `Contact phone: ${state.phone}\n` +
      `Preferred time: ${state.slot || "Next available"}`,
  );

  return (
    <div>
      <p
        className="label"
        style={{ color: "var(--success)", marginBottom: 16 }}
      >
        Ready to send
      </p>
      <h1
        className="display-l"
        style={{ margin: 0, color: "var(--bench-ink)" }}
      >
        Your repair request
      </h1>
      <p style={{ color: "#4B5563", marginTop: 16, maxWidth: "58ch" }}>
        Your request is ready, but has not been sent to the shop. Send it on
        WhatsApp below, or call us.{" "}
        {priced
          ? `The published price is ${state.faults.map((fault) => fault.price).join(", ")}. We still check the device before work starts.`
          : "We will confirm your visit details and provide the price in store after inspection, before work starts."}
      </p>

      <div style={{ maxWidth: 460, marginTop: 28 }}>
        <Docket
          id={ticket.replace("MG-", "")}
          title={state.modelUnsure ? state.deviceLabel : state.modelName || state.deviceLabel}
          rows={[
            {
              k: "FAULT",
              v: state.needsDiagnosis ? "To diagnose — free" : faultText,
            },
            priced
              ? {
                  k: "PRICE",
                  v: state.faults.map((fault) => fault.price).join(", "),
                }
              : {
                  k: "QUOTE",
                  v: "Provided in store after inspection, before work starts",
                },
            {
              k: "FULFILMENT",
              v: state.fulfilment === "pickup" ? "Pickup requested" : "Walk in",
            },
            { k: "NAME", v: state.name },
            { k: "CONTACT", v: state.phone },
            { k: "WHEN", v: state.slot || "Next available" },
            {
              k: "WHERE",
              v: `${SITE.street}, ${SITE.locality} ${SITE.postcode}`,
            },
          ]}
        />
      </div>

      <div
        style={{ display: "flex", gap: 12, marginTop: 24, flexWrap: "wrap" }}
      >
        <a
          href={`${SITE.whatsappHref}?text=${waText}`}
          target="_blank"
          rel="noopener"
          className="btn btn-signal"
        >
          <WhatsAppIcon size={18} /> Send request on WhatsApp
        </a>
        <a href={SITE.landlineHref} className="btn btn-ghost">
          Landline {SITE.landlineDisplay}
        </a>
        <a href={SITE.mobileHref} className="btn btn-ghost">
          Mobile {SITE.mobileDisplay}
        </a>
      </div>
    </div>
  );
}
