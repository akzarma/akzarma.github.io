import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "@/components/site/icons";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="has-orbs page relative isolate grid min-h-[70vh] place-content-center py-24 text-center">
      <div className="orbs" aria-hidden>
        <span className="orb" style={{ width: 420, height: 420, left: "50%", top: "10%", marginLeft: -210, background: "var(--orb-1)" }} />
      </div>
      <p className="eyebrow mx-auto">404</p>
      <h1 className="display-md mx-auto mt-6 max-w-[16ch]">This page isn’t here.</h1>
      <p className="lede mx-auto mt-6 max-w-[30rem]">
        It may have moved when this site was rebuilt. The work, writing and case studies are all one click from the home page.
      </p>
      <div className="mt-10 flex justify-center">
        <Link href="/" className="btn btn-primary">
          Go to the home page
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
