// ------------------------------------------------------------------
// Repair services. Structured data, not page copy — the "CMS" layer.
// Repair prices are provided in store after inspection.
// ------------------------------------------------------------------

import { MACBOOK_COVERAGE, type MacBookCoverage } from './macbook-coverage';
import { CONSOLE_FAULTS } from './console-faults';
import { EXTRA_HUBS, EXTRA_SERVICES } from './extra-repairs';
import { GAMING_PC_SERVICE, LAPTOP_BRAND_SERVICES } from './laptop-brands';
import { LAPTOP_HUB, LAPTOP_SERVICES } from './laptop-repairs';
import type { PhotoCredit } from './photo-credits';
import { SITE, warrantyHyphen } from './site';

export interface PriceRow {
  model: string;
  modelSlug?: string;
  part: string;
  price: string;
  turnaround: string;
}

export interface Faq {
  q: string;
  a: string;
}

export type RepairDevice =
  | 'macbook'
  | 'iphone'
  | 'ipad'
  | 'samsung'
  | 'laptop'
  | 'playstation'
  | 'xbox'
  | 'imac'
  | 'pc';

export interface ServiceSection {
  heading: string;
  /** Fragment id on the device-hub heading. */
  id?: string;
  paragraphs: string[];
  /** One text link after the paragraphs, in the same paragraph style. */
  link?: { before: string; href: string; label: string; after?: string };
}

export interface RepairLink {
  href: string;
  label: string;
  note?: string;
}

export interface Service {
  slug: string;
  device: RepairDevice;
  deviceLabel: string;
  name: string;
  title: string;
  metaDescription: string;
  /** When set, used as the page H1 instead of "{device} {name}". */
  h1?: string;
  fromPrice: string;
  turnaround: string;
  /** No published price. The page must not invent one. */
  quoteOnly?: boolean;
  /** Numeric GBP amount for JSON-LD Offer.price, without a currency symbol. */
  offerPrice?: string;
  /** Names the JSON-LD Offer when the published figure is narrower than the page. */
  offerName?: string;
  /** Replaces the default "From £x" line on the JSON-LD PriceSpecification. */
  offerDescription?: string;
  /** Mail-in as well as walk-in. JSON-LD then covers the UK and a postal channel. */
  mailIn?: boolean;
  /** Names the postal ServiceChannel in JSON-LD. Defaults to the PS5 HDMI wording. */
  mailInChannel?: { name: string; serviceType: string };
  faultLooksLike: string[];
  whatWeDo: string[];
  parts: string;
  warranty: string;
  /** Shown as MG-{docketId}. Use a whole word. The slug slice is only a fallback. */
  docketId?: string;
  photoShot?: string;
  photoImage?: string;
  photoImageAlt?: string;
  photoImageSrcSet?: string;
  photoCredit?: PhotoCredit;
  /** Licence links cannot sit inside a linked listing card, so some photos stay on the service page. */
  photoInListing?: boolean;
  priceTable: PriceRow[];
  faqs: Faq[];
  sections?: ServiceSection[];
  related?: RepairLink[];
}

export interface DeviceHub {
  slug: string;
  label: string;
  blurb: string;
  /** Omitted or true: the device appears in the booking flow. */
  bookable?: boolean;
  /** Homepage device card destination. Defaults to the booking form. */
  selectorTo?: string;
  modelPlaceholder?: string;
  title?: string;
  metaDescription?: string;
  h1?: string;
  intro?: string[];
  sections?: ServiceSection[];
  faqs?: Faq[];
  links?: RepairLink[];
  /** Grouped model index. The MacBook hub uses it for the A-number table. */
  coverage?: MacBookCoverage;
}

export const SERVICES: Service[] = [
  // ---------------------------------------------------------- MacBook
  {
    slug: 'macbook/screen-replacement',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'Screen replacement',
    title: 'MacBook screen replacement in Whitton',
    metaDescription:
      "Cracked MacBook screen replaced on Whitton High Street, TW2. OEM-pull and premium aftermarket assemblies, most models back the same day.",
    fromPrice: "Quote",
    turnaround: '2–4 hrs, same day',
    faultLooksLike: [
      'Cracked glass or a shattered corner, with or without image',
      'Vertical or horizontal lines, flickering, or ink-like black blotches',
      'Backlight on but no picture — the classic "black screen" after a drop',
      'Pressure marks from something trapped between keyboard and lid',
    ],
    whatWeDo: [
      'We confirm the fault is the display assembly and not the display cable or GPU before quoting — a loose eDP cable costs nothing like a screen.',
      'The bottom case comes off on the bench, the battery is disconnected first, and the display assembly is swapped as a complete unit. On M-series machines that means the lid comes off whole; on 2016–2019 models we can replace the panel alone where it saves you money.',
      'True Tone is preserved where the model supports it — we transfer the display data so colour calibration stays intact.',
      'Every screen is run through a full-brightness colour and uniformity check, plus a lid-angle flex test, before it goes back in the queue for collection.',
    ],
    parts:
      'We fit two grades, stated on your quote. OEM-pull: a genuine Apple display assembly removed from a low-cycle donor machine, graded A. Aftermarket premium: a matched-spec panel with the same resolution and brightness, at a lower price. We will tell you which is on your machine — the docket records it.',
    warranty: '3 months on the part and the fitting, covering defects. New physical damage is not covered.',
    photoShot: 'Before / after — cracked MacBook lid next to the same machine with a fresh display, same angle',
    photoImage: '/images/macbook-screen-replacement.webp',
    priceTable: [
      { model: 'MacBook Air 13" M1 (A2337)', modelSlug: 'macbook-air-m1-a2337', part: 'OEM-pull assembly', price: "Quote", turnaround: '2–4 hrs' },
      { model: 'MacBook Air 13" M2 (A2681)', modelSlug: 'macbook-air-m2-a2681', part: 'OEM-pull assembly', price: "Quote", turnaround: 'Same day' },
      { model: 'MacBook Pro 13" M1 (A2338)', modelSlug: 'macbook-pro-13-m1-a2338', part: 'OEM-pull assembly', price: "Quote", turnaround: '2–4 hrs' },
      { model: 'MacBook Pro 14" M3 (A2918)', modelSlug: 'macbook-pro-14-m3-a2918', part: 'OEM-pull assembly', price: "Quote", turnaround: 'Same day' },
      { model: 'MacBook Air 13" (A1466, 2017)', modelSlug: 'macbook-air-13-a1466', part: 'Aftermarket premium', price: "Quote", turnaround: '2–4 hrs' },
      { model: 'MacBook Air 15" M2 (A2941)', modelSlug: 'macbook-air-15-m2-a2941', part: 'Liquid Retina assembly', price: "Quote", turnaround: '2–4 hrs' },
      { model: 'MacBook Pro 14" M4 (A3112)', modelSlug: 'macbook-pro-14-m4-a3112', part: 'Liquid Retina XDR assembly', price: "Quote", turnaround: '2–4 hrs' },
      { model: 'MacBook Air 13" Retina (A1932)', modelSlug: 'macbook-air-13-retina-a1932', part: 'OEM-pull assembly', price: "Quote", turnaround: '2–4 hrs' },
      { model: 'MacBook Pro 13" Touch Bar (A1706)', modelSlug: 'macbook-pro-13-touch-bar-a1706', part: 'OEM-pull assembly', price: "Quote", turnaround: '2–4 hrs' },
    ],
    faqs: [
      { q: 'How much is a MacBook Air M1 screen replacement?', a: "Prices are confirmed in store after we inspect your device." },
      { q: 'Will I lose my data?', a: 'No. A screen replacement never touches the storage. Your Mac goes back exactly as it came in, down to the open tabs.' },
      { q: 'Do you keep True Tone working?', a: 'Yes, on models that support it. We transfer the display calibration data from your old assembly to the new one.' },
      { q: 'Is it cheaper through Apple?', a: "Contact us to compare the repair options for your exact model before you decide. We explain the part options and confirm a quote before work starts." },
      { q: 'Can you fix it the same day?', a: 'If you are in before 12:00 and the assembly is on the shelf — it is for the common models — you collect the same afternoon. Rarer lids take one working day to source.' },
      { q: 'My screen flickers but has no crack. Is it the screen?', a: 'Sometimes it is the display cable, which is a cheaper fix. Diagnosis is free either way, and we quote before any work starts.' },
    ],
  },
  {
    slug: 'macbook/battery-replacement',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'Battery replacement',
    title: 'MacBook battery replacement in Whitton',
    metaDescription:
      "MacBook battery replacement on Whitton High Street. Cycle counts checked in front of you, genuine-spec cells, most models done in an hour. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: '60–90 mins',
    faultLooksLike: [
      '"Service Battery" or "Replace Soon" in the battery menu',
      'Dying at 30–40% or shutting down under any real load',
      'Trackpad getting stiff or the bottom case bulging — a swollen cell',
      'Cycle count over 800 with a fraction of the original runtime',
    ],
    whatWeDo: [
      'We read the cycle count and full-charge capacity with you at the counter before quoting, so you can see the same numbers we do.',
      'On M-series MacBooks the battery is bonded to the top case; we release it with solvent, not prying, so the chassis and trackpad are untouched.',
      'A swollen battery is treated as a safety job: it goes in the fire bag the moment the case opens, and we do not charge it or ship it back.',
      'After fitting we run one full charge cycle and check the reported capacity matches spec before you collect.',
    ],
    parts:
      'Genuine-spec cells with the correct controller board, so macOS reports health accurately and Optimised Battery Charging still works. We do not fit unbranded cells — they misreport and age badly.',
    warranty: '3 months, including capacity falling below 80% of rated within the warranty period.',
    photoShot: 'Open MacBook bottom case — old swollen battery lifted free beside the new cell before fitting',
    photoImage: '/images/macbook-battery-replacement.webp',
    priceTable: [
      { model: 'MacBook Air 13" M1 (A2337)', modelSlug: 'macbook-air-m1-a2337', part: 'Genuine-spec cell', price: "Quote", turnaround: '60–90 mins' },
      { model: 'MacBook Pro 13" M1 (A2338)', modelSlug: 'macbook-pro-13-m1-a2338', part: 'Genuine-spec cell', price: "Quote", turnaround: '60–90 mins' },
      { model: 'MacBook Pro 16" (A2141, 2019)', modelSlug: 'macbook-pro-16-a2141', part: 'Genuine-spec cell', price: "Quote", turnaround: 'Same day' },
      { model: 'MacBook Air 13" (A1466, 2017)', modelSlug: 'macbook-air-13-a1466', part: 'Genuine-spec cell', price: "Quote", turnaround: '60 mins' },
      { model: 'MacBook Air 15" M4 (A3241)', modelSlug: 'macbook-air-15-m4-a3241', part: 'Genuine-spec cell', price: "Quote", turnaround: '60–90 mins' },
      { model: 'MacBook Pro 16" M3 (A2991)', modelSlug: 'macbook-pro-16-m3-pro-a2991', part: 'Genuine-spec cell', price: "Quote", turnaround: '2 hrs' },
      { model: 'MacBook Pro 15" Retina (A1398)', modelSlug: 'macbook-pro-15-retina-a1398', part: 'Genuine-spec cell', price: "Quote", turnaround: '60–90 mins' },
    ],
    faqs: [
      { q: 'How do I know it is the battery and not the charger?', a: 'Bring both in. We test the charger, the port and the battery at the counter — free — and you only pay for what is actually faulty.' },
      { q: 'What cycle count means it is time?', a: 'Apple rates most MacBooks for 1,000 cycles. Below 80% maximum capacity, or any swelling, is when we recommend replacement — we will show you the reading.' },
      { q: 'Will macOS warn about a non-genuine part?', a: 'No. The cells we fit carry the correct controller, so System Settings reports normal battery health with no warnings.' },
      { q: 'My trackpad has gone stiff. Battery?', a: 'Very likely a swollen cell pressing up from below. Stop charging it and bring it in — a swollen battery is the one fault we treat as urgent.' },
      { q: 'How long does it take?', a: 'An hour to ninety minutes for Airs and 13-inch Pros. You can wait with a coffee or leave it with us.' },
      { q: 'Do you take the old battery away?', a: 'Yes. All cells go to registered WEEE disposal. You never have to dispose of a lithium battery yourself.' },
    ],
  },
  {
    slug: 'macbook/keyboard-replacement',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'Keyboard replacement',
    title: 'MacBook keyboard replacement in Whitton',
    metaDescription:
      "Sticky, dead or repeating MacBook keys? Keyboard and top-case replacement, Whitton High Street. Butterfly and scissor mechanisms both repaired. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: 'Same day – 2 days',
    faultLooksLike: [
      'Keys repeating, missing letters, or needing a hard press',
      'A whole row dead after a spill',
      'Butterfly keys (2016–2019) stuck down with dust under the cap',
      'Backlight uneven or a zone of keys gone dark',
    ],
    whatWeDo: [
      'First we establish whether it is the keyboard, the flex cable, or liquid on the logic board connector — each is a different price.',
      'Single stuck butterfly keys can often be cleaned and re-capped for a fraction of a keyboard price. We will always try that first.',
      'Where the keyboard itself is done, on most unibody MacBooks it is a top-case-level job: the keyboard is riveted in, so we replace keyboard and palm-rest assembly together.',
      'Spill jobs get the board inspected under the microscope before we quote — a new keyboard on a corroded connector fails in weeks.',
    ],
    parts:
      'Matched-generation top cases or keyboards. We do not mix butterfly and scissor parts across generations; your machine goes back with the mechanism it was designed for, or better where Apple revised the part.',
    warranty: '3 months on part and fitting.',
    photoShot: 'Top case swap — worn keyboard beside the replacement top case, keys macro',
    photoImage: '/images/macbook-keyboard-replacement.webp',
    priceTable: [
      { model: 'MacBook Air 13" M1 (A2337)', modelSlug: 'macbook-air-m1-a2337', part: 'Top case with keyboard', price: "Quote", turnaround: 'Same day' },
      { model: 'MacBook Pro 13" (A1708, 2017)', modelSlug: 'macbook-pro-13-a1708', part: 'Keyboard, scissor', price: "Quote", turnaround: '1–2 days' },
      { model: 'MacBook Pro 15" (A1990, 2019)', modelSlug: 'macbook-pro-15-a1990', part: 'Top case with keyboard', price: "Quote", turnaround: '1–2 days' },
      { model: 'MacBook Air 13" Retina (A1932)', modelSlug: 'macbook-air-13-retina-a1932', part: 'Butterfly top case', price: "Quote", turnaround: '1–2 days' },
      { model: 'MacBook Pro 13" (2020, A2289)', modelSlug: 'macbook-pro-13-2020-intel-a2289', part: 'Scissor top case', price: "Quote", turnaround: '1–2 days' },
    ],
    faqs: [
      { q: 'Can you fix one stuck key, or is it the whole keyboard?', a: "Often one key. We only quote a full keyboard when the mechanism or cable is actually dead." },
      { q: 'I spilled coffee on it yesterday. What now?', a: 'Switch it off, do not charge it, and bring it in as soon as you can. Corrosion starts within hours. The keyboard may be the least of it — we check the board first.' },
      { q: 'Is the butterfly keyboard a known problem?', a: 'Yes, 2016–2019 models. Apple ran a service programme that has now ended. We still repair them, and where possible we fit the revised-generation part.' },
      { q: 'How long will I be without the laptop?', a: 'Top-case jobs are same day when the part is on the shelf, one to two working days otherwise. We tell you which before you leave it.' },
      { q: 'Will my data be safe?', a: 'Keyboard work never touches storage. The machine stays in the shop, powered off, until you collect.' },
    ],
  },
  {
    slug: 'macbook/logic-board-repair',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'Logic board repair',
    title: 'MacBook logic board repair — Whitton or by post',
    metaDescription:
      "MacBook logic board repair at component level: no power, liquid damage, no backlight, USB-C faults. 20 years on MacBooks. Whitton, or post it UK-wide.",
    fromPrice: "Quote",
    turnaround: '2–5 days',
    mailIn: true,
    mailInChannel: { name: 'Mail-in MacBook logic board repair', serviceType: 'MacBook logic board repair by post' },
    faultLooksLike: [
      'Completely dead — no chime, no fan, no sign of life on any charger',
      'Chargers negotiate but the machine will not power on',
      'Not charging over USB-C, or one or more USB-C ports dead or intermittent',
      'Screen black with an external display working — a backlight circuit fault',
      'A spill, then no power, random shutdowns or a fan stuck at full speed',
    ],
    whatWeDo: [
      'This is bench work, not part swapping. The board comes out, goes under the microscope, and we trace the fault with a schematic and boardview — the same maps Apple-authorised centres use.',
      'Common fixes: backlight driver and fuse, CD3215 USB-C controllers, corroded power-rail components, dead NAND power lines. We replace the failed component, not the board.',
      'Every repair is ultrasonic-cleaned first if there is any corrosion history — you cannot solder reliably onto a contaminated board.',
      'Where a board is genuinely beyond economic repair we say so, quote a replacement board if one makes sense, and offer data recovery as a separate route.',
    ],
    sections: [
      {
        heading: 'Every MacBook model, Intel and Apple silicon',
        paragraphs: [
          'We repair MacBook Air, MacBook Pro and 12-inch MacBook logic boards from the 2012 models through the 2026 M5 Air and MacBook Pro. The A-number is engraved on the underside. The full list, grouped by Air, Pro and Intel, is on the MacBook repair page.',
          'We have been repairing MacBooks for 20 years. The shop itself has been at 23 High Street since January 2013. Windows laptop motherboards are repaired on the same bench when the fault is on the board.',
        ],
      },
      {
        heading: 'The bench',
        paragraphs: [
          'The board comes out and goes under the microscope. Faults are traced with a schematic and boardview. Where there is any corrosion, the board is ultrasonic-cleaned before soldering. We replace the failed component, not the whole board.',
        ],
      },
      {
        heading: 'Post your MacBook from anywhere in the UK',
        paragraphs: [
          'Board repair does not need you to live near Whitton. Call 020 8847 4747 or WhatsApp 07918 440326 first so we know it is coming, with the model (the A-number on the base) and a short note of the fault.',
          'Pack the MacBook in a padded box so it cannot move, include your name and phone number, and post it to 23 High Street, Whitton, Twickenham TW2 7LB. We diagnose it free and send you a written quote before any work starts. If you decide not to go ahead, we send it back. Return postage is confirmed with your quote.',
        ],
      },
    ],
    parts:
      'Discrete components — controllers, MOSFETs, capacitors, connectors — sourced to the original specification. Nothing is "reworked" unless it is the correct fix.',
    warranty: '3 months on the repaired circuit. No fix, no fee: if we cannot repair it, the diagnosis costs you nothing.',
    photoShot: 'Macro — logic board under the microscope, probing a suspect component',
    photoImage: '/images/macbook-logic-board-repair.webp',
    priceTable: [
      { model: 'Backlight circuit repair', part: 'Component-level', price: "Quote", turnaround: '2–3 days' },
      { model: 'USB-C / charging fault', part: 'Component-level', price: "Quote", turnaround: '2–3 days' },
      { model: 'Dead board, no power', part: 'Component-level', price: "Quote", turnaround: '3–5 days' },
      { model: 'Liquid-damaged board', part: 'Component-level', price: "Quote", turnaround: '3–5 days' },
    ],
    faqs: [
      { q: "Can you repair the board instead of replacing it?", a: 'Usually, yes. Apple replaces boards; we repair them. Most "dead board" faults are a handful of components. The diagnosis is free, so the worst case is you know for certain.' },
      { q: 'What is component-level repair?', a: 'Identifying the exact failed chip or component on the board and replacing just that part under a microscope, rather than swapping the whole logic board.' },
      { q: 'Will my data survive?', a: 'On modern MacBooks the storage is on the board, so repairing your board is usually the only route to your data. That is exactly why we repair rather than replace.' },
      { q: 'How long does board repair take?', a: 'Two to five working days depending on the fault. We give you a firm quote after the bench diagnosis, usually within 24 hours of drop-off.' },
      { q: 'Is it worth repairing an older machine?', a: 'We will tell you honestly. If the repair approaches the value of a good refurbished replacement, we say so — and can quote you one from the shop shelf.' },
      { q: 'Can I post my MacBook for logic board repair?', a: 'Yes, from anywhere in the UK. Call 020 8847 4747 or WhatsApp 07918 440326 first, then post it to 23 High Street, Whitton, Twickenham TW2 7LB with your name, phone number and a note of the fault. Diagnosis is free and you approve a written quote before any work. Return postage is confirmed with that quote.' },
      { q: 'Which MacBook models do you repair at board level?', a: 'MacBook Air, MacBook Pro and the 12-inch MacBook, from 2012 through the 2026 M5 models. Tell us the A-number on the base and we will confirm.' },
      { q: 'My MacBook will not charge over USB-C. Is that the board?', a: 'Often, yes. Try a known-good charger and cable first. If it still will not charge, the usual causes are the USB-C controller, a fuse or a power-rail component on the logic board. Those are component-level repairs, not a new board.' },
      { q: 'How long have you been repairing MacBooks?', a: '20 years. Board-level work is done on our own bench at 23 High Street, Whitton, not sent away.' },
    ],
    related: [
      { href: '/repairs/macbook/liquid-damage/', label: 'MacBook liquid damage repair' },
      { href: '/repairs/macbook/data-recovery/', label: 'MacBook data recovery' },
      { href: '/repairs/models/macbook-pro-13-m1-a2338/', label: 'MacBook Pro 13" M1 (A2338)' },
      { href: '/repairs/models/macbook-air-m1-a2337/', label: 'MacBook Air 13" M1 (A2337)' },
      { href: '/repairs/macbook/#a-numbers', label: 'MacBook models by A-number' },
      { href: '/repairs/laptop/', label: 'Windows laptop repair' },
    ],
  },
  {
    slug: 'macbook/liquid-damage',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'Liquid damage',
    title: 'MacBook liquid damage repair in Whitton',
    metaDescription:
      "Spilled on your MacBook? Switch it off and bring it to Whitton High Street. Ultrasonic cleaning and microscope board repair, with a quote before work begins.",
    fromPrice: "Quote",
    turnaround: '2–5 days',
    faultLooksLike: [
      'Spill just happened — machine on or off, wet or apparently dry',
      'Keys, ports or trackpad dead days after a spill that "seemed fine"',
      'Random shutdowns or a fan at full speed after liquid exposure',
      'Corrosion found by another shop, quoted a full board replacement',
    ],
    whatWeDo: [
      'Time matters more than anything. Do not charge it, do not test it "to see" — every power-on pushes corrosion further. Bring it in as it is.',
      'The board comes straight out and into an ultrasonic bath with electronics-safe solution, then under the microscope for a component-by-component inspection.',
      'You get an honest assessment: what the liquid reached, what it will cost, and whether it is worth it. If the data matters more than the machine, we say so and quote recovery separately.',
      'Keyboard, battery and trackpad are inspected as well as the board — liquid rarely stops at one component.',
    ],
    parts:
      "Whatever the liquid actually damaged — from a fuse to a keyboard or a display cable. We replace only what fails inspection, and show you the corrosion photos.",
    warranty: '3 months on the repaired circuits. Because liquid damage can have delayed effects, the warranty covers the specific circuits we repaired.',
    photoShot: 'Macro — corrosion being cleaned from a logic board with isopropyl and a brush',
    photoImage: '/images/macbook-liquid-damage.webp',
    priceTable: [
      { model: 'Assessment + ultrasonic clean', part: 'Bench service', price: "Quote", turnaround: '24–48 hrs' },
      { model: 'Board-level repair after spill', part: 'Component-level', price: "Quote", turnaround: '3–5 days' },
      { model: 'Keyboard/top case after spill', part: 'Matched part', price: "Quote", turnaround: '1–2 days' },
    ],
    faqs: [
      { q: 'I just spilled something. What do I do right now?', a: 'Power off, unplug, do not charge it, do not put it in rice. Bring it in as soon as possible — same day if you can. Speed is the single biggest factor in the outcome.' },
      { q: 'It still works. Do I need to worry?', a: 'Yes, quietly. Liquid under chips keeps corroding for days. Machines that "seemed fine" are our most common liquid jobs a week later. A clean now is far cheaper than a dead board later.' },
      { q: 'Will rice help?', a: 'No. Rice does nothing for the liquid already under the chips, and the wait costs you the window where cleaning alone would have fixed it.' },
      { q: 'What are the chances?', a: 'Brought in quickly and cleaned properly, most liquid-damaged MacBooks survive. Brought in after a week of testing it "to see", far fewer. The free assessment gives you a straight answer.' },
      { q: 'Is my data safe?', a: 'Storage on modern MacBooks is on the logic board, so the data question and the board question are the same question. We treat both together.' },
    ],
  },
  {
    slug: 'macbook/data-recovery',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'Data recovery',
    title: 'MacBook data recovery in Whitton',
    metaDescription:
      "Data recovery from dead and liquid-damaged MacBooks on Whitton High Street. Board-level work, your files back on a drive. No data, no fee.",
    fromPrice: "Quote",
    turnaround: '2–7 days',
    faultLooksLike: [
      'MacBook dead or damaged and the only copy of something lives on it',
      'Machine quoted as "uneconomical to repair" but the data matters',
      'Failed upgrade, botched update, or a drive that no longer mounts',
    ],
    whatWeDo: [
      'On Apple-silicon and T2 MacBooks the storage is soldered to the board and encrypted to it — the only route to the data is making your board work well enough to boot. That is board-level repair with a different goal.',
      'We get the machine to a state where it mounts, then image the drive to fresh media. Your original board is never risked further once the data is off.',
      'Everything is handled in the shop under our written data-handling policy: devices are locked away overnight, drives are wiped after handover, and nothing leaves the premises.',
      'If recovery is impossible we tell you at assessment — no data, no fee.',
    ],
    parts: 'No parts in the usual sense. The "part" is a bench, a microscope, and a known-good donor board where a transplant is the only route.',
    warranty: 'The recovered data is verified with you at collection. No data recovered, no fee.',
    photoShot: 'Failed drive connected to the recovery dock, progress bar mid-read',
    photoImage: '/images/macbook-data-recovery.webp',
    priceTable: [
      { model: 'Logical recovery (drive mounts)', part: 'Bench service', price: "Quote", turnaround: '2–3 days' },
      { model: 'Board-level recovery (dead machine)', part: 'Component-level', price: "Quote", turnaround: '3–7 days' },
      { model: 'Liquid-damaged machine', part: 'Component-level', price: "Quote", turnaround: '3–7 days' },
    ],
    faqs: [
      { q: 'Can you get data off a completely dead MacBook?', a: 'Usually, yes. Because the storage is encrypted to the logic board, we repair the board far enough to boot and image it. Success rates are high when the machine has not been through a failed repair attempt first.' },
      { q: 'Who sees my files?', a: 'The technician doing the recovery, and no one else. We operate a written data-handling policy, devices are locked away out of hours, and our working copies are securely wiped at handover.' },
      { q: 'How do I get the data back?', a: 'On an encrypted external drive we supply, or your own drive if you prefer. We verify the important folders open before you leave.' },
      { q: 'What does "no data, no fee" mean exactly?', a: 'If we cannot recover the data you asked for, you pay nothing — including the assessment.' },
      { q: 'Should I keep trying to switch it on?', a: 'No. Every failed boot can make things worse. Bring it in as it is.' },
    ],
  },
  {
    slug: 'macbook/ssd-upgrade',
    device: 'macbook',
    deviceLabel: 'MacBook',
    name: 'SSD & RAM upgrades',
    title: 'MacBook SSD and RAM upgrades in Whitton',
    metaDescription:
      "Speed up an older MacBook: SSD upgrades, RAM upgrades on serviceable models, macOS migration included. Whitton High Street. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: 'Same day',
    faultLooksLike: [
      'Beachballing on every click, minutes to boot',
      'Full storage warnings on a machine that is otherwise fine',
      'An older Intel MacBook that feels done but is not',
    ],
    whatWeDo: [
      'On models with a removable drive — the 2012 unibody Pro, the 2012–2017 non-Retina Air, the 2012–2015 Retina Pro, the 2016–2017 13-inch without Touch Bar, the 2016–2017 15-inch, and the 2019 16-inch — an SSD changes the machine. RAM slots are the 2012 unibody only.',
      'We clone your existing drive sector-for-sector, so the machine comes back exactly as it was, only faster. Nothing to reinstall, nothing to set up.',
      'Honest line: Apple silicon MacBooks, from the M1 through the M5 models, have soldered storage and memory. They cannot be upgraded, by us or anyone. If that is your machine we will tell you straight and, if it helps, quote a refurb with more headroom.',
    ],
    parts: 'NVMe drives from named manufacturers with proper adapters where the Apple connector requires one. No white-label drives.',
    warranty: '3 months on drive and fitting. The drive manufacturer warranty passes to you.',
    photoShot: 'New SSD module being seated into the logic board slot, macro',
    photoImage: '/images/macbook-ssd-upgrade.webp',
    priceTable: [
      { model: '512GB SSD, cloned + fitted', part: 'Named-brand NVMe', price: "Quote", turnaround: 'Same day' },
      { model: '1TB SSD, cloned + fitted', part: 'Named-brand NVMe', price: "Quote", turnaround: 'Same day' },
      { model: 'RAM 8GB → 16GB (serviceable models)', part: 'Matched SODIMM', price: "Quote", turnaround: 'Same day' },
    ],
    faqs: [
      { q: 'Can my M1, M2, M3, M4 or M5 MacBook get more storage?', a: 'Storage and memory are soldered on Apple silicon, from the M1 through the M5. We can move you to a refurb with more storage and take yours in part-exchange.' },
      { q: 'Which MacBooks can be upgraded?', a: 'A removable SSD is the 2012 unibody Pro, the 2012–2017 non-Retina Air, the 2012–2015 Retina Pro, the 2016–2017 13-inch without Touch Bar, the 2016–2017 15-inch Touch Bar, and the 2019 16-inch. RAM slots are the 2012 unibody. The 12-inch MacBook, the 2016–2019 Touch Bar 13-inch, the 2018–2020 Air, the 2018–2019 15-inch and the 2020 13-inch Pro have soldered storage. Bring the A-number and we will tell you at the counter.' },
      { q: 'Will I lose anything in the swap?', a: 'No. We clone the old drive completely and verify the clone boots before the old drive comes out.' },
      { q: 'Is it worth it on a 2015 machine?', a: "If the screen hinges and battery are also tired, we will tell you honestly and show you a refurb instead." },
    ],
  },
  // ----------------------------------------------------------- iPhone
  {
    slug: 'iphone/screen-replacement',
    device: 'iphone',
    deviceLabel: 'iPhone',
    name: 'Screen replacement',
    title: 'iPhone screen replacement in Whitton',
    metaDescription:
      "iPhone screen replacement while you wait on Whitton High Street. iPhone 11 to 16, OLED-quality panels, Face ID preserved, 30–60 minutes. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: '30–60 mins',
    faultLooksLike: [
      'Cracked glass, touch still working — or not',
      'Green lines, flicker, or a black screen that still rings',
      'Touch registering by itself ("ghost touch")',
      'Face ID working but the display shattered around it',
    ],
    whatWeDo: [
      'Most iPhone screens are a 30-to-60-minute job, done on the bench while you wait if you book ahead.',
      'Face ID components stay with your phone — we transfer your original earpiece assembly and sensors, so Face ID keeps working. Shops that skip this kill it.',
      'On iPhone 13 and later we pair the new display to your logic board so True Tone and auto-brightness behave as they should.',
      'Seals are replaced with fresh adhesive and the phone is dust-checked under the lamp before it is closed up.',
    ],
    parts:
      'Two grades, your choice, stated on the docket: soft-OLED aftermarket premium (closest to the original in colour and brightness) or a quality LCD where budget matters more. We say which is which and price both.',
    warranty: '3 months on the display and fitting. New drops are not covered — we can fit a case and glass while you wait.',
    photoImage: '/images/phone-screen-repair.webp',
    priceTable: [
      { model: 'iPhone 16 / 16 Pro', modelSlug: 'iphone-16', part: 'Soft OLED', price: "Quote", turnaround: '45–60 mins' },
      { model: 'iPhone 15 / 15 Pro', modelSlug: 'iphone-15', part: 'Soft OLED', price: "Quote", turnaround: '45–60 mins' },
      { model: 'iPhone 14', modelSlug: 'iphone-14', part: 'Soft OLED', price: "Quote", turnaround: '30–45 mins' },
      { model: 'iPhone 13', modelSlug: 'iphone-13', part: 'Soft OLED', price: "Quote", turnaround: '30–45 mins' },
      { model: 'iPhone 12', modelSlug: 'iphone-12', part: 'Soft OLED', price: "Quote", turnaround: '30–45 mins' },
      { model: 'iPhone 11', modelSlug: 'iphone-11', part: 'LCD premium', price: "Quote", turnaround: '30 mins' },
      { model: 'iPhone XR', modelSlug: 'iphone-xr', part: 'LCD premium', price: "Quote", turnaround: '30 mins' },
    ],
    faqs: [
      { q: 'How much is an iPhone 13 screen replacement?', a: "Prices are confirmed in store after we inspect your device." },
      { q: 'Will Face ID still work?', a: 'Yes. Your original Face ID components are transferred to the new screen. That pairing is why we do not rush the job.' },
      { q: 'Will I get a "non-genuine part" warning?', a: 'On iPhone 11 and later, iOS shows a parts notification for any non-Apple display — including ones fitted by excellent independent shops. It does not affect function and disappears from the lock screen after a few days. We tell you this before you book, not after.' },
      { q: 'Genuine Apple screen or aftermarket?', a: 'We explain both. Apple-sourced displays cost substantially more; our soft-OLED panels match the original closely at a much lower price. You choose, and the docket records what was fitted.' },
      { q: 'Do I need to book?', a: 'Walk-ins are welcome, but a booking means the panel is reserved and the job starts when you arrive — genuinely 30 to 60 minutes.' },
      { q: 'Is my data safe?', a: 'The repair never touches storage. Still, any phone can be lost or dropped, so a current backup is always good practice.' },
    ],
  },
  {
    slug: 'iphone/battery-replacement',
    device: 'iphone',
    deviceLabel: 'iPhone',
    name: 'Battery replacement',
    title: 'iPhone battery replacement in Whitton',
    metaDescription:
      "iPhone battery replacement while you wait, 20–40 minutes, Whitton High Street. Health read in front of you before we quote. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: '20–40 mins',
    faultLooksLike: [
      'Battery health under 85% in Settings → Battery',
      'Dying by mid-afternoon on a charge that used to last the day',
      'Shutting down in the cold or at 20–30%',
      'Screen lifting at the edge — a swollen battery; stop charging it',
    ],
    whatWeDo: [
      'We read your battery health and cycle count at the counter and show you before quoting. If the battery is fine and something else is draining it, we say so.',
      'The swap takes 20 to 40 minutes. Adhesive and seals are renewed, not reused.',
      'After fitting, the phone is charge-tested and the new health reading confirmed in front of you.',
    ],
    parts: 'High-capacity cells to original specification with the correct protection board. No stretched "extended capacity" cells — they swell.',
    warranty: '3 months, including health dropping below 90% in that period.',
    photoShot: 'Old swollen iPhone battery lifted free beside the new cell, adhesive tabs visible',
    photoImage: '/images/iphone-battery-replacement.webp',
    priceTable: [
      { model: 'iPhone 15 / 16 series', modelSlug: 'iphone-15', part: 'Spec cell', price: "Quote", turnaround: '30–40 mins' },
      { model: 'iPhone 13 / 14 series', modelSlug: 'iphone-13', part: 'Spec cell', price: "Quote", turnaround: '30 mins' },
      { model: 'iPhone 11 / 12 series', modelSlug: 'iphone-11', part: 'Spec cell', price: "Quote", turnaround: '20–30 mins' },
      { model: 'iPhone XR / XS', modelSlug: 'iphone-xr', part: 'Spec cell', price: "Quote", turnaround: '20–30 mins' },
    ],
    faqs: [
      { q: 'How much is an iPhone battery replacement?', a: "Prices are confirmed in store after we inspect your device. The health reading is free and takes a minute." },
      { q: 'Will my phone say the battery is non-genuine?', a: 'On iPhone XR and later, iOS shows a parts notice for any battery fitted outside Apple. Function and health reporting are unaffected after pairing. We tell you upfront.' },
      { q: 'At what health percentage should I replace it?', a: "Apple considers under 80% consumed." },
      { q: 'How long does it take?', a: 'Twenty to forty minutes. Book ahead and we start when you walk in.' },
    ],
  },
  {
    slug: 'iphone/charging-port-repair',
    device: 'iphone',
    deviceLabel: 'iPhone',
    name: 'Charging port repair',
    title: 'iPhone charging port repair in Whitton',
    metaDescription:
      "iPhone not charging? Port cleaned or replaced while you wait on Whitton High Street. Free cable-and-lint check first — half of them need nothing else.",
    fromPrice: "Quote",
    turnaround: '30–60 mins',
    faultLooksLike: [
      'Cable only charges at a certain angle',
      'Nothing happens when you plug in, on any cable',
      'Accessories connect intermittently, or CarPlay drops',
      '"Liquid detected" warnings that will not clear',
    ],
    whatWeDo: [
      'First, the free check: half of all "dead ports" are pocket lint compacted at the back of the connector. Two minutes with the pick and the microscope, no charge.',
      'If the port itself is worn or damaged, we replace the full charge-port flex assembly — which also carries the primary microphone, so calls get tested too.',
      'If the fault is on the board (tristar/Hydra charging IC), we say so and quote board-level work instead. A new port on a dead charging IC fixes nothing.',
    ],
    parts: 'Complete OEM-spec charge port flex assemblies, matched by model and colour where the surround is visible.',
    warranty: '3 months on port and fitting.',
    photoShot: 'Macro — charging port being cleared of lint and corrosion with a fine pick',
    photoImage: '/images/iphone-charging-port-repair.webp',
    priceTable: [
      { model: 'Port clean + test', part: 'Bench service', price: 'Free', turnaround: '5 mins' },
      { model: 'iPhone 11–13 charge port flex', modelSlug: 'iphone-13', part: 'OEM-spec flex', price: "Quote", turnaround: '45–60 mins' },
      { model: 'iPhone 14–16 charge port flex', modelSlug: 'iphone-14', part: 'OEM-spec flex', price: "Quote", turnaround: '45–60 mins' },
      { model: 'Charging IC (board-level)', part: 'Component-level', price: "Quote", turnaround: '1–2 days' },
    ],
    faqs: [
      { q: 'My iPhone stopped charging. Is it definitely the port?', a: "No — and the difference matters. We test in that order, cheapest first." },
      { q: 'Can you really fix it for free?', a: "If it is lint, yes. Clearing it takes a couple of minutes and costs nothing." },
      { q: 'How long does a port replacement take?', a: 'Forty-five minutes to an hour. The part also carries the main microphone, so we test calls and voice notes before you leave.' },
      { q: 'Wireless charging works but the cable does not. Port?', a: 'Almost always, yes — wireless uses a different circuit. The free check will confirm it.' },
    ],
  },
  {
    slug: 'iphone/back-glass-replacement',
    device: 'iphone',
    deviceLabel: 'iPhone',
    name: 'Back glass replacement',
    title: 'iPhone back glass replacement in Whitton',
    metaDescription:
      "Shattered iPhone back glass replaced properly — laser-separated, not chiselled. Whitton High Street, same day. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: 'Same day',
    faultLooksLike: [
      'Shattered back panel, camera lenses exposed or at risk',
      'Cracks spreading towards the camera surround',
      'Wireless charging getting unreliable under the broken glass',
    ],
    whatWeDo: [
      'Back glass is bonded over the wireless coil and camera surround, so we separate it with a laser machine, not a pry tool — the coil and internals stay untouched.',
      'The frame is cleaned of old adhesive and glass, checked for bends, and the new panel is bonded with fresh adhesive and cured.',
      'Camera lenses and the wireless coil are tested after fitting. A bent frame gets quoted honestly before any glass goes on.',
    ],
    parts: 'Matched glass panels with the correct camera surround and finish by colour.',
    warranty: '3 months on glass and bonding.',
    photoShot: 'Before / after — cracked iPhone back glass beside the same phone with a fresh panel',
    photoImage: '/images/iphone-back-glass-replacement.webp',
    priceTable: [
      { model: 'iPhone 11 / 12', modelSlug: 'iphone-12', part: 'Back glass, laser-separated', price: "Quote", turnaround: 'Same day' },
      { model: 'iPhone 13 / 14', modelSlug: 'iphone-13', part: 'Back glass, laser-separated', price: "Quote", turnaround: 'Same day' },
      { model: 'iPhone 15 / 16', modelSlug: 'iphone-15', part: 'Back glass, laser-separated', price: "Quote", turnaround: 'Same day' },
    ],
    faqs: [
      { q: 'Is back glass worth fixing?', a: 'Yes, and sooner rather than later — cracks let dust and moisture straight onto the wireless coil and camera. It is also the difference between a phone you can trade in and one you cannot.' },
      { q: 'How is it done without damaging the phone?', a: 'A laser separation machine breaks down the adhesive so the glass lifts off cleanly. No chiselling near the logic board.' },
      { q: 'Does it look original afterwards?', a: 'Matched by colour and finish, bonded and cured properly — you will not tell the difference.' },
      { q: 'How long does it take?', a: 'Same day. The laser pass is quick; the curing time is what takes the hours, so morning drop-off, afternoon collection.' },
    ],
  },
  {
    slug: 'iphone/camera-replacement',
    device: 'iphone',
    deviceLabel: 'iPhone',
    name: 'Camera replacement',
    title: 'iPhone camera replacement in Whitton',
    metaDescription:
      "iPhone rear or front camera replaced on Whitton High Street — blurry, black, or cracked lens fixed same day. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: '45–60 mins',
    faultLooksLike: [
      'Blurry, foggy, or completely black photos',
      'Camera app showing "unable to activate camera"',
      'Cracked rear lens glass, photos fine or not',
      'Shaky, non-stabilised video after a knock or drop',
    ],
    whatWeDo: [
      'We test rear wide, ultra-wide and telephoto (where fitted) individually against a test chart, so we know exactly which module has failed before quoting.',
      'A cracked lens alone does not always mean a dead sensor — if the glass is chipped but the module tests clean, we say so and price the cheaper fix.',
      'On Face ID models the TrueDepth front camera is paired and tested after fitting so Face ID and Portrait mode keep working.',
    ],
    parts: 'OEM-pull camera modules matched by model — wide, ultra-wide, telephoto and front TrueDepth assemblies stocked separately.',
    warranty: '3 months on the module and fitting.',
    photoShot: 'Macro — camera module being seated back into the iPhone housing',
    photoImage: '/images/iphone-camera-replacement.webp',
    priceTable: [
      { model: 'iPhone 11–13 rear camera', modelSlug: 'iphone-13', part: 'OEM-pull module', price: "Quote", turnaround: '45–60 mins' },
      { model: 'iPhone 14–16 rear camera', modelSlug: 'iphone-14', part: 'OEM-pull module', price: "Quote", turnaround: '45–60 mins' },
      { model: 'Front (TrueDepth/Face ID) camera', modelSlug: 'iphone-13', part: 'OEM-pull module', price: "Quote", turnaround: '45–60 mins' },
      { model: 'Rear lens glass only (module tests OK)', part: 'Lens cover', price: "Quote", turnaround: '20–30 mins' },
    ],
    faqs: [
      { q: 'My photos are blurry — is that the camera or the lens?', a: "Often just the glass over the lens, especially after a drop." },
      { q: 'Will Face ID still work after a front camera swap?', a: 'Yes — the TrueDepth module is paired and Face ID tested before you leave with it.' },
      { q: 'Can you fix just the ultra-wide or telephoto lens?', a: 'Each rear module is tested and replaced individually, so if only one lens has failed, that is the only one we quote.' },
      { q: 'How long does a camera replacement take?', a: '45 to 60 minutes, same as a battery. Book ahead and the module is on the bench when you arrive.' },
    ],
  },
  // ------------------------------------------------------------- iPad
  {
    slug: 'ipad/screen-replacement',
    device: 'ipad',
    deviceLabel: 'iPad',
    name: 'Screen replacement',
    title: 'iPad screen replacement in Whitton',
    metaDescription:
      "iPad screen and digitiser replacement on Whitton High Street — all generations, glass-only and full-assembly options. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: 'Same day – 2 days',
    faultLooksLike: [
      'Cracked glass but the picture is fine — a digitiser-only job on most iPads',
      'Cracked glass with lines, blotches or no picture — glass and LCD both',
      'Touch dead in a band across the screen',
      'Corner bent from a drop, glass lifting',
    ],
    whatWeDo: [
      'On standard iPads the glass (digitiser) and the LCD are separate parts — a crack with a good picture is the cheaper repair. On Air and Pro models they are laminated together and replaced as one assembly. We tell you which yours is before quoting.',
      'The broken glass is lifted under heat with the internals protected, the frame is cleaned, and the new part is bonded and clamped.',
      'Home buttons and Touch ID components are transferred from your original — like Face ID on iPhone, they are paired to your board.',
    ],
    parts: 'Matched digitisers and laminated assemblies, grade stated on the docket. Original-quality glass on Pro models.',
    warranty: '3 months on part and fitting.',
    photoShot: 'Before / after — cracked iPad digitiser beside the same iPad with a fresh screen',
    photoImage: '/images/ipad-screen-replacement.webp',
    priceTable: [
      { model: 'iPad 9th / 10th gen (digitiser)', modelSlug: 'ipad-10', part: 'Digitiser glass', price: "Quote", turnaround: 'Same day' },
      { model: 'iPad 7th / 8th gen (digitiser)', modelSlug: 'ipad-9', part: 'Digitiser glass', price: "Quote", turnaround: 'Same day' },
      { model: 'iPad Air 4 / 5 (laminated)', modelSlug: 'ipad-air-5', part: 'Laminated assembly', price: "Quote", turnaround: '1–2 days' },
      { model: 'iPad Pro 11" (laminated)', modelSlug: 'ipad-pro-11', part: 'Laminated assembly', price: "Quote", turnaround: '1–2 days' },
      { model: 'iPad mini 6 (laminated)', modelSlug: 'ipad-mini-6', part: 'Laminated assembly', price: "Quote", turnaround: '1–2 days' },
    ],
    faqs: [
      { q: 'The glass is cracked but the picture is fine. What does that cost?', a: "Prices are confirmed in store after we inspect your device. On Airs and Pros the glass and display are one laminated part, which is why those cost more." },
      { q: 'Will Touch ID still work?', a: 'Yes — your original home button or Touch ID sensor is transferred to the new screen. It is paired to your iPad and cannot be replaced with a new one.' },
      { q: 'How long does an iPad screen take?', a: 'Standard iPads same day; laminated models one to two days. We confirm when you book, because it depends on the part being on the shelf.' },
      { q: 'Is it worth repairing an older iPad?', a: "We will say honestly if a model is past saving." },
    ],
  },
  // ---------------------------------------------------------- Samsung
  {
    slug: 'samsung/screen-replacement',
    device: 'samsung',
    deviceLabel: 'Samsung Galaxy',
    name: 'Screen replacement',
    title: 'Samsung Galaxy screen replacement in Whitton',
    metaDescription:
      "Samsung Galaxy screen replacement on Whitton High Street — S and A series, genuine-service-pack displays with frame, same day. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: 'Same day',
    faultLooksLike: [
      'Cracked glass with or without display damage',
      'AMOLED "ink bleed" — spreading black or purple blotches',
      'Green line down the display',
      'Touch dead in part of the screen',
    ],
    whatWeDo: [
      'On Galaxy phones we fit service-pack display assemblies — Samsung\'s own part, supplied with the frame. It costs more than a bare panel and it is the right way to do it: factory fit, correct adhesive, no display-gap.',
      'Everything is transferred and tested: earpiece, cameras, buttons, wireless coil, ultrasonic fingerprint where fitted.',
      'A-series phones use simpler assemblies and come in cheaper. The docket states exactly which part went in.',
    ],
    parts: 'Samsung service-pack assemblies on S-series; matched-spec assemblies on A-series. Stated plainly on your quote.',
    warranty: '3 months on display and fitting.',
    photoImage: '/images/phone-screen-repair.webp',
    priceTable: [
      { model: 'Galaxy S23 / S24', modelSlug: 'galaxy-s23', part: 'Service pack with frame', price: "Quote", turnaround: 'Same day' },
      { model: 'Galaxy S21 / S22', modelSlug: 'galaxy-s22', part: 'Service pack with frame', price: "Quote", turnaround: 'Same day' },
      { model: 'Galaxy A54 / A55', modelSlug: 'galaxy-a54', part: 'Matched assembly', price: "Quote", turnaround: 'Same day' },
      { model: 'Galaxy A13 / A14', modelSlug: 'galaxy-a14', part: 'Matched assembly', price: "Quote", turnaround: 'Same day' },
    ],
    faqs: [
      { q: 'Why is a Samsung screen more than an iPhone one?', a: 'Because we fit Samsung service-pack assemblies — the genuine display with a new frame. The part itself costs more; the result is factory-standard. Cheaper bare-panel options exist and we will quote them if you ask.' },
      { q: 'The black blotch is spreading. Will it stop?', a: 'No — AMOLED damage spreads with pressure and time. Back up now and book in; the phone will not get better on its own.' },
      { q: 'How long does a Galaxy screen take?', a: 'Same day for S and A series when the part is on the shelf — book ahead and we reserve it.' },
      { q: 'Will the fingerprint sensor still work?', a: 'Yes. Service-pack assemblies are calibrated for the ultrasonic sensor, and we test it before you leave.' },
    ],
  },
  {
    slug: 'samsung/camera-replacement',
    device: 'samsung',
    deviceLabel: 'Samsung Galaxy',
    name: 'Camera replacement',
    title: 'Samsung Galaxy camera replacement in Whitton',
    metaDescription:
      "Samsung Galaxy rear or front camera module replaced on Whitton High Street — S and A series, same day. 3-month warranty.",
    fromPrice: "Quote",
    turnaround: 'Same day',
    faultLooksLike: [
      'Blurry, dark, or completely black camera preview',
      'Cracked rear camera lens glass',
      '"Camera failed" error on opening the app',
      'Front camera fine, rear modules not switching properly',
    ],
    whatWeDo: [
      'S-series phones stack wide, ultra-wide and telephoto in one housing — we test each against a chart to identify exactly which sensor has failed rather than replacing the whole housing on a guess.',
      'Cracked lens glass with a working sensor underneath is quoted as a lens-only fix where the design allows it, cheaper than a full module.',
      'After fitting we test autofocus, OIS (where fitted) and the flash before handing the phone back.',
    ],
    parts: 'Matched-spec camera modules and lens housings by model, S-series and A-series stocked separately.',
    warranty: '3 months on the module and fitting.',
    photoShot: 'Macro — camera module being seated into a Samsung Galaxy housing',
    priceTable: [
      { model: 'Galaxy S23 / S24 rear module', modelSlug: 'galaxy-s23', part: 'Matched module', price: "Quote", turnaround: 'Same day' },
      { model: 'Galaxy S21 / S22 rear module', modelSlug: 'galaxy-s22', part: 'Matched module', price: "Quote", turnaround: 'Same day' },
      { model: 'Galaxy A-series rear module', modelSlug: 'galaxy-a54', part: 'Matched module', price: "Quote", turnaround: 'Same day' },
      { model: 'Front camera, any series', part: 'Matched module', price: "Quote", turnaround: 'Same day' },
    ],
    faqs: [
      { q: 'How much is a Samsung camera repair?', a: "Prices are confirmed in store after we inspect your device." },
      { q: 'Is it always the whole camera module?', a: 'Not always. If the sensor tests fine and it is only the lens glass cracked, we quote the cheaper lens-only fix where the phone allows it.' },
      { q: 'Will autofocus and stabilisation still work?', a: 'Yes — autofocus and OIS are tested against a chart before the phone leaves the bench.' },
      { q: 'Do you fix water-damaged cameras?', a: 'Often, if caught early. Bring it in for a free diagnosis — corrosion on the sensor connector is common and sometimes cleanable rather than needing a new module.' },
    ],
  },
  // ----------------------------------------------------------- Laptop
  {
    slug: 'laptop/screen-replacement',
    device: 'laptop',
    deviceLabel: 'Windows laptop',
    name: 'Screen replacement',
    title: 'Laptop screen replacement in Whitton (Dell, HP, Lenovo)',
    metaDescription:
      "Windows laptop screen replacement for Dell, HP, Lenovo, ASUS, Acer and MSI. Most panels are sourced next working day and fitted in about an hour.",
    fromPrice: "Quote",
    turnaround: 'Next day most models',
    faultLooksLike: [
      'Cracked or shattered panel',
      'Lines, flicker, or a dim picture with the backlight working',
      'Pressure blotches from something closed in the lid',
      'Touch models where the glass is cracked but the picture is fine',
    ],
    whatWeDo: [
      'Windows laptops vary enormously, so we identify the exact panel by the part number on the back of yours — never by guesswork. That is why the quote takes one phone photo of the sticker or a quick bench look.',
      'Most panels arrive next working day; the fitting itself is about an hour.',
      'Touch assemblies and 2-in-1s are quoted separately — the part is different and the price is honest about it.',
    ],
    parts: 'Matched-specification panels — same resolution, brightness and connector as the original, from named panel manufacturers.',
    warranty: '3 months on panel and fitting.',
    photoShot: 'Before / after — cracked laptop screen beside the same machine with a fresh panel',
    photoImage: '/images/laptop-screen-replacement.webp',
    priceTable: [
      { model: 'Standard 15.6" FHD non-touch', part: 'Matched panel', price: "Quote", turnaround: 'Next day' },
      { model: '14" FHD (Dell/HP/Lenovo)', part: 'Matched panel', price: "Quote", turnaround: 'Next day' },
      { model: 'Touchscreen assembly', part: 'Matched assembly', price: "Quote", turnaround: '1–2 days' },
      { model: 'High-refresh / OLED panels', part: 'Matched panel', price: 'Quoted on part no.', turnaround: '1–3 days' },
    ],
    faqs: [
      { q: 'How much is a laptop screen replacement?', a: "Prices are confirmed in store after we inspect your device. Touchscreens and OLED panels cost more — send us the model sticker and we quote exactly." },
      { q: 'How long will I be without it?', a: 'The panel usually arrives next working day and fitting takes an hour. Common panels are sometimes on the shelf for same-day.' },
      { q: 'Do you fix Dell, HP and Lenovo specifically?', a: 'Yes. Those three are the bulk of what we see, along with ASUS, Acer and MSI. We order the panel from the part number on the back of the screen.' },
      { q: 'Can you match my exact screen?', a: 'Yes. We order by the part number printed on your panel, so resolution, connector and brightness match the original.' },
    ],
    related: [
      { href: '/repairs/laptop/', label: 'All Windows laptop repairs' },
      { href: '/repairs/laptop/battery-replacement/', label: 'Laptop battery replacement' },
      { href: '/repairs/laptop/hinge-repair/', label: 'Laptop hinge and casing repair' },
      { href: '/blog/laptop-screen-cracked-hp-dell-lenovo-twickenham/', label: 'HP, Dell and Lenovo cracked screens' },
    ],
  },
  {
    slug: 'laptop/hinge-repair',
    device: 'laptop',
    deviceLabel: 'Windows laptop',
    name: 'Hinge & casing repair',
    title: 'Laptop hinge and casing repair in Whitton',
    metaDescription:
      "Broken laptop hinge? We rebuild mounting points and re-case rather than quoting a new lid. Dell, HP, Lenovo. Whitton High Street.",
    fromPrice: "Quote",
    turnaround: '1–3 days',
    faultLooksLike: [
      'Lid creaks, cracks or separates when you open it',
      'Bezel popping away from the screen at one corner',
      'Hinge seized so stiff it is breaking the casing around it',
      'The classic: dropped once, now the lid will not stay open',
    ],
    whatWeDo: [
      'Nine times out of ten the hinge is fine — the plastic mounting points in the lid or base have sheared. We rebuild the mounts with structural epoxy and brass inserts, which is stronger than the original moulding.',
      'Where the casing itself is too far gone, we source a replacement lid or palm-rest and transfer everything over.',
      "Catching it early matters: a mount rebuild becomes a screen replacement once the twisting lid cracks the panel.",
    ],
    parts: 'Brass thread inserts, structural epoxy, and replacement casings where needed — quoted separately and honestly.',
    warranty: '3 months on the repair.',
    photoShot: 'Macro — a laptop hinge mechanism open, old hinge beside the replacement',
    photoImage: '/images/laptop-hinge-repair.webp',
    priceTable: [
      { model: 'Mount-point rebuild (one side)', part: 'Brass inserts + epoxy', price: "Quote", turnaround: '1–2 days' },
      { model: 'Mount-point rebuild (both sides)', part: 'Brass inserts + epoxy', price: "Quote", turnaround: '1–2 days' },
      { model: 'Replacement lid / palm-rest', part: 'Replacement casing', price: "Quote", turnaround: '2–3 days' },
    ],
    faqs: [
      { q: 'My laptop lid is cracking at the corner when I open it. Urgent?', a: 'Yes. Every open twists the screen a little more. Stop using the lid where you can and bring it in — the mount rebuild is cheap, the screen it will eventually crack is not.' },
      { q: 'Can you fix it without replacing the whole lid?', a: 'Usually. We rebuild the broken plastic mounts with brass inserts — stronger than the original. Only shattered casings need a replacement part.' },
      { q: 'Which brands do you see most?', a: 'HP and Lenovo consumer models are the repeat offenders, but the repair is the same across Dell, ASUS, Acer and MSI.' },
      { q: 'How long does it take?', a: 'One to three days — the epoxy needs a proper cure, and we will not rush that.' },
    ],
    related: [
      { href: '/repairs/laptop/', label: 'All Windows laptop repairs' },
      { href: '/repairs/laptop/screen-replacement/', label: 'Laptop screen replacement' },
      { href: '/repairs/laptop/keyboard-replacement/', label: 'Laptop keyboard replacement' },
      { href: '/repairs/laptop/battery-replacement/', label: 'Laptop battery replacement' },
    ],
  },
  {
    slug: 'laptop/virus-removal',
    device: 'laptop',
    deviceLabel: 'Windows laptop',
    name: 'Virus removal & tune-up',
    title: 'Virus removal and laptop tune-up in Whitton',
    metaDescription:
      "Malware removal, scam pop-ups cleaned and slow laptops tuned up on Whitton High Street. Contact us for a quote. Your data is kept where possible.",
    fromPrice: "Quote",
    turnaround: 'Same day – 24 hrs',
    faultLooksLike: [
      'Pop-ups claiming infection, or a browser that opens pages you never asked for',
      'The "Microsoft support" scam — call us before you call any number on screen',
      'A machine suddenly slow, fans loud at idle',
      'Ransomware or a hijacked browser homepage',
    ],
    whatWeDo: [
      'We clean the machine properly: full malware sweep, browser hijackers removed, startup and services audited, temp and update caches cleared, drivers and Windows brought current.',
      'Your files and programmes stay. We do not wipe and reinstall unless the infection genuinely leaves no alternative — and we ask you first.',
      'If you have already paid a scammer or given remote access, tell us — we will check for what they left behind and help you secure banking and passwords.',
    ],
    parts: 'No parts. This is bench time and discipline.',
    warranty: 'If the same infection returns within 30 days, the re-clean is free.',
    photoShot: 'Laptop screen mid-scan, clean desktop visible, no personal content',
    photoImage: '/images/laptop-virus-removal.webp',
    priceTable: [
      { model: 'Malware removal + tune-up', part: 'Bench service', price: "Quote", turnaround: 'Same day' },
      { model: 'Scam aftermath check + secure', part: 'Bench service', price: "Quote", turnaround: 'Same day' },
      { model: 'Full reinstall + data migration', part: 'Bench service', price: "Quote", turnaround: '24 hrs' },
    ],
    faqs: [
      { q: 'A pop-up says my computer is infected and to call Microsoft. Is it real?', a: 'No. Microsoft never shows a phone number in a pop-up. Do not call it, do not pay, close the browser and bring the laptop in if anything was clicked or installed.' },
      { q: 'Will I lose my files and photos?', a: 'No. Cleaning keeps everything in place. Even the rare full reinstall includes migrating your documents, photos and desktop back.' },
      { q: 'I gave a caller remote access. What should I do?', a: 'Bring the laptop in, and from a different device change your banking and email passwords. We will remove what they installed and check for anything left running.' },
      { q: 'Why is my laptop suddenly so slow?', a: 'Often junkware and a startup list grown out of control rather than a virus — the tune-up fixes both, and you get the machine back the same day in most cases.' },
    ],
    related: [
      { href: '/repairs/laptop/windows-reinstall/', label: 'Windows reinstall' },
      { href: '/repairs/laptop/ssd-upgrade/', label: 'Laptop SSD upgrade' },
      { href: '/repairs/laptop/overheating-fan-cleaning/', label: 'Laptop fan cleaning' },
      { href: '/blog/laptop-slow-or-overheating-windows-laptop-servicing-whitton/', label: 'Slow or overheating Windows laptops' },
    ],
  },
  ...EXTRA_SERVICES,
  ...LAPTOP_SERVICES,
  ...LAPTOP_BRAND_SERVICES,
  GAMING_PC_SERVICE,
  ...CONSOLE_FAULTS,
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Docket eyebrow. A set docketId is used whole. Otherwise the slug is cut to six characters. */
export function docketCode(service: { slug: string; docketId?: string }): string {
  return (service.docketId ?? service.slug.split('/').pop()!.slice(0, 6)).toUpperCase();
}

export const DEVICE_HUBS: DeviceHub[] = [
  {
    slug: 'macbook',
    label: 'MacBook',
    blurb: 'Screens, batteries, keyboards and logic boards for MacBook Air, MacBook Pro and the 12-inch MacBook, 2012 to 2026.',
    title: 'MacBook repair in Whitton, Twickenham',
    h1: 'MacBook repair in Whitton, Twickenham',
    metaDescription:
      "MacBook Air, Pro and 12-inch MacBook repair in Whitton, Twickenham, from 2012 to the 2026 M5 models. Free diagnosis at 23 High Street, TW2 7LB.",
    intro: [
      "My Gadgets Whitton repairs every MacBook Air, MacBook Pro and 12-inch MacBook from 2012 through to the latest 2026 M5 models. That is the Apple silicon Air and Pro, including the M4 and M5, and the Intel machines from the 2012 unibody through the 2020 13-inch Pro. The shop is at 23 High Street, Whitton, Twickenham TW2 7LB.",
      "People bring MacBooks in from Whitton, Twickenham, Hounslow, Richmond, Isleworth, Feltham, Teddington and the rest of West London. Diagnosis is free. You get a written quote before any work starts, and the repair carries a written 3-month warranty on the part we fitted and the work we did. Call 020 8847 4747 or WhatsApp 07918 440326.",
    ],
    coverage: MACBOOK_COVERAGE,
    faqs: [
      {
        q: 'How much does MacBook repair cost in Twickenham?',
        a: "Prices are confirmed in store after we inspect your device. It depends on the job and the exact model. Diagnosis is free, and you get a written quote before we start.",
      },
      {
        q: 'How long does a MacBook screen replacement take?',
        a: "Most are a 2–4 hour, same-day job if you are in before midday and the assembly is on the shelf. Rarer lids can take one working day to source.",
      },
      {
        q: 'Do I need an appointment?',
        a: 'No. You can walk in at 23 High Street, Whitton, Twickenham TW2 7LB during opening hours, Monday to Friday 9am–6pm and Saturday 10:30am–5pm. Booking ahead means we can reserve the part so the job starts when you arrive.',
      },
      {
        q: 'Will you keep my data safe?',
        a: 'Screen, battery, keyboard and storage-upgrade work does not wipe your files. On a dead or liquid-damaged machine, say if the data matters more than the repair; data recovery is a separate job, and if we cannot recover the files you need, you pay nothing.',
      },
      {
        q: 'What warranty do I get?',
        a: 'Every MacBook repair has a written 3-month warranty on the part we fitted and the work we did. New physical damage after the repair is not covered. Full terms are on the warranty page.',
      },
      {
        q: 'Can you upgrade the SSD on an Apple silicon MacBook?',
        a: 'Storage and memory are soldered from the M1 through the M5, so they cannot be upgraded by us or anyone else. On Intel MacBooks with a removable drive we can fit an SSD, and on the 2012 unibody we can fit RAM, then clone your drive. If an upgrade is not possible, we can show you a refurbished MacBook with more storage instead.',
      },
      {
        q: 'Which MacBook models do you repair?',
        a: 'Every MacBook Air, MacBook Pro and 12-inch MacBook from 2012 to the 2026 M5 models. The A-number table on this page lists them. Match the engraving on the bottom case, then open the model page where we have written one.',
      },
      {
        q: 'How do I find the A-number?',
        a: 'It is engraved on the underside, in the regulatory text near the hinge. It starts with A. About This Mac shows the chip, which you need when two years share a number: the 13-inch Pro M1 (2020) and M2 (2022) are both A2338.',
      },
      {
        q: 'Do you repair the 12-inch MacBook and the 2012 unibody Pro?',
        a: 'Yes. The 12-inch MacBook is A1534 (2015–2017), with one USB-C port that does both charging and data. The 11-inch Air is A1465. The 2012 13-inch unibody is A1278 and the 2012 15-inch unibody is A1286, both with upgradeable memory and a 2.5-inch drive. Bring the machine to 23 High Street and we quote it on the bench. Those four do not have a separate page.',
      },
      {
        q: 'Do you repair liquid-damaged MacBooks?',
        a: "Yes. Switch the machine off, do not charge it, and bring it in as it is. We ultrasonic-clean the board and inspect it under the microscope, then quote the repair. If it is not worth repairing, we will say so.",
      },
    ],
  },
  LAPTOP_HUB,
  ...EXTRA_HUBS,
  { slug: 'iphone', label: 'iPhone', blurb: 'Screens, batteries, charge ports and back glass — most while you wait.' },
  { slug: 'samsung', label: 'Samsung Galaxy', blurb: 'Service-pack screen assemblies for S and A series, same day.' },
  { slug: 'ipad', label: 'iPad', blurb: 'Digitiser and laminated screen replacement across all generations.' },
 ];

const labelledWarranty = `${warrantyHyphen(SITE.repairsWarranty)} warranty`;

function useSiteWarranty(text: string): string {
  return text.replaceAll("3-month warranty", labelledWarranty);
}

// A service with offerPrice has a confirmed published price and keeps its docket.
// Every other repair is quoted after diagnosis. Warranty lengths follow SITE.
SERVICES.forEach((service) => {
  if (!service.offerPrice) service.quoteOnly = true;
  if (service.warranty.startsWith("3 months")) {
    service.warranty = SITE.repairsWarranty + service.warranty.slice("3 months".length);
  }
  service.metaDescription = useSiteWarranty(service.metaDescription);
  if (service.faqs) {
    service.faqs = service.faqs.map((faq) => ({ ...faq, a: useSiteWarranty(faq.a) }));
  }
});

DEVICE_HUBS.forEach((hub) => {
  if (hub.metaDescription) hub.metaDescription = useSiteWarranty(hub.metaDescription);
  if (hub.faqs) hub.faqs = hub.faqs.map((faq) => ({ ...faq, a: useSiteWarranty(faq.a) }));
});

export function servicesByDevice(device: string): Service[] {
  return SERVICES.filter((s) => s.device === device);
}
