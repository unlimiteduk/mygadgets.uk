import { useState } from 'react';
import { useSearchParams } from 'react-router';
import Seo from '@/components/Seo';
import { breadcrumbSchema } from "@/lib/seo-schema";
import Layout from '@/components/Layout';
import { DEVICE_HUBS } from '@/data/services';
import ProgressBar from '@/components/booking/ProgressBar';
import StepDevice from '@/components/booking/StepDevice';
import StepIssue from '@/components/booking/StepIssue';
import StepDetails from '@/components/booking/StepDetails';
import PriceSummaryPanel from '@/components/booking/PriceSummaryPanel';
import ConfirmationScreen from '@/components/booking/ConfirmationScreen';
import type { BookingState } from '@/components/booking/types';
import { SITE } from '@/data/site';
import { MODELS } from '@/data/models';
import { useHydrated } from '@/hooks/use-hydrated';

const EMPTY_STATE: BookingState = {
  deviceSlug: '',
  deviceLabel: '',
  modelSlug: '',
  modelName: '',
  modelUnsure: false,
  faults: [],
  needsDiagnosis: false,
  fulfilment: 'walk-in',
  name: '',
  phone: '',
  slot: '',
  ticket: '',
};

// Generated in an event handler (booking confirm), never during render —
// Math.random in render is a React purity violation.
function generateTicket(): string {
  return `MG-${2400 + Math.floor(Math.random() * 599)}`;
}

function stateForPrefill(devicePrefill: string | null, faultPrefill: string | null, modelPrefill: string | null): BookingState {
  const hub = DEVICE_HUBS.find((d) => d.slug === devicePrefill);
  const base = hub ? { ...EMPTY_STATE, deviceSlug: hub.slug, deviceLabel: hub.label } : { ...EMPTY_STATE };
  const model = modelPrefill ? MODELS.find((item) => item.slug === modelPrefill) : undefined;
  const withModel = model
    ? { ...base, modelSlug: model.slug, modelName: `${model.name} · ${model.identifier}`, modelUnsure: false }
    : base;
  const fault = faultPrefill?.trim();
  if (!fault) return withModel;
  return {
    ...withModel,
    faults: [{ label: fault, price: "Quote", turnaround: "" }],
  };
}

export default function Book() {
  const [params] = useSearchParams();
  const hydrated = useHydrated();
  const devicePrefill = hydrated ? params.get('device') : null;
  const faultPrefill = hydrated ? params.get('fault') : null;
  const modelPrefill = hydrated ? params.get('model') : null;
  const prefillKey = [devicePrefill, faultPrefill, modelPrefill].filter(Boolean).join("|");
  return (
    <BookingFlow
      key={prefillKey}
      devicePrefill={devicePrefill}
      faultPrefill={faultPrefill}
      modelPrefill={modelPrefill}
    />
  );
}

function BookingFlow({
  devicePrefill,
  faultPrefill,
  modelPrefill,
}: {
  devicePrefill: string | null;
  faultPrefill: string | null;
  modelPrefill: string | null;
}) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [state, setState] = useState<BookingState>(() => stateForPrefill(devicePrefill, faultPrefill, modelPrefill));

  const update = (patch: Partial<BookingState>) => setState((s) => ({ ...s, ...patch }));

  if (step === 4) {
    return (
      <Layout>
        <Seo title={`Repair request — review & send | ${SITE.name}`} description="Review your repair request and send it to the Whitton shop on WhatsApp. We confirm the quote and time with you." path="/book/" />
        <section className="container-12 section-pad">
          <ConfirmationScreen state={state} />
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <Seo
        title={`Book a repair — Whitton High Street | ${SITE.name}`}
        description={`Arrange a repair at ${SITE.name}, Whitton High Street. Free diagnosis, with prices provided in store after inspection and before work starts.`}
        path="/book/"
        schema={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Book', path: '/book/' }])}
      />
      <section className="container-12 section-pad">
        <div className="grid-12">
          <div className="col-span-12 lg:col-span-7">
            <ProgressBar step={step} />
            {step === 1 && <StepDevice state={state} update={update} onNext={() => setStep(2)} />}
            {step === 2 && <StepIssue state={state} update={update} onNext={() => setStep(3)} onBack={() => setStep(1)} />}
            {step === 3 && (
              <StepDetails
                state={state}
                update={update}
                onSubmit={() => {
                  update({ ticket: generateTicket() });
                  setStep(4);
                }}
                onBack={() => setStep(2)}
              />
            )}
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9" style={{ marginTop: 8 }}>
            <div style={{ position: 'sticky', top: 96 }}>
              <PriceSummaryPanel state={state} />
              <p className="small" style={{ marginTop: 14, color: '#6B7280' }}>
                Rather WhatsApp? Send a photo of the damage and your model number to arrange a visit. We provide the price in store after inspection.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
