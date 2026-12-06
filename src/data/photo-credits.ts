// Licensed photographs. Captions and the credits page must keep these
// attribution fields: CC BY-SA requires the author, the licence, a link
// to the source, and a note of changes.

export interface PhotoCredit {
  author: string;
  authorUrl: string;
  licence: string;
  licenceUrl: string;
  sourceUrl: string;
  changes: string;
}

export const DUALSENSE_FRONT_CREDIT: PhotoCredit = {
  author: "Chris Woodrich",
  authorUrl: "https://commons.wikimedia.org/wiki/User:Crisco_1492",
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:Playstation_5_DualSense_controller_in_Midnight_Black,_2026-02-07_(front).jpg",
  changes: "Fitted to a 16:9 frame on white and saved as WebP.",
};

export const JOYSTICK_POTENTIOMETER_CREDIT: PhotoCredit = {
  author: "Raimond Spekking",
  authorUrl: "https://commons.wikimedia.org/wiki/User:Raymond",
  licence: "CC BY-SA 4.0",
  licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:PDP_Afterglow_PL-3702_for_Xbox_360_-_Joystick_potentiometer-8608.jpg",
  changes: "Resized and saved as WebP.",
};
