import type { NextConfig } from "next";

const dev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  // Next.js injects small inline bootstrap scripts; a nonce would force every page to render dynamically.
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "frame-src https://www.google.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/(.*)",
      headers: [
        { key: "Content-Security-Policy", value: csp },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        { key: "Strict-Transport-Security", value: "max-age=31536000" },
      ],
    }];
  },
  async redirects() {
    // Map the old CodeIgniter-style URLs to the new pages so existing links keep working.
    const course: Record<string, string> = {
      "1": "bachelor-business-banking-finance", "7": "higher-diploma-information-technology",
      "8": "higher-diploma-business-management", "9": "higher-diploma-education-tesl",
      "10": "bachelor-education-tesl", "11": "bachelor-business-administration",
      "12": "bachelor-information-technology", "14": "bachelor-computer-science-network-cybersecurity",
      "15": "othm-level-4-diploma-information-technology", "16": "othm-level-5-diploma-information-technology",
      "17": "othm-level-3-foundation-diploma-information-technology", "18": "othm-level-3-diploma-business-management",
    };
    const pages: [string, string][] = [
      ["Home", "/"], ["AboutNova782", "/about"], ["Governors", "/about#leadership"], ["Messages", "/about#leadership"],
      ["News", "/news"], ["ContactUs", "/contact"], ["Gallery", "/campus-life"], ["Video_Gallery", "/campus-life"],
    ];
    return [
      ...Object.entries(course).map(([id, slug]) => ({ source: `/index.php/Pages/Course/${id}`, destination: `/programs/${slug}`, permanent: true })),
      ...pages.map(([from, to]) => ({ source: `/index.php/${from}`, destination: to, permanent: true })),
    ];
  },
};
export default config;
