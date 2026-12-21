export const siteOrigin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://subh-portfollio.vercel.app").origin;

export const routes = [
  { href: "/", label: "Index" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/journey", label: "Journey" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" }
];
