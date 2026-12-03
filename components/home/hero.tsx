"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Orb } from "@/components/fx/thinking-orb";
import { HeroVoiceRing } from "@/components/fx/voice-ring";
import { ArrowRight, Mail } from "@/components/site/icons";
import { Magnetic } from "@/components/site/magnetic";
import { profile } from "@/content/profile";

const facts = [
  { k: "Now", v: "Founding engineer at ngram" },
  { k: "Oct 2025", v: "Top 6 at GitHub HQ’s Edge AI hackathon" },
  { k: "Since 2014", v: "Over a million lines of code at work" },
];

export function Hero() {
  const [speaking, setSpeaking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Mouse: speak while hovering. Touch or click: speak for a few seconds.
  const speakFor = (ms: number) => {
    window.clearTimeout(timer.current);
    setSpeaking(true);
    timer.current = window.setTimeout(() => setSpeaking(false), ms);
  };

  return (
    <section aria-labelledby="hero-title" className="has-orbs relative isolate -mt-[var(--header-h)] overflow-hidden pt-[var(--header-h)]">
      <div className="orbs" aria-hidden>
        <span className="orb" style={{ width: 520, height: 520, right: "-8%", top: "-18%", background: "var(--orb-1)", ["--orb-dx" as string]: "-60px", ["--orb-dy" as string]: "40px" }} />
        <span className="orb" style={{ width: 420, height: 420, right: "22%", top: "38%", background: "var(--orb-2)", ["--orb-duration" as string]: "32s" }} />
        <span className="orb" style={{ width: 380, height: 380, left: "-10%", bottom: "-24%", background: "var(--orb-3)", ["--orb-dx" as string]: "70px", ["--orb-duration" as string]: "29s" }} />
      </div>

      <div className="page grid items-center gap-x-10 gap-y-14 pb-20 pt-14 md:pb-28 md:pt-20 lg:grid-cols-12 lg:pb-32 lg:pt-24">
        <div className="lg:col-span-7">
          <Link
            href="/projects/fieldatlas/"
            className="hero-fade group inline-flex items-center gap-2.5 rounded-full border border-line bg-[color-mix(in_oklab,var(--elevated)_70%,transparent)] py-1.5 pl-2 pr-3.5 text-[13.5px] text-ink-2 backdrop-blur transition-colors hover:border-line-strong hover:text-ink"
            style={{ ["--d" as string]: "0ms" }}
          >
            <Orb state="working" size={20} />
            <span>
              Latest work: <span className="text-ink">FieldAtlas 1.0</span>
            </span>
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>

          <h1 id="hero-title" className="display-xl mt-7">
            <span className="hero-line" style={{ ["--l" as string]: 0 }}>
              <span>I build</span>
            </span>
            <span className="hero-line" style={{ ["--l" as string]: 1 }}>
              <span>products</span>
            </span>
            <span className="hero-line" style={{ ["--l" as string]: 2 }}>
              <span>end to end.</span>
            </span>
          </h1>

          <p className="lede hero-fade mt-8 max-w-[36rem]" style={{ ["--d" as string]: "420ms" }}>
            I’m {profile.name}, a full-stack and AI engineer, writing code since {profile.codingSince}. At ngram I built a video
            editor you can direct in plain English. On my own I ship products like FieldAtlas, Threadboard and a live bus
            tracker for Jaipur.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: "560ms" }}>
            <Magnetic>
              <Link href="/projects/fieldatlas/" className="btn btn-primary">
                Read the FieldAtlas case study
                <ArrowRight size={16} />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                <Mail size={16} />
                Email me
              </a>
            </Magnetic>
          </div>

          <dl className="hero-fade mt-14 grid max-w-[40rem] gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-3" style={{ ["--d" as string]: "700ms" }}>
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="eyebrow">{f.k}</dt>
                <dd className="mt-2 text-[14.5px] leading-snug text-ink-2">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-fade lg:col-span-5" style={{ ["--d" as string]: "300ms" }}>
          <figure
            className="panel relative mx-auto max-w-[520px] overflow-hidden p-6 sm:p-8"
            onPointerEnter={(e) => e.pointerType === "mouse" && setSpeaking(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setSpeaking(false)}
            onClick={() => speakFor(3200)}
          >
            <HeroVoiceRing speaking={speaking} />
            <figcaption className="relative -mt-4 rounded-2xl border border-line bg-elevated/80 px-5 py-4 backdrop-blur-md sm:-mt-6">
              <p className="title">“{profile.quote}”</p>
              <p className="mt-1.5 text-[13.5px] text-ink-3">The line I build by. Point at the ring and it says it back.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
