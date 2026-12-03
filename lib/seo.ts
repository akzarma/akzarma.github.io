/**
 * Next.js merges metadata shallowly, so a page that sets its own openGraph
 * object must bring the share image along. Pages without their own image use
 * the site one.
 */
export const siteOgImage = {
  url: "/og/home.png",
  width: 1200,
  height: 630,
  alt: "Akshay Kumar Sharma, full-stack and AI engineer: I build products end to end.",
};
