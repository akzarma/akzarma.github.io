import type { Metadata } from "next";

import { ArrowUpRight, GitHub } from "@/components/site/icons";
import { PostLayout } from "@/components/site/post-layout";
import { profile } from "@/content/profile";
import { siteOgImage } from "@/lib/seo";
import { writing } from "@/content/writing";

const post = writing.find((p) => p.slug === "claude-find-conversation")!;

export const metadata: Metadata = {
  title: post.title,
  description: post.summary,
  alternates: { canonical: post.href },
  openGraph: { type: "article", url: post.href, title: `${post.title} · ${profile.name}`, description: post.summary, publishedTime: post.iso, images: [siteOgImage] },
  twitter: { title: `${post.title} · ${profile.name}`, description: post.summary, images: [siteOgImage.url] },
};

const steps = [
  ["Scan for conversation files", "Walks ~/.claude/projects/ for every JSONL conversation and decodes the URL-encoded folder names back into real project paths, so results are readable."],
  ["Binary pre-filtering", "Before parsing any JSON it scans files in 1 MB binary chunks for the search terms as raw bytes. Files without them are skipped entirely, which saves most of the time."],
  ["Single-pass parsing", "Files that pass are read line by line in one pass. Nothing is loaded whole; the text is extracted and matches are counted as it streams."],
  ["Noise filtering", "System reminders, notifications and other noise are dropped, so only real user and assistant messages are searched."],
  ["Ranked results", "The top ten sessions by match count, each with its slug, project path, timestamps and a claude --resume command to copy."],
];

export default function Page() {
  return (
    <PostLayout post={post} kicker="Open source">
      <h2>Why I built this</h2>
      <p>
        I use Claude Code a lot: many projects, many repositories, hundreds of conversations. Every so often I need the one session
        where I debugged a deployment, discussed a design decision or wrote a tricky migration script.
      </p>
      <p>
        Claude Code stores every conversation as a JSONL file under <code>~/.claude/projects/</code>, but there is no built-in way to
        search them. So I built one: type <code>/find-conversation deployment vercel</code> and it searches every conversation you
        have had, ranks the results and gives you the command to jump straight back in.
      </p>

      <h2>The problem</h2>
      <p>
        Conversations are saved in folders named after URL-encoded filesystem paths. After a few hundred sessions across a dozen
        projects, finding anything specific means grepping encoded directory names and raw JSON. You know the conversation exists
        and roughly what was said, and that does not help.
      </p>

      <h2>How it works</h2>
      <p>The plugin is pure Python (3.8 or newer, no dependencies) and stays fast on large histories.</p>
      <ol className="!mt-8 space-y-4">
        {steps.map(([title, body], i) => (
          <li key={title} className="card flex gap-5 p-5">
            <span className="mono pt-0.5 text-[13px] text-ink-3">0{i + 1}</span>
            <span>
              <strong className="block font-medium text-ink">{title}</strong>
              <span className="mt-1 block text-[15.5px]">{body}</span>
            </span>
          </li>
        ))}
      </ol>

      <h2>Install</h2>
      <p>From the Claude Code plugin marketplace:</p>
      <pre>
        <code>{`/plugin marketplace add akzarma/claude-find-conversation
/plugin install find-conversation@akzarma-tools`}</code>
      </pre>

      <h2>Use</h2>
      <p>Type the command followed by what you remember:</p>
      <pre>
        <code>{`/find-conversation deployment vercel
/find-conversation database migration
/find-conversation React optimization`}</code>
      </pre>
      <p>Each result comes with its resume command, ready to copy and paste.</p>

      <h2>In short</h2>
      <ul>
        <li>Binary pre-filtering before any JSON parsing</li>
        <li>Path decoding that rebuilds real project paths from encoded folder names</li>
        <li>Noise filtering, so only real conversations are searched</li>
        <li>Ranked results with match counts and resume commands</li>
        <li>Pure Python 3.8+, no dependencies, macOS and Linux, MIT licensed</li>
      </ul>

      <p className="!mt-10">
        <a href="https://github.com/akzarma/claude-find-conversation" className="btn btn-primary !no-underline" target="_blank" rel="noopener">
          <GitHub size={16} />
          View on GitHub
          <ArrowUpRight size={15} />
        </a>
      </p>
    </PostLayout>
  );
}
