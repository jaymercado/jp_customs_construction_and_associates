import type { NavLink, ProcessStep, Service, Stat } from "./types";

export const COMPANY = {
  legalName: "JP Customs Construction & Associates",
  brandName: "JP Customs",
  fullName: "JP Customs Construction and Development Corporation",
  shortTagline: "Design. Build. Refine.",
  longTagline:
    "General construction, renovations, and interior & exterior design — crafted in Lemery, Batangas since 2016.",
  established: "2016",
  city: "Lemery, Batangas",
  country: "Philippines",
  facebookUrl: "https://www.facebook.com/JPCustombuilt",
  messengerUrl: "https://m.me/JPCustombuilt",
} as const;

export const NAV_LINKS: NavLink[] = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const SERVICES: Service[] = [
  {
    id: "general-construction",
    title: "General Construction",
    description:
      "Ground-up residential and commercial builds delivered with disciplined site management and a fixed-price commitment.",
    bullets: ["Custom homes", "Commercial fit-outs", "Site supervision"],
  },
  {
    id: "renovations",
    title: "Renovations",
    description:
      "Refresh, expand, or completely transform existing spaces — from a single room to a full-property overhaul.",
    bullets: ["Whole-home remodels", "Kitchens & baths", "Structural upgrades"],
  },
  {
    id: "interior-design",
    title: "Interior Design",
    description:
      "Layouts, finishes, and built-ins designed end-to-end so every detail of the interior reads as one cohesive idea.",
    bullets: ["Space planning", "Material curation", "Custom millwork"],
  },
  {
    id: "exterior-design",
    title: "Exterior Design",
    description:
      "Façades, landscapes, and outdoor living that elevate curb appeal and stand up to the Batangas climate.",
    bullets: ["Façade design", "Landscape plans", "Outdoor living"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Consultation",
    description:
      "We meet on-site or virtually to understand the brief, the constraints, and the budget you’re working within.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Concepts, plans, and finish specifications — refined together until the design is right before a single nail goes in.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Our crew executes with milestone updates and transparent costing. You see progress, not surprises.",
  },
  {
    step: "04",
    title: "Hand-off",
    description:
      "A walkthrough, a punch-list, and a finished project that’s photographed, documented, and yours.",
  },
];

export const STATS: Stat[] = [
  { value: "2016", label: "Established" },
  { value: "10+", label: "Years building" },
  { value: "Lemery", label: "Headquartered in" },
  { value: "Batangas", label: "Serving the region of" },
];
