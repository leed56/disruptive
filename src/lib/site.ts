export const SITE_CONFIG = {
  name: "Disruptive Solutions",
  legalName: "Disruptive Solutions (Pvt) Ltd",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://disruptive.lk").replace(/\/+$/, ""),
  domain: "disruptive.lk",
  email: "inquiry@disruptive.lk",
  country: "Sri Lanka",
  tagline: "Intelligent software. Real business impact.",
  description:
    "We build AI applications, custom software and digital platforms that simplify operations, connect your business and help you grow.",
} as const;

export const BRANCH_LOCATIONS = [
  { country: "Sri Lanka", region: "Headquarters", isHq: true },
  { country: "France", region: "Europe", isHq: false },
  { country: "Saudi Arabia", region: "Middle East", isHq: false },
  { country: "Kuwait", region: "Middle East", isHq: false },
  { country: "Morocco", region: "North Africa", isHq: false },
  { country: "South Africa", region: "Southern Africa", isHq: false },
  { country: "Turkey", region: "Europe & Asia", isHq: false },
] as const;

export const MAIN_NAV = [
  { label: "Services", href: "/services" },
  { label: "Our Approach", href: "/approach" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const ENQUIRY_TOPICS = [
  "New software or application",
  "AI integration",
  "Improve an existing system",
  "Automation or integration",
  "Ongoing development and support",
  "Help defining the project",
] as const;

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

export function buildAbsoluteUrl(path: string = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_CONFIG.url}${normalized === "/" ? "" : normalized}`;
}
