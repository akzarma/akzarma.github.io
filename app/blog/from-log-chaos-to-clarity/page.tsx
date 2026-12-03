import type { Metadata } from "next";

import { Picture } from "@/components/site/picture";
import { PostLayout } from "@/components/site/post-layout";
import { profile } from "@/content/profile";
import { siteOgImage } from "@/lib/seo";
import { writing } from "@/content/writing";

const post = writing.find((p) => p.slug === "from-log-chaos-to-clarity")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.summary,
  // First published on ngram.com; search engines are pointed at the original.
  alternates: { canonical: post.canonical },
  openGraph: { type: "article", url: post.href, title: `${post.title} · ${profile.name}`, description: post.summary, publishedTime: post.iso, images: [siteOgImage] },
  twitter: { title: `${post.title} · ${profile.name}`, description: post.summary, images: [siteOgImage.url] },
};

export default function Page() {
  return (
    <PostLayout
      post={post}
      kicker="ngram blog"
      aside={
        <div className="page" data-reveal="fade">
          <figure className="mx-auto max-w-[60rem] overflow-hidden rounded-[22px] border border-line">
            <Picture
              src="/images/photos/log-chaos-banner"
              alt="Illustration: raw log lines on the left, an arrow, and on the right a structured summary with status, execution time and a checklist of which steps succeeded and which failed."
              sizes="(min-width: 1024px) 960px, 100vw"
              className="block h-auto w-full"
            />
          </figure>
        </div>
      }
    >
      <h2>The problem: logs are a haystack</h2>
      <p>
        One user request touches several services and leaves logs across all of them. When someone reports an issue, debugging
        means finding request IDs, opening logging dashboards, filtering hundreds of entries, piecing together what happened and
        spotting the error buried in the output. That takes 15 to 30 minutes per issue.
      </p>

      <h2>The solution: a slash command that does the work</h2>
      <p>ngram built a debugging skill for AI coding assistants that turns one command into structured insight in about 30 seconds:</p>
      <pre>
        <code>/debug-conversation 8b7d7d8d-81f0-43b2-8d19-358c298cbca4</code>
      </pre>
      <p>
        It returns the request parameters, an execution timeline with durations and status, a step-by-step breakdown by component,
        and what worked versus what failed, with no manual log hunting.
      </p>

      <h2>How it works</h2>
      <h3>1. Fetch logs from your log provider</h3>
      <p>
        The skill uses Vercel’s log API to pull entries that match the request identifiers over a configurable time range. The same
        approach works with any log provider that has an API, such as Datadog, CloudWatch or Papertrail.
      </p>
      <h3>2. Parse and extract structure</h3>
      <p>
        Raw logs carry JSON messages with timestamps, operation names, parameters and results. The skill extracts request metadata,
        builds a chronological timeline, calculates durations, flags errors and warnings, and parses structured output.
      </p>
      <h3>3. Write a summary that fits the logs</h3>
      <p>
        Instead of “processData: 75000ms” it gives context: “Data processing took 75 seconds and handled 3 input sources.”
      </p>

      <h2>The skill file</h2>
      <p>
        The whole capability is one markdown file, <code>.claude/commands/debug-conversation.md</code>, which defines the inputs,
        setup, step-by-step workflow, output format and error handling.
      </p>

      <h2>Why this pattern matters</h2>
      <p>
        Every team has workflows that combine context retrieval, domain knowledge and structured output, and they usually live in
        people’s heads. Written down as AI skills, they become consistent, fast, easy to onboard onto, and easy to improve.
      </p>

      <h2>Building your own</h2>
      <p>
        The ingredients are structured JSON logging, log storage you can query through an API, and a markdown skill that tells the
        assistant how to fetch, parse and present.
      </p>

      <h2>A real example: a broken chat session</h2>
      <p>
        ngram’s agentic chat orchestrates web research, storyboard generation, image creation and voice synthesis. Debugging a
        broken session used to mean searching logs by conversation ID and scrolling through hundreds of entries. Now the skill
        fetches the logs, works out the time range and parses the tool calls, and within seconds shows that image generation timed
        out after 45 seconds and blocked everything downstream.
      </p>
      <p>It also handles logs from other places:</p>
      <pre>
        <code>{`/debug-conversation <id> --since 7d
/debug-conversation --file logs/session-dump.json`}</code>
      </pre>

      <h2>What’s next</h2>
      <p>
        ngram keeps building skills that make engineering teams faster, turning expertise into shareable files that keep improving.
        For teams running complex production systems, it documents the workflow and speeds up debugging at the same time.
      </p>
    </PostLayout>
  );
}
