// ------------------------------------------------------------------
// Model table (brief §5.3). One structured record per model; the page
// at /repairs/models/[slug]/ auto-composes from this. The client
// maintains prices here — no developer needed.
// ------------------------------------------------------------------

import { MACBOOK_MODELS } from "./macbook-models";
import { SITE } from "./site";

export interface ModelFault {
  label: string;
  price: string;
  turnaround: string;
  serviceSlug: string; // links to the full service page
}

export interface Model {
  slug: string;
  name: string;
  identifier: string;
  /** A single year, or a span such as 2016–2019 when one A-number covers several. */
  year: number | string;
  device: 'iPhone' | 'MacBook' | 'iPad' | 'Galaxy';
  faults: ModelFault[];
  partGrades: string;
  warranty: string;
  tradeIn: string; // indicative buy price, honest framing
  faqs: { q: string; a: string }[];
  /** Cross-link when two repaired models share an A-number or are easy to mix up. */
  relatedModel?: { slug: string; lead: string };
}

const W1 = SITE.repairsWarranty;

export const MODELS: Model[] = [
  // --------------------------------------------------------- iPhone
  {
    slug: 'iphone-16', name: 'iPhone 16', identifier: 'A3287', year: 2024, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30–40 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium; OEM-refurbished display available on request',
    warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'How much is an iPhone 16 screen replacement?', a: "Prices are confirmed in store after we inspect your device. Your Face ID components are transferred so Face ID keeps working." },
      { q: 'Is the iPhone 16 battery replaceable same day?', a: 'Yes — 30 to 40 minutes with the part on the shelf. Book ahead and we start when you arrive.' },
    ],
  },
  {
    slug: 'iphone-16-pro', name: 'iPhone 16 Pro', identifier: 'A3293', year: 2024, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30–40 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'How much is an iPhone 16 Pro screen?', a: "Prices are confirmed in store after we inspect your device. The 120Hz refresh works exactly as before." },
    ],
  },
  {
    slug: 'iphone-15', name: 'iPhone 15', identifier: 'A3090', year: 2023, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30–40 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port (USB-C)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 15 screen replacement cost?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'iphone-15-pro', name: 'iPhone 15 Pro', identifier: 'A3102', year: 2023, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30–40 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 15 Pro screen price?', a: "Prices are confirmed in store after we inspect your device. The titanium frame is unforgiving of bent corners — if the frame is bent we tell you before any glass goes on." },
    ],
  },
  {
    slug: 'iphone-14', name: 'iPhone 14', identifier: 'A2882', year: 2022, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '30–45 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'How much is an iPhone 14 screen replacement near Whitton?', a: "Prices are confirmed in store after we inspect your device. Walk-ins welcome; booking reserves the part." },
    ],
  },
  {
    slug: 'iphone-14-pro', name: 'iPhone 14 Pro', identifier: 'A2890', year: 2022, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 14 Pro screen with Dynamic Island — repairable?', a: "The Dynamic Island is software, not a separate part; the whole display is replaced as one assembly." },
    ],
  },
  {
    slug: 'iphone-13', name: 'iPhone 13', identifier: 'A2633', year: 2021, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '30–45 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium; budget LCD option on request', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'How much to fix an iPhone 13 screen?', a: "Prices are confirmed in store after we inspect your device. Fitted in 30 to 45 minutes." },
      { q: 'iPhone 13 battery price?', a: "Prices are confirmed in store after we inspect your device. We read the health in front of you first, so you can see the before and after." },
    ],
  },
  {
    slug: 'iphone-13-pro', name: 'iPhone 13 Pro', identifier: 'A2638', year: 2021, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium, ProMotion matched', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 13 Pro screen replacement cost?', a: "Prices are confirmed in store after we inspect your device. The 120Hz refresh works as it should." },
    ],
  },
  {
    slug: 'iphone-12', name: 'iPhone 12', identifier: 'A2403', year: 2020, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '30–45 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '20–30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium; budget LCD on request', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 12 screen replacement price?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'iphone-12-pro', name: 'iPhone 12 Pro', identifier: 'A2407', year: 2020, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '30–45 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '20–30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 12 Pro screen cost?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'iphone-11', name: 'iPhone 11', identifier: 'A2221', year: 2019, device: 'iPhone',
    faults: [
      { label: 'Screen (LCD premium)', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '20–30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'LCD premium (original is LCD); soft-OLED upgrade not applicable', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'How much is an iPhone 11 screen replacement?', a: "Prices are confirmed in store after we inspect your device. Thirty minutes on the bench." },
      { q: 'Is an iPhone 11 still worth repairing in 2026?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'iphone-11-pro', name: 'iPhone 11 Pro', identifier: 'A2215', year: 2019, device: 'iPhone',
    faults: [
      { label: 'Screen (soft OLED)', price: "Quote", turnaround: '30–45 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '20–30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Back glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/back-glass-replacement' },
    ],
    partGrades: 'Soft-OLED aftermarket premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone 11 Pro screen price?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'iphone-xr', name: 'iPhone XR', identifier: 'A2105', year: 2018, device: 'iPhone',
    faults: [
      { label: 'Screen (LCD premium)', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '20–30 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '45–60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'LCD premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone XR screen and battery same visit?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'iphone-se-2022', name: 'iPhone SE (3rd gen)', identifier: 'A2783', year: 2022, device: 'iPhone',
    faults: [
      { label: 'Screen (LCD premium)', price: "Quote", turnaround: '30 mins', serviceSlug: 'iphone/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '20–30 mins', serviceSlug: 'iphone/battery-replacement' },
    ],
    partGrades: 'LCD premium', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPhone SE 2022 screen cost?', a: "Prices are confirmed in store after we inspect your device. Touch ID stays with your phone and keeps working." },
    ],
  },
  // -------------------------------------------------------- MacBook
  {
    slug: 'macbook-air-m1-a2337', name: 'MacBook Air 13" M1', identifier: 'A2337', year: 2020, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: '2–4 hrs', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60–90 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/keyboard-replacement' },
      { label: 'Charging / USB-C port', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/logic-board-repair' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A; genuine-spec cells', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Air M1 screen replacement price?', a: "Prices are confirmed in store after we inspect your device. Back the same day if you are in before 12." },
      { q: 'MacBook Air M1 battery replacement cost?', a: "Prices are confirmed in store after we inspect your device. We show you the cycle count before and after." },
      { q: 'Is an M1 Air still worth repairing?', a: "Yes." },
    ],
  },
  {
    slug: 'macbook-air-m2-a2681', name: 'MacBook Air 13" M2', identifier: 'A2681', year: 2022, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '90 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/keyboard-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Air M2 screen cost?', a: "Prices are confirmed in store after we inspect your device. Same day when the part is on the shelf — it usually is." },
    ],
  },
  {
    slug: 'macbook-air-m3-a3113', name: 'MacBook Air 13" M3', identifier: 'A3113', year: 2024, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '90 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Air M3 screen replacement?', a: "Midnight-finish lids show fingerprints — we clean and inspect the whole lid while it is on the bench." },
    ],
  },
  {
    slug: 'macbook-air-13-a1466', name: 'MacBook Air 13" (2017)', identifier: 'A1466', year: 2017, device: 'MacBook',
    faults: [
      { label: 'Screen (aftermarket premium)', price: "Quote", turnaround: '2–4 hrs', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'SSD upgrade 512GB', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/ssd-upgrade' },
    ],
    partGrades: 'Aftermarket premium panels; named-brand NVMe drives', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Is a 2017 MacBook Air worth fixing?', a: "We will tell you honestly if your money is better spent on a refurb M1." },
      { q: 'Does this page cover the earlier 13-inch Air?', a: 'A1466 is the 13-inch non-Retina Air from mid-2012 through 2017. It charges on MagSafe 2, the panel is 1440×900, and the SSD is a removable blade. The 11-inch Air from those years is A1465, which we repair on the same bench and quote from the MacBook page.' },
    ],
  },
  {
    slug: 'macbook-air-2020-intel-a2179', name: 'MacBook Air 13" (2020, Intel)', identifier: 'A2179', year: 2020, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: '2–4 hrs', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60–90 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/keyboard-replacement' },
    ],
    partGrades: 'OEM-pull display assemblies', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Intel MacBook Air 2020 screen price?', a: "Prices are confirmed in store after we inspect your device. The Intel Air shares its display with the M1 — parts are never a problem." },
      { q: 'Is A2179 the Retina Air from 2018?', a: 'A2179 is the 2020 Intel Air, with the scissor Magic Keyboard and two Thunderbolt 3 ports. The 2018–2019 Retina Air is A1932, and that one still has the butterfly keyboard. Both charge over USB-C, and on both the storage is soldered.' },
    ],
  },
  {
    slug: 'macbook-pro-13-m1-a2338', name: 'MacBook Pro 13" M1', identifier: 'A2338', year: 2020, device: 'MacBook',
    relatedModel: { slug: 'macbook-pro-13-m2-a2338', lead: 'A2338 is also stamped on the 2022 13-inch Pro. About This Mac shows the chip. The M2 repair page is' },
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: '2–4 hrs', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60–90 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/keyboard-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Pro M1 screen replacement?', a: "Prices are confirmed in store after we inspect your device." },
      { q: 'My 13-inch Pro says A2338. Is it an M1 or an M2?', a: 'Open the Apple menu and choose About This Mac. The 2020 machine is M1. The 2022 machine is M2. They share the A-number, the Touch Bar and the two Thunderbolt ports, and each has its own repair page.' },
    ],
  },
  {
    slug: 'macbook-pro-14-m3-a2918', name: 'MacBook Pro 14" M3', identifier: 'A2918', year: 2023, device: 'MacBook',
    relatedModel: { slug: 'macbook-pro-14-m3-pro-a2992', lead: 'A2918 is the base M3. The 14-inch M3 Pro and M3 Max are A2992. That repair page is' },
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '2 hrs', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Pro 14 M3 screen cost?', a: "Prices are confirmed in store after we inspect your device. It is a serious panel — we fit the genuine part, not a substitute." },
    ],
  },
  {
    slug: 'macbook-pro-16-a2141', name: 'MacBook Pro 16" (2019)', identifier: 'A2141', year: 2019, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard', price: "Quote", turnaround: '1–2 days', serviceSlug: 'macbook/keyboard-replacement' },
      { label: 'SSD upgrade 1TB', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/ssd-upgrade' },
    ],
    partGrades: 'OEM-pull display assemblies; named-brand NVMe', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Pro 16 2019 battery swollen — cost?', a: "Prices are confirmed in store after we inspect your device. Do not keep charging it — a swollen cell is the one fault we treat as urgent." },
    ],
  },
  {
    slug: 'macbook-pro-13-a1708', name: 'MacBook Pro 13" (2017)', identifier: 'A1708', year: 2017, device: 'MacBook',
    faults: [
      { label: 'Screen (aftermarket premium)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '90 mins', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard (scissor)', price: "Quote", turnaround: '1–2 days', serviceSlug: 'macbook/keyboard-replacement' },
      { label: 'SSD upgrade 512GB', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/ssd-upgrade' },
    ],
    partGrades: 'Aftermarket premium panels', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: '2017 MacBook Pro keyboard repair?', a: "Prices are confirmed in store after we inspect your device." },
      { q: 'Is A1708 the Touch Bar model?', a: 'A1708 is the 2016 and 2017 13-inch Pro with a row of function keys and a scissor keyboard. The Touch Bar 13-inch from 2016–2019 is A1706, A1989 or A2159, and that repair is on its own page. The SSD in an A1708 is a removable blade.' },
    ],
  },
  {
    slug: 'macbook-pro-15-a1990', name: 'MacBook Pro 15" (2019)', identifier: 'A1990', year: 2019, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Keyboard', price: "Quote", turnaround: '1–2 days', serviceSlug: 'macbook/keyboard-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'A1990 butterfly keyboard — fixable?', a: 'Yes. Where the mechanism is worn we fit the revised-generation top case. Single keys we clean first, for far less.' },
      { q: 'Which years are A1990?', a: 'A1990 is the 15-inch Touch Bar from 2018 and 2019. The 2016–2017 15-inch is A1707. The 2019 16-inch, which went back to a scissor keyboard, is A2141. Storage on A1990 is soldered.' },
    ],
  },
  {
    slug: 'macbook-pro-14-m1-pro-a2442', name: 'MacBook Pro 14" M1 Pro', identifier: 'A2442', year: 2021, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '2 hrs', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '2–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'MacBook Pro 14 M1 Pro screen price?', a: "Prices are confirmed in store after we inspect your device." },
      { q: 'Is A2442 the M1 Pro or the M1 Max?', a: 'Both. The 2021 14-inch Pro was sold as M1 Pro and M1 Max under A2442. About This Mac names the chip. The Liquid Retina XDR display, the battery and the MagSafe 3 ports are the same repair.' },
    ],
  },
  {
    slug: 'macbook-pro-16-m1-max-a2485', name: 'MacBook Pro 16" M1 Max', identifier: 'A2485', year: 2021, device: 'MacBook',
    faults: [
      { label: 'Screen (OEM-pull assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'macbook/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '2 hrs', serviceSlug: 'macbook/battery-replacement' },
      { label: 'Logic board (component-level)', price: "Quote", turnaround: '3–5 days', serviceSlug: 'macbook/logic-board-repair' },
    ],
    partGrades: 'OEM-pull display assemblies, graded A', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'M1 Max 16-inch screen replacement?', a: "We stock-check before you travel — call or WhatsApp and we will confirm the part." },
      { q: 'Is A2485 only the M1 Max?', a: 'A2485 is the 16-inch MacBook Pro from 2021 with either M1 Pro or M1 Max. About This Mac names the chip. The display, battery and ports are the same repair either way.' },
    ],
  },
  ...MACBOOK_MODELS,
  // ----------------------------------------------------------- iPad
  {
    slug: 'ipad-10', name: 'iPad 10th gen', identifier: 'A2696', year: 2022, device: 'iPad',
    faults: [
      { label: 'Digitiser glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Glass + LCD', price: "Quote", turnaround: 'Same day', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Matched digitisers and LCDs', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPad 10 screen cracked, picture fine — cost?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'ipad-9', name: 'iPad 9th gen', identifier: 'A2602', year: 2021, device: 'iPad',
    faults: [
      { label: 'Digitiser glass', price: "Quote", turnaround: 'Same day', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Glass + LCD', price: "Quote", turnaround: 'Same day', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/battery-replacement' },
    ],
    partGrades: 'Matched digitisers and LCDs', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPad 9 screen replacement price?', a: "Prices are confirmed in store after we inspect your device. Touch ID transfers from your original button." },
    ],
  },
  {
    slug: 'ipad-air-5', name: 'iPad Air 5', identifier: 'A2588', year: 2022, device: 'iPad',
    faults: [
      { label: 'Screen (laminated assembly)', price: "Quote", turnaround: '1–2 days', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Laminated assemblies, original-quality glass', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPad Air 5 screen replacement?', a: "The Air display is laminated — glass and panel are one part — which is why it costs more than a standard iPad digitiser." },
    ],
  },
  {
    slug: 'ipad-air-4', name: 'iPad Air 4', identifier: 'A2316', year: 2020, device: 'iPad',
    faults: [
      { label: 'Screen (laminated assembly)', price: "Quote", turnaround: '1–2 days', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Laminated assemblies', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPad Air 4 cracked screen cost?', a: "Prices are confirmed in store after we inspect your device. We confirm the part is in before you leave the iPad." },
    ],
  },
  {
    slug: 'ipad-pro-11', name: 'iPad Pro 11" (2018–2022)', identifier: 'A1980 / A2228 / A2377 / A2759', year: 2022, device: 'iPad',
    faults: [
      { label: 'Screen (laminated assembly)', price: "Quote", turnaround: '1–2 days', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '1–2 days', serviceSlug: 'iphone/battery-replacement' },
    ],
    partGrades: 'Laminated assemblies, original-quality glass', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPad Pro 11 screen — why the price?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'ipad-mini-6', name: 'iPad mini 6', identifier: 'A2567', year: 2021, device: 'iPad',
    faults: [
      { label: 'Screen (laminated assembly)', price: "Quote", turnaround: '1–2 days', serviceSlug: 'ipad/screen-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: 'Same day', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Laminated assemblies', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'iPad mini 6 screen replacement?', a: "The mini's jelly-scroll trait is normal, not damage — we will show you the difference." },
    ],
  },
  // ---------------------------------------------------------- Galaxy
  {
    slug: 'galaxy-s24', name: 'Galaxy S24', identifier: 'SM-S921B', year: 2024, device: 'Galaxy',
    faults: [
      { label: 'Screen (service pack + frame)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Samsung service-pack assembly with frame', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy S24 screen replacement price?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'galaxy-s23', name: 'Galaxy S23', identifier: 'SM-S911B', year: 2023, device: 'Galaxy',
    faults: [
      { label: 'Screen (service pack + frame)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Samsung service-pack assembly with frame', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy S23 screen cost?', a: "Prices are confirmed in store after we inspect your device. Cheaper bare-panel fixes exist — we will quote one if you ask, with the trade-offs explained." },
    ],
  },
  {
    slug: 'galaxy-s22', name: 'Galaxy S22', identifier: 'SM-S901B', year: 2022, device: 'Galaxy',
    faults: [
      { label: 'Screen (service pack + frame)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Samsung service-pack assembly with frame', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy S22 green line — fix?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'galaxy-s21', name: 'Galaxy S21', identifier: 'SM-G991B', year: 2021, device: 'Galaxy',
    faults: [
      { label: 'Screen (service pack + frame)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Samsung service-pack assembly with frame', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy S21 screen replacement?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'galaxy-a55', name: 'Galaxy A55', identifier: 'SM-A556B', year: 2024, device: 'Galaxy',
    faults: [
      { label: 'Screen (matched assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Matched-spec assembly', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy A55 screen price?', a: "Prices are confirmed in store after we inspect your device. The A-series part keeps the cost sensible." },
    ],
  },
  {
    slug: 'galaxy-a54', name: 'Galaxy A54', identifier: 'SM-A546B', year: 2023, device: 'Galaxy',
    faults: [
      { label: 'Screen (matched assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Matched-spec assembly', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy A54 screen replacement near Hounslow?', a: "Prices are confirmed in store after we inspect your device." },
    ],
  },
  {
    slug: 'galaxy-a14', name: 'Galaxy A14', identifier: 'SM-A145F', year: 2023, device: 'Galaxy',
    faults: [
      { label: 'Screen (matched assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Matched-spec assembly', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Galaxy A14 screen cost?', a: "Prices are confirmed in store after we inspect your device. On a phone at this price we will always tell you honestly whether the repair beats replacing it." },
    ],
  },
  {
    slug: 'galaxy-a13', name: 'Galaxy A13', identifier: 'SM-A137F', year: 2022, device: 'Galaxy',
    faults: [
      { label: 'Screen (matched assembly)', price: "Quote", turnaround: 'Same day', serviceSlug: 'samsung/screen-replacement' },
      { label: 'Battery', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/battery-replacement' },
      { label: 'Charging port', price: "Quote", turnaround: '60 mins', serviceSlug: 'iphone/charging-port-repair' },
    ],
    partGrades: 'Matched-spec assembly', warranty: W1, tradeIn: "We assess the condition and confirm an offer in the shop",
    faqs: [
      { q: 'Is a Galaxy A13 worth a new screen?', a: "We check the rest of the phone over and tell you straight." },
    ],
  },
];

export function getModel(slug: string): Model | undefined {
  return MODELS.find((m) => m.slug === slug);
}

export const MODEL_COUNT = MODELS.length;
