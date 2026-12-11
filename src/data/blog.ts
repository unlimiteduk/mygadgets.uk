// Blog content — plain data, no CMS. Older notes stay as paragraph arrays.
// Longer guides use blocks so headings, lists and internal links can render.

import { LOCAL_GUIDES } from "./blog-guides";
import { LAPTOP_BRAND_GUIDES } from "./laptop-blog-guides";
import type { PhotoCredit } from "./photo-credits";

export type BlogInline = string | { text: string; to: string };

export type BlogBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: BlogInline[] }
  | { type: "ul"; items: BlogInline[][] }
  | { type: "ol"; items: BlogInline[][] }
  | {
      type: "figure";
      src: string;
      srcSet?: string;
      alt: string;
      width: number;
      height: number;
      credit: PhotoCredit;
    };

export interface BlogLink {
  to: string;
  label: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaDescription: string;
  date: string; // ISO
  author: string;
  excerpt: string;
  coverShot: string;
  coverImage?: string;
  coverSrcSet?: string;
  coverCredit?: PhotoCredit;
  /** Short notes. Prefer `blocks` for anything with headings or links. */
  bodyParagraphs?: string[];
  blocks?: BlogBlock[];
  related?: BlogLink[];
}

export const BLOG_POSTS: BlogPost[] = [
  ...LAPTOP_BRAND_GUIDES,
  ...LOCAL_GUIDES,
  {
    slug: 'battery-or-charging-port',
    title: "Battery or charging port — how to tell which one's failing",
    metaDescription:
      "Phone dying fast, or just not charging properly? Here's how to tell the difference before you book a repair, and what each fix actually costs.",
    date: '2026-06-02',
    author: 'The bench',
    excerpt: "Two of our most common bookings look identical from the outside. Here's the two-minute check that tells them apart.",
    coverShot: 'Close-up — phone connected to a cable on the bench, multimeter reading visible',
    coverImage: '/images/blog-battery-or-charging-port.webp',
    blocks: [
      {
        type: 'p',
        text: [
          '"My phone won\'t charge" and "my battery is dying fast" get booked in as the same problem more often than you\'d think — and they\'re not. One is a worn cell, the other is a dirty or damaged connector, and mixing them up means paying for the wrong fix.',
        ],
      },
      {
        type: 'h2',
        text: 'How to tell a worn battery from a damaged port',
      },
      {
        type: 'h3',
        text: 'The cable wiggle test',
      },
      {
        type: 'p',
        text: [
          'The quickest test: plug in a cable you know works, and wiggle it gently at the connector while watching the charging icon. If charging starts and stops as you move the cable, that points to the port — often just pocket lint packed into the connector, which we clear for free before quoting anything else.',
        ],
      },
      {
        type: 'h3',
        text: 'When it is the battery',
      },
      {
        type: 'p',
        text: [
          "If the phone charges fine overnight but is dead again by mid-afternoon on a day you used to get through easily, that's a battery health issue, not a port issue. Check Settings → Battery on iPhone, or Settings → Battery on Android, for a health percentage — under 80% and it's normally time.",
        ],
      },
      {
        type: 'h2',
        text: 'How to tell if your charging port is damaged',
      },
      {
        type: 'p',
        text: [
          'Work through these six checks in order. They apply to a phone and to a laptop. Stop when one of them already explains the fault.',
        ],
      },
      {
        type: 'ol',
        items: [
          ['Try a different cable and a charger you know works. A frayed lead or a tired adapter looks exactly like a dead port.'],
          ['Wiggle the plug gently at the connector and watch the charging icon. If charging starts and stops as the cable moves, the port is the suspect, not the cell.'],
          ['Shine a torch into the socket. Look for lint packed at the back, corrosion, or pins that are bent.'],
          ['Check how the plug feels. If it is loose, falls out, or only charges when you hold it at one angle, the port is worn or the socket is damaged.'],
          ['Look for a liquid-detected warning. On an iPhone that message means moisture in the connector, and charging stays off until it clears.'],
          ['On a phone, check whether wireless charging works when the cable does not. Wireless uses a different circuit, so a phone that charges on a pad and refuses the lead is almost always the cable or the port. A laptop does not have this test.'],
        ],
      },
      {
        type: 'h2',
        text: 'A swollen battery',
      },
      {
        type: 'p',
        text: [
          'Swollen battery is the one to stop and act on immediately: if the screen is lifting slightly at one edge, or the back case bulges, stop charging it and bring it in. That is not a "wait and see" fault.',
        ],
      },
      {
        type: 'h2',
        text: 'What we do on the bench',
      },
      {
        type: 'p',
        text: [
          "Both fixes are usually 20 to 60 minutes on the bench, and we always test which one it actually is before quoting — a port clean or replacement is a very different job to a battery swap, and we'd rather tell you that up front than guess.",
        ],
      },
      {
        type: 'p',
        text: [
          'If the checks point to the connector, an iPhone is on the ',
          { text: 'iPhone charging port repair', to: '/repairs/iphone/charging-port-repair/' },
          ' page, and a Windows laptop jack or USB-C port is on the ',
          { text: 'laptop charging port repair', to: '/repairs/laptop/charging-port-repair/' },
          ' page. We still confirm it on the bench before any work.',
        ],
      },
    ],
  },
  {
    slug: 'screen-protector-myths',
    title: 'Screen protector myths: what actually prevents cracked screens',
    metaDescription:
      "Tempered glass, plastic film, or a case — what genuinely reduces cracked-screen repairs, and what's mostly marketing. From a shop that sees the breaks.",
    date: '2026-05-14',
    author: 'The bench',
    excerpt: "We replace a lot of screens. Here's what we've actually seen make a difference, and what doesn't.",
    coverShot: 'Overhead — cracked phone screen next to a fresh tempered glass panel, unopened',
    coverImage: '/images/blog-screen-protector-myths.webp',
    bodyParagraphs: [
      "\"I had a screen protector on and it still smashed\" is something we hear weekly, usually followed by frustration that the protector didn't do its job. It did — screen protectors are there to take the hit on the surface, not to save the glass underneath from a hard enough drop.",
      'Tempered glass genuinely helps with the common failure: a flat drop onto a hard surface, screen-down. The glass protector absorbs and spreads that impact, and often you\'ll find the protector cracked while the phone underneath is fine. That is the protector doing exactly its job.',
      'What tempered glass does very little for is corner drops and edge impacts — which, from what we see on the bench, cause the majority of the screens we actually replace. A drop that lands on a corner concentrates force in a small area, and no thin glass layer on the front face changes that physics.',
      "The single biggest factor we see isn't the protector at all — it's a case with a raised lip that sits proud of the screen by a millimetre or two, so the glass never touches the ground directly on a flat drop. Combine that with tempered glass and you've covered both common failure modes reasonably well.",
      'Plastic film protectors are mostly there to stop scratches and fingerprint wear, not impact — worth having, but don\'t expect them to save a screen in a real drop. If budget allows one upgrade, a proper case beats a better screen protector every time.',
    ],
  },
  {
    slug: 'what-happens-to-your-data-during-a-repair',
    title: 'What happens to your data during a repair (and how we protect it)',
    metaDescription:
      'A straight answer on data privacy during phone and laptop repairs: what we can see, what we never touch, and what to back up before you bring a device in.',
    date: '2026-04-08',
    author: 'The bench',
    excerpt: 'A fair question we get asked constantly, answered plainly rather than with a generic privacy policy.',
    coverShot: 'Overhead flatlay — device on the ESD mat with screen off, no personal content visible',
    coverImage: '/images/blog-what-happens-to-your-data-during-a-repair.webp',
    bodyParagraphs: [
      'Handing over a phone or laptop with years of messages, photos and logins on it is a reasonable thing to be uneasy about, and we would rather answer that directly than wave a privacy policy at you.',
      'For the repairs most people book — screens, batteries, charging ports, cameras — your storage is never touched. The device stays locked, the repair happens around the chip, and the fault we are fixing has no path to your data at all.',
      'Board-level repairs and data recovery are different, because by definition we sometimes need to access storage to diagnose or recover it. When that is the case, we tell you exactly what we need to see and why before starting, not after — and you can decline and take the device elsewhere with no obligation.',
      "Screen lock and passcodes stay set unless recovering data specifically requires removing them, and we ask first. We don't photograph, copy, or browse device contents as a matter of routine, and any data recovered is handed back on the original device or an encrypted drive you provide, not kept on our systems.",
      'Our one practical piece of advice: any device can be dropped, lost, or need a factory reset mid-repair for an unrelated reason, so a current backup is good practice regardless of who is repairing it — not a comment on trust, just what we\'d tell a friend.',
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
