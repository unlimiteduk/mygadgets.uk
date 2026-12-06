import Docket from "@/components/Docket";
import { faultHasPublishedPrice, type BookingState } from "./types";

export default function PriceSummaryPanel({ state }: { state: BookingState }) {
  const priced =
    !state.needsDiagnosis &&
    state.faults.length > 0 &&
    state.faults.every(faultHasPublishedPrice);
  const rows = [
    { k: "DEVICE", v: state.deviceLabel || "Not chosen yet" },
    ...(state.modelName ? [{ k: "MODEL", v: state.modelName }] : []),
    ...(state.needsDiagnosis
      ? [{ k: "FAULT", v: "Diagnosis requested" }]
      : state.faults.map((fault) => ({
          k: "FAULT",
          v: faultHasPublishedPrice(fault) ? `${fault.label} · ${fault.price}` : fault.label,
        }))),
    ...(priced
      ? [{ k: "PRICE", v: state.faults.map((fault) => fault.price).join(", ") }]
      : [{ k: "QUOTE", v: "Provided in store after inspection, before work starts" }]),
    { k: "FULFILMENT", v: state.fulfilment === "pickup" ? "Pickup requested" : "Walk in" },
  ];
  return <Docket id="REQUEST" title="Your repair request" rows={rows} />;
}
