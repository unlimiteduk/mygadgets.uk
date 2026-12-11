import type { BlogPost } from "./blog";
import { DUALSENSE_FRONT_CREDIT, JOYSTICK_POTENTIOMETER_CREDIT } from "./photo-credits";
import { SITE } from "./site";

function link(text: string, to: string) {
  return { text, to };
}

const contact = link("contact page", "/contact/");

export const LOCAL_GUIDES: BlogPost[] = [
  {
    slug: "ps5-controller-stick-drift-tmr-joystick-upgrade",
    title: "PS5 controller stick drift? Why a TMR joystick upgrade is the permanent fix",
    metaDescription:
      "PS5 controller stick drift is a worn DualSense joystick. A standard replacement and a TMR upgrade are both £45 at My Gadgets Whitton. Here is how the repair works.",
    date: "2026-12-06",
    author: "The bench",
    excerpt:
      "The stick is centred and the game still moves. Here is what that wear actually is, and why a TMR upgrade and a standard stick are both £45.",
    coverShot: "Black PlayStation 5 DualSense controller, seen from the front, with both analogue sticks centred.",
    coverImage: "/images/dualsense-controller.webp",
    coverSrcSet: "/images/dualsense-controller-640.webp 640w, /images/dualsense-controller.webp 1600w",
    coverCredit: DUALSENSE_FRONT_CREDIT,
    related: [
      { to: "/repairs/playstation/controller-joystick-repair/", label: "PS5 DualSense joystick repair, £45" },
      { to: "/repairs/playstation/", label: "PlayStation repair in Whitton" },
      { to: "/repairs/console/", label: "Games console repairs" },
      { to: "/repairs/playstation/hdmi-port-repair/", label: "PS5 HDMI port repair, if the fault is the picture" },
      { to: "/warranty/", label: "The 3-month repair warranty" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "Your thumb is off the stick, and the character walks. Or the camera creeps while you are trying to stand still, and menus move on their own. People bring that pad to 23 High Street from Whitton, Twickenham, Hounslow and Richmond, often thinking the console is at fault. It is not. The controller is reporting a position the stick is not in.",
        ],
      },
      {
        type: "p",
        text: [
          "We repair it in the shop. A standard joystick replacement is £45. A TMR joystick upgrade is £45 as well. Same price, different sensor. This note is the long version of that choice: what the drift is, what each repair does, and what we will not pretend to have measured. The short version, with the questions we get at the counter, is on the ",
          link("PS5 DualSense joystick repair", "/repairs/playstation/controller-joystick-repair/"),
          " page.",
        ],
      },
      {
        type: "h2",
        text: "What stick drift actually is",
      },
      {
        type: "p",
        text: [
          "A standard DualSense reads each analogue stick with two potentiometers. One watches left and right. One watches up and down. A small wiper runs along a carbon track, the console measures the resistance, and that number becomes a position. While the track is even, the centre is quiet. You let go, the spring returns the stick, and the game sees zero.",
        ],
      },
      {
        type: "p",
        text: [
          "The track does not stay even. Dust, a long evening on one game, and ordinary wear scrape the carbon. The resistance at rest stops meaning centre. The PS5 then reports movement you did not make. That is stick drift. A drop or a spill can add a mechanical fault on top, a loose gimbal or a spring that no longer returns square, but the complaint people actually travel in with is the sensor.",
        ],
      },
      {
        type: "p",
        text: [
          "Calibration in the console settings can hide a mild case by learning a new centre. It does not put the carbon back. If the drift returns, or you have to push past the middle before a menu moves, the stick has worn. Try it in the calibration screen, not only in one game, and note which stick it is. We will not replace a stick that still centres, and we will not repeat a calibration you have already done and call that the repair. Do not open the shell at home. A torn flex turns a stick job into board work, and that is a different quote.",
        ],
      },
      {
        type: "h2",
        text: "The £45 standard replacement",
      },
      {
        type: "figure",
        src: "/images/joystick-potentiometer.webp",
        srcSet: "/images/joystick-potentiometer-640.webp 640w, /images/joystick-potentiometer.webp 1200w",
        alt: "Joystick potentiometer module on a controller circuit board, with the metal body and two yellow resistive-track housings.",
        width: 1200,
        height: 1200,
        credit: JOYSTICK_POTENTIOMETER_CREDIT,
      },
      {
        type: "p",
        text: [
          "The photograph above is the sensor a standard stick uses: a potentiometer. The wiper and the resistive track sit in those yellow housings. It was taken on an Xbox controller board so the part is visible. It is not a DualSense module, and it is not a TMR sensor. A DualSense standard stick is the same kind of part. We have not found a freely licensed photograph of a TMR module, so this is the sensor the £45 standard repair replaces.",
        ],
      },
      {
        type: "p",
        text: [
          "The ordinary repair is a new stick of the same kind the pad left the factory with. Another potentiometer. We fit it, test both axes and the stick click, and the drift you came in with is gone. The price of that job is £45.",
        ],
      },
      {
        type: "p",
        text: [
          "It is a proper repair, and it is the same mechanism, so the new track can wear later. How soon depends on how you play. We do not print a lifespan, and we will not borrow a number from a forum. If you want the fault fixed and you accept that a potentiometer can drift again, the standard stick is the straightforward job.",
        ],
      },
      {
        type: "h2",
        text: "Why a TMR upgrade is the same £45",
      },
      {
        type: "p",
        text: [
          "TMR means tunnelling magnetoresistance. The stick still moves. A magnet moves with it. The sensor reads the magnetic field instead of dragging a wiper along carbon. There is no resistive track to scrape away, so the drift that comes from a worn track does not have a path back. That is the sense in which a TMR upgrade is the permanent fix for stick drift. Permanent means that failure mode is gone. It does not mean the pad can never be dropped, or that a spring cannot soften.",
        ],
      },
      {
        type: "p",
        text: [
          "The upgrade is also £45. We charge the same for the standard stick and the TMR stick. It is not a starting price that climbs when you ask for the sensor that should last longer. You choose before the shell comes off for the paid work, and you can take the controller home if you would rather not.",
        ],
      },
      {
        type: "p",
        text: [
          "Hall-effect sticks also avoid the carbon track, and they draw more current than a TMR sensor. A DualSense battery is small, so the lower power draw is the reason we fit TMR rather than a Hall module. We do not publish a battery-life percentage. It depends on the pad, the light bar, and whether you play with haptics.",
        ],
      },
      {
        type: "p",
        text: [
          "The module is generic. We do not name a brand on this page, and the part is described in plain language before you agree. The written warranty is ",
          `${SITE.repairsWarranty} on the part we fitted and the work we did, the same warranty as the rest of the bench. New physical damage afterwards is not covered. The terms are on the `,
          link("warranty page", "/warranty/"),
          ".",
        ],
      },
      {
        type: "h2",
        text: "What we actually do with the pad",
      },
      {
        type: "p",
        text: [
          "A standard DualSense has the sticks soldered to the board. A DualSense Edge is different: its modules unclip. Bring the pad and we will read the model on it. An original PS5, a Slim and the later consoles use these same controllers, so the console revision does not change the job. Leave the console at home.",
        ],
      },
      {
        type: "p",
        text: [
          "On the bench we check both sticks before the shell comes off. Once you have chosen the standard stick or the TMR upgrade, the battery is disconnected, the module is replaced, and the pad is tested: both axes, the stick click, the face buttons, the triggers and the touchpad. Anything we had to disturb is checked before the controller is handed back. Your games and your PSN account are not stored on the controller. There is nothing to wipe, and we do not need your password.",
        ],
      },
      {
        type: "p",
        text: [
          "This is a shop job at ",
          `${SITE.street}, ${SITE.locality}, ${SITE.region} ${SITE.postcode}. Do not post the controller as if it were the HDMI service. For consoles, mail-in repair is `,
          link("PS5 HDMI port repair", "/repairs/playstation/hdmi-port-repair/"),
          " only. A drifting stick is not that job. If the console itself will not show a picture, shuts down, or will not turn on, start from ",
          link("games console repair", "/repairs/console/"),
          " rather than this page. Those faults are quoted after a look. They are not £45.",
        ],
      },
      {
        type: "h2",
        text: "Time, and what £45 does not include",
      },
      {
        type: "p",
        text: [
          "We do not print a turnaround. £45 is the price of the stick, standard or TMR, not a time promise and not a same-day claim. When you book we say when the controller will be ready, once we know which part you want and whether it is on the shelf. Diagnosis is free. If the fault is not the stick, we say so before you pay for a module.",
        ],
      },
      {
        type: "p",
        text: [
          "Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. Sunday is closed. From Twickenham it is one stop to Whitton. Hounslow and Richmond are a short drive to the same door. Call ",
          `${SITE.landlineDisplay}, WhatsApp ${SITE.whatsappDisplay}, or email ${SITE.email}. `,
          link("Book a repair", "/book/?device=playstation&fault=DualSense%20joystick%20repair"),
          " if you want the visit set aside, or use the ",
          link("contact page", "/contact/"),
          " and tell us which stick is drifting. We would rather test the pad than sell you a calibration you have already tried.",
        ],
      },
    ],
  },
  {
    slug: "ps5-no-signal-hdmi-port-repair",
    title: "Is your PS5 showing No Signal? HDMI port repair in Whitton",
    metaDescription:
      "PS5 showing No Signal? How a damaged HDMI port differs from a bad cable, and how we repair it in Whitton or by post anywhere in the UK.",
    date: "2026-11-26",
    author: "The bench",
    excerpt:
      "The console is on, the pad connects, and the television stays black. Here is how to tell a cable from a damaged HDMI port, and how the repair works in the shop or by post.",
    coverShot: "My Gadgets Whitton at 23 High Street, Whitton",
    coverImage: "/images/storefront.webp",
    related: [
      { to: "/repairs/playstation/hdmi-port-repair/", label: "PS5 HDMI port repair, in the shop or by post" },
      { to: "/repairs/xbox/hdmi-port-repair/", label: "Xbox HDMI port repair" },
      { to: "/repairs/playstation/no-power/", label: "PS5 will not turn on" },
      { to: "/repairs/console/", label: "Games console repairs" },
      { to: "/contact/", label: "Contact the Whitton shop" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "Is your PS5 showing No Signal, even though the console itself seems to be awake? The light comes on, the controller connects, and the television stays black, or it flashes a picture and then drops it. Sometimes the image only holds if you press the HDMI plug upward. That is a picture fault, not a console that will not turn on, and people bring it to 23 High Street from Whitton and Twickenham.",
        ],
      },
      {
        type: "p",
        text: [
          "A television that says no signal cannot see a picture on the input it is using. The console may be fine, the lead may be crushed, the socket may have taken a knock, or the chip that builds the HDMI signal may have failed. Those are not the same repair.",
        ],
      },
      {
        type: "h2",
        text: "Safe checks before you assume the port is dead",
      },
      {
        type: "p",
        text: [
          "Try a cable you already trust, on a screen you already trust. If the picture returns when you swap the lead, you have saved yourself a repair. A surprising number of consoles from Twickenham and Hounslow are a crushed cable, or a television left on the wrong input. We try a known-good HDMI cable and a known-good screen in the shop before anyone talks about a new port.",
        ],
      },
      {
        type: "p",
        text: [
          "Then look, and do not poke. With the PS5 off and the lead out, use a torch on the socket. You are looking for a pin that is bent, pushed in or missing, and for a shell that wobbles. Picture that only appears at an angle, or drops out when the console is nudged, usually means the socket has moved. Sound with no picture, or a picture that flashes and dies, on a PS4, a PS4 Pro or a PS5, sits in the same family of faults.",
        ],
      },
      {
        type: "h2",
        text: "What not to do",
      },
      {
        type: "ul",
        items: [
          ["Do not force a plug that will not seat square, and do not straighten pins with a needle. A snapped pin turns a socket job into board work."],
          ["Do not keep wiggling a loose plug to make it last, and do not open the console on the kitchen table. That movement is what tears the joint."],
          [
            "Do not post a PS4 or an Xbox. The postal repair is ",
            link("PS5 HDMI port repair", "/repairs/playstation/hdmi-port-repair/"),
            " only. Xbox HDMI work is done in the shop, on a different board.",
          ],
        ],
      },
      {
        type: "p",
        text: [
          "Name the fault before you travel. If the console is running and the television stays black, you are in the right place. If there is no light, no fan and no response from the power button, that is a ",
          link("PS5 that will not turn on", "/repairs/playstation/no-power/"),
          ", and it is not an HDMI job. Heat, a console that dies and stays off, and a console that reboots to the logo are different again. We will not write those up as a port repair.",
        ],
      },
      {
        type: "h2",
        text: "How we diagnose it in the shop",
      },
      {
        type: "p",
        text: [
          "If the socket is loose or the pins are damaged, that is a port job. We still open the console and check whether the fault stops at the connector or continues into the HDMI chip. A new socket will not fix a failed chip, and we only know which you have after the machine is open.",
        ],
      },
      {
        type: "p",
        text: [
          "The chip repair is quoted after a free diagnosis, before any soldering starts. ",
          link("PS5 HDMI port repair", "/repairs/playstation/hdmi-port-repair/"),
          " itself is quoted after diagnosis as well. There is no price printed for it, in the shop or by post, because the socket and the chip are not the same invoice. PS4, PS4 Slim and PS4 Pro port repairs are quoted in the shop too. Those boards are not the same as a PS5, and we do not take a PS4 by post. You approve the quote, or you take the console home.",
        ],
      },
      {
        type: "p",
        text: [
          "Your saves stay on the console. An HDMI repair does not format the drive and does not touch your PSN account. You do not need to bring a controller for the diagnosis. The power lead, and the cable you were using at home, are useful. You can walk in during opening hours. No appointment is required. If you would rather we expect you, call 020 8847 4747 or WhatsApp 07918 440326.",
        ],
      },
      {
        type: "h2",
        text: "PS5 HDMI repair by post, from anywhere in the UK",
      },
      {
        type: "p",
        text: [
          "If you are not in west London, a PS5 can be posted. Mail-in PS5 HDMI repair is the same port repair as in the shop, for a disc or digital model. Pack the console so it cannot slide about in the box. Include your name, a phone number or email, and a short note of the fault: no signal, a loose socket, or a picture that cuts out. Post the power lead if you still have it. A controller is not needed. Send it to 23 High Street, Whitton, Twickenham TW2 7LB.",
        ],
      },
      {
        type: "p",
        text: [
          "We repair a posted PS5 the same day it arrives, then return it. That is the day it reaches the shop, not the day you post it. Return postage is free. If the fault is the HDMI chip rather than the socket, we quote that before any further work. Do not post an Xbox, a PS4, or any other console fault. The wider list is on the ",
          link("games console repair", "/repairs/console/"),
          " page, and Xbox ports have their own page for ",
          link("Xbox HDMI port repair", "/repairs/xbox/hdmi-port-repair/"),
          ".",
        ],
      },
      {
        type: "h2",
        text: "Bring it to Whitton, or send the PS5",
      },
      {
        type: "p",
        text: [
          "People bring consoles in from Whitton, Twickenham, Hounslow, Isleworth, Teddington, Hampton, Feltham and Richmond. The shop has been at 23 High Street since January 2013. Hours are Monday to Friday 9am–6pm, Saturday 10:30am–5pm, Sunday closed. The written warranty is 3 months on the part we fitted and the work we did. New physical damage afterwards is not covered. Full terms are on the ",
          link("warranty page", "/warranty/"),
          ".",
        ],
      },
      {
        type: "p",
        text: [
          "Bring the PS5 to 23 High Street, post it if the fault is HDMI on a PS5, or use the ",
          contact,
          " and tell us what the television is doing. Email contact@mygadgets.uk works as well. We would rather rule out a cable than sell you a port.",
        ],
      },
    ],
  },
  {
    slug: "ps5-xbox-overheating-shutting-off",
    title: "Why your PS5 or Xbox is overheating, turning off or restarting",
    metaDescription:
      "PS5 or Xbox overheating and turning off? Dust, blocked vents, liquid metal and thermal paste, and how the Whitton shop tells a heat shutdown from a restart.",
    date: "2026-11-19",
    author: "The bench",
    excerpt:
      "A hot case, a fan that screams, a console that turns off mid-game, or one that boots itself back to the logo. They are not one repair.",
    coverShot: "Board-level work on the repair bench",
    coverImage: "/images/about-logic-board-macro.webp",
    related: [
      { to: "/repairs/playstation/overheating-repair/", label: "PS5 overheating repair" },
      { to: "/repairs/xbox/overheating-repair/", label: "Xbox overheating repair" },
      { to: "/repairs/playstation/keeps-turning-off/", label: "PS5 keeps turning off" },
      { to: "/repairs/playstation/random-restart/", label: "PS5 random restart" },
      { to: "/repairs/xbox/random-restart/", label: "Xbox Series X restarting" },
      { to: "/contact/", label: "Contact the Whitton shop" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "A PS5 or Xbox turns itself off to protect the chip when it overheats. Dust, blocked vents, and worn thermal paste or liquid metal are the usual causes. In the Whitton shop we clean the fan and heatsink, check that the liquid metal or paste still covers the chip, and quote a new fan or board repair only when the inspection shows that is the fault.",
        ],
      },
      {
        type: "p",
        text: [
          "Turning off after the fan has been roaring is a cooling job. A reboot to the PlayStation logo, or the green Xbox startup screen, is a restart. A console that loses power and stays off, with a case that was never hot, is the supply or the board. If the machine stays on and the television says no signal, that is an HDMI fault, not heat. We will not clean a console and call that the repair when the story does not match. People bring them in from Whitton and Twickenham, and just as often from a closed TV cabinet in Isleworth or a carpet in Hounslow.",
        ],
      },
      {
        type: "h2",
        text: "What is actually getting hot",
      },
      {
        type: "p",
        text: [
          "Dust in the fan and the heatsink is the usual find. The fan screams in a game and is quiet on the home screen. The case is too hot to rest a hand on. A PS5 may show a “too hot” warning and then shut down. A Series X or Series S does the same in a match. An Xbox One in a warm cabinet follows the same pattern.",
        ],
      },
      {
        type: "p",
        text: [
          "Where it sits matters. A PS5 on a carpet pulls dust through the fan. A console in a shut TV cabinet pulls its own hot air back in. If the room is the problem and the console is fine, we will say so, and we will not charge you for a clean you do not need. Feltham, Teddington, Hampton and Richmond send the same machines we see from Whitton. The fault decides the job.",
        ],
      },
      {
        type: "p",
        text: [
          "A PS5 uses liquid metal on the processor, not ordinary paste. We check that the metal still covers the chip. If it has pumped out or dried, a new fan on its own will not fix the temperature. A Series X uses liquid metal too. Series S and Xbox One use thermal paste, and dried paste is a different line on the quote. A fan that no longer reaches the speed the board asks for is next.",
        ],
      },
      {
        type: "h2",
        text: "Safe checks, and what not to try",
      },
      {
        type: "ul",
        items: [
          ["Give it air. Take it out of a closed cabinet and off a carpet, and see whether the warning stops."],
          ["Notice when it fails. Menu or one demanding game? Hot case or cool? Does it reboot to the logo, or stay off until you press power?"],
          ["One game that crashes to the menu can be the game. A console that reboots on the home screen, or across several games, is the machine. If you have already tried the safe-mode options, say so."],
          ["Do not redo the liquid metal yourself. It is conductive. Spilled on the board, it shorts, and a hot console becomes a dead one. Do not open it on the kitchen table."],
        ],
      },
      {
        type: "h2",
        text: "How we diagnose it, then what the service actually is",
      },
      {
        type: "p",
        text: [
          "We listen to the fan, look at the vents, and ask whether it fails in the menu or only in a game. If the warning is only in one new game and the fan sounds normal, we check software before anyone lifts the fan. If the case was cool, we do not sell you a clean. An original Xbox One has an external power brick that can fail on its own and look like a shutdown. Bring the brick. Series X, Series S, One S and One X have the supply inside.",
        ],
      },
      {
        type: "p",
        text: [
          "The ",
          link("PS5 overheating repair", "/repairs/playstation/overheating-repair/"),
          " and the ",
          link("Xbox overheating repair", "/repairs/xbox/overheating-repair/"),
          " are quoted after a free look. There is no printed price. Dust, a tired fan, dried paste and liquid metal that no longer covers the chip are not the same job. Often there is no new part: the fan and heatsink are cleaned, and the metal or the paste is inspected. A replacement fan, or a board repair, is written on the quote before anything is ordered. You approve it, or you take the console home.",
        ],
      },
      {
        type: "p",
        text: [
          "A shutdown that stays off is the ",
          link("PS5 keeps turning off", "/repairs/playstation/keeps-turning-off/"),
          " page, not the overheating page, unless the case was hot first. A reboot to the logo is the ",
          link("PS5 random restart", "/repairs/playstation/random-restart/"),
          " page, and Series X has the same split on the ",
          link("Xbox restart", "/repairs/xbox/random-restart/"),
          " page. Heat can force a protective reboot, so the fan and the liquid metal are checked when the story matches. If the case was cool, we look at power on the board. A failing SSD can reboot a PS5 that is otherwise fine. The quote says which we found. Disc and digital PS5, including the Slim, plus PS4 overheating, are quoted the same way. Series X, Series S, Xbox One, One S and One X are all opened here.",
        ],
      },
      {
        type: "p",
        text: [
          "Cleaning does not format the drive, and it does not touch your account. We do not need your password. If the storage itself has failed we stop before anything is erased. Heat, shutdown and restart jobs are shop jobs. For consoles, the only mail-in repair is PS5 HDMI port repair.",
        ],
      },
      {
        type: "h2",
        text: "FAQ",
      },
      {
        type: "h3",
        text: "Will a PS5 turn off if it overheats?",
      },
      {
        type: "p",
        text: [
          "Yes. A PS5 turns off if it overheats, often after a “too hot” warning, so the chip is protected. A Series X, Series S or Xbox One does the same in a match when it cannot shed the heat. A console that was never hot, and then stays off, is not this fault.",
        ],
      },
      {
        type: "h3",
        text: "How do I stop my PS5 or Xbox turning off?",
      },
      {
        type: "p",
        text: [
          "Give it air first. Take it out of a closed cabinet and off a carpet, and see whether the warning stops. If it still turns off once the case is hot, or the fan screams in a game and is quiet on the home screen, the fan and heatsink need cleaning and the liquid metal or paste needs checking. Do not redo the liquid metal at home. It is conductive, and a spill on the board shorts the console. That is a shop job. Do not post it. For consoles, the only mail-in repair is PS5 HDMI port repair.",
        ],
      },
      {
        type: "h3",
        text: "Is it normal for an Xbox to get hot?",
      },
      {
        type: "p",
        text: [
          "Warm during a game is normal. A case too hot to rest a hand on, a fan that screams, or a shutdown mid-match is not. Series X, Series S and Xbox One all do this when the vents are blocked or the cooling has failed. Where it sits matters as much as the model.",
        ],
      },
      {
        type: "h3",
        text: "How common is PS5 overheating?",
      },
      {
        type: "p",
        text: [
          "Dust in the fan and the heatsink is the usual find when a PS5 comes in hot, especially from a closed cabinet or a carpet. We do not keep a percentage. Liquid metal that has pumped out or dried, and a fan that no longer reaches the speed the board asks for, are the less common jobs. The quote names which one it is.",
        ],
      },
      {
        type: "h3",
        text: "Does Xbox use liquid metal?",
      },
      {
        type: "p",
        text: [
          "A Series X does, on the processor, as a PS5 does. Series S and Xbox One use thermal paste, and dried paste is a different line on the quote. We check that the metal still covers the chip. A new fan on its own will not fix a Series X whose liquid metal has failed.",
        ],
      },
      {
        type: "h2",
        text: "Bring the console to the shop",
      },
      {
        type: "p",
        text: [
          "The bench is at 23 High Street, Whitton, Twickenham TW2 7LB, and the shop has been here since January 2013. Walk in Monday to Friday 9am–6pm or Saturday 10:30am–5pm. Sunday is closed. Call 020 8847 4747 or WhatsApp 07918 440326. Bring the console and the power lead you use. Leave the television at home.",
        ],
      },
      {
        type: "p",
        text: [
          "The useful detail, if you ",
          contact,
          " first, is whether it reboots or stays dead, and whether the case was hot. We will tell you if moving the console is the whole answer. The written warranty, once you approve a repair, is 3 months on the part we fitted and the work we did.",
        ],
      },
    ],
  },
  {
    slug: "macbook-wont-turn-on-or-charge",
    title: "MacBook won't turn on or charge? Causes and the repair",
    metaDescription:
      "MacBook won't turn on or charge? Safe checks, then how we test the charger, battery, ports and logic board at the Whitton shop.",
    date: "2026-11-12",
    author: "The bench",
    excerpt:
      "A MacBook that ignores the charger, or shows no sign of life at all, is rarely one single part. Here is what to try, what to stop doing, and how the bench splits the fault.",
    coverShot: "Probing a logic board on the repair bench",
    coverImage: "/images/macbook-logic-board-repair.webp",
    related: [
      { to: "/repairs/macbook/battery-replacement/", label: "MacBook battery replacement" },
      { to: "/repairs/macbook/logic-board-repair/", label: "MacBook logic board repair" },
      { to: "/repairs/macbook/liquid-damage/", label: "MacBook liquid damage" },
      { to: "/repairs/macbook/data-recovery/", label: "MacBook data recovery" },
      { to: "/repairs/macbook/", label: "All MacBook repairs" },
      { to: "/contact/", label: "Contact the Whitton shop" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "Is your MacBook refusing to turn on, or does it sit there and ignore the charger? A black screen on a machine that is clearly awake is a different problem from a laptop with no sign of life. Both come in from Whitton and Twickenham, and from Hounslow, Isleworth and Teddington. The charger, the port, the battery and the board can all look identical from the outside, so the first step is to stop guessing which part has failed.",
        ],
      },
      {
        type: "h2",
        text: "Why won't my MacBook charge?",
      },
      {
        type: "p",
        text: [
          "A MacBook that is plugged in and still not charging is usually the cable, a charger without enough wattage, one dead USB-C port, Optimised Battery Charging holding the battery, or the charging circuit on the logic board. Try them in that order.",
        ],
      },
      {
        type: "p",
        text: [
          "Use another USB-C port if the MacBook has more than one, and use a charger with enough wattage for that model. A phone charger often will not wake it. If a second port and the charger that came with the MacBook, or another charger meant for it, start the charge, the first port or the weak adapter is the fault. Bring the charger you actually use. We test the charger, the port and the battery free, and you only pay for what is faulty.",
        ],
      },
      {
        type: "p",
        text: [
          "On a MacBook with MagSafe, the light on the connector is the status. Amber means the battery is charging. Green means it is charged. No light means the connector is not seated, or the MacBook is not taking a charge. USB-C-only models have no MagSafe light. On those, the battery menu is the status.",
        ],
      },
      {
        type: "p",
        text: [
          "Optimised Battery Charging can hold the battery at about 80 percent while the lead is plugged in. The battery menu says charging is on hold. That is the usual reason a Mac battery is not charging when it is plugged in, and it is not a failed port. If the percentage is stuck and the menu does not mention the hold, the charger and the port are next.",
        ],
      },
      {
        type: "p",
        text: [
          "On an Intel MacBook, an SMC reset can clear a charging state that a normal restart leaves behind. Shut the Mac down. On a model with the Apple T2 chip, hold the power button for 10 seconds, release it, wait a few seconds, then press power. On an older Intel MacBook with a built-in battery and no T2 chip, shut it down and hold the left Shift, Control and Option keys with the power button for 10 seconds, then release them all and press power. Apple silicon MacBooks have no SMC. Do not use that key combination on an M-series machine. Shut it down, connect a suitable charger, wait a few seconds, and press power.",
        ],
      },
      {
        type: "p",
        text: [
          "If another port and a charger with enough wattage still will not charge, and Optimised Battery Charging is not holding the battery, the fault usually points to the logic board: a USB-C charging controller, a fuse, or a part on the power rails. ",
          link("Logic board repair", "/repairs/macbook/logic-board-repair/"),
          " is component-level work under the microscope, not an automatic new board. That board repair can be posted from anywhere in the UK. Call 020 8847 4747 or WhatsApp 07918 440326 before you send it to 23 High Street, Whitton, Twickenham TW2 7LB. Diagnosis is free, and return postage is confirmed with the quote. A battery or a port we can test at the counter is a visit to the Whitton shop, not a postal job.",
        ],
      },
      {
        type: "h2",
        text: "What the symptom usually means",
      },
      {
        type: "p",
        text: [
          "A worn battery usually shows itself before the MacBook goes fully dead. macOS may already say Service Battery. It dies at 30 or 40 percent, or shuts down under any real load. We read the cycle count and full-charge capacity with you before quoting. Apple rates most MacBooks for 1,000 cycles. Below 80 percent maximum capacity, or any swelling, is when we recommend a new cell, and we show you the reading.",
        ],
      },
      {
        type: "p",
        text: [
          "Swelling is the one to act on. A stiff trackpad, or a bulging bottom case, is a cell pressing up from below. Stop charging it and bring it in. On M-series MacBooks the battery is bonded in. We release it with solvent, not by prying. Once we have confirmed the battery is the fault, the battery page describes most Airs and 13-inch Pros as an hour to ninety minutes.",
        ],
      },
      {
        type: "p",
        text: [
          "A charger that negotiates, while the machine still will not power on, is often not the battery. Dead or intermittent USB-C ports, or no sign of life on any charger, stay board-level until the diagnosis says otherwise. A black internal screen with an external display working can be a backlight circuit, so we do not quote a screen or a board from a text message. Completely dead, with no fan and no sign of life, is bench work rather than a parts swap.",
        ],
      },
      {
        type: "h2",
        text: "Safe checks before you bring it in",
      },
      {
        type: "ul",
        items: [
          ["Try the charger that came with the MacBook in another USB-C port, if it has one. Then stop. A phone charger is not a fair test, and swapping leads all evening tells us less than one test on the bench."],
          ["Bring the charger you actually use, MagSafe or USB-C. We test the charger, the port and the battery free, and you only pay for what is faulty."],
          ["If the case is swelling or the trackpad is stiff, stop charging it and bring it in."],
          [
            "If you spilled anything, power off, unplug, and do not charge it. Do not put it in rice. That is a ",
            link("liquid-damage repair", "/repairs/macbook/liquid-damage/"),
            ", and speed matters more than a home remedy.",
          ],
          ["If the files matter and it will not start, stop forcing it to boot. On modern MacBooks the storage is on the logic board."],
        ],
      },
      {
        type: "h2",
        text: "How we diagnose it, and how the repair goes",
      },
      {
        type: "p",
        text: [
          "The counter test comes first, from the High Street or from Hampton, Feltham and Richmond. Charger, then port, then battery. If the cell is the fault, ",
          link("MacBook battery replacement", "/repairs/macbook/battery-replacement/"),
          " is the job, with a genuine-spec cell so macOS can still report health properly. We run a charge cycle afterwards and check the reported capacity before you collect.",
        ],
      },
      {
        type: "p",
        text: [
          "If the MacBook is dead, or the charger is present and the machine still will not start, the board comes out. ",
          link("Logic board repair", "/repairs/macbook/logic-board-repair/"),
          " is component-level work under the microscope. We trace the fault rather than swapping the whole board. Usual finds are a backlight circuit, the USB-C charging controllers, or corroded parts on the power rails. Liquid history means the board is cleaned before any soldering. If a board is beyond a sensible repair we say so, and we can talk about the files instead.",
        ],
      },
      {
        type: "p",
        text: [
          "Diagnosis on a logic board is free, and if we cannot repair it that diagnosis costs nothing. A quote usually follows within a day of drop-off. The repair itself is quoted across two to five working days depending on the fault. A battery we have already confirmed is shorter. A corroded board is not.",
        ],
      },
      {
        type: "p",
        text: [
          "On recent MacBooks the storage is soldered to the board, so repairing the board is usually the route to your files. If you need the files more than the machine, ",
          link("MacBook data recovery", "/repairs/macbook/data-recovery/"),
          " is the separate conversation. If we cannot recover the files you asked for, you pay nothing, including the assessment.",
        ],
      },
      {
        type: "h2",
        text: "Bring the MacBook to Whitton",
      },
      {
        type: "p",
        text: [
          "My Gadgets Whitton has been at 23 High Street, Whitton, Twickenham TW2 7LB since January 2013. Hours are Monday to Friday 9am–6pm, Saturday 10:30am–5pm, Sunday closed. Walk in with the MacBook and the charger, or tell us the symptoms first. Call 020 8847 4747, WhatsApp 07918 440326, or email contact@mygadgets.uk. The ",
          contact,
          " has the form if you would rather write it down. No appointment is required.",
        ],
      },
      {
        type: "p",
        text: [
          "Every repair carries a written 3-month warranty on the part we fitted and the work we did. If a repair starts to approach the value of a refurbished Mac from the shop, we say so before you approve it. The rest of the work is on the ",
          link("MacBook repair", "/repairs/macbook/"),
          " page. Bring it in as it is. We would rather test the charger at the counter than have you buy a part you do not need.",
        ],
      },
    ],
  },
  {
    slug: "ssd-upgrade-old-laptop-or-macbook",
    title: "Is it worth upgrading an old laptop or MacBook to an SSD?",
    metaDescription:
      "Is an SSD upgrade worth it for an old laptop or MacBook? What gets faster, which machines can take a drive, and how we clone your files in Whitton.",
    date: "2026-11-05",
    author: "The bench",
    excerpt:
      "A machine that takes minutes to reach the desktop is not always finished. Here is when a new SSD helps, when the storage is soldered, and what the clone actually involves.",
    coverShot: "An SSD module being fitted on the repair bench",
    coverImage: "/images/macbook-ssd-upgrade.webp",
    related: [
      { to: "/repairs/macbook/ssd-upgrade/", label: "MacBook SSD and RAM upgrades" },
      { to: "/repairs/laptop/ssd-upgrade/", label: "Windows laptop SSD upgrade" },
      { to: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
      { to: "/blog/laptop-slow-or-overheating-windows-laptop-servicing-whitton/", label: "Slow or overheating Windows laptops" },
      { to: "/repairs/macbook/data-recovery/", label: "MacBook data recovery" },
      { to: "/repairs/laptop/data-recovery/", label: "Laptop data recovery" },
      { to: "/shop/", label: "Refurbished Macs in the shop" },
      { to: "/contact/", label: "Contact the Whitton shop" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "Is it worth upgrading your old laptop or MacBook to an SSD, or has the machine had its time? If it beachballs on every click, takes minutes to reach the desktop, or grinds when you open a folder, the storage is often why it feels finished. A drive so full the system cannot update, on a computer you still want, is the same question. The answer depends on which computer is actually on the bench.",
        ],
      },
      {
        type: "h2",
        text: "What an SSD changes, without the folklore",
      },
      {
        type: "p",
        text: [
          "A spinning hard drive waits for a platter. An SSD does not. Booting and opening folders stop feeling like a chore. The processor, the screen and the battery are still the ones you own. If those are tired as well, a faster drive will not disguise them, and we will say so.",
        ],
      },
      {
        type: "p",
        text: [
          "We do not quote a made-up speed multiple. We clone the drive, so the computer comes back as it was, only quicker. On a MacBook that can take the upgrade, the clone is sector for sector: nothing to reinstall. On a Windows laptop we clone Windows and your files, and we check the clone boots. If the old drive is clicking, or it will not stay mounted, that is data recovery first. We will not quote the two as one job.",
        ],
      },
      {
        type: "h2",
        text: "Which MacBooks can actually be upgraded",
      },
      {
        type: "p",
        text: [
          "Roughly, the serviceable years are 2012 to 2017, where an SSD and, on many of them, a RAM lift still transform the machine. The 2018 to 2020 Intel Airs and Pros can take an SSD only. Bring the serial number or the model identifier and we will tell you at the counter, rather than from a guess at the size of the lid. The ",
          link("MacBook SSD upgrade", "/repairs/macbook/ssd-upgrade/"),
          " page is the one those machines belong on.",
        ],
      },
      {
        type: "p",
        text: [
          "M1 MacBooks and anything later have soldered storage and memory. They cannot be upgraded, by us or by anyone else. If that is the machine in your bag, we say so before the case comes off. If you need more space, we can show you a refurbished Mac from the shop, and we can talk about part-exchange. We will not pretend a soldered board has a slot.",
        ],
      },
      {
        type: "p",
        text: [
          "Where a drive does come out, we fit NVMe from named manufacturers, with the right adapter where Apple’s connector needs one. No white-label drives. The SSD page lists those clone-and-fit jobs as same day once the MacBook is one we can upgrade. The warranty on the drive and the fitting is 3 months, and the manufacturer’s warranty passes to you. The quote comes after we know the model. There is no single figure for every year and capacity.",
        ],
      },
      {
        type: "h2",
        text: "Windows laptops: the drive has to come out",
      },
      {
        type: "p",
        text: [
          "Dell, HP, Lenovo, ASUS and Acer laptops often still have a removable drive: a 2.5-inch disk, or an M.2 stick. A few have soldered storage, and that cannot be upgraded. We would rather say so at the counter than sell a drive that will not fit. A photo of the sticker underneath is enough to tell, before you leave Hounslow or Feltham. In Whitton, walk it in. ",
          link("A laptop SSD upgrade", "/repairs/laptop/ssd-upgrade/"),
          " is quoted after we identify the computer. Diagnosis is free. We do not copy a MacBook figure onto a Dell or a Lenovo. They are different connectors and different jobs.",
        ],
      },
      {
        type: "p",
        text: [
          "Tell us whether it still boots. A laptop that reaches the desktop is a clone. A laptop that clicks and never gets there is ",
          link("laptop data recovery", "/repairs/laptop/data-recovery/"),
          " first. The same rule applies to a Mac: if the drive will not give the files up, ",
          link("MacBook data recovery", "/repairs/macbook/data-recovery/"),
          " is the conversation, and an upgrade only follows if there is still a machine worth putting them back onto. If the old drive is too damaged to clone, we stop. We do not pretend the upgrade still applies.",
        ],
      },
      {
        type: "h2",
        text: "When we would talk you out of it",
      },
      {
        type: "p",
        text: [
          "An SSD is worth it when the rest of the computer still does the job, and the drive is why it feels slow. It is a poor use of the money when the battery is swollen, the hinges are cracking, or the screen is already failing. We will say so, and on a tired MacBook we will show you a refurbished machine instead of talking you into a drive.",
        ],
      },
      {
        type: "ul",
        items: [
          ["Back up anything you cannot bear to lose. The clone is there so you keep your files, and a shop should not be your only copy."],
          ["Bring the power supply, so we can check the new drive boots."],
          ["Do not buy a loose drive and hope the connector matches. Soldered storage, the wrong M.2, and Apple’s connector are three different disappointments."],
          ["If the drive is already clicking, stop using it for ordinary work. More hours on a failing platter make the copy harder."],
        ],
      },
      {
        type: "h2",
        text: "Bring the laptop to the shop",
      },
      {
        type: "p",
        text: [
          "The shop is 23 High Street, Whitton, Twickenham TW2 7LB, and it has been at this address since January 2013. We see these upgrades from Twickenham, Isleworth, Teddington, Hampton and Richmond as well as from the High Street itself. Hours are Monday to Friday 9am–6pm, Saturday 10:30am–5pm, Sunday closed. Call 020 8847 4747, WhatsApp 07918 440326, or email contact@mygadgets.uk. The ",
          contact,
          " is there if you would rather send the model sticker first.",
        ],
      },
      {
        type: "p",
        text: [
          "Walk in with the laptop. We will tell you whether an SSD is possible, whether a clone is possible, and whether you would be kinder to yourself with a different machine. If the answer is the drive, we fit it and we check that it boots before you take it home.",
        ],
      },
    ],
  },
  {
    slug: "cracked-or-flickering-laptop-screen",
    title: "Cracked or flickering laptop screen: repair or replace?",
    metaDescription:
      "Cracked or flickering laptop screen? When it is the panel, when it is the cable, and how repair compares with replacing the computer. Whitton shop.",
    date: "2026-10-29",
    author: "The bench",
    excerpt:
      "A crack, a flicker, or lines down the picture are not automatically a new computer. Here is how we tell a panel from a cable, and when we would rather talk you out of the repair.",
    coverShot: "A cracked laptop screen beside a clear panel on the repair mat",
    coverImage: "/images/laptop-screen-replacement.webp",
    related: [
      { to: "/repairs/laptop/screen-replacement/", label: "Windows laptop screen replacement" },
      { to: "/blog/laptop-screen-cracked-hp-dell-lenovo-twickenham/", label: "HP, Dell and Lenovo screen replacement" },
      { to: "/repairs/macbook/screen-replacement/", label: "MacBook screen replacement" },
      { to: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { to: "/repairs/laptop/", label: "Windows laptop repairs" },
      { to: "/contact/", label: "Contact the Whitton shop" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "Yes, in most cases. A cracked or flickering laptop screen can be repaired: a matched panel on a Windows laptop, the whole lid on an M-series MacBook, or the panel alone on a 2016 to 2019 MacBook where that is the sensible repair. Most Windows panels arrive the next working day, and fitting is about an hour. If you are in before midday and the assembly for a common MacBook is on the shelf, you collect the same afternoon. Rarer lids take one working day to source. A crack, or a picture that flashes when you move the lid, does not on its own mean the computer is finished. We see them from Whitton and Twickenham, and from Hounslow, Feltham and Hampton. The first job is to find out whether you are looking at the panel, the cable, or a fault that only looks like a screen.",
        ],
      },
      {
        type: "h2",
        text: "What the picture is telling you",
      },
      {
        type: "p",
        text: [
          "A crack, a shattered corner, or ink-like blotches after something was shut in the lid are panel faults. So are lines, and a backlight that is on while the picture has gone. Pressure marks from a pen left on the keyboard do the same damage without a spider web of glass. A touch laptop can have cracked glass and a picture that is still fine. That assembly is quoted separately, as are high-refresh and OLED panels, from the part number rather than the size on the box.",
        ],
      },
      {
        type: "p",
        text: [
          "Flicker with no crack is the one people misread. On a MacBook it is sometimes the display cable, which we check before anyone talks about a new lid. Lines that come and go as you open the lid point the same way: the cable or the hinge may be flexing a panel that is otherwise fine. We confirm it is the display assembly, not the cable, before quoting, and on a MacBook we also rule out a graphics fault.",
        ],
      },
      {
        type: "p",
        text: [
          "An external monitor is a clue, not a conclusion. If a second screen works, the computer is running. It does not prove the panel is the only failed part. A backlight circuit can leave the built-in screen black while an external display works. That is why diagnosis is free before a screen quote. Tell us what the external screen did. Do not buy a panel from that fact alone.",
        ],
      },
      {
        type: "h2",
        text: "Safe checks, and what makes a crack worse",
      },
      {
        type: "ul",
        items: [
          ["Stop opening a lid that creaks, cracks or separates. Failed mounts twist the panel a little more every time. Caught early, that is a hinge repair. Left alone, it becomes a screen as well."],
          ["Do not press a flickering area to make it hold, and do not peel cracked glass. On a touch laptop the glass and the panel are often one assembly. On a MacBook the lid is a matched unit."],
          ["If something was shut in the lid, stop using that angle. A pressure mark becomes a dead area of picture."],
          ["Back up anything precious if it still boots. A screen replacement does not wipe storage. Screen, battery, port and HDMI repairs do not either."],
        ],
      },
      {
        type: "h2",
        text: "How we repair a Windows laptop screen",
      },
      {
        type: "p",
        text: [
          "Windows laptops vary enormously, so we identify the exact panel by the part number on the back of yours, never by guesswork. That is why the quote takes one photo of the sticker, or a short look on the bench. ",
          link("Laptop screen replacement", "/repairs/laptop/screen-replacement/"),
          " for Dell, HP, Lenovo, ASUS, Acer and MSI is the bulk of this work. HP, Dell and Lenovo panels, touch screens and what to send us are covered in ",
          link("this note on cracked HP, Dell and Lenovo screens", "/blog/laptop-screen-cracked-hp-dell-lenovo-twickenham/"),
          ".",
        ],
      },
      {
        type: "p",
        text: [
          "We fit a matched panel: same resolution, connector and class of brightness, from named manufacturers. Most panels arrive the next working day, and fitting is about an hour. Common panels are sometimes already on the shelf. Touchscreens and 2-in-1s are quoted separately. There is no single price here. The quote follows the part number, and the warranty on the panel and the fitting is the written 3 months.",
        ],
      },
      {
        type: "p",
        text: [
          "If the lid is cracking at the hinge, look at ",
          link("hinge and casing repair", "/repairs/laptop/hinge-repair/"),
          " before you only buy a panel. In that fault the hinge itself is often fine and the plastic mounts have sheared. We rebuild those mounts. A new panel in a lid that still twists will crack again. The wider ",
          link("laptop repair", "/repairs/laptop/"),
          " page is where screen, hinge, storage and the rest sit together, if the machine has more than one thing wrong.",
        ],
      },
      {
        type: "h2",
        text: "How a MacBook screen is different",
      },
      {
        type: "p",
        text: [
          link("MacBook screen replacement", "/repairs/macbook/screen-replacement/"),
          " is the whole lid on M-series machines. On 2016 to 2019 models we can replace the panel alone where that is the sensible repair. The quote names the grade: OEM-pull, a genuine assembly from a low-cycle donor, or aftermarket premium, a matched-spec panel. True Tone is kept where the model supports it, because we transfer the display data. We check full brightness, and we flex the lid, before it is handed back.",
        ],
      },
      {
        type: "p",
        text: [
          "A MacBook screen replacement never touches the storage. If you are in before midday and the assembly for a common model is on the shelf, you collect the same afternoon. Rarer lids take one working day to source. That is the expectation for those models. The quote tells you which yours is.",
        ],
      },
      {
        type: "h2",
        text: "Repair the screen, or replace the laptop?",
      },
      {
        type: "p",
        text: [
          "Repair the screen when the rest of the computer still earns its place: it runs, the keyboard is sound, and the battery is not swollen. Have the other conversation when the repair starts to approach the value of a machine you would actually want. On a MacBook we can show you a refurbished one from the shop rather than fitting a lid to a tired machine.",
        ],
      },
      {
        type: "h2",
        text: "FAQ",
      },
      {
        type: "h3",
        text: "Can a laptop screen crack on its own?",
      },
      {
        type: "p",
        text: [
          "Yes. It does not always take a drop. A pen or a cable shut in the lid can crack the panel, and hinge mounts that have sheared twist it a little more every time you open the lid. Stop opening a lid that creaks, cracks or separates. A new panel in a lid that still twists will crack again, which is why we look at the hinge before quoting the screen.",
        ],
      },
      {
        type: "h3",
        text: "Can you replace a laptop screen?",
      },
      {
        type: "p",
        text: [
          "Yes. On a Dell, HP, Lenovo, ASUS, Acer or MSI we match the panel to the part number on the back of yours, not the size on the box. A MacBook screen on an M-series machine is the whole lid. On 2016 to 2019 models we can replace the panel alone where that is the sensible repair. There is no single price. The quote follows the part, and the warranty on the panel and the fitting is the written 3 months.",
        ],
      },
      {
        type: "p",
        text: [
          "Bring it to My Gadgets Whitton, 23 High Street, Whitton, Twickenham TW2 7LB. The shop has been here since January 2013. People come from Isleworth, Teddington and Richmond with the same cracked lids. Hours are Monday to Friday 9am–6pm, Saturday 10:30am–5pm, Sunday closed. Call 020 8847 4747, WhatsApp 07918 440326, or email contact@mygadgets.uk. Use the ",
          contact,
          " if you want to send a photo of the sticker or the crack before you travel. Walk in if you are already nearby. We would rather spend the diagnosis on the cable, the hinge or the panel than have you replace a computer that only needed a screen.",
        ],
      },
    ],
  },
  {
    slug: "laptop-screen-cracked-hp-dell-lenovo-twickenham",
    title: "HP, Dell & Lenovo screen repair",
    metaDescription:
      "Cracked HP, Dell or Lenovo screen in Twickenham? How to tell a panel from a cable or graphics fault, and what to send the Whitton shop.",
    date: "2026-12-04",
    author: "The bench",
    excerpt:
      "A cracked HP, Dell or Lenovo panel is not always the panel. Here is how we separate the screen, the cable and a graphics fault, and what to send before you travel.",
    coverShot: "A cracked laptop screen beside a clear panel on the repair mat",
    coverImage: "/images/laptop-screen-replacement.webp",
    related: [
      { to: "/blog/cracked-or-flickering-laptop-screen/", label: "Cracked or flickering laptop screen" },
      { to: "/repairs/laptop/screen-replacement/", label: "Laptop screen replacement" },
      { to: "/repairs/laptop/hinge-repair/", label: "Laptop hinge and casing repair" },
      { to: "/repairs/laptop/battery-replacement/", label: "Laptop battery replacement" },
      { to: "/repairs/laptop/", label: "Windows laptop repair in Whitton" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "A cracked HP, Dell or Lenovo screen is one of the repairs people bring to 23 High Street from Twickenham and Whitton. The picture may still be there, behind the glass, or it may have gone. Before anyone orders a panel, it is worth knowing whether you are looking at the panel, the cable in the hinge, or a graphics fault that only looks like a screen. The longer note on a ",
          link("cracked or flickering laptop screen", "/blog/cracked-or-flickering-laptop-screen/"),
          " covers that question across Windows laptops and MacBooks. This one stays with HP, Dell and Lenovo, and with what actually happens once the machine is on the bench.",
        ],
      },
      {
        type: "h2",
        text: "Panel, cable, or graphics",
      },
      {
        type: "p",
        text: [
          "A spider-web crack, a corner that has gone black, or ink-like blotches after something was shut in the lid are panel damage. So is a touch screen whose glass has crazed while the picture underneath is still even. Those are screen jobs. Lines that appear and vanish as you open the lid, or a picture that only holds at one angle, often mean the cable is being flexed. On a Pavilion or an IdeaPad the plastic around the hinge has usually cracked first, and the cable is the next thing to suffer. A new panel in a lid that still twists will crack again, which is why ",
          link("hinge and casing repair", "/repairs/laptop/hinge-repair/"),
          " belongs in the same conversation.",
        ],
      },
      {
        type: "p",
        text: [
          "A graphics fault is the one that fools people. If an external screen is just as garbled, the panel is not the only suspect. If an external screen is clean and the laptop screen is not, the computer is running and the fault is in the lid, the cable, or the backlight. That still does not prove which of those three it is. We check on the bench before a panel is ordered. Do not buy a screen from a forum post that matched the size on the box. HP, Dell and Lenovo use more than one panel in the same inch size, and the part number on the back of yours is the one that fits.",
        ],
      },
      {
        type: "h2",
        text: "Touch and non-touch are different parts",
      },
      {
        type: "p",
        text: [
          "A non-touch 15.6-inch panel on a Dell Inspiron, an HP Pavilion or a Lenovo IdeaPad is the screen we see most. A touch assembly is a different part, even when the laptop looks the same from across the room. Envy x360, some Dell 2-in-1s and Lenovo Yoga models fold, and the glass, the digitiser and the panel are often one unit. A cracked Yoga glass with a perfect picture is still that assembly, not a sheet of plastic you can peel off.",
        ],
      },
      {
        type: "p",
        text: [
          "ThinkPad, Latitude and XPS panels are not Pavilion or consumer Inspiron parts. The sticker underneath is the model we order. ",
          link("Laptop screen replacement", "/repairs/laptop/screen-replacement/"),
          " is quoted from that sticker. ASUS, Acer and MSI screens are ordered the same way. Most panels are sourced the next working day, and fitting takes about an hour once the panel is here.",
        ],
      },
      {
        type: "h2",
        text: "What to send us",
      },
      {
        type: "p",
        text: [
          "Two photos are enough to start. One of the damage, in daylight, so we can see whether the picture is still there. One of the sticker on the underside. On a Dell that sticker carries the service tag. On an HP it is the product number. On a Lenovo it is the model and serial line, sometimes printed as an MTN. The name on the lid, such as Inspiron or Pavilion, is not specific enough.",
        ],
      },
      {
        type: "ul",
        items: [
          ["Send the photos by WhatsApp on 07918 440326, or bring the laptop straight in. You do not need an appointment."],
          ["If the lid creaks, say so. A hinge that is already cracking changes the quote, because a panel alone will not hold."],
          ["Say whether the screen is touch, and whether an external monitor still shows a normal desktop."],
          ["Leave the laptop switched off if the battery is swollen or you can smell anything hot. That is no longer only a screen."],
        ],
      },
      {
        type: "h2",
        text: "What happens in the shop",
      },
      {
        type: "p",
        text: [
          "Diagnosis is free. We look at the crack, flex the lid, and decide whether the panel, the cable or something further in is the fault. If it is the panel, we quote that part before we order it. You can say no and take the laptop home. Touch and unusual panels can take longer to source, and we say so before you leave the machine.",
        ],
      },
      {
        type: "p",
        text: [
          "A screen replacement does not wipe Windows and does not touch your files. The written warranty is 3 months on the panel and the fitting. The shop is 23 High Street, Whitton, Twickenham TW2 7LB, Monday to Friday 9am–6pm and Saturday 10:30am–5pm. People come from Hounslow, Isleworth, Feltham, Teddington, Richmond and Hampton.",
        ],
      },
      {
        type: "h2",
        text: "When replacing the laptop makes more sense",
      },
      {
        type: "p",
        text: [
          "Replace the screen when the rest of the computer still does its job. The keyboard works, the battery is not swollen, and the hinge still holds the lid. Have the other conversation when the lid is cracking, the battery is bulging and the screen is smashed, all on a machine that was already slow. Fitting a panel into that laptop spends the money on the least of the problems. We will say so. A ",
          link("battery replacement", "/repairs/laptop/battery-replacement/"),
          " and a hinge repair are separate quotes, and you do not have to do all of them.",
        ],
      },
      {
        type: "p",
        text: [
          "We do not promise a repair is always possible, and we do not pretend a new panel is always the sensible spend. If you only need the files, ",
          link("laptop data recovery", "/repairs/laptop/data-recovery/"),
          " is the job to name first. If we cannot recover the files you need, you pay nothing. That rule is for the recovery. It is not a promise that a smashed laptop will be rebuilt. The wider list of Windows laptop work, including HP, Dell, Lenovo and the other brands, is on the ",
          link("laptop repair", "/repairs/laptop/"),
          " page. To bring one in, ",
          link("book a repair visit", "/book/"),
          " or walk into the shop on Whitton High Street.",
        ],
      },
    ],
  },
  {
    slug: "laptop-slow-or-overheating-windows-laptop-servicing-whitton",
    title: "Laptop slow or overheating? Windows laptop servicing in Whitton",
    metaDescription:
      "Laptop slow or overheating in Whitton? Fans, dust, an old hard drive, RAM and when a Windows reinstall helps. Free diagnosis at 23 High Street.",
    date: "2026-12-04",
    author: "The bench",
    excerpt:
      "A Windows laptop that roars, runs hot, or takes minutes to reach the desktop is usually one of a few faults. Here is how we tell them apart before anyone wipes Windows.",
    coverShot: "My Gadgets Whitton at 23 High Street, Whitton",
    coverImage: "/images/storefront.webp",
    related: [
      { to: "/repairs/laptop/overheating-fan-cleaning/", label: "Laptop overheating and fan cleaning" },
      { to: "/repairs/laptop/ssd-upgrade/", label: "Laptop SSD upgrade" },
      { to: "/repairs/laptop/ram-upgrade/", label: "Laptop RAM upgrade" },
      { to: "/repairs/laptop/virus-removal/", label: "Virus removal and tune-up" },
      { to: "/repairs/laptop/windows-reinstall/", label: "Windows reinstall" },
      { to: "/repairs/laptop/", label: "Windows laptop repair in Whitton" },
      { to: "/book/", label: "Book a repair visit" },
    ],
    blocks: [
      {
        type: "p",
        text: [
          "A Windows laptop that has become slow, loud or too hot to rest a hand on is a regular visitor at 23 High Street. People bring them from Whitton and Twickenham, and from Hounslow, Isleworth, Feltham and Teddington. The tempting fix is a reinstall, or a new computer. Often the machine is full of dust, still running a spinning hard drive, or simply starting twenty programs it does not need. Those are different jobs. This is how we separate them, and what servicing actually involves once the laptop is on the bench.",
        ],
      },
      {
        type: "h2",
        text: "Dust, fans, and heat",
      },
      {
        type: "p",
        text: [
          "Fans that roar at the desktop, a palm rest that burns, or a laptop that slows down after ten minutes and recovers when it cools, are heat. Dust packs the fan and the heatsink, especially if the machine lives on a sofa or a bed. A fan that rattles or has stopped spinning is a failed part, not a dirty one. ",
          link("Fan cleaning", "/repairs/laptop/overheating-fan-cleaning/"),
          " is the page for that work, on HP, Dell, Lenovo, ASUS, Acer and MSI.",
        ],
      },
      {
        type: "p",
        text: [
          "MSI gaming laptops, along with ASUS TUF, Acer Nitro and Lenovo Legion, collect dust quickly. A Katana that shuts down in a game is often a blocked heatsink. We clear the fan and test that it spins. Thermal paste is quoted only if the paste we find has dried. A clean will not fix a fault that is not heat.",
        ],
      },
      {
        type: "h2",
        text: "Hard drive or SSD, and memory",
      },
      {
        type: "p",
        text: [
          "A laptop that takes minutes to reach the desktop, or grinds when a folder opens, is often still on a spinning hard drive. An SSD removes that wait. It does not make an old processor new, and it cannot be fitted where the storage is soldered. We check the model before we quote a drive. The longer answer, including which MacBooks can and cannot be upgraded, is in ",
          link("upgrading an old laptop or MacBook to an SSD", "/blog/ssd-upgrade-old-laptop-or-macbook/"),
          ". The Windows side of that work is ",
          link("laptop SSD upgrade", "/repairs/laptop/ssd-upgrade/"),
          ". If the old drive is clicking, the first job is getting the files off, not cloning a disc that is already dying.",
        ],
      },
      {
        type: "p",
        text: [
          "Memory is the other half of a slow machine that still has a decent drive. Windows struggling as soon as a browser and one other program are open can be 4 GB or 8 GB running out of room. Some Latitude, ThinkPad, ProBook and MSI models have a slot. Many thin VivoBooks, Swifts and newer ultrabooks do not, because the memory is soldered. Soldered memory cannot be upgraded. ",
          link("A RAM upgrade", "/repairs/laptop/ram-upgrade/"),
          " starts with that check, so you are not sold a module that will not fit. More RAM will not disguise a hard drive. We will not quote both unless the laptop actually needs both.",
        ],
      },
      {
        type: "h2",
        text: "Startup programs, malware, and a reinstall",
      },
      {
        type: "p",
        text: [
          "A laptop that was fine and then filled up with toolbars, pop-ups, or a homepage you did not choose is not a fan problem. ",
          link("Virus removal", "/repairs/laptop/virus-removal/"),
          " is a clean of what was installed, plus the startup list, and it keeps your files. Microsoft does not put a phone number in a pop-up. Do not call a number on the screen, and do not pay it. Bring the laptop in if anything was clicked.",
        ],
      },
      {
        type: "p",
        text: [
          "A Windows reinstall is the step after that, not the first step. We use it when Windows will not finish loading, an update has stuck, or a clean-up has not been enough and you have agreed to start again. We ask before we wipe anything. Programs have to be put back afterwards, and we say that before the drive is blank. If the disc itself is failing, a reinstall will not hold, and we stop. The detail is on the ",
          link("Windows reinstall", "/repairs/laptop/windows-reinstall/"),
          " page. We do not describe it as a same-day job. Timing is confirmed after diagnosis.",
        ],
      },
      {
        type: "h2",
        text: "When to stop using it",
      },
      {
        type: "p",
        text: [
          "Stop if the laptop switches itself off, if you can smell something hot, or if the battery is swollen and the trackpad has lifted. Do not keep gaming on a machine that is already shutting down, and do not charge a swollen battery. Switch it off and bring it in.",
        ],
      },
      {
        type: "h2",
        text: "What servicing involves",
      },
      {
        type: "p",
        text: [
          "Servicing here is not a package with a fixed list of parts. Diagnosis is free. We name the fault we can actually see: dust, a dead fan, a hard drive, a full startup, malware, or a copy of Windows that will not finish booting. You get a written quote before work starts, and you can take the laptop home. The written warranty is 3 months on the work we did. We are an independent shop. We are not a partner of HP, Dell, Lenovo, ASUS, Acer or MSI.",
        ],
      },
      {
        type: "p",
        text: [
          "Back up before you come, if the laptop still boots. Copy documents and photos to an external drive, or to a cloud account you can sign into from another device. Do not rely on the repair shop as your only copy. If the laptop will not boot, stop restarting it in the hope it will catch. Tell us the files matter. ",
          link("Data recovery", "/repairs/laptop/data-recovery/"),
          " is a separate job, and if we cannot recover the files you need, you pay nothing.",
        ],
      },
      {
        type: "p",
        text: [
          "The shop is 23 High Street, Whitton, Twickenham TW2 7LB. Monday to Friday 9am–6pm, Saturday 10:30am–5pm. Call 020 8847 4747 or WhatsApp 07918 440326. Richmond and Hampton use the same door. There is no second branch. ",
          link("Book a repair visit", "/book/"),
          " if you want the morning set aside, or walk in with the charger. The ",
          link("Windows laptop repair", "/repairs/laptop/"),
          " page lists the rest of the work, from screens and batteries to charging ports and liquid damage.",
        ],
      },
    ],
  },
];
