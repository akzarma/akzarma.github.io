import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArrowUpRight } from "@/components/site/icons";
import { fonts, libraries, librariesDev, notUsed, type Credit } from "@/content/credits";

export const metadata: Metadata = {
  title: "Colophon and licences",
  description: "How this site is built: the libraries.dev effects and other open-source libraries it uses, where each one appears, and their licences.",
  alternates: { canonical: "/colophon/" },
};

function Table({ caption, rows }: { caption: string; rows: Credit[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] border-collapse text-left text-[15px]">
        <caption className="title pb-5 text-left">{caption}</caption>
        <thead>
          <tr className="border-b border-line-strong">
            <th scope="col" className="w-[24%] py-3 pr-6 font-medium text-left"><span className="eyebrow">Library</span></th>
            <th scope="col" className="py-3 pr-6 font-medium text-left"><span className="eyebrow">Where it is used</span></th>
            <th scope="col" className="w-[22%] py-3 font-medium text-left"><span className="eyebrow">Licence</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} className="border-b border-line align-top">
              <th scope="row" className="py-4 pr-6 font-normal">
                <a href={r.href} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-ink underline-link">
                  {r.name}
                  <ArrowUpRight size={13} />
                </a>
              </th>
              <td className="py-4 pr-6 text-ink-2">{r.use}</td>
              <td className="py-4 text-ink-3">{r.licence}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Colophon() {
  return (
    <div className="page pb-24 pt-10 md:pt-16">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Colophon and licences", path: "/colophon/" },
        ]}
      />
      <h1 className="display-md mt-10 max-w-[18ch]">How this site is made.</h1>
      <div className="prose-body mt-8 max-w-[44rem]">
        <p>
          A Next.js static export on GitHub Pages, with a warm-paper light theme and a near-black dark theme that follow your
          system until you choose. Type is Geist at weight 300 for headlines and Inter for reading. Every effect below pauses
          off-screen and stays still if you ask your system for reduced motion.
        </p>
        <p>Every library was checked against its own licence file at the version installed.</p>
      </div>

      <div className="mt-16 space-y-16">
        <Table caption="Effects from libraries.dev" rows={librariesDev} />
        <Table caption="Other libraries" rows={libraries} />
        <Table caption="Fonts" rows={fonts} />
        <section aria-labelledby="not-used">
          <h2 id="not-used" className="title">
            Considered and left out
          </h2>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {notUsed.map((n) => (
              <li key={n.name} className="grid gap-2 py-4 text-[15px] md:grid-cols-[24%_1fr] md:gap-6">
                <span className="text-ink">{n.name}</span>
                <span className="text-ink-2">{n.why}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
