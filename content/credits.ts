/**
 * Every third-party library and font on the site, where it is used, and its
 * licence. Licences were checked against each package's own LICENSE file
 * (and NOTICE, where there is one) at the installed version.
 */
export type Credit = { name: string; href: string; licence: string; use: string };

export const librariesDev: Credit[] = [
  { name: "thinking-orbs 0.3", href: "https://libraries.dev/orbs.html", licence: "MIT", use: "The living glyph in the home page’s “New post” pill." },
  { name: "border-beam 1.4", href: "https://libraries.dev/beam.html", licence: "MIT", use: "The glow travelling around the contact panel." },
  { name: "metal-fx 2.0", href: "https://libraries.dev/metal.html", licence: "MIT (includes Paper Shaders’ liquidMetal shader, Apache-2.0)", use: "The liquid-metal email pill in the contact panel." },
  { name: "liquid-gooey 0.2", href: "https://libraries.dev/gooey.html", licence: "MIT", use: "The liquid selection thumb in the theme switch and the stack filter tabs." },
  { name: "voice-glow 0.5", href: "https://libraries.dev/voice.html", licence: "MIT", use: "The glow under the stack search field, which rises as you type." },
  { name: "bot-avatars 0.2", href: "https://libraries.dev/bots.html", licence: "MIT", use: "The agents working in parallel in the About section, and the overnight agents in the “I sleep. My agents keep working.” card and post." },
];

export const libraries: Credit[] = [
  { name: "Next.js 16", href: "https://nextjs.org", licence: "MIT", use: "Framework, built as a static export for GitHub Pages." },
  { name: "React 19", href: "https://react.dev", licence: "MIT", use: "Interface components." },
  { name: "Tailwind CSS 4", href: "https://tailwindcss.com", licence: "MIT", use: "Styling, on top of the site’s own design tokens." },
  { name: "Motion 14", href: "https://motion.dev", licence: "MIT", use: "Magnetic buttons, the stack filter’s layout animation, and the Magic UI components." },
  { name: "Lenis 1.3", href: "https://lenis.darkroom.engineering", licence: "MIT", use: "Smooth scrolling with a mouse or trackpad; off for reduced motion and touch." },
  { name: "cobe 2.1", href: "https://cobe.vercel.app", licence: "MIT", use: "The globe in the home page’s experience section." },
  { name: "Magic UI", href: "https://magicui.design", licence: "MIT", use: "Adapted: Terminal (writing), iPhone mockup (previews), Magic Card (project tiles), Scroll Progress (articles), Animated Theme Toggler (header)." },
  { name: "shadcn CLI", href: "https://ui.shadcn.com", licence: "MIT", use: "Installs the Magic UI components from their registry (components.json)." },
  { name: "clsx and tailwind-merge", href: "https://github.com/dcastil/tailwind-merge", licence: "MIT", use: "Class name helpers." },
];

export const fonts: Credit[] = [
  { name: "Geist and Geist Mono", href: "https://vercel.com/font", licence: "SIL Open Font License 1.1", use: "Display headlines (weight 300) and small mono labels. Self-hosted." },
  { name: "Inter", href: "https://rsms.me/inter/", licence: "SIL Open Font License 1.1", use: "Body text. Self-hosted." },
];

export const notUsed: { name: string; why: string }[] = [
  {
    name: "magnetkit (libraries.dev Magnetic UI)",
    why: "MIT, but it needs a physical magnet and an Android bridge app on the visitor’s phone, so it cannot work for people browsing a website. The magnetic buttons here are built with Motion instead.",
  },
  {
    name: "Aceternity UI",
    why: "Its licence allows using components in your own sites but forbids redistributing their source, and this site’s repository is public. Equivalent effects are built from MIT code instead.",
  },
];
