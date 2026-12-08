import type { BlogPost } from "./blog";

function link(text: string, to: string) {
  return { text, to };
}

const book = link("book a repair visit", "/book/");

export const LAPTOP_BRAND_GUIDES: BlogPost[] = [
  {
    slug: "hp-laptop-not-charging-dc-jack-battery",
    title: "HP laptop not charging in Whitton",
    metaDescription:
      "HP laptop not charging in Whitton or Twickenham? How a dead charger, a DC jack and a swollen battery differ, before you come to 23 High Street.",
    date: "2026-12-08",
    author: "The bench",
    excerpt:
      "An HP that only charges at an angle, or only stays on when plugged in, is not one fault. Here is how we separate the charger, the jack and the battery.",
    coverShot: "A laptop open on a blue repair mat, side ports visible, with a screwdriver beside it",
    coverImage: "/images/laptop-virus-removal.webp",
    related: [
      { to: "/repairs/laptop/hp/", label: "HP laptop repair" },
      { to: "/repairs/laptop/charging-port-repair/", label: "Laptop charging port and DC jack repair" },
      { to: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { to: "/repairs/laptop/", label: "Windows laptop repair in Whitton" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "An HP that has stopped charging is one of the laptops people carry into 23 High Street from Whitton and Twickenham, and from Hounslow and Feltham. Windows may say plugged in and not charging. That can be the adapter, the socket, the cell, or, less often, the board that talks to the battery. This note is how we tell them apart on Pavilion, Envy, ProBook, EliteBook and Spectre machines, without guessing from the badge on the lid.",
        ],
      },
      {
        type: "h2",
        text: "Start with the charger you actually use",
      },
      {
        type: "p",
        text: [
          "Bring the charger. A tired HP adapter looks exactly like a dead port. The lead kinks at the plug, the barrel splits, or a USB-C charger that was meant for a phone is asked to run a laptop and simply cannot. We would rather find that at the counter than quote a jack you do not need. If another charger wakes the laptop, the adapter is the fault and we will say so. If a known-good charger still fails, we look at the socket.",
        ],
      },
      {
        type: "p",
        text: [
          "Older Pavilion, ProBook and EliteBook machines often still use a round DC jack. The plug only charges if you hold it at an angle, or it falls out when the lead is nudged. That movement is what cracks the solder. Stop wiggling it. The socket, the solder and the centre pin are not the same repair, and a burning smell or a hot plug means you switch the laptop off and unplug it. Newer Envy and Spectre machines, and a lot of recent HP laptops, charge over USB-C. A loose USB-C port is a different part from a barrel jack. The ",
          link("charging port and DC jack repair", "/repairs/laptop/charging-port-repair/"),
          " page is the one for that job, once the charger has been ruled out.",
        ],
      },
      {
        type: "h2",
        text: "When it is the battery, not the plug",
      },
      {
        type: "p",
        text: [
          "A laptop that only stays on while the charger is connected can still have a healthy port. The cell has stopped holding a charge. Envy batteries are the ones we see swollen: the trackpad sits proud, or the lid will not close flat. That is the one to stop using. Do not keep charging it, and do not press the lid shut. Switch it off and carry it flat. A Pavilion that used to last a day and now dies before lunch, on a charge you have not changed, is the same conversation without the swelling.",
        ],
      },
      {
        type: "p",
        text: [
          "Not every HP pack unplugs. Some are buried under the board. Spectre and other thin chassis sometimes glue the cell in. If getting it out would wreck the base, we say so before any work starts. The product number on the sticker underneath is what we order from, not the word Pavilion. ",
          link("Laptop battery replacement", "/repairs/laptop/battery-replacement/"),
          " is the general page. The HP-specific list of series, including Victus and OMEN when the fault is heat rather than charge, is on ",
          link("HP laptop repair", "/repairs/laptop/hp/"),
          ".",
        ],
      },
      {
        type: "h2",
        text: "What we will not pretend a wiggle has told us",
      },
      {
        type: "p",
        text: [
          "We do not pick a cause from a photo of the charge light. Diagnosis at the counter is free. You get a written quote before we order a part, and you can take the laptop home. Timing is confirmed after that look. This is not a same-day promise. A jack or a battery is not a next-day screen job.",
        ],
      },
      {
        type: "p",
        text: [
          "If the laptop will not switch on at all, and the files matter, say so before we go further. A charging repair does not wipe the drive. A machine that is dead for another reason might. ",
          link("Laptop data recovery", "/repairs/laptop/data-recovery/"),
          " is the separate job, and if we cannot recover the files you need, you pay nothing. That rule is for the recovery. It is not a promise that every dead HP board can be brought back.",
        ],
      },
      {
        type: "h2",
        text: "Pavilion, Envy, and the work machines",
      },
      {
        type: "p",
        text: [
          "Pavilion and Envy are what we see from home. ProBook and EliteBook come from work, and they often still have a RAM slot the thin Envy does not. A ProBook that will not charge is still a charger-then-port-then-battery test. It is not a reason to quote memory. Spectre comes in less often. The thin chassis means a battery quote depends on how that model is built. Victus and OMEN that shut down in a game are usually heat, and they belong on the ",
          link("gaming laptop repair", "/repairs/laptop/gaming-laptop-repair/"),
          " page unless the only symptom is that they will not take a charge on the desk.",
        ],
      },
      {
        type: "p",
        text: [
          "We are an independent shop. We are not an HP partner and we do not use HP logos. The same bench sees Dell, Lenovo, ASUS, Acer and MSI. If your machine is one of those, start from the ",
          link("Windows laptop repair", "/repairs/laptop/"),
          " page rather than forcing it into an HP jack story.",
        ],
      },
      {
        type: "h2",
        text: "What to bring from Whitton or Twickenham",
      },
      {
        type: "p",
        text: [
          "The laptop and its charger. If the case is already bulging, do not stack books on it. A photo of the product sticker is useful if you want to ask before you travel from Feltham, Hounslow or Isleworth. The shop is one workshop, at 23 High Street, Whitton, Twickenham TW2 7LB. ",
          link("Whitton", "/areas/whitton/"),
          " is the street the door is on. ",
          link("Twickenham", "/areas/twickenham/"),
          " is the next stop, not a second branch.",
        ],
      },
      {
        type: "p",
        text: [
          "Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. Sunday is closed. Call 020 8847 4747 or WhatsApp 07918 440326, or ",
          book,
          " if you want the visit set aside. There is a written 3-month warranty on the part we fitted and the work we did. New physical damage after the repair is not covered. We would rather test the charger in front of you than sell you a port you do not need.",
        ],
      },
    ],
  },
  {
    slug: "lenovo-thinkpad-keyboard-replacement",
    title: "ThinkPad keyboard repair in Whitton",
    metaDescription:
      "Lenovo ThinkPad keyboard replacement in Whitton and Twickenham. Dead keys, spills and the TrackPoint, and when the part is not a loose pad. Free diagnosis.",
    date: "2026-12-08",
    author: "The bench",
    excerpt:
      "A ThinkPad keyboard is often its own part, TrackPoint included. Here is when that is true, when a spill has already reached the board, and what to send us.",
    coverShot: "A laptop keyboard on a blue repair mat, shown with a cracked screen on one half and a clear screen on the other",
    coverImage: "/images/laptop-screen-replacement.webp",
    related: [
      { to: "/repairs/laptop/lenovo/", label: "Lenovo laptop repair" },
      { to: "/repairs/laptop/keyboard-replacement/", label: "Laptop keyboard replacement" },
      { to: "/repairs/laptop/liquid-damage/", label: "Laptop liquid damage repair" },
      { to: "/repairs/laptop/", label: "Windows laptop repair in Whitton" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "ThinkPad keyboards arrive at 23 High Street from Whitton, Twickenham, Richmond and Teddington with one dead key, a row that has gone, or letters that rub off on a machine the owner still wants to keep. People also bring them after tea went through the keys. Those are not the same job. A dry, worn key can be the keyboard. A wet one might already be the board. This note is about Lenovo ThinkPads specifically. IdeaPad hinges and Yoga touch screens are a different conversation, and they live on the ",
          link("Lenovo laptop repair", "/repairs/laptop/lenovo/"),
          " page with Legion heat.",
        ],
      },
      {
        type: "h2",
        text: "Why a ThinkPad keyboard is often its own part",
      },
      {
        type: "p",
        text: [
          "On many ThinkPads the keyboard lifts out as its own part. The TrackPoint, the little stick in the middle of the keys, comes with it. That is not how a lot of other Windows laptops are built. On those, the keyboard is riveted into the palm rest and the repair is the whole top case. We do not promise every ThinkPad is the easy version. The model number underneath, sometimes shown as an MTN, decides it. A photo of that sticker and a photo of the keys are the two pictures that help. The word ThinkPad on the lid is not specific enough, and a UK layout is not the same part as a US layout.",
        ],
      },
      {
        type: "p",
        text: [
          "A lost keycap is sometimes just the cap. A dead switch, a cracked retainer, or a key that repeats is usually the keyboard. We say which after a look, and we quote before we order it. The wider ",
          link("laptop keyboard replacement", "/repairs/laptop/keyboard-replacement/"),
          " page covers HP, Dell, ASUS, Acer and MSI as well. This one stays with the TrackPoint and the way Lenovo built the ThinkPad.",
        ],
      },
      {
        type: "h2",
        text: "A spill is not a worn key",
      },
      {
        type: "p",
        text: [
          "If the drink was today, switch the laptop off and unplug the charger. Do not keep typing to see which keys still work. Do not put it on a radiator. Corrosion does not wait for a convenient afternoon. If the machine still starts and the trackpad is fine, it may still be a keyboard. If it will not start, or the trackpad has gone as well, that is liquid damage: a board check, not a keyboard guess. The ",
          link("laptop liquid damage", "/repairs/laptop/liquid-damage/"),
          " page is the one to read on the way here.",
        ],
      },
      {
        type: "p",
        text: [
          "A keyboard replacement does not reinstall Windows and does not wipe the drive. A laptop that has been wet can fail later for a reason that has nothing to do with the keys. Back up anything precious if the machine still starts. If it does not start and the files are the point, say that before we order a keyboard. Data recovery is separate, and if we cannot recover the files you need, you pay nothing.",
        ],
      },
      {
        type: "h2",
        text: "TrackPoint, backlight, and the layout",
      },
      {
        type: "p",
        text: [
          "Tell us if the keyboard is backlit, and whether the TrackPoint still moves the pointer when the keys have failed. A pointer that works and a key that does not is useful information. It does not, by itself, prove the part. We still read the model. Backlight and layout have to match. Fitting a keyboard that types the wrong character because the layout was guessed from a photo of one key is a waste of the visit.",
        ],
      },
      {
        type: "p",
        text: [
          "IdeaPad keyboards are often the palm rest, not this separate part. A Yoga that has been folded flat may have torn a cable, and the touch glass is its own assembly. Do not book a Yoga as a ThinkPad keyboard because both say Lenovo. Legion machines that run hot are on the ",
          link("gaming laptop repair", "/repairs/laptop/gaming-laptop-repair/"),
          " page. A dead Legion key can still be a keyboard, and we will say so if that is all it is.",
        ],
      },
      {
        type: "h2",
        text: "What the bench actually does",
      },
      {
        type: "p",
        text: [
          "Diagnosis is free at 23 High Street, Whitton, Twickenham TW2 7LB. We check whether the fault is the keyboard, the ribbon, or liquid that has reached the board. Then we quote. You approve it or you take the ThinkPad home. We do not promise a keyboard is always worth replacing, and we do not promise same-day. We confirm timing once we know the exact part. There is a written 3-month warranty on the part we fitted and the work we did. New physical damage afterwards is not covered.",
        ],
      },
      {
        type: "p",
        text: [
          "We are an independent shop. We are not a Lenovo partner. Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. From ",
          link("Twickenham", "/areas/twickenham/"),
          " it is a short trip to ",
          link("Whitton", "/areas/whitton/"),
          ". Richmond, Teddington and Isleworth use the same door. Call 020 8847 4747 or WhatsApp 07918 440326, or ",
          book,
          ". A photo of the sticker means we are not ordering a keyboard for the wrong year of ThinkPad.",
        ],
      },
    ],
  },
  {
    slug: "msi-gaming-laptop-overheating-fan-cleaning",
    title: "MSI gaming laptop overheating",
    metaDescription:
      "MSI gaming laptop overheating in Whitton: Katana, Cyborg, Stealth and Raider fans, when paste is worth quoting, and when the fault is not heat.",
    date: "2026-12-08",
    author: "The bench",
    excerpt:
      "A Katana that shuts down in a game is often dust, not a dead graphics chip. Here is what we clean, when we quote paste, and what a clean will not fix.",
    coverShot: "An open laptop chassis on the bench, with hinges and the internal battery in view",
    coverImage: "/images/laptop-hinge-repair.webp",
    related: [
      { to: "/repairs/laptop/msi/", label: "MSI laptop repair" },
      { to: "/repairs/laptop/gaming-laptop-repair/", label: "Gaming laptop repair" },
      { to: "/repairs/laptop/overheating-fan-cleaning/", label: "Laptop overheating and fan cleaning" },
      { to: "/repairs/pc/gaming-pc-repair/", label: "Gaming PC repair" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "MSI gaming laptops come into 23 High Street from Whitton and Twickenham when the fans scream, the frame rate falls after a few minutes, or the machine switches off in a game. Katana and Cyborg are the ones we see most. Stealth and Raider come in too, usually from a desk rather than a lap, and they run hot even when the room is cool. Dust in the heatsink is the usual reason. A seized fan is the next. A dead graphics chip is the explanation people fear, and it is not the first thing we quote.",
        ],
      },
      {
        type: "h2",
        text: "What the dust is actually doing",
      },
      {
        type: "p",
        text: [
          "These machines are built to run warm. A layer of dust on the fins makes that worse, because the air cannot get out. The fan then spins faster, the keyboard deck heats up, and the laptop protects itself by slowing down or switching off. A cooling pad does not remove dust that is already packed into the fan. Blocking the vents, or playing on bedding, packs it faster. Stop the long session if the laptop is already shutting down. Bring it in before a hot shutdown becomes a board fault.",
        ],
      },
      {
        type: "p",
        text: [
          "On the bench we open the chassis, clear the fan and the fins, and test that the fan spins. Thermal paste is quoted only if the paste we find has dried out. We do not sell a clean and a paste job as a bundle you cannot refuse. The general version of this work, including ASUS TUF, Acer Nitro and Lenovo Legion, is on ",
          link("laptop overheating and fan cleaning", "/repairs/laptop/overheating-fan-cleaning/"),
          ". This note stays with MSI.",
        ],
      },
      {
        type: "h2",
        text: "When it is not the fan",
      },
      {
        type: "p",
        text: [
          "A clean will not fix a fault that is not heat. If an external screen is full of artefacts as well, or the laptop will not boot, or it crashes to a blue screen before the fans have had time to matter, we stop treating it as dust. No display, artefacting, power and a machine that will not start are on the ",
          link("gaming laptop repair", "/repairs/laptop/gaming-laptop-repair/"),
          " page. A Modern or Prestige, the thinner MSI that is not a gaming chassis, should not be booked as a Katana. Batteries and keyboards on those are ordinary laptop repairs. The split is explained on ",
          link("MSI laptop repair", "/repairs/laptop/msi/"),
          ".",
        ],
      },
      {
        type: "p",
        text: [
          "Some Stealth and thin models are awkward to open. If a battery or a keyboard on that chassis is not a sensible job, we say so. Heat cleaning is still often worth doing, because the airway is why the machine is shutting down. We will not open a machine and then invent a motherboard quote to justify the time. You approve a written quote or you take the laptop home.",
        ],
      },
      {
        type: "h2",
        text: "The same machines, other faults",
      },
      {
        type: "p",
        text: [
          "A Katana left on a charger for a year grows a tired battery. An older MSI may have a round DC jack that wobbles. A newer one may fail to charge over USB-C. A drink through the keyboard is liquid damage, and the rule is the same as any other laptop: switch it off, unplug it, do not dry it on a heater. RAM can often be upgraded on Katana and Raider machines that still have a slot. Some thin gaming models do not have one. We check the sticker. We will not sell a module that has nowhere to sit.",
        ],
      },
      {
        type: "p",
        text: [
          "A desktop that overheats is not this repair. Case airflow, a power supply and a graphics card that can be lifted out belong on ",
          link("gaming PC repair", "/repairs/pc/gaming-pc-repair/"),
          ". Bring the laptop here. Take the tower to that page. We do not book them as one job because both get warm in a game.",
        ],
      },
      {
        type: "h2",
        text: "Coming in from Whitton",
      },
      {
        type: "p",
        text: [
          "We are an independent shop. We are not an MSI partner, and we do not fit MSI badges or claim a partnership. Diagnosis is free. There is a written 3-month warranty on the part we fitted and the work we did. We do not promise same-day, and we do not promise every hot MSI is only dust. The address is 23 High Street, Whitton, Twickenham TW2 7LB. ",
          link("Whitton", "/areas/whitton/"),
          " and ",
          link("Twickenham", "/areas/twickenham/"),
          " are the local pages. Isleworth, Hounslow and Feltham are the same door.",
        ],
      },
      {
        type: "p",
        text: [
          "Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. Call 020 8847 4747 or WhatsApp 07918 440326 if the laptop is shutting down and you want us to expect it. Or ",
          book,
          ". Tell us the series, Katana, Cyborg, Stealth or Raider, and whether it fails at once or only after the game has been running. That is enough to start. The sticker still decides the part.",
        ],
      },
    ],
  },
  {
    slug: "dell-laptop-battery-swollen",
    title: "Dell laptop battery swollen",
    metaDescription:
      "Dell laptop battery swollen in Whitton or Twickenham? What to do with an Inspiron, Latitude or XPS cell that has lifted the case, and how we quote it.",
    date: "2026-12-08",
    author: "The bench",
    excerpt:
      "A Dell trackpad that will not click, or a base that no longer sits flat, is often a swollen cell. Stop charging it. Here is what we need from the service tag.",
    coverShot: "A laptop battery lifted out beside an open machine on the repair bench",
    coverImage: "/images/macbook-battery-replacement.webp",
    related: [
      { to: "/repairs/laptop/dell/", label: "Dell laptop repair" },
      { to: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { to: "/repairs/laptop/charging-port-repair/", label: "Laptop charging port repair" },
      { to: "/repairs/laptop/data-recovery/", label: "Laptop data recovery" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "A swollen Dell battery is the laptop people bring to 23 High Street when the trackpad has gone stiff, the palm rest has lifted, or the lid will not close. Inspiron and Latitude are the machines we see most. XPS comes in as well, and the pack is not the same part as a standard 15-inch Inspiron. Vostro work machines turn up from small offices in Twickenham and Whitton. The safe instruction is the same on all of them. Stop. Switch it off, unplug the charger, and do not force the case flat.",
        ],
      },
      {
        type: "h2",
        text: "What swelling actually is",
      },
      {
        type: "p",
        text: [
          "The cell has generated gas. It pushes up on the keyboard deck or the trackpad, and it can push the base off its clips. It is not a software fault, and calibrating the battery in Windows will not put the case back. Do not keep charging it overnight because the laptop still runs. Do not stack books on the lid to close it. Do not puncture the pack. Carry the laptop flat, switched off, and bring it in. A swollen cell is a battery job, not something to watch for another month.",
        ],
      },
      {
        type: "p",
        text: [
          "The photograph on this page is a battery lifted out on the bench. It is not a Dell, and it is not your machine. Designed covers can replace it later. What matters is the behaviour: we want the swollen pack out, and we want the right replacement for the service tag, not a cell chosen because the laptop is 15 inches.",
        ],
      },
      {
        type: "h2",
        text: "The service tag, not the series name",
      },
      {
        type: "p",
        text: [
          "Dell parts are ordered from the service tag on the underside. Inspiron, Latitude, XPS, Vostro, G-series and Alienware do not share a battery. A photo of that tag is the useful picture. The ",
          link("Dell laptop repair", "/repairs/laptop/dell/"),
          " page lists how those series actually fail. Hinges on Inspiron, keyboards on Latitude, soldered memory on some newer XPS machines, and heat on G-series and Alienware. A swollen pack can sit on any of them. The tag still decides the cell.",
        ],
      },
      {
        type: "p",
        text: [
          "Some packs unplug. Some are buried under the board. If getting the cell out would wreck the chassis, we say so before any work starts. We do not promise every Dell battery is a sensible replacement. You get a written quote first, and you can take the laptop home. The general page is ",
          link("laptop battery replacement", "/repairs/laptop/battery-replacement/"),
          ". Diagnosis is free.",
        ],
      },
      {
        type: "h2",
        text: "Charger, port, or cell",
      },
      {
        type: "p",
        text: [
          "A Dell that only stays on while plugged in is not always swollen, and a swollen one is not always the only fault. We test the charger you bring. A tired adapter looks like a dead battery and like a dead jack. If the plug has to be held at an angle, read the ",
          link("charging port repair", "/repairs/laptop/charging-port-repair/"),
          " page as well, and still stop using a pack that has changed shape. We will not fit a new cell onto a jack that only works when you lean on it, without telling you.",
        ],
      },
      {
        type: "p",
        text: [
          "A battery swap does not wipe the drive. If the laptop will not switch on at all, tell us whether the files matter. ",
          link("Laptop data recovery", "/repairs/laptop/data-recovery/"),
          " is separate, and if we cannot recover the files you need, you pay nothing. G-series and Alienware machines that shut down in a game, with a flat battery and a cool case, are heat, not swelling. Those belong on the ",
          link("gaming laptop repair", "/repairs/laptop/gaming-laptop-repair/"),
          " page.",
        ],
      },
      {
        type: "h2",
        text: "Bringing it to Whitton",
      },
      {
        type: "p",
        text: [
          "Leave the machine switched off in the bag. If the trackpad has already lifted, do not click it to prove the point on the way from Richmond or Hounslow. A Latitude from a work bag and an Inspiron from a kitchen table are the same instruction. We read the service tag, test the charger you bring, and only then talk about a cell. We are an independent shop. We are not a Dell partner. The workshop is 23 High Street, Whitton, Twickenham TW2 7LB. ",
          link("Whitton", "/areas/whitton/"),
          " is the shop. ",
          link("Twickenham", "/areas/twickenham/"),
          ", Richmond, Isleworth and Hounslow come to that address. There is no second branch. Monday to Friday 9am–6pm, Saturday 10:30am–5pm. Sunday is closed.",
        ],
      },
      {
        type: "p",
        text: [
          "Call 020 8847 4747 or WhatsApp 07918 440326, or ",
          book,
          ". There is a written 3-month warranty on the cell and the fitting if we replace it. New physical damage after the repair is not covered. We do not promise same-day. We do promise we will not ask you to keep charging a pack that has already lifted the trackpad.",
        ],
      },
    ],
  },
  {
    slug: "slow-laptop-ssd-ram-upgrade-hp-dell-lenovo",
    title: "Slow laptop? SSD and RAM upgrade",
    metaDescription:
      "Slow HP, Dell or Lenovo laptop in Whitton? When an SSD or RAM upgrade helps, when memory is soldered, and the guide that already covers MacBooks.",
    date: "2026-12-08",
    author: "The bench",
    excerpt:
      "A Windows laptop that crawls to the desktop is often the drive or the memory, not a new computer. Here is the HP, Dell and Lenovo version, without repeating the MacBook note.",
    coverShot: "A gloved hand fitting an SSD module into a laptop on the bench",
    coverImage: "/images/macbook-ssd-upgrade.webp",
    related: [
      { to: "/blog/ssd-upgrade-old-laptop-or-macbook/", label: "Is an SSD upgrade worth it on an old laptop or MacBook?" },
      { to: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      { to: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
      { to: "/repairs/laptop/hp/", label: "HP laptop repair" },
      { to: "/repairs/laptop/dell/", label: "Dell laptop repair" },
      { to: "/repairs/laptop/lenovo/", label: "Lenovo laptop repair" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "A slow Windows laptop is what people in Whitton and Twickenham ask about when the machine takes minutes to reach the desktop, Chrome sits and spins, or a spreadsheet from last year now feels heavy. HP Pavilion and ProBook, Dell Inspiron and Latitude, and Lenovo IdeaPad and ThinkPad are the usual machines. This note is about SSD and RAM on those, and on the other Windows brands we see. It does not repeat the longer question of whether an old laptop or a MacBook is worth upgrading at all. That guide is already written: ",
          link("is it worth upgrading an old laptop or MacBook to an SSD?", "/blog/ssd-upgrade-old-laptop-or-macbook/"),
          ". Read that one for the MacBook limits and the general case. Stay here if the laptop is HP, Dell or Lenovo and you want to know what we actually check.",
        ],
      },
      {
        type: "h2",
        text: "The drive, before the memory",
      },
      {
        type: "p",
        text: [
          "If the laptop still has a spinning hard drive, an SSD is the change you feel. Boot, opening documents, and the pause when the fan is not even the problem, all sit on that drive. We clone your files onto the new drive when the old one still reads, then we fit it. We do not wipe a disk and call that an upgrade. If the drive is already clicking or Windows cannot see it, cloning may not be possible, and ",
          link("laptop data recovery", "/repairs/laptop/data-recovery/"),
          " comes before any talk of a new SSD. If we cannot recover the files you need, you pay nothing.",
        ],
      },
      {
        type: "p",
        text: [
          "Not every Windows laptop has a slot. Some thin machines solder the storage. We identify that from the model sticker, not from the series on the lid. A Pavilion is not a promise of a bay. A ThinkPad often has one, and some newer Yogas do not. The ",
          link("laptop SSD upgrade", "/repairs/laptop/ssd-upgrade/"),
          " page is the repair. We use a drive that physically fits. We do not publish a price beside a MacBook price, because they are not the same part.",
        ],
      },
      {
        type: "h2",
        text: "RAM, only where a slot exists",
      },
      {
        type: "p",
        text: [
          "Eight gigabytes is where a lot of these laptops start to struggle with a browser and a video call. Extra RAM helps when the memory is the limit and when a slot exists. Many Dell Latitude and older Inspiron models, HP ProBook and EliteBook machines, and a lot of ThinkPads still have a slot. Some IdeaPads, newer XPS machines and thin Envy or Spectre laptops do not. Soldered memory cannot be upgraded by us or by anyone else with a screwdriver. We will not sell you a module that cannot be fitted. The check is on the ",
          link("laptop RAM upgrade", "/repairs/laptop/ram-upgrade/"),
          " page.",
        ],
      },
      {
        type: "p",
        text: [
          "RAM does not fix a failing hard drive, and an SSD does not fix a laptop that is out of memory and already on an SSD. We look at both. A machine that is also hot is a third problem. Fan cleaning is not an upgrade. If it shuts down in a game, start from ",
          link("gaming laptop repair", "/repairs/laptop/gaming-laptop-repair/"),
          " rather than buying memory for a blocked heatsink.",
        ],
      },
      {
        type: "h2",
        text: "HP, Dell and Lenovo are not one part",
      },
      {
        type: "p",
        text: [
          "HP orders from the product number. Dell orders from the service tag. Lenovo orders from the model or the MTN. A 15-inch Inspiron drive is not a Latitude drive because both say Dell, and a ThinkPad SSD is not an IdeaPad part because both say Lenovo. ",
          link("HP laptop repair", "/repairs/laptop/hp/"),
          ", ",
          link("Dell laptop repair", "/repairs/laptop/dell/"),
          " and ",
          link("Lenovo laptop repair", "/repairs/laptop/lenovo/"),
          " are the brand pages if the fault is a hinge, a battery or a keyboard rather than speed. ASUS, Acer and MSI are on the ",
          link("Windows laptop repair", "/repairs/laptop/"),
          " hub. A ZenBook with soldered storage is a sentence we would rather say at the counter than after the base is off.",
        ],
      },
      {
        type: "p",
        text: [
          "Virus and a crowded startup can make a healthy SSD feel slow. We will not fit a drive to fix a browser full of junk if that is the whole fault, and we will not clean a startup list and pretend it replaced a hard drive. ",
          link("Virus removal and tune-up", "/repairs/laptop/virus-removal/"),
          " and a ",
          link("Windows reinstall", "/repairs/laptop/windows-reinstall/"),
          " are the other conversations. A reinstall wipes the machine. We ask first. An SSD clone is how we try not to.",
        ],
      },
      {
        type: "h2",
        text: "What we need before you travel",
      },
      {
        type: "p",
        text: [
          "The model sticker, and whether the laptop still reaches the desktop. If it does, note whether the drive sounds like it is spinning. If it does not, say whether the files matter more than the speed. Bring the charger. We confirm the slots before we order anything. Diagnosis is free. You get a written quote before work starts. There is a written 3-month warranty on the part we fitted and the work we did. We do not promise same-day. We do not promise every slow laptop can take the part.",
        ],
      },
      {
        type: "p",
        text: [
          "The shop is 23 High Street, Whitton, Twickenham TW2 7LB. ",
          link("Whitton", "/areas/whitton/"),
          " and ",
          link("Twickenham", "/areas/twickenham/"),
          " are the local pages. St Margarets, Heston and Bedfont use the same workshop. Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. Call 020 8847 4747 or WhatsApp 07918 440326, or ",
          book,
          ". We are an independent shop, not a partner of HP, Dell or Lenovo. If the honest answer is that the laptop is not worth the upgrade, we will say that before you spend anything. The MacBook version of this decision is the other guide, not a second copy of this one.",
        ],
      },
    ],
  },
];
