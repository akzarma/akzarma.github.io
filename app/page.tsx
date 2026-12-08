import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Recognition } from "@/components/home/recognition";
import { Stack } from "@/components/home/stack";
import { Work } from "@/components/home/work";
import { Writing } from "@/components/home/writing";
import { JsonLd, personJsonLd, websiteJsonLd } from "@/components/site/json-ld";
import { profile } from "@/content/profile";
import { githubData, openSourceMilestone } from "@/lib/github";

export default function Home() {
  // Fetched from GitHub just before the build; anything missing is left out.
  const github = githubData();
  return (
    <>
      <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
      <Hero />
      <Work />
      <Stack />
      <Writing />
      <Recognition />
      <About calendar={github.calendar} fetchedAt={github.fetchedAt} />
      {/* Right after About, so "About me" leads on to the work history. */}
      <Experience lead={github.openSource && openSourceMilestone(github.openSource)} years={new Date().getFullYear() - profile.codingSince} />
      <Contact />
    </>
  );
}
