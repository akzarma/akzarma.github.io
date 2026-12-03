import { About } from "@/components/home/about";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { FieldAtlasFeature } from "@/components/home/fieldatlas-feature";
import { Hero } from "@/components/home/hero";
import { Recognition } from "@/components/home/recognition";
import { Stack } from "@/components/home/stack";
import { Work } from "@/components/home/work";
import { Writing } from "@/components/home/writing";
import { JsonLd, personJsonLd, websiteJsonLd } from "@/components/site/json-ld";

export default function Home() {
  return (
    <>
      <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
      <Hero />
      <FieldAtlasFeature />
      <Work />
      <Experience />
      <Stack />
      <Writing />
      <Recognition />
      <About />
      <Contact />
    </>
  );
}
