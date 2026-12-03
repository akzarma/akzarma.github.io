/**
 * Every third-party library and font on the site, where it is used, and its
 * licence. Licences were checked against each package's own LICENSE file
 * (and NOTICE, where there is one) at the installed version.
 */
export type Credit = { name: string; href: string; licence: string; use: string };

export const librariesDev: Credit[] = [
  { name: "thinking-orbs 0.3", href: "https://libraries.dev/orbs.html", licence: "MIT", use: "The living status glyph in the home page’s “Latest work” pill." },
  { name: "voice-ring 0.2", href: "https://libraries.dev/voice-ring.html", licence: "MIT", use: "The hero’s ring of light. No microphone: a synthetic speech envelope drives it when you point at it." },
  { name: "border-beam 1.4", href: "https://libraries.dev/beam.html", licence: "MIT", use: "The glow travelling around the contact panel." },
  { name: "metal-fx 2.0", href: "https://libraries.dev/metal.html", licence: "MIT (includes Paper Shaders’ liquidMetal shader, Apache-2.0)", use: "The liquid-metal email pill in the contact panel." },
  { name: "liquid-gooey 0.2", href: "https://libraries.dev/gooey.html", licence: "MIT", use: "The liquid selection thumb in the theme switch and the stack filter tabs." },
  { name: "distortion-waves 0.1", href: "https://libraries.dev/waves.html", licence: "MIT", use: "The wave that carries one FieldAtlas edition into the other, on the home page and in the case study." },
  { name: "voice-glow 0.5", href: "https://libraries.dev/voice.html", licence: "MIT", use: "The glow under the stack search field, which rises as you type." },
  { name: "bot-avatars 0.2", href: "https://libraries.dev/bots.html", licence: "MIT", use: "The agents working in parallel in the About section, and the overnight agents in the “I sleep. My agents keep working.” card and post." },
  { name: "img-fx 0.5", href: "https://libraries.dev/image.html", licence: "MIT", use: "The case study’s screen cycler, which “generates” each FieldAtlas screenshot." },
];

export const libraries: Credit[] = [
  { name: "Next.js 16", href: "https://nextjs.org", licence: "MIT", use: "Framework, built as a static export for GitHub Pages." },
  { name: "React 19", href: "https://react.dev", licence: "MIT", use: "Interface components." },
  { name: "Tailwind CSS 4", href: "https://tailwindcss.com", licence: "MIT", use: "Styling, on top of the site’s own design tokens." },
  { name: "Motion 14", href: "https://motion.dev", licence: "MIT", use: "Magnetic buttons, the stack filter’s layout animation, and the Magic UI components." },
  { name: "Lenis 1.3", href: "https://lenis.darkroom.engineering", licence: "MIT", use: "Smooth scrolling with a mouse or trackpad; off for reduced motion and touch." },
  { name: "Magic UI", href: "https://magicui.design", licence: "MIT", use: "Adapted: Terminal (writing), iPhone mockup (previews), Magic Card (project tiles), Lens (case study screenshots), Scroll Progress (articles), Animated Theme Toggler (header)." },
  { name: "shadcn CLI", href: "https://ui.shadcn.com", licence: "MIT", use: "Installs the Magic UI components from their registry (components.json)." },
  { name: "cobe 2.1", href: "https://cobe.vercel.app", licence: "MIT", use: "The globe beside the experience timeline." },
  { name: "three.js 0.187", href: "https://threejs.org", licence: "MIT", use: "WebGL for img-fx and the case study’s 3D workspace diagram." },
  { name: "React Three Fiber 9", href: "https://r3f.docs.pmnd.rs", licence: "MIT", use: "The 3D isolated-workspaces diagram in the FieldAtlas case study." },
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
