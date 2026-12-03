import type { Metadata } from "next";
import { Fragment } from "react";

import { LazyNightShift } from "@/components/fx/lazy-night-shift";
import { ArrowUpRight } from "@/components/site/icons";
import { PostLayout } from "@/components/site/post-layout";
import { overnightAgents } from "@/content/posts/overnight-agents";
import { profile } from "@/content/profile";
import { writing } from "@/content/writing";
import { siteOgImage } from "@/lib/seo";

const post = writing.find((p) => p.slug === "i-sleep-my-agents-keep-working")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.summary,
  alternates: { canonical: post.href },
  openGraph: { type: "article", url: post.href, title: `${post.title} · ${profile.name}`, description: post.summary, publishedTime: post.iso, images: [siteOgImage] },
  twitter: { title: `${post.title} · ${profile.name}`, description: post.summary, images: [siteOgImage.url] },
};

export default function Page() {
  const { workflow, sections, sources } = overnightAgents;
  return (
    <PostLayout
      post={post}
      kicker="Engineering notes, 7 min read"
      aside={
        <div className="page" data-reveal="fade">
          <div className="mx-auto max-w-[60rem]">
            <LazyNightShift steps={workflow.steps} caption={workflow.caption} />
          </div>
        </div>
      }
    >
      <ol className="!mt-2 grid gap-3 sm:grid-cols-2">
        {workflow.steps.map((step, i) => (
          <li key={step.title} className="card flex gap-4 p-5">
            <span className="mono pt-0.5 text-[13px] text-ink-3">0{i + 1}</span>
            <span>
              <strong className="block font-medium text-ink">{step.title}</strong>
              <span className="mt-1 block text-[15px] leading-relaxed">{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>

      {sections.map((section, i) => (
        <Fragment key={section.heading ?? i}>
          {section.heading && <h2>{section.heading}</h2>}
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </Fragment>
      ))}

      <h2>Sources</h2>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener">
              {s.title}
              <ArrowUpRight size={13} className="ml-1 inline align-[-1px]" />
            </a>
          </li>
        ))}
      </ul>
    </PostLayout>
  );
}
