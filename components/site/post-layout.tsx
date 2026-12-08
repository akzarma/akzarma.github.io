import Link from "next/link";
import type { ReactNode } from "react";

import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ArrowLeft, ArrowUpRight, Mail } from "@/components/site/icons";
import { JsonLd } from "@/components/site/json-ld";
import { ScrollProgress } from "@/components/ui/scroll-progress";
import { absoluteUrl, profile } from "@/content/profile";
import type { Post } from "@/content/writing";

export function PostLayout({ post, kicker, children, aside }: { post: Post; kicker: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <article>
      <ScrollProgress />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          datePublished: post.iso,
          author: { "@id": absoluteUrl("/#person"), name: profile.name },
          mainEntityOfPage: absoluteUrl(post.href),
          ...(post.canonical ? { isBasedOn: post.canonical } : {}),
        }}
      />
      <header data-top-tint="orb-1" className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
        <div className="orbs" aria-hidden>
          <span className="orb" style={{ width: 460, height: 460, right: "-6%", top: "-26%", background: "var(--orb-1)" }} />
        </div>
        <div className="page pb-12 pt-10 md:pt-16">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Writing", path: "/#writing" },
              { name: post.title, path: post.href },
            ]}
          />
          <div className="mx-auto mt-12 max-w-[46rem]">
            <p className="mono hero-fade text-[13px] text-ink-3" style={{ ["--d" as string]: "0ms" }}>
              <time dateTime={post.iso}>{post.date}</time> <span aria-hidden>/</span> {kicker}
            </p>
            <h1 className="display-md mt-5">
              <span className="hero-line" style={{ ["--l" as string]: 0 }}>
                <span>{post.title}</span>
              </span>
            </h1>
            <p className="lede hero-fade mt-6" style={{ ["--d" as string]: "240ms" }}>
              {post.summary}
            </p>
            {post.canonical && (
              <p className="hero-fade mt-6 text-[14.5px] text-ink-3" style={{ ["--d" as string]: "320ms" }}>
                First published on the ngram blog.{" "}
                <a href={post.canonical} className="underline-link text-ink-2 hover:text-ink" target="_blank" rel="noopener">
                  Read the original
                  <ArrowUpRight size={13} className="ml-0.5 inline" />
                </a>
              </p>
            )}
          </div>
        </div>
      </header>

      {aside}

      <div className="page">
        <div className="prose-body mx-auto max-w-[46rem] pb-10 pt-6">{children}</div>
      </div>

      <footer className="page pb-24">
        <div className="mx-auto flex max-w-[46rem] flex-col justify-between gap-6 border-t border-line pt-10 sm:flex-row sm:items-center">
          <Link href="/#writing" className="link-arrow">
            <ArrowLeft size={15} />
            All writing
          </Link>
          <a href={`mailto:${profile.email}`} className="link-arrow">
            <Mail size={15} />
            Questions or feedback? {profile.email}
          </a>
        </div>
      </footer>
    </article>
  );
}
