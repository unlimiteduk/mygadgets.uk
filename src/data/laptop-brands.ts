// Brand pages and gaming repairs. Same quote-only service shape as the
// other Windows laptop jobs. Independent shop: no brand partnership.

import type { Service } from "./services";
import { SITE } from "./site";

const WARRANTY = `A written ${SITE.repairsWarranty} warranty on the part we fitted and the work we did. New physical damage after the repair is not covered.`;

const BOOK = { href: "/book/", label: "Book a repair visit" };
const HUB = { href: "/repairs/laptop/", label: "Windows laptop repair in Whitton" };
const GAMING_LAPTOP = { href: "/repairs/laptop/gaming-laptop-repair/", label: "Gaming laptop repair" };
const GAMING_PC = { href: "/repairs/pc/gaming-pc-repair/", label: "Gaming PC repair" };

export const LAPTOP_BRAND_SERVICES: Service[] = [
  {
    slug: "laptop/hp",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "HP laptop repair",
    h1: "HP laptop repair in Twickenham and Whitton",
    title: "HP laptop repair in Twickenham & Whitton",
    metaDescription:
      "HP laptop repair in Whitton for Pavilion, Envy, EliteBook, ProBook, Spectre, Victus and OMEN. Free diagnosis at 23 High Street. Written quote before work.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "HP",
    faultLooksLike: [
      "A Pavilion or 15-inch Envy whose lid wobbles because the plastic hinge mounts have cracked",
      "An Envy trackpad that sits proud, or a lid that will not close, because the battery has swollen",
      "An older Pavilion that only charges when the round plug is held at an angle",
      "A Victus or OMEN that roars, then shuts down, after a few minutes of a game",
      "A ProBook or EliteBook that has become too slow for work, or has a row of dead keys",
    ],
    whatWeDo: [
      "We identify the HP from the product sticker underneath, not from the word Pavilion on the lid. A 15-inch Pavilion from one year is a different screen, battery and hinge from the next. Diagnosis is free at 23 High Street, Whitton, Twickenham TW2 7LB. You get a written quote before any part is ordered.",
      "The jobs we actually do on HP are screens, batteries, keyboards, charging ports and DC jacks, fan cleaning, RAM where a slot exists, SSD upgrades, a Windows reinstall, virus removal, liquid damage, hinge and casing repair, and data recovery. Spectre batteries and keyboards sit in a thin chassis. If opening that machine would wreck it, we say so and you take it home.",
      "Victus and OMEN are gaming laptops. Heat, a dead graphics output, crashes and power faults on those belong with the gaming laptop repair, not with a guess that every hot HP needs a new motherboard. We are an independent shop. We are not an HP partner and we do not use HP logos.",
    ],
    parts:
      "A screen from the panel part number, a battery matched to the product number, or a keyboard in the layout you already have. EliteBook and ProBook parts are not Pavilion parts. If the right part is not a sensible repair, we tell you before we order it.",
    warranty: WARRANTY,
    photoShot: "An HP product sticker and the charger, on the bench, with no personal files on screen",
    priceTable: [],
    faqs: [
      {
        q: "Which HP laptops do you repair in Whitton?",
        a: "Pavilion, Envy, EliteBook, ProBook, Spectre, Victus and OMEN. Bring the machine to 23 High Street, Whitton, Twickenham TW2 7LB. We are an independent shop, not an HP service centre.",
      },
      {
        q: "My Pavilion hinge has cracked. Is that a screen job?",
        a: "Not always. The plastic mounts fail first, and the display cable is the next thing to suffer. We look at the hinge and the picture before we order a panel. Screen panels are usually sourced the next working day. The hinge itself is timed after diagnosis.",
      },
      {
        q: "The Envy only works on the charger. Battery or port?",
        a: "We test the charger you bring, then the port, then the cell. A swollen Envy battery is the one to stop using. Switch it off, do not force the lid shut, and bring it in.",
      },
      {
        q: "Can you add RAM to an EliteBook or ProBook?",
        a: "Often, when that exact model still has a slot. Some thin HP machines do not. We check the sticker. Soldered memory cannot be upgraded, and we will not sell you a module that cannot be fitted.",
      },
      {
        q: "Do you repair HP Victus and OMEN gaming laptops?",
        a: "Yes. Overheating, no display, crashes, power and liquid damage are diagnosed free. The gaming laptop page lists those faults. We do not promise every board can be saved, and we do not promise same-day.",
      },
    ],
    sections: [
      {
        heading: "What to bring with an HP",
        paragraphs: [
          "The laptop and the charger you actually use. A photo of the product number underneath is enough if you want to ask first. Call 020 8847 4747 or WhatsApp 07918 440326. Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. People come from Whitton, Twickenham, Hounslow and Feltham to the same door.",
          "There is a written 3-month warranty on the part we fitted and the work we did. New physical damage after the repair is not covered. If the files matter more than the laptop, say so. Data recovery is a separate job, and if we cannot recover the files you need, you pay nothing.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { href: "/repairs/laptop/charging-port-repair/", label: "Charging port and DC jack repair" },
      { href: "/repairs/laptop/screen-replacement/", label: "Laptop screen replacement" },
      { href: "/blog/hp-laptop-not-charging-dc-jack-battery/", label: "HP laptop not charging" },
      GAMING_LAPTOP,
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
  {
    slug: "laptop/dell",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Dell laptop repair",
    h1: "Dell laptop repair in Whitton and Twickenham",
    title: "Dell laptop repair in Whitton",
    metaDescription:
      "Dell laptop repair in Whitton and Twickenham: Inspiron, Latitude, XPS, Vostro, G-series and Alienware. Free diagnosis. We are not a Dell partner.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "DELL",
    faultLooksLike: [
      "An Inspiron lid that creaks or will not stay open because the hinge has cracked the case",
      "A Latitude that dies on the way to work, or a keyboard with a dead row after a spill",
      "An XPS whose picture has failed, or whose memory cannot take a module because it is soldered",
      "A G-series or Alienware that shuts down in a game and blows hot air from a blocked fan",
      "A Dell that will not charge, with a charger that has already been kinked at the plug",
    ],
    whatWeDo: [
      "Dell parts are ordered from the service tag on the underside. The series name is not enough. An XPS panel is not an Inspiron panel, and a Latitude battery is not a G-series battery. We read the tag at the counter. Diagnosis is free, and the quote is in writing before work starts.",
      "Inspiron hinges and screens, Latitude batteries and keyboards, Vostro work machines, and XPS batteries are the everyday Dell jobs. Newer XPS memory is often soldered. We will say that before anyone talks about an upgrade. A tired Dell charger looks exactly like a dead DC jack, so we test the adapter you bring before we quote a port.",
      "G-series and Alienware machines are the gaming Dells. Dust in the heatsink is the usual reason they shut down. A graphics fault, artefacting or a machine that will not boot is a different test. Those are on the gaming laptop page. We are not a Dell partner. If a repair is not worth doing on that chassis, you take the laptop away.",
    ],
    parts:
      "Matched to the service tag: screen, battery, keyboard or charging socket for that exact Dell. We do not fit an Inspiron part to an XPS because the inch size looks the same. UK keyboard layouts are a different part from US layouts.",
    warranty: WARRANTY,
    photoShot: "A Dell service tag in focus, charger beside it, screen off",
    priceTable: [],
    faqs: [
      {
        q: "What is the Dell service tag for?",
        a: "It is how we order the part. The badge on the lid is not specific enough. The tag is on the underside, sometimes behind a flap. A photo of it saves a wrong battery.",
      },
      {
        q: "Do you replace swollen Dell batteries?",
        a: "Yes, when a sensible pack exists for that service tag. Stop charging a swollen battery and do not press the case flat. Bring it switched off to 23 High Street, Whitton, Twickenham TW2 7LB.",
      },
      {
        q: "Can you upgrade an XPS?",
        a: "Storage sometimes, memory often not. Newer XPS machines solder the RAM. We check the tag and we will not quote a module that has nowhere to go. Older Inspiron and Latitude machines are more likely to have a slot.",
      },
      {
        q: "My Alienware or G-series is overheating. Is the graphics card dead?",
        a: "Usually it is dust and a fan, not a dead chip. We clean and test before we talk about a board. If the picture is corrupt on an external screen as well, that is a graphics diagnosis, not a fan clean. We do not promise same-day.",
      },
      {
        q: "Are you a Dell service centre?",
        a: "No. We are an independent shop at 23 High Street. Call 020 8847 4747 or WhatsApp 07918 440326. Walk-ins are welcome in opening hours. There is a written 3-month warranty on the part and the work.",
      },
    ],
    sections: [
      {
        heading: "Inspiron, Latitude, XPS, and the gaming Dells",
        paragraphs: [
          "Inspiron is the home machine whose hinges and screens we see from Whitton and Twickenham. Latitude and Vostro are the work machines: batteries, keyboards, and the occasional liquid spill. XPS is the thin one, and the part numbers are its own. G-series and Alienware come in hot. They are not quoted as if they were a 15-inch Inspiron.",
          "Screen panels are usually sourced the next working day and fitted in about an hour once the panel is here. Batteries, keyboards, ports and fans are timed after we have seen the machine. Customers also come from Richmond, Isleworth and Hounslow. One workshop. No second branch.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { href: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
      { href: "/repairs/laptop/screen-replacement/", label: "Laptop screen replacement" },
      { href: "/blog/dell-laptop-battery-swollen/", label: "Dell laptop battery swollen" },
      GAMING_LAPTOP,
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
  {
    slug: "laptop/lenovo",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Lenovo laptop repair",
    h1: "Lenovo laptop repair in Whitton",
    title: "Lenovo laptop repair in Whitton",
    metaDescription:
      "Lenovo laptop repair in Whitton: ThinkPad, IdeaPad, Yoga and Legion. Keyboards, hinges, screens and heat. Free diagnosis at 23 High Street.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "LENOVO",
    faultLooksLike: [
      "A ThinkPad with a dead key, a missing TrackPoint cap, or a keyboard that types the wrong character after tea",
      "An IdeaPad whose hinge has torn the plastic, the same way a Pavilion does",
      "A Yoga that was folded flat and now will not charge, or whose touch picture has lines",
      "A Legion that throttles or switches off once a game has been running",
      "A Lenovo that only stays on with the charger plugged in",
    ],
    whatWeDo: [
      "ThinkPad keyboards are often their own part, and the TrackPoint comes with them. That is not true of every IdeaPad or Yoga, where the keyboard can be part of the palm rest. We say which it is from the model number, sometimes shown as an MTN, before we order anything. Diagnosis is free.",
      "IdeaPad hinges fail in the plastic. A Yoga touch screen is a different assembly from a non-touch IdeaPad panel, and a torn hinge cable on a machine that has been folded flat is not the same job as a worn battery. We do not treat those as one repair. Legion laptops run hot. Dust in the fans is the first thing we check, not a new motherboard.",
      "Screens, batteries, charging ports, RAM where a slot exists, SSD upgrades, Windows, liquid damage and data recovery all apply when the part and the chassis make sense. We are not a Lenovo partner. If the repair is not sensible, we say so at 23 High Street, Whitton, Twickenham TW2 7LB.",
    ],
    parts:
      "A ThinkPad keyboard with the TrackPoint and the UK layout you already have, or an IdeaPad palm rest when the keys are not a separate part. Yoga touch assemblies and Legion fans are ordered from the MTN, not from the series printed on the lid.",
    warranty: WARRANTY,
    photoShot: "A laptop keyboard lifted enough to show the ribbon, no documents on the screen",
    priceTable: [],
    faqs: [
      {
        q: "Can you replace a ThinkPad keyboard on its own?",
        a: "On many ThinkPads, yes. The keyboard is its own part and includes the TrackPoint. A Yoga or a thin IdeaPad may need the top case instead. We tell you which after we read the model number.",
      },
      {
        q: "My Yoga will not charge after I folded it back. What failed?",
        a: "It may be the USB-C port, the battery, or a cable the hinge has torn. Those are three repairs. Switch it off if the picture is flickering as you move the lid, and bring it in. Do not keep folding it.",
      },
      {
        q: "Do you repair Legion gaming laptops?",
        a: "Yes. Fans and heatsinks are the usual job. No display, crashes, power and liquid damage are on the gaming laptop page. We confirm the fault before we quote. We do not promise same-day.",
      },
      {
        q: "Will a keyboard replacement wipe my ThinkPad?",
        a: "No. Keys do not reinstall Windows. A spill that has reached the board is a different job. If the files matter, say so before we go further.",
      },
      {
        q: "Where do I take a Lenovo in Twickenham?",
        a: "To 23 High Street, Whitton, Twickenham TW2 7LB. Call 020 8847 4747 or WhatsApp 07918 440326. Monday to Friday 9am–6pm, Saturday 10:30am–5pm. We are an independent shop.",
      },
    ],
    sections: [
      {
        heading: "The sticker under a ThinkPad",
        paragraphs: [
          "The marketing name is not the part. ThinkPad, IdeaPad, Yoga and Legion each split into years, and the MTN or the model line under the machine is what we order from. A photo of that sticker is enough if you are coming from Teddington, Richmond or Isleworth and want to ask first.",
          "Screen panels are usually here the next working day. Keyboards, batteries and hinge work are timed once we know the part. There is a written 3-month warranty on the part we fitted and the work we did.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
      { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { href: "/repairs/laptop/screen-replacement/", label: "Laptop screen replacement" },
      { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Overheating and fan cleaning" },
      { href: "/blog/lenovo-thinkpad-keyboard-replacement/", label: "ThinkPad keyboard replacement" },
      GAMING_LAPTOP,
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
  {
    slug: "laptop/msi",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "MSI laptop repair",
    h1: "MSI laptop repair in Whitton",
    title: "MSI laptop repair in Whitton",
    metaDescription:
      "MSI laptop repair in Whitton for Katana, Cyborg, Stealth, Raider, Modern and Prestige. Fans, batteries and ports. Free diagnosis, written quote.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "MSI",
    faultLooksLike: [
      "A Katana or Cyborg that screams, then drops frames or switches off in a game",
      "A Stealth or Raider that runs hot on a desk even when the room is cool",
      "A Modern or Prestige, the thin MSI, with a swollen battery or a keyboard fault rather than a gaming fault",
      "An older MSI whose round charging plug wobbles, or a newer one that will not charge over USB-C",
      "A drink through the keyboard of a machine you still want the files from",
    ],
    whatWeDo: [
      "MSI on this bench splits in two. Katana, Cyborg, Stealth and Raider are the gaming machines. They come in from Whitton and Twickenham when the fans are packed with dust or a fan has seized. We clean the fan and the fins, and we only quote thermal paste when the paste we find has dried out. Modern and Prestige are thinner office laptops. A battery or a keyboard on those is not a Katana job with a different lid.",
      "The same machines also need ordinary repairs: a worn battery left on a charger, a dead key, RAM where a slot exists, a DC jack on older models, USB-C charging on newer ones, and liquid damage. Some Stealth and thin chassis are awkward to open. If a battery or keyboard is not a sensible strip-down, we say so before you leave the laptop.",
      "Graphics faults, artefacting, blue screens, no boot and liquid damage on a gaming MSI are diagnosed on the gaming laptop page, not assumed to be dust. We are an independent shop. We are not an MSI partner, and we do not fit MSI badges. The address is 23 High Street, Whitton, Twickenham TW2 7LB.",
    ],
    parts:
      "A fan, battery, keyboard or charging port matched to that MSI model. Katana parts are not Raider parts, and a Modern battery is not a gaming pack. We identify the machine from the sticker before we order.",
    warranty: WARRANTY,
    photoShot: "An open gaming laptop with the fan and heatsink visible, screen off, no account names",
    priceTable: [],
    faqs: [
      {
        q: "Do you repair MSI Katana, Cyborg, Stealth and Raider laptops?",
        a: "Yes. Fan cleaning is the job we see most. Batteries, keyboards, RAM where the slots exist, charging ports and liquid damage are quoted after a free look. We also see Modern and Prestige, which are the thin MSI line.",
      },
      {
        q: "My MSI shuts down in a game. Is the graphics chip dead?",
        a: "Often it is dust. We clean and test the fan before we condemn the board. If an external screen is corrupt as well, or the laptop will not boot, that is a wider diagnosis. We do not promise every board can be repaired.",
      },
      {
        q: "Can you upgrade the RAM or SSD in an MSI?",
        a: "When the slots exist. Many Katana and Raider machines have them. Some thin models do not. We check the exact model. We will not sell a drive that cannot be fitted.",
      },
      {
        q: "Are you an MSI partner?",
        a: "No. Independent repair at 23 High Street, Whitton, Twickenham TW2 7LB. Call 020 8847 4747 or WhatsApp 07918 440326. There is a written 3-month warranty on the part and the work. We do not promise same-day.",
      },
      {
        q: "The keyboard is wet. Should I let it dry on the radiator?",
        a: "No. Switch it off, unplug the charger, and bring it in. Drying it on a heater spreads the damage. If you care more about the files than the laptop, say that first.",
      },
    ],
    sections: [
      {
        heading: "Gaming MSI and thin MSI",
        paragraphs: [
          "A Katana that lives on a blanket will overheat faster than the same laptop on a desk. That is dust, and it is a fan job. A Prestige that will not hold a charge is a battery question, and it should not be booked as a gaming repair. Tell us the series when you call. We still confirm it from the sticker.",
          "People bring these in from Hounslow, Isleworth and Feltham as well as Whitton and Twickenham. Opening hours are Monday to Friday 9am–6pm and Saturday 10:30am–5pm. Sunday is closed.",
        ],
      },
    ],
    related: [
      GAMING_LAPTOP,
      { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Overheating and fan cleaning" },
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { href: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
      { href: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
      { href: "/blog/msi-gaming-laptop-overheating-fan-cleaning/", label: "MSI gaming laptop overheating" },
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
  {
    slug: "laptop/asus",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "ASUS laptop repair",
    h1: "ASUS laptop repair in Whitton",
    title: "ASUS laptop repair in Whitton",
    metaDescription:
      "ASUS laptop repair in Whitton for VivoBook, ZenBook, ROG and TUF. Hinges, batteries, USB-C charging and overheating. Free diagnosis.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "ASUS",
    faultLooksLike: [
      "A VivoBook hinge or palm rest that has cracked, so the lid no longer opens evenly",
      "A ZenBook that will not charge on USB-C, or a battery that has swollen in a thin case",
      "A TUF that shuts down in a game, or an ROG whose fans never drop below a roar",
      "A ZenBook whose storage cannot be upgraded because it is soldered to the board",
      "A loose charging plug on an older ASUS that still uses a barrel jack",
    ],
    whatWeDo: [
      "VivoBook is the everyday ASUS we see with broken hinges and cracked palm rests. ZenBook is the thin one: batteries and keyboards are buried, charging is often USB-C, and on some models the storage is soldered. We check whether the repair is sensible before we order a part. We will not sell an SSD that cannot be fitted.",
      "TUF and ROG are the gaming line. They arrive from Whitton and Twickenham roaring, usually because the fans and the heatsink are full of dust. We clean the airway and test the fan. Thermal paste is quoted only if the old paste has failed. A picture that breaks up, a laptop that will not boot, or a power fault that is not the charger, is the gaming laptop repair rather than a routine clean.",
      "Screens, batteries, keyboards, ports, RAM where a slot exists, Windows and liquid damage all apply to the ASUS that can actually take the part. We are not an ASUS partner. Diagnosis is free at 23 High Street, Whitton, Twickenham TW2 7LB, and you approve a written quote or you take the machine home.",
    ],
    parts:
      "A hinge set, battery, USB-C port or fan matched to that VivoBook, ZenBook, TUF or ROG. A ZenBook panel is not a VivoBook panel. The model sticker decides the part, not the ASUS badge.",
    warranty: WARRANTY,
    photoShot: "An ASUS laptop on the bench with the charger plug visible, screen off",
    priceTable: [],
    faqs: [
      {
        q: "Which ASUS laptops do you repair?",
        a: "VivoBook, ZenBook, TUF and ROG. We are an independent shop at 23 High Street, Whitton, Twickenham TW2 7LB. We are not an ASUS partner.",
      },
      {
        q: "My ZenBook will not charge. Is the USB-C port the fault?",
        a: "Sometimes. It can also be the cable, the adapter wattage, or the battery. Bring the charger you use. We test that before we quote a port. A barrel jack, on older ASUS machines, is a different repair.",
      },
      {
        q: "Can you put a bigger SSD in a ZenBook?",
        a: "Only if that model has a slot. Some ZenBooks solder the storage. We say which at the counter. A VivoBook is more likely to have a drive we can change. We do not quote a drive for a machine that cannot take one.",
      },
      {
        q: "Do you clean ROG and TUF fans?",
        a: "Yes. That is the usual gaming ASUS job. Shutdowns, artefacting and no display are diagnosed properly, not cleaned and hoped away. See the gaming laptop page. We do not promise same-day.",
      },
      {
        q: "How do I book an ASUS repair?",
        a: "Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm, or call 020 8847 4747 or WhatsApp 07918 440326. A photo of the model sticker helps if you are coming from Hounslow or Richmond. There is a written 3-month warranty on the work.",
      },
    ],
    sections: [
      {
        heading: "Thin ZenBooks and dusty TUF machines",
        paragraphs: [
          "A ZenBook that has been asked to do a render, and a TUF that lives on a bed, fail for different reasons. The thin machine is often a battery, a port or a limit of soldered parts. The gaming machine is often an airway full of dust. Tell us which you have. We still open it before we commit to a part.",
          "Screen panels, when the panel is the fault, are usually sourced the next working day. Other ASUS repairs are timed after diagnosis. Isleworth, Feltham and Teddington use the same Whitton shop.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { href: "/repairs/laptop/charging-port-repair/", label: "Charging port and DC jack repair" },
      { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Overheating and fan cleaning" },
      { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      GAMING_LAPTOP,
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
  {
    slug: "laptop/acer",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Acer laptop repair",
    h1: "Acer laptop repair in Whitton",
    title: "Acer laptop repair in Whitton",
    metaDescription:
      "Acer laptop repair in Whitton for Aspire, Swift, Nitro and Predator. Screens, hinges and gaming heat. Free diagnosis at 23 High Street, Twickenham.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "ACER",
    faultLooksLike: [
      "An Aspire whose screen is cracked, or whose hinge has split the plastic around the lid",
      "A Swift that will not hold a charge, in a case too thin for a casual battery swap",
      "A Nitro that howls and shuts down once the game has warmed up",
      "A Predator with hot air, a stuttering picture, or a fan that rattles",
      "An Acer that asks for the charger at an angle, or will not charge at all",
    ],
    whatWeDo: [
      "Aspire is the everyday Acer: hinges and screens. We match the screen from the panel part number, the same way we do for HP and Dell, not from the inch size on the box. Swift machines are thinner, so a battery or keyboard quote depends on how that model is built. If the repair means destroying the base, we do not start.",
      "Nitro and Predator are the gaming line. Loud fans, hot air, and shutdowns once the heatsink is blocked are the jobs we see. A Predator that only needs a fan clean should not be quoted as a new screen, and a Nitro with a smashed panel should not be quoted as a fan clean. No display, artefacting, crashes and liquid damage are diagnosed on the gaming laptop page.",
      "Charging ports, RAM where a slot exists, SSD upgrades, Windows and data recovery apply when the machine can take the work. We are not an Acer partner. Diagnosis is free. The shop is 23 High Street, Whitton, Twickenham TW2 7LB.",
    ],
    parts:
      "An Aspire or Swift panel from the part number on the back of the old screen, or a Nitro or Predator fan matched to that chassis. A thin Swift battery is not an Aspire pack. We confirm the model before we order.",
    warranty: WARRANTY,
    photoShot: "An Acer laptop lid open on the bench, panel part number readable, no files on screen",
    priceTable: [],
    faqs: [
      {
        q: "Which Acer ranges do you repair in Twickenham?",
        a: "Aspire, Swift, Nitro and Predator. Bring them to 23 High Street, Whitton, Twickenham TW2 7LB. We are an independent shop, not an Acer partner.",
      },
      {
        q: "How do you order an Aspire screen?",
        a: "From the panel part number, not the size. Most screen panels are sourced the next working day and fitted in about an hour once they are here. Other Acer repairs are timed after diagnosis. We do not promise same-day for those.",
      },
      {
        q: "My Nitro keeps shutting down. Do I need a new motherboard?",
        a: "Not as a first guess. We clean the fans and test temperatures. Paste is quoted only if what we find has failed. If the picture is breaking up, that is a graphics check, not a clean.",
      },
      {
        q: "Can you replace a Swift battery?",
        a: "Sometimes. Swift machines are thin and the cell is not always a simple swap. We look first. A swollen cell is still a reason to stop using the laptop and bring it in switched off.",
      },
      {
        q: "What warranty do you give on Acer repairs?",
        a: "A written 3-month warranty on the part we fitted and the work we did. Call 020 8847 4747 or WhatsApp 07918 440326, or walk in during opening hours. Diagnosis is free and the quote comes before work.",
      },
    ],
    sections: [
      {
        heading: "Aspire screens and Nitro heat",
        paragraphs: [
          "An Aspire with a cracked corner is a screen conversation, and the hinge is checked in the same visit so a new panel is not fitted to a lid that still twists. A Nitro that lives on a sofa is a heat conversation. Tell us which symptom you actually have. A photo of the screen and a photo of the sticker are the two pictures that help.",
          "Whitton and Twickenham are the shop's own streets. Hounslow, Feltham and Hanworth come to the same bench. Monday to Friday 9am–6pm, Saturday 10:30am–5pm.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/screen-replacement/", label: "Laptop screen replacement" },
      { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Overheating and fan cleaning" },
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      GAMING_LAPTOP,
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
  {
    slug: "laptop/gaming-laptop-repair",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Gaming laptop repair",
    h1: "Gaming laptop repair in Whitton and Twickenham",
    title: "Gaming laptop repair in Whitton",
    metaDescription:
      "Gaming laptop repair in Whitton: overheating, no display, crashes, power and liquid damage on MSI, ROG, Legion and others. Free diagnosis.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    docketId: "GAMLAP",
    photoImage: "/images/laptop-hinge-repair.webp",
    photoImageAlt: "Open laptop on the bench with the battery and board accessible for diagnosis",
    faultLooksLike: [
      "Fans that scream, frame rates that fall after a few minutes, or a laptop that switches itself off in a game",
      "No picture on the laptop screen, a picture full of artefacts, or a crash to a blue screen under load",
      "A machine that will not boot, or that only stays on while the charger is held in place",
      "RGB lighting or a keyboard that has died while the laptop otherwise runs",
      "A drink through the keyboard, or a battery that has swollen under the palm rest",
    ],
    whatWeDo: [
      "We diagnose any fault on a gaming laptop, then we repair the ones that are sensible. Heat is the job we see most: dust in the fans and the heatsink, a seized fan, and thermal paste only when the paste we find has dried. A clean will not fix a fault that is not heat. If an external screen is corrupt as well, we look at the graphics hardware rather than stopping at the fan.",
      "No display, artefacting, crashes, blue screens, a dead power rail, a machine that will not boot, RGB and keyboard faults, liquid damage, and Windows or driver problems are separate tests. We do not reinstall Windows to hide a hardware fault, and we do not replace a screen to hide a graphics fault. Upgrades, an SSD, RAM, or fitting a part the chassis can actually take, are quoted after we have seen the slots. Some thin gaming laptops solder the storage or the memory.",
      "The machines we see are MSI Katana, Cyborg, Stealth and Raider, ASUS ROG and TUF, Dell Alienware and G-series, Lenovo Legion, Acer Predator and Nitro, HP OMEN and Victus, and Razer. We are an independent shop. We are not a partner of those brands and we do not use their logos. Diagnosis is free at 23 High Street, Whitton, Twickenham TW2 7LB. If the repair is not worth doing, we say so.",
    ],
    parts:
      "A fan, battery, screen, SSD or RAM module matched to that gaming chassis, or a board-level repair when the fault is on the board and the repair is sensible. We do not keep a menu of graphics chips, and we do not publish a price before the diagnosis.",
    warranty: WARRANTY,
    photoShot: "An open gaming laptop on the bench, heatsink visible, no game account on screen",
    priceTable: [],
    faqs: [
      {
        q: "Which gaming laptop brands do you repair?",
        a: "MSI, ASUS ROG and TUF, Alienware, Lenovo Legion, Acer Predator and Nitro, HP OMEN and Victus, and Razer. Bring the laptop. We are not a partner of those brands.",
      },
      {
        q: "It overheats and shuts down. Will you replace the paste?",
        a: "We clean the fans and the fins first, and we test that the fan spins. Paste is quoted only if the paste we find has failed. Do not run the laptop on bedding while you wait. We do not promise same-day.",
      },
      {
        q: "The screen is black but the keyboard lights up. Is the panel dead?",
        a: "Not always. It can be the display cable, the backlight, or the graphics output. An external screen tells us a lot. Bring the charger. Diagnosis is free, and you approve a written quote before parts.",
      },
      {
        q: "Can you upgrade the SSD or RAM?",
        a: "When that model has the slots. Many gaming chassis do. Some thin ones do not. We check before we order a drive or a module. A Windows reinstall is a separate job, and we ask before anything is wiped.",
      },
      {
        q: "I spilled a drink on it during a game. What now?",
        a: "Switch it off and unplug the charger. Do not put it on a radiator. Bring it to 23 High Street, Whitton, Twickenham TW2 7LB. Call 020 8847 4747 or WhatsApp 07918 440326. Not every liquid-damaged board can be repaired. If the files matter more than the laptop, say so.",
      },
    ],
    sections: [
      {
        heading: "Heat, picture, power, and Windows",
        paragraphs: [
          "Overheating, a noisy fan and a shutdown under load are one group. No display and artefacting are another: lines, coloured blocks, or a picture that fails on an external screen as well. Crashes and blue screens can be heat, memory, storage or a driver. We do not pick one from a message. Power faults include a worn charger, a damaged DC jack or USB-C port, and a battery that no longer holds a charge. A laptop that will not boot at all is not booked as a fan clean.",
          "RGB that has gone dark, or a keyboard zone that has died, is checked before anyone replaces a motherboard for the sake of a light. Driver trouble is quoted after the hardware test, not instead of it. Liquid damage is a board inspection. There is a written 3-month warranty on the part we fitted and the work we did. Gaming desktops, including custom-built towers, are a different page.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Laptop overheating and fan cleaning" },
      { href: "/repairs/laptop/liquid-damage/", label: "Laptop liquid damage repair" },
      { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      { href: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
      { href: "/repairs/laptop/windows-reinstall/", label: "Windows reinstall" },
      { href: "/repairs/laptop/msi/", label: "MSI laptop repair" },
      { href: "/repairs/laptop/asus/", label: "ASUS laptop repair" },
      { href: "/repairs/laptop/acer/", label: "Acer laptop repair" },
      { href: "/repairs/laptop/dell/", label: "Dell laptop repair" },
      { href: "/repairs/laptop/lenovo/", label: "Lenovo laptop repair" },
      { href: "/repairs/laptop/hp/", label: "HP laptop repair" },
      GAMING_PC,
      HUB,
      BOOK,
    ],
  },
];

export const GAMING_PC_SERVICE: Service = {
  slug: "pc/gaming-pc-repair",
  device: "pc",
  deviceLabel: "PC",
  name: "Gaming PC repair",
  h1: "Gaming PC repair in Whitton and Twickenham",
  title: "Gaming PC repair in Whitton",
  metaDescription:
    "Gaming PC repair in Whitton and Twickenham. GPU faults, no display, overheating, PSU and upgrades. Free diagnosis at 23 High Street. Written quote.",
  fromPrice: "Quote",
  turnaround: "After diagnosis",
  quoteOnly: true,
  docketId: "GAMPC",
  faultLooksLike: [
    "A tower that posts and then shows no picture, or a picture full of artefacts once a game starts",
    "Fans at full speed, shutdowns under load, or a graphics card that is too hot to be a software glitch",
    "A PC that will not switch on, clicks, or dies when the graphics card asks the power supply for current",
    "Crashes and blue screens, a boot that never reaches Windows, or RGB that has gone dark while the PC runs",
    "A custom-built desktop that needs an SSD, more RAM, or a graphics card fitted if the case and the supply allow it",
  ],
  whatWeDo: [
    "We diagnose any fault on a gaming desktop, including custom-built towers, and we repair it when the repair is sensible. No display is a list, not a guess: the lead, the card, the memory, then the board. Artefacting that also appears on another screen points at the card or the board, not the monitor. Bring the cable. We have screens in the shop. Diagnosis is free.",
    "Overheating on a tower is case airflow, dust in the heatsink, a fan that has stopped, or paste that has dried on the processor or the card. We clean and test before we quote paste or a new cooler. Power faults are often the power supply. We test the supply before we condemn the computer. A card that needs more current than the supply can give is not fixed by a driver. Crashes, blue screens and a machine that will not boot are separated from a Windows problem. We reinstall or repair drivers only after the hardware has been ruled out, and we ask before anything is wiped.",
    "Upgrades are part of the job when the case can take them: an SSD, RAM, or fitting a graphics card if the length, the power connectors and the supply allow it. We do not build a gaming PC from a parts list, and we do not publish graphics-card prices. Liquid in a tower, a drink through the top vent or a spill onto the card, is a board inspection, not a dry-out on a radiator. RGB and a dead peripheral are checked before a motherboard is condemned for the sake of a light. We are an independent shop at 23 High Street, Whitton, Twickenham TW2 7LB.",
  ],
  parts:
    "A fan, a power supply, storage or memory that physically fits that case, or a graphics card only when the chassis and the supply can run it. Parts are quoted after we open the tower. A custom build still has to be seen. We do not guess a card from a message.",
  warranty: WARRANTY,
  photoShot: "A desktop tower open on the bench, graphics card and power supply visible, no personal files on screen",
  priceTable: [],
  faqs: [
    {
      q: "Do you repair custom-built gaming PCs?",
      a: "Yes. A tower someone built at home is diagnosed the same way as a branded desktop, once we can see the supply, the board and the card. We do not design a new build, and we do not publish a menu of graphics cards.",
    },
    {
      q: "The PC has no picture. Is the graphics card dead?",
      a: "Sometimes. It can also be the cable, the RAM, or the board. Bring the lead you were using. We test on a screen in the shop. You get a written quote before any card is ordered. We do not promise same-day.",
    },
    {
      q: "Will you fit a new SSD, RAM or graphics card?",
      a: "When the case, the slots and the power supply allow it. That is a quoted upgrade, not a PC we build from a shopping list. If a card will not fit, or the supply cannot run it, we say so.",
    },
    {
      q: "It crashes or shows a blue screen in games. Drivers or hardware?",
      a: "We check heat, memory, storage and the card before we blame a driver. A reinstall is the next step only when the hardware test says the software is the fault. We ask before Windows is wiped.",
    },
    {
      q: "Where do I bring a gaming PC?",
      a: "23 High Street, Whitton, Twickenham TW2 7LB. A tower travels better in a car than on the train. Call 020 8847 4747 or WhatsApp 07918 440326 if you want us to expect it. Diagnosis is free. There is a written 3-month warranty on the part and the work. Gaming laptops have their own page.",
    },
  ],
  sections: [
    {
      heading: "A tower is not a laptop",
      paragraphs: [
        "A gaming laptop and a gaming desktop overheat in different places. The laptop's airway is a heatpipe and two small fans. The desktop is a case, a supply, and a card that can be the length of the chassis. We do not book them as the same job. Laptops stay on the gaming laptop page. This page is the tower, the small-form machine that is still a desktop, and the custom build.",
        "Whitton and Twickenham are where the shop is. Hounslow, Isleworth, Feltham and Richmond come to the same bench. Monday to Friday 9am–6pm, Saturday 10:30am–5pm. If we cannot justify the repair, you pay nothing for a fix we did not do. Diagnosis is free either way.",
      ],
    },
  ],
  related: [
    { href: "/repairs/laptop/gaming-laptop-repair/", label: "Gaming laptop repair" },
    { href: "/repairs/pc/", label: "Desktop PC repair" },
    { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade, if it is not a tower" },
    { href: "/repairs/laptop/data-recovery/", label: "Data recovery if the files matter more" },
    { href: "/repairs/laptop/msi/", label: "MSI laptop repair" },
    { href: "/repairs/laptop/asus/", label: "ASUS laptop repair" },
    HUB,
    BOOK,
  ],
};
