import { profile } from "./profile";

/**
 * Akshay's own story, in his words (shared in December 2026). The home page,
 * llms-full.txt and the "Ask me anything" assistant all read it from here.
 */
export type IntroPart = string | { slug: string; text: string };

/** The introduction as plain text. */
export const introText = () => about.intro.map((part) => (typeof part === "string" ? part : part.text)).join("");

export const about = {
  /** The hero introduction. Named projects link to their cards in Work. */
  intro: [
    `I’m ${profile.shortName}, a founding engineer at ngram, where we built an `,
    { slug: "ngram-ai-studio", text: "AI studio" },
    " that produces product demos, launch videos and teasers in minutes instead of weeks, and a ",
    { slug: "ai-video-editor", text: "video editor" },
    " you direct in plain language. I have also built ",
    { slug: "fieldatlas", text: "FieldAtlas" },
    ", ",
    { slug: "hellotag", text: "Hello Tag" },
    ", ",
    { slug: "langfree", text: "LangFree" },
    ", ",
    { slug: "rivayat-art", text: "Rivayat.art" },
    " and more.",
  ] as IntroPart[],
  /** Under the hero's phone, which opens up to show its insides. */
  lookInside: `I was taking electronics apart long before I wrote my first program, in ${profile.codingSince}.`,
  /** The About section's opening line. */
  lede: `My interest in engineering began with electronics, dismantling household appliances with my father to see how they worked. I wrote my first program in ${profile.codingSince}, in 10th standard, and computers have come first for me ever since, with electronics a close second.`,
  story:
    "In 11th standard, my school was about to drop Informatics Practices because no student had chosen it. I brought together a few classmates, got them interested in programming and persuaded the principal to run the course officially. At the time, I was writing Java applications, including billing software for my family’s businesses, and I knew my career would be in software. After a degree in computer engineering in Pune, I worked on product teams at Deqode and Blueshift, and in 2025 I joined ngram in Bangalore as a founding engineer. I still enjoy the whole arc of the work, from an empty repository to a product people rely on, and today I build alongside AI agents running in parallel.",
  agents: "I run one agent per task, all in parallel, and spend my time reviewing and steering their work. Threadboard, a Mac app I built, keeps track of their sessions.",
  offTheClock: "Skydiving over Las Vegas, trips to the Grand Canyon, Yosemite and Sikkim, and drifting on dirt tracks in Rajasthan.",
};
