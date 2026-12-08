// Windows laptop repairs for the one shop at 23 High Street, Whitton.
// No published prices. Independent shop, not a brand partner.

import type { DeviceHub, Service } from "./services";
import { SITE } from "./site";

const WARRANTY = `A written ${SITE.repairsWarranty} warranty on the part we fitted and the work we did. New physical damage after the repair is not covered.`;

export const LAPTOP_SERVICES: Service[] = [
  {
    slug: "laptop/battery-replacement",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Battery replacement",
    h1: "Laptop battery replacement in Twickenham",
    title: "Laptop battery replacement in Whitton",
    metaDescription:
      "Laptop battery replacement in Whitton for HP, Dell, Lenovo, ASUS, Acer and MSI. Swollen or short-life batteries. Free diagnosis at 23 High Street.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "A battery that used to last a day and now dies before lunch, on a charge you have not changed",
      "A trackpad or keyboard that sits proud, or a lid that will not close flat, because the cell has swollen",
      "A laptop that only stays on while the charger is plugged in",
      "A charge light that cycles, or Windows reporting a battery that will not calibrate",
    ],
    whatWeDo: [
      "We confirm it is the cell and not the charger, the charging port or a board that has stopped talking to the battery. A free diagnosis at the counter sorts those apart. Bring the charger you actually use.",
      "HP Pavilion and Envy, Dell Inspiron and Latitude, Lenovo IdeaPad and ThinkPad, ASUS VivoBook and TUF, Acer Aspire and Nitro, and MSI gaming laptops are the machines we see from Whitton and Twickenham. Some packs unplug. Some are buried under the board or glued in. If getting the cell out would wreck the chassis, we say so before any work starts.",
      "A swollen battery is the one to stop using. Do not keep charging it, and do not press the lid shut. Bring it in switched off. We do not promise every pack is a sensible replacement. You get a written quote first, and you can take the laptop home.",
    ],
    parts:
      "A matched battery for the exact model, identified from the sticker underneath rather than the name on the lid. If the right cell is not a sensible repair on that chassis, we tell you before we order anything.",
    warranty: WARRANTY,
    photoShot: "A laptop battery on the bench beside the machine it came out of, with no personal files on screen",
    priceTable: [],
    faqs: [
      {
        q: "How much is a laptop battery replacement in Twickenham?",
        a: "Prices are confirmed in store after we inspect your device. Diagnosis is free. The quote names the battery for your exact model, and you approve it before we fit anything. There is a written 3-month warranty on the cell and the fitting.",
      },
      {
        q: "My laptop battery is swollen. Is it safe to keep using?",
        a: "Stop. Switch it off, unplug the charger, and do not force the lid closed. Bring it to 23 High Street, Whitton, Twickenham TW2 7LB. A swollen cell is a battery job, not something to watch for another month.",
      },
      {
        q: "Can every Windows laptop battery be replaced?",
        a: "No. Many HP, Dell, Lenovo, ASUS, Acer and MSI models take a replaceable pack. Some thin machines glue the cell in. We look first and we will not start a repair that means destroying the base.",
      },
      {
        q: "Will I lose my files?",
        a: "A battery swap does not wipe the drive. If the laptop will not switch on at all, tell us whether the files matter before we go further. Data recovery is a separate job.",
      },
      {
        q: "Do I need an appointment?",
        a: "No. Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm, or call 020 8847 4747 or WhatsApp 07918 440326. A photo of the model sticker helps us check the battery before you travel from Hounslow, Isleworth or Feltham.",
      },
    ],
    sections: [
      {
        heading: "What to bring",
        paragraphs: [
          "The laptop and its charger. If the case is already bulging, carry it flat and do not stack books on it. The model sticker is usually underneath. On a Dell that is the service tag. On an HP it is the product number. On a Lenovo it is the model and serial line. A photo of that sticker is enough if you want to ask before you come.",
          "People bring these in from Whitton and Twickenham, and from Teddington, Richmond and Hampton. There is one workshop, at 23 High Street. We are an independent repair shop. We are not an HP, Dell, Lenovo, ASUS, Acer or MSI service centre.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/", label: "Windows laptop repair in Whitton" },
      { href: "/repairs/laptop/charging-port-repair/", label: "Laptop charging port and DC jack repair" },
      { href: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
      { href: "/repairs/macbook/battery-replacement/", label: "MacBook battery replacement" },
      { href: "/book/", label: "Book a repair visit" },
    ],
  },
  {
    slug: "laptop/keyboard-replacement",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Keyboard replacement",
    h1: "Laptop keyboard replacement in Twickenham",
    title: "Laptop keyboard replacement in Whitton",
    metaDescription:
      "Laptop keyboard replacement in Whitton and Twickenham. Dead keys, spills and worn keys on HP, Dell, Lenovo, ASUS, Acer and MSI. Free diagnosis before any work.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "One key that types nothing, or a key that repeats, after a spill or a crumb worked underneath",
      "A ThinkPad, IdeaPad or Pavilion keyboard where a whole row has gone dead",
      "Letters that rub off, or a keycap that snapped, on a machine you still want to keep",
      "A keyboard that types the wrong character, or sticks, after tea went through it",
    ],
    whatWeDo: [
      "We check whether the fault is the keyboard, the ribbon, or liquid that has already reached the board. A single dead key after a spill is not the same job as a worn set of letters. Diagnosis is free, and the quote comes before we order a part.",
      "On many HP, Dell, Lenovo, ASUS, Acer and MSI models the keyboard is part of the palm rest, not a loose pad. ThinkPad keyboards are often a separate part. A Yoga or a thin ZenBook may not be. We identify which from the model, then we tell you what the repair actually involves. We do not promise a keyboard is always worth replacing.",
      "If the spill is recent, switch the laptop off and do not keep typing on it. The liquid-damage page is the right place when the machine will not start, or the trackpad has gone as well. A dry, worn keyboard stays on this page.",
    ],
    parts:
      "A keyboard or palm-rest assembly matched to the model number, including the backlight and the layout you already have where that part exists. UK and US layouts are not the same part.",
    warranty: WARRANTY,
    photoShot: "A laptop keyboard lifted from the palm rest, ribbon still visible, no documents on the screen",
    priceTable: [],
    faqs: [
      {
        q: "Can you replace one key, or does the whole keyboard have to come out?",
        a: "A lost keycap is sometimes just the cap. A dead switch, a spill, or a cracked retainer is usually the whole keyboard or the top case. We say which after a look, and we quote before we order it.",
      },
      {
        q: "Do you replace ThinkPad, IdeaPad, Pavilion and Inspiron keyboards?",
        a: "Yes, and ASUS, Acer and MSI keyboards as well, when a sensible part exists for that model. We are an independent shop at 23 High Street, Whitton, Twickenham TW2 7LB. We are not a brand service centre.",
      },
      {
        q: "I spilled a drink on the keyboard. Should I let it dry?",
        a: "Switch it off and unplug the charger. Do not put it on a radiator. If it still works, bring it in before corrosion starts. If it will not start, use the liquid-damage repair page. That is a board check, not a keyboard guess.",
      },
      {
        q: "How long will the keyboard take?",
        a: "We confirm timing after diagnosis, once we know the exact part. We do not promise a same-day keyboard. Screen panels are the job we already describe as next working day. This is not that job.",
      },
      {
        q: "Will my files be wiped?",
        a: "No. A keyboard replacement does not reinstall Windows. Back up anything precious anyway, because a laptop that has been wet can fail later for a reason that has nothing to do with the keys.",
      },
    ],
    sections: [
      {
        heading: "Layouts and stickers",
        paragraphs: [
          "Tell us if the keyboard is backlit, and whether it is a UK layout. A photo of the keys and a photo of the sticker underneath are the two pictures that help. The marketing name on the lid, such as Pavilion or Inspiron, is not specific enough on its own.",
          "Walk in during opening hours, or call 020 8847 4747 or WhatsApp 07918 440326. Customers come from Twickenham, Hounslow, Isleworth, Feltham and Teddington. The shop is 23 High Street, Whitton, Twickenham TW2 7LB.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/liquid-damage/", label: "Laptop liquid damage repair" },
      { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { href: "/repairs/laptop/", label: "All Windows laptop repairs" },
      { href: "/book/", label: "Book a repair visit" },
    ],
  },
  {
    slug: "laptop/charging-port-repair",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Charging port repair",
    h1: "Laptop charging port and DC jack repair",
    title: "Laptop charging port repair in Whitton",
    metaDescription:
      "Laptop charging port and DC jack repair in Whitton. Loose plugs and no charge on HP, Dell, Lenovo and other Windows laptops. Free diagnosis, written quote.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "The plug only charges if you hold it at an angle, or it falls out when the lead is nudged",
      "No charge at all, with a charger you have already tried in another socket at home",
      "A round DC jack that wobbles, or a USB-C port that charges sometimes and does data never",
      "A burning smell, a hot plug, or a port that has been pushed into the case",
    ],
    whatWeDo: [
      "The first test is the charger you bring. A tired adapter looks exactly like a dead port. We would rather find that at the counter than quote a jack you do not need. Diagnosis is free.",
      "Older HP, Dell, Lenovo, ASUS and Acer laptops often still use a round DC jack. The socket, the solder, or the centre pin can be the fault, and those are not the same repair. Newer machines, including many MSI gaming laptops and thin ZenBooks, charge over USB-C. A USB-C port that is loose is a different part from a barrel jack. We identify which you have before we talk about a repair.",
      "We do not promise every port can be repaired. If the damage has torn the board, or the only honest answer is a board replacement that is not worth doing, we say so. You approve a written quote or you take the laptop away. Timing is confirmed after that look. This is not a same-day promise.",
    ],
    parts:
      "A DC jack or USB-C charging port matched to the board we actually open, not a generic socket chosen from the badge on the lid. The charger is tested first so we do not fit a port to fix a dead adapter.",
    warranty: WARRANTY,
    photoShot: "A laptop DC jack beside the charger the customer brought in, socket lit so the pin is visible",
    priceTable: [],
    faqs: [
      {
        q: "Is it the charger or the charging port?",
        a: "We cannot know from a message alone. Bring the charger. If another charger wakes the laptop, the adapter is the fault and we will tell you. If a known-good charger still fails, we look at the jack or the USB-C port.",
      },
      {
        q: "Do you repair DC jacks on HP, Dell and Lenovo laptops?",
        a: "Yes, and on ASUS, Acer and MSI models that still have a barrel jack or a failed charging port. The shop is independent, at 23 High Street, Whitton, Twickenham TW2 7LB. We are not a partner of those brands.",
      },
      {
        q: "The plug has to be wiggled. Should I keep using it?",
        a: "That movement is what cracks the solder. Stop wiggling it and bring it in. If the plug is hot or you can smell burning, switch the laptop off and unplug it.",
      },
      {
        q: "Will you wipe Windows to repair a charging port?",
        a: "No. Port work does not reinstall the system and does not touch your files. If the laptop will not power on and you need the documents, say so. That may be data recovery instead.",
      },
      {
        q: "How do I get a quote?",
        a: "Walk in, call 020 8847 4747, or WhatsApp 07918 440326. Monday to Friday 9am–6pm, Saturday 10:30am–5pm. A photo of the port and the model sticker is useful if you are coming from Richmond, Teddington or Hounslow.",
      },
    ],
    sections: [
      {
        heading: "Barrel jack or USB-C",
        paragraphs: [
          "Look at the charger plug before you travel. A round plug with a pin in the middle is a DC jack. An oval or rectangular plug that also fits a phone charger is USB-C, and the fault might be the port, the cable or the adapter's wattage. Tell us which you have. We still confirm it on the bench.",
          "People bring loose jacks from Whitton, Twickenham, Feltham, Isleworth and Hampton. One shop, 23 High Street, Whitton, Twickenham TW2 7LB. If we cannot justify the repair, we say so before you spend anything.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { href: "/repairs/laptop/liquid-damage/", label: "Laptop liquid damage repair" },
      { href: "/repairs/laptop/", label: "Windows laptop repair" },
      { href: "/book/", label: "Book a repair visit" },
    ],
  },
  {
    slug: "laptop/overheating-fan-cleaning",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Fan cleaning",
    h1: "Laptop overheating and fan cleaning in Twickenham",
    title: "Laptop fan cleaning in Whitton",
    metaDescription:
      "Laptop overheating and fan cleaning in Whitton for HP, Dell, Lenovo, ASUS, Acer and MSI gaming laptops. Free diagnosis. Timing confirmed after we look.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "Fans that roar when the laptop is only showing a desktop, or a palm rest that is too hot to rest on",
      "The machine slows down after ten minutes, then picks up again once it has cooled",
      "An MSI Katana, Stealth, Raider, Cyborg or Thin that shuts down in a game, or an ASUS TUF or Acer Nitro that does the same",
      "A fan that rattles, scrapes, or does not spin at all, and a laptop that then gets hotter",
    ],
    whatWeDo: [
      "We find out why it is hot before we call it a clean. Dust in the fan and the heatsink is common on laptops that live on a sofa or a duvet. A fan that has seized is a different part. A board that shuts down for another reason will not be fixed by blowing dust across the room. Diagnosis is free.",
      "Fan cleaning is something we do on HP, Dell, Lenovo, ASUS, Acer and MSI. Gaming laptops collect more dust because they move more air. An MSI, a ROG, a TUF, a Nitro or a Predator that throttles in a game often needs the heatsink cleared properly, not a two-minute blast from outside. If the fan bearing has failed, we quote a fan. We do not promise a clean is the whole repair.",
      "Thermal paste is not an automatic extra. If we open the heatsink and the paste has dried up, we say so and quote that as part of the same job before we do it. If the paste is fine, we leave it. Timing is confirmed after we have seen the machine. We do not advertise this as a same-day service.",
    ],
    parts:
      "Often no parts: the work is opening the machine and clearing the fan and heatsink. A replacement fan is quoted only when the one fitted has failed. Paste is quoted only when the old paste has failed.",
    warranty: WARRANTY,
    photoShot: "A laptop fan and heatsink opened on the bench, dust visible, screen off",
    priceTable: [],
    faqs: [
      {
        q: "Do you clean MSI gaming laptop fans?",
        a: "Yes. Katana, Stealth, Raider, Cyborg, Thin, Pulse and the older GF-series machines come in from Whitton and Twickenham when they roar or shut down in a game. We are an independent shop, not an MSI partner. The same fan cleaning is available on HP, Dell, Lenovo, ASUS and Acer.",
      },
      {
        q: "Will cleaning the fan stop the laptop shutting down?",
        a: "Only if dust or a failing fan is why it shuts down. We check that before we call the job done. If the fault is elsewhere, a clean would be a waste of your money and we will say so.",
      },
      {
        q: "Should I block the vents or use a cooler pad instead?",
        a: "Do not block the vents, and do not run a gaming laptop on bedding. A pad does not remove dust that is already packed into the fan. Bring it in if it is throttling or switching itself off.",
      },
      {
        q: "How much does laptop fan cleaning cost?",
        a: "Prices are confirmed in store after we inspect your device. Diagnosis at 23 High Street, Whitton, Twickenham TW2 7LB is free. You get a written quote before we start, and a written 3-month warranty on the work we do.",
      },
      {
        q: "The laptop is slow as well as hot. Is that the fan?",
        a: "Sometimes. A machine that is also slow from a hard drive, low memory or a crowded startup is a different conversation. Those are the SSD, RAM and Windows pages. We will not clean a fan and pretend that fixed a failing drive.",
      },
    ],
    sections: [
      {
        heading: "MSI and other gaming laptops",
        paragraphs: [
          "MSI gaming laptops are built to run warm, and a layer of dust makes that worse. We see Katana and Thin models from people in Twickenham and Hounslow, and Stealth and Raider machines that live on a desk in Whitton. The repair is the same idea on an ASUS TUF or ROG, an Acer Nitro or Predator, a Dell G-series or a Lenovo Legion: clear the airway, test the fan, and only then talk about paste or a new fan.",
          "If the laptop is shutting down, stop the long gaming session and bring it in. Call 020 8847 4747 or WhatsApp 07918 440326 if you want us to expect it. The address is 23 High Street, Whitton, Twickenham TW2 7LB. Isleworth, Feltham, Teddington, Richmond and Hampton are the same shop. There is no second branch.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
      { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      { href: "/repairs/laptop/windows-reinstall/", label: "Windows reinstall" },
      { href: "/blog/laptop-slow-or-overheating-windows-laptop-servicing-whitton/", label: "Laptop slow or overheating: what servicing involves" },
      { href: "/repairs/laptop/gaming-laptop-repair/", label: "Gaming laptop repair" },
      { href: "/repairs/laptop/", label: "All Windows laptop repairs" },
    ],
  },
  {
    slug: "laptop/ram-upgrade",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "RAM upgrade",
    h1: "Laptop RAM upgrade in Twickenham",
    title: "Laptop RAM upgrade in Whitton",
    metaDescription:
      "Laptop RAM upgrade in Whitton. We check for a free slot on HP, Dell, Lenovo, ASUS, Acer and MSI before quoting. Soldered memory cannot be upgraded.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "Windows that grinds as soon as a browser and one other program are open",
      "A laptop with 4 GB or 8 GB that you have been told needs more memory, without anyone checking the slots",
      "An MSI, Legion, TUF, Nitro or Dell G-series machine that stutters once a game and a browser are open together",
      "A business Latitude, EliteBook, ProBook or ThinkPad that still earns its place but runs out of memory at work",
    ],
    whatWeDo: [
      "Memory is either in a slot or soldered to the board. Soldered memory cannot be upgraded, by us or by anyone else. We look, or we read the model, and we say which yours is before we talk about a module. A free diagnosis is there so you do not buy RAM that will not fit.",
      "Many Dell Latitude and older Inspiron models, HP ProBook and EliteBook machines, Lenovo ThinkPads, and a lot of MSI gaming laptops still have a slot. Some IdeaPads, VivoBooks, Swifts and newer thin laptops do not. Gaming chassis are more likely to have a slot than an ultrabook, and even that is not a rule. The sticker decides it.",
      "Where a slot exists, we fit a module the machine can actually use and we check that Windows sees it. We do not wipe the drive to add RAM. If the laptop is slow because of a hard drive rather than memory, we will point you at an SSD upgrade instead of selling you RAM you do not need. Timing is confirmed after we know the part.",
    ],
    parts:
      "A module of the type and speed that board will take, only after we have confirmed there is a slot. No module is ordered for a machine with soldered memory.",
    warranty: WARRANTY,
    photoShot: "A laptop SODIMM beside an open memory slot, screen off and no personal files visible",
    priceTable: [],
    faqs: [
      {
        q: "Can you add RAM to any laptop?",
        a: "No. If the memory is soldered, the upgrade does not exist. We tell you that at diagnosis and we do not charge you for a part that cannot be fitted. Diagnosis is free at 23 High Street, Whitton.",
      },
      {
        q: "Do MSI and other gaming laptops take more memory?",
        a: "Often, not always. Katana, Raider and many GF-series machines have a slot. Some thin gaming models do not. We check the exact model. The same check applies to HP, Dell, Lenovo, ASUS and Acer.",
      },
      {
        q: "Will more RAM speed up a laptop that still has a hard drive?",
        a: "It can help if Windows is running out of memory. It will not make a spinning hard drive feel like an SSD. If the drive is the bottleneck, we say so. Those are two different quotes.",
      },
      {
        q: "Will you reinstall Windows?",
        a: "Not for a RAM upgrade. Your files stay where they are. We confirm the new memory is visible before you leave. A reinstall is a separate page, and we ask before anyone wipes a drive.",
      },
      {
        q: "What should I send before I visit?",
        a: "A photo of the sticker underneath, and how much memory Windows reports if the laptop still boots. Call 020 8847 4747 or WhatsApp 07918 440326, or walk in. People come from Twickenham, Hounslow, Teddington and Richmond.",
      },
    ],
    related: [
      { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Laptop fan cleaning" },
      { href: "/repairs/laptop/windows-reinstall/", label: "Windows reinstall" },
      { href: "/repairs/laptop/", label: "Windows laptop repair" },
      { href: "/book/", label: "Book a repair visit" },
    ],
  },
  {
    slug: "laptop/windows-reinstall",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Windows reinstall",
    h1: "Windows reinstall in Whitton and Twickenham",
    title: "Windows reinstall for laptops in Whitton",
    metaDescription:
      "Windows reinstall in Whitton for a slow or stuck laptop. We ask before wiping and talk about a backup first. Free diagnosis at 23 High Street, TW2 7LB.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "Windows that sits on a repair loop, or a desktop that never quite finishes loading",
      "A laptop that is still slow after startup programs have been cut back, and you are ready to start again",
      "An update that failed halfway and left the machine unable to sign in",
      "Malware that a clean-up has not shifted, where you have agreed a reinstall is the next step",
    ],
    whatWeDo: [
      "A reinstall is not the first thing we suggest for a slow laptop. Dust, a hard drive, low memory, a crowded startup and ordinary malware all look like a tired copy of Windows. We check those before we talk about wiping anything. Diagnosis is free. The guide on a slow or hot laptop walks through that order.",
      "If a reinstall is the right job, we ask you first. We do not wipe a drive because it is quicker for us. We talk about a backup before we start. Documents, photos and the desktop can be copied off when the drive is still readable. If the drive will not read, that is data recovery, and if we cannot recover the files you need, you pay nothing. That rule is for the recovery, not a promise that every reinstall keeps everything.",
      "We install a normal copy of Windows for that laptop and check that it boots, sees the network, and opens. We do not leave a shop image full of extra software. Programs you use every day may need installing again from the makers, and we tell you that before you approve the quote. Timing is confirmed after diagnosis. This is not described as a same-day job.",
    ],
    parts:
      "Usually no parts. If the drive itself is failing, a reinstall will not hold and we stop to talk about an SSD or data recovery instead of repeating an install that will not last.",
    warranty: WARRANTY,
    photoShot: "A laptop on the bench at the Windows setup screen, with no personal account visible",
    priceTable: [],
    faqs: [
      {
        q: "Will a Windows reinstall delete my photos and documents?",
        a: "A clean install removes what is on the drive. We ask before we do that, and we copy off the files we can still read if you want them kept. If the drive is too damaged to read, we stop and talk about data recovery. If we cannot recover the files you asked for, you pay nothing.",
      },
      {
        q: "My laptop is slow. Do I need Windows reinstalling?",
        a: "Often no. A hard drive, too little RAM, fans full of dust, or a startup list can all do it. We look first. Virus removal is the page for pop-ups and browser hijacks. A reinstall is for when those have not fixed it, or Windows itself will not finish loading.",
      },
      {
        q: "Do you reinstall Windows on HP, Dell, Lenovo, ASUS, Acer and MSI?",
        a: "Yes, when the laptop is one we can set up honestly. We are independent. We are not a Microsoft, HP, Dell, Lenovo, ASUS, Acer or MSI service centre. The shop is 23 High Street, Whitton, Twickenham TW2 7LB.",
      },
      {
        q: "Can you keep my programs?",
        a: "Do not count on it. A clean install means programs are put back afterwards, and some need their own sign-in or installer. We say that before you agree, not after the drive is blank.",
      },
      {
        q: "How do I book?",
        a: "Walk in during opening hours, use the booking page, call 020 8847 4747, or WhatsApp 07918 440326. If the laptop still boots, back up anything you cannot lose before you travel from Twickenham, Hounslow or Feltham.",
      },
    ],
    related: [
      { href: "/repairs/laptop/virus-removal/", label: "Virus removal and laptop tune-up" },
      { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      { href: "/repairs/laptop/data-recovery/", label: "Laptop data recovery" },
      { href: "/blog/laptop-slow-or-overheating-windows-laptop-servicing-whitton/", label: "Slow or overheating laptop servicing" },
      { href: "/book/", label: "Book a repair visit" },
    ],
  },
  {
    slug: "laptop/liquid-damage",
    device: "laptop",
    deviceLabel: "Windows laptop",
    name: "Liquid damage",
    h1: "Windows laptop liquid damage repair",
    title: "Laptop liquid damage repair in Whitton",
    metaDescription:
      "Laptop liquid damage in Whitton for HP, Dell, Lenovo, ASUS, Acer and MSI. Switch it off and bring it in. Free diagnosis. Not every board can be saved.",
    fromPrice: "Quote",
    turnaround: "After diagnosis",
    quoteOnly: true,
    faultLooksLike: [
      "Tea, coffee, water or a soft drink across the keyboard, and a laptop that then misbehaves or will not start",
      "A machine that worked for an hour after a spill and then died, which is what corrosion looks like from the outside",
      "Keys, a trackpad or a USB port that failed together after liquid, even if the screen still lights",
      "An MSI, Pavilion, Inspiron or IdeaPad that was wiped down and switched back on, and is now worse",
    ],
    whatWeDo: [
      "Switch it off, unplug the charger, and do not keep trying the power button to see if it has recovered. Do not put it on a heater. Bring it in as it is. The longer a wet board stays powered, the further corrosion travels. Diagnosis is free. We do not promise the laptop can be saved.",
      "We open it, disconnect the battery where that can be done safely, and inspect the board. If the damage is limited, we clean what we can and test. If the spill has reached parts that will not hold a repair, we stop and tell you. A keyboard that died in the same spill may be a separate part, quoted on its own, and you can say no.",
      "If the files matter more than the laptop, say that first. Getting documents off a machine that will not start is data recovery. If we cannot recover the files you need, you pay nothing. That is the data-recovery rule. It is not a promise that the liquid-damaged laptop itself will be repaired. HP, Dell, Lenovo, ASUS, Acer and MSI spills are all assessed the same way. We are an independent shop, not a brand partner.",
    ],
    parts:
      "Often no parts at the start. The work is inspection and cleaning. A keyboard, battery or port damaged by the same spill is quoted separately, after we know what failed, and only if that repair is worth doing.",
    warranty: WARRANTY,
    photoShot: "A laptop opened after a spill, board visible under the light, screen off",
    priceTable: [],
    faqs: [
      {
        q: "What should I do immediately after spilling liquid on a laptop?",
        a: "Turn it off, unplug the charger, and tip liquid away from the keyboard if it is still pooled. Do not charge it, do not put it in rice, and do not keep pressing the power button. Bring it to 23 High Street, Whitton, Twickenham TW2 7LB.",
      },
      {
        q: "Can every liquid-damaged laptop be repaired?",
        a: "No. Some boards clean up and run. Some are too far gone, and we will say so after the free diagnosis rather than start a repair that will not hold. You approve any quote before work continues.",
      },
      {
        q: "I need the files more than the laptop. Can you help?",
        a: "Tell us that first. Data recovery is a separate job. If we cannot recover the files you asked for, you pay nothing. Repairing the laptop afterwards is only discussed if you still want it.",
      },
      {
        q: "Do you take HP, Dell, Lenovo, ASUS, Acer and MSI spills?",
        a: "Yes. Bring the machine. We are independent. We are not a partner of any of those brands. Call 020 8847 4747 or WhatsApp 07918 440326 if you are on the way from Twickenham, Hounslow, Isleworth or Richmond.",
      },
      {
        q: "Is a MacBook spill the same job?",
        a: "No. MacBook liquid damage is on its own page, because the board is built differently. This page is for Windows laptops.",
      },
    ],
    sections: [
      {
        heading: "What not to do while you travel",
        paragraphs: [
          "Rice does not pull liquid out of a connector, and a hairdryer pushes it further in. Leave the laptop off. If you can remove the battery from the outside without tools, do that. If you would need a screwdriver, leave it shut and let us open it.",
          "The shop is open Monday to Friday 9am–6pm and Saturday 10:30am–5pm. People come from Whitton, Feltham, Teddington, Hampton and Heston with the same spills. There is one address: 23 High Street, Whitton, Twickenham TW2 7LB.",
        ],
      },
    ],
    related: [
      { href: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
      { href: "/repairs/laptop/data-recovery/", label: "Laptop data recovery" },
      { href: "/repairs/laptop/charging-port-repair/", label: "Laptop charging port repair" },
      { href: "/repairs/macbook/liquid-damage/", label: "MacBook liquid damage" },
      { href: "/repairs/laptop/", label: "Windows laptop repair" },
    ],
  },
];

export const LAPTOP_HUB: DeviceHub = {
  slug: "laptop",
  label: "Windows laptops",
  blurb:
    "Screens, batteries, keyboards, charging ports, fans, RAM and SSD work for HP, Dell, Lenovo, ASUS, Acer and MSI.",
  title: "Laptop repair in Whitton, Twickenham",
  h1: "Laptop repair in Whitton, Twickenham",
  metaDescription:
    "Laptop repair in Whitton and Twickenham for HP, Dell, Lenovo, ASUS, Acer and MSI. Free diagnosis at 23 High Street. Call 020 8847 4747.",
  intro: [
    "My Gadgets Whitton is an independent repair shop at 23 High Street, Whitton, Twickenham TW2 7LB. We repair Windows laptops for people in Whitton and Twickenham, and for customers who travel from Hounslow, Isleworth, Feltham, Teddington, Richmond and Hampton. There is one workshop. Diagnosis is free, you get a written quote before work starts, and the repair carries a written 3-month warranty on the part we fitted and the work we did.",
    "We work on HP Pavilion, Envy, EliteBook, ProBook, Spectre, Victus and OMEN, Dell Inspiron, Latitude, XPS, Vostro, G-series and Alienware, Lenovo ThinkPad, IdeaPad, Yoga and Legion, ASUS VivoBook, ZenBook, TUF and ROG, Acer Aspire, Swift, Nitro and Predator, and MSI Katana, Cyborg, Stealth, Raider, Modern and Prestige. Each brand has its own page, linked below. Gaming laptops and gaming desktop PCs are repaired here too: we diagnose the fault, then we quote the repair. We are not a partner of those brands and we do not use their logos. If a repair is not sensible on that model, we say so.",
    "Screen panels are usually sourced the next working day, and fitting takes about an hour once the panel is here. Batteries, keyboards, charging ports, fan cleaning, RAM, a Windows reinstall and liquid damage are timed after we have seen the machine. We do not promise every fault can be fixed, and we do not promise same-day for those jobs.",
  ],
  links: [
    { href: "/repairs/laptop/screen-replacement/", label: "Laptop screen replacement in Whitton" },
    { href: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
    { href: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
    { href: "/repairs/laptop/charging-port-repair/", label: "Charging port and DC jack repair" },
    { href: "/repairs/laptop/overheating-fan-cleaning/", label: "Overheating and fan cleaning" },
    { href: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
    { href: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
    { href: "/repairs/laptop/windows-reinstall/", label: "Windows reinstall" },
    { href: "/repairs/laptop/virus-removal/", label: "Virus removal and tune-up" },
    { href: "/repairs/laptop/liquid-damage/", label: "Laptop liquid damage repair" },
    { href: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
    { href: "/repairs/laptop/data-recovery/", label: "Laptop data recovery" },
    { href: "/repairs/laptop/hp/", label: "HP laptop repair" },
    { href: "/repairs/laptop/dell/", label: "Dell laptop repair" },
    { href: "/repairs/laptop/lenovo/", label: "Lenovo laptop repair" },
    { href: "/repairs/laptop/asus/", label: "ASUS laptop repair" },
    { href: "/repairs/laptop/acer/", label: "Acer laptop repair" },
    { href: "/repairs/laptop/msi/", label: "MSI laptop repair" },
    { href: "/repairs/laptop/gaming-laptop-repair/", label: "Gaming laptop repair" },
    { href: "/repairs/pc/gaming-pc-repair/", label: "Gaming PC repair" },
    { href: "/book/", label: "Book a Windows laptop repair" },
  ],
  sections: [
    {
      heading: "HP laptop repair",
      id: "hp",
      link: {
        before: "Pavilion, Envy, EliteBook, ProBook, Spectre, Victus and OMEN are written up on the",
        href: "/repairs/laptop/hp/",
        label: "HP laptop repair",
        after: "page.",
      },
      paragraphs: [
        "HP laptops we see most are Pavilion and Envy from home, and ProBook and EliteBook from work. Spectre comes in less often, and the thin chassis means a battery or keyboard is not always a simple swap. Victus and OMEN are the gaming HPs, and they usually come in hot. Pavilion hinges crack at the plastic mounts. Envy batteries swell. Older Pavilions still have a round DC jack that wobbles. We identify the model from the product sticker, not from the HP badge.",
        "Common HP faults on this bench are screens, swollen batteries, keyboards after a spill, loose charging ports, fans packed with dust, and RAM on the ProBook and EliteBook models that still have a slot. A free look tells us which of those yours is. If the part is not worth fitting, we say so before you leave the laptop.",
      ],
    },
    {
      heading: "Dell laptop repair",
      id: "dell",
      link: {
        before: "Inspiron, Latitude, XPS, Vostro, G-series and Alienware are on the",
        href: "/repairs/laptop/dell/",
        label: "Dell laptop repair",
        after: "page.",
      },
      paragraphs: [
        "Dell repairs here are mostly Inspiron and Latitude, then XPS, Vostro, G-series and Alienware. Inspiron lids crack at the hinge. Latitude keyboards and batteries are the work machines. XPS panels and batteries are a different part from a standard 15-inch Inspiron, and some newer XPS memory is soldered. The service tag on the underside is what we order from.",
        "Bring a Dell that will not charge, runs hot, or has a dead keyboard. G-series machines often need fan cleaning rather than a new motherboard. We test the charger before we quote a DC jack. You get the price in the shop after that diagnosis, not from a guess at the series name.",
      ],
    },
    {
      heading: "Lenovo laptop repair",
      id: "lenovo",
      link: {
        before: "ThinkPad, IdeaPad, Yoga and Legion are on the",
        href: "/repairs/laptop/lenovo/",
        label: "Lenovo laptop repair",
        after: "page.",
      },
      paragraphs: [
        "Lenovo on this bench means ThinkPad, IdeaPad, Yoga and Legion. ThinkPad keyboards are usually their own part, and the TrackPoint comes with them. IdeaPad hinges fail in the plastic the same way a Pavilion does. Yoga touch screens are a different assembly from a non-touch IdeaPad panel. Legion laptops run hot, and the fault is often dust in the fans rather than a dead graphics chip.",
        "A Yoga that has been folded flat and no longer charges may be the USB-C port, the battery, or a hinge that has torn a cable. We do not treat those as one repair. The model number under the laptop, sometimes shown as an MTN, is what we need. Walk in at 23 High Street or send a photo of that sticker.",
      ],
    },
    {
      heading: "ASUS laptop repair",
      id: "asus",
      link: {
        before: "VivoBook, ZenBook, ROG and TUF are on the",
        href: "/repairs/laptop/asus/",
        label: "ASUS laptop repair",
        after: "page.",
      },
      paragraphs: [
        "ASUS laptops we repair are VivoBook, ZenBook, TUF and ROG. VivoBook hinges and palm rests crack. ZenBook batteries and keyboards sit in a thin case, so we check whether the repair is sensible before we order a part. TUF and ROG machines are the ones that arrive roaring, usually because the fans and heatsink are full of dust.",
        "A ZenBook that will not charge is often USB-C, not a barrel jack. A TUF that shuts down in a game is usually heat. We clean fans when that is the fault, and we quote thermal paste only if the old paste has failed. We are not an ASUS partner. If the storage is soldered, we will not sell you an SSD that cannot be fitted.",
      ],
    },
    {
      heading: "Acer laptop repair",
      id: "acer",
      link: {
        before: "Aspire, Swift, Nitro and Predator are on the",
        href: "/repairs/laptop/acer/",
        label: "Acer laptop repair",
        after: "page.",
      },
      paragraphs: [
        "Acer Aspire, Swift, Nitro and Predator are the ranges we see. Aspire hinges and screens are the everyday jobs. Swift machines are thinner, so a battery or keyboard quote depends on how that model is built. Nitro and Predator are the gaming line: loud fans, hot air, and shutdowns once the heatsink is blocked.",
        "We match Acer screens from the panel part number, the same way we do for HP and Dell. Most screen panels are sourced the next working day and fitted in about an hour. Other Acer repairs are timed after diagnosis. A Predator that only needs fan cleaning should not be quoted as a new screen.",
      ],
    },
    {
      heading: "MSI gaming laptops",
      id: "msi",
      link: {
        before: "Katana, Cyborg, Stealth, Raider, Modern and Prestige are on the",
        href: "/repairs/laptop/msi/",
        label: "MSI laptop repair",
        after: "page.",
      },
      paragraphs: [
        "MSI gaming laptops are a normal part of the bench, not a side note. We repair Katana, Stealth, Raider, Cyborg, Thin, Pulse and the older GF-series machines. Modern and Prestige are the thinner MSI laptops, and they are not the same job as a Katana. The gaming machines come in from Whitton and Twickenham when the fans scream, the frame rate falls after a few minutes, or the laptop switches off in a game. Dust in the heatsink is the usual reason. A seized fan is the next. We clean the fan and the fins, and we only quote paste when the paste we find has dried out.",
        "The same MSI machines also need ordinary repairs: a worn battery from being left on a charger, a dead key, a loose DC jack on older models, a USB-C charging fault on newer ones, a RAM upgrade where a slot exists, and liquid damage if a drink went through the keyboard. Not every MSI fault is economical. Some thin Stealth and Thin models are awkward to open, and we will say if a battery or keyboard is not a sensible job.",
        "We are an independent shop. We are not an MSI partner, and we do not fit MSI badges or claim a partnership. Bring the laptop to 23 High Street, Whitton, Twickenham TW2 7LB, or call 020 8847 4747 or WhatsApp 07918 440326. Fan cleaning, batteries, keyboards, RAM, charging ports and liquid damage on MSI are quoted after a free diagnosis, like every other brand on this page.",
      ],
    },
  ],
  faqs: [
    {
      q: "Which laptop brands do you repair in Whitton?",
      a: "HP, Dell, Lenovo, ASUS, Acer and MSI, including Pavilion, Inspiron, ThinkPad, VivoBook, Aspire and MSI Katana or Stealth gaming laptops. We are an independent shop at 23 High Street, Whitton, Twickenham TW2 7LB. Diagnosis is free.",
    },
    {
      q: "How much is a Windows laptop screen replacement?",
      a: "Prices are confirmed in store after we inspect your device. We quote from the panel part number. Most panels are sourced the next working day and fitted in about an hour. There is a written 3-month warranty on the part and the fitting.",
    },
    {
      q: "Do you repair MSI gaming laptops?",
      a: "Yes. Overheating and fan cleaning are the jobs we see most, along with batteries, keyboards, RAM where the slots exist, charging ports and liquid damage. We confirm the fault before we quote. We are not an MSI partner.",
    },
    {
      q: "How long will I be without my laptop?",
      a: "Screen panels are usually here the next working day, and fitting takes about an hour once the panel is in. Batteries, keyboards, ports, fans, RAM and liquid damage are timed after diagnosis. We do not promise same-day for those.",
    },
    {
      q: "Do I need to book?",
      a: "No. Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. Call 020 8847 4747 or WhatsApp 07918 440326 if you want us to expect a screen, a swollen battery or a gaming laptop that is shutting down.",
    },
    {
      q: "Will I lose my files?",
      a: "A screen, battery, keyboard, port, fan clean or RAM upgrade does not wipe the drive. A Windows reinstall does, and we ask first. If the drive has failed, data recovery is separate, and if we cannot recover the files you need, you pay nothing.",
    },
    {
      q: "What if the laptop has had liquid on it?",
      a: "Switch it off, do not charge it, and bring it in. We inspect it and tell you if a repair is realistic. Not every liquid-damaged board can be fixed. The liquid-damage page explains what to do on the way here.",
    },
    {
      q: "What warranty do you give?",
      a: "A written 3-month warranty on the repair. New physical damage after the repair is not covered. Full terms are on the warranty page.",
    },
  ],
};
