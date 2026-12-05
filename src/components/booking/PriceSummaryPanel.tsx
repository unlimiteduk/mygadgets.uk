import Docket from "@/components/Docket";
import type { BookingState } from "./types";

export default function PriceSummaryPanel({ state }: { state: BookingState }) {
  const rows = [
    { k: "DEVICE", v: state.deviceLabel || "Not chosen yet" },
    ...(state.modelName ? [{ k: "MODEL", v: state.modelName }] : []),
    ...(state.needsDiagnosis
      ? [{ k: "FAULT", v: "Diagnosis requested" }]
      : state.faults.map((fault) => ({ k: "FAULT", v: fault.label }))),
    { k: "QUOTE", v: "Provided in store after inspection, before work starts" },
    { k: "FULFILMENT", v: state.fulfilment === "pickup" ? "Pickup requested" : "Walk in" },
  ];
  return <Docket id="REQUEST" title="Your repair request" rows={rows} />;
}
