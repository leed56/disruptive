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
