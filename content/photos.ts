import type { Photo } from "./types";

/**
 * The photos on the site. There is one for each trade, showing that trade’s work, used twice:
 * on the homepage’s list of trades and on that trade’s own page. One more, of a roofer, sits
 * beside the homepage’s account of what the service is.
 *
 * All six come from Unsplash under the Unsplash License, which allows free use, commercial use
 * included, and asks for no credit. The credit is kept here anyway. None shows a recognisable
 * face or a company’s name. They illustrate the work; they are not pictures of customers.
 *
 * The files are in public/photos. README.md says how they were cropped and how to add one.
 */

/** Every photo is saved at these widths, as WebP with a JPEG copy for browsers that need it. */
export const photoWidths = [480, 800, 1200, 1600];

/** Every file is three wide by two high. A layout that needs another shape crops it in the browser, around the photo’s focus. */
export const photoShape = { width: 1200, height: 800 };

export const photos = {
  electricians: {
    file: "electrician-fitting-wall-plate",
    alt: "An electrician’s hands fitting a wall plate on a dark wall",
    focus: "36% 56%",
    credit: {
      name: "Michael Kahn",
      source: "https://unsplash.com/photos/a-man-fixing-a-light-switch-on-a-wall-39Npb2siceI",
    },
  },
  hvac: {
    file: "hvac-technician-outdoor-unit",
    alt: "An HVAC technician’s hands connecting a hose to an outdoor air conditioning unit",
    focus: "26% 56%",
    credit: {
      name: "Joel Muniz",
      source: "https://unsplash.com/photos/technician-servicing-outdoor-air-conditioning-unit-8RbiLgfqoqQ",
    },
  },
  plumbers: {
    file: "plumber-under-sink",
    alt: "A plumber’s hands tightening the drain fitting under a sink",
    focus: "48% 52%",
    credit: {
      name: "Timur Shakerzianov",
      source: "https://unsplash.com/photos/a-man-fixing-a-water-heater-in-a-room-kxuz4YrLxSc",
    },
  },
  contractors: {
    file: "contractor-measuring-lumber",
    alt: "A contractor’s hand holding a tape measure along a length of lumber",
    focus: "44% 44%",
    credit: {
      name: "infinity lifespaces",
      source: "https://unsplash.com/photos/a-man-using-a-circular-saw-to-cut-a-piece-of-wood-6gzVcSYWY4I",
    },
  },
  roofing: {
    file: "roofer-fastening-metal-roof",
    alt: "A roofer’s hands tightening a fastener on a metal roof",
    focus: "50% 58%",
    credit: {
      name: "Sergio Martins",
      source: "https://unsplash.com/photos/hands-using-a-tool-to-fasten-metal-roofing-E07VvBCSSNE",
    },
  },
  propertyManagement: {
    file: "apartment-building-at-dusk",
    alt: "An apartment building at dusk with lights on in a few of its windows",
    focus: "70% 50%",
    credit: {
      name: "Alexandre Lallemand",
      source: "https://unsplash.com/photos/brown-concrete-building-under-blue-sky-during-daytime-3I8Jv3-TNro",
    },
  },
} satisfies Record<string, Photo>;
