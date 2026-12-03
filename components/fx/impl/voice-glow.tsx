"use client";

import { VoiceBeam } from "voice-glow";

export default function GlowImpl({ level, theme }: { level: () => number; theme: "light" | "dark" }) {
  return (
    <VoiceBeam level={level} theme={theme} colorVariant="colorful" type="default" idle={0.06} strength={0.9}>
      <div className="h-14 w-full rounded-2xl" />
    </VoiceBeam>
  );
}
