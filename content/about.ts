import { profile } from "./profile";

/**
 * Akshay's own story, in his words (shared in December 2026). The home page,
 * llms-full.txt and the "Ask me anything" assistant all read it from here.
 */
export const about = {
  /** The hero introduction. */
  intro: `I’m ${profile.shortName}, a full-stack and AI engineer, currently a founding engineer at ngram. I have been writing software since ${profile.codingSince}, when I was in 10th standard, and electronics has fascinated me for even longer.`,
  /** The hero's project index: what Akshay built at ngram and on his own. Names come from content/projects.ts; each one jumps to its card in Work. */
  highlights: [
    {
      label: "At ngram, we built",
      items: [
        { slug: "ngram-ai-studio", line: "Demos, launch videos and teasers in minutes, not weeks" },
        { slug: "ai-video-editor", line: "Edit video in plain language, not just English" },
      ],
    },
    {
      label: "I have also built",
      items: [
        { slug: "fieldatlas", line: "Evidence management for research and field teams" },
        { slug: "hellotag" },
        { slug: "langfree", line: "Browser meetings with live translation" },
        { slug: "rivayat-art", line: "An online store for handcrafted pieces from Rajasthan" },
      ],
    },
  ],
  /** The About section's opening line. */
  lede: `My interest in engineering began with electronics, dismantling household appliances with my father to see how they worked. I wrote my first program in ${profile.codingSince}, in 10th standard, and computers have come first for me ever since, with electronics a close second.`,
  story:
    "In 11th standard, my school was about to drop Informatics Practices because no student had chosen it. I brought together a few classmates, got them interested in programming and persuaded the principal to run the course officially. At the time, I was writing Java applications, including billing software for my family’s businesses, and I knew my career would be in software. After a degree in computer engineering in Pune, I worked on product teams at Deqode and Blueshift, and in 2025 I joined ngram in Bangalore as a founding engineer. I still enjoy the whole arc of the work, from an empty repository to a product people rely on, and today I build alongside AI agents running in parallel.",
  agents: "I run one agent per task, all in parallel, and spend my time reviewing and steering their work. Threadboard, a Mac app I built, keeps track of their sessions.",
  offTheClock: "Skydiving over Las Vegas, trips to the Grand Canyon, Yosemite and Sikkim, and drifting on dirt tracks in Rajasthan.",
};
