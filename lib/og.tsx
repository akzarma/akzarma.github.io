import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

export const ogSize = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), "assets", "og-fonts");

async function fonts() {
  const [light, regular, mono] = await Promise.all([
    readFile(join(fontDir, "Geist-Light.ttf")),
    readFile(join(fontDir, "Geist-Regular.ttf")),
    readFile(join(fontDir, "GeistMono-Medium.ttf")),
  ]);
  return [
    { name: "Geist", data: light, weight: 300 as const, style: "normal" as const },
    { name: "Geist", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Geist Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ];
}

const PAPER = "#fbfaf8";
const INK = "#0a0a0a";
const INK3 = "#6a655e";

// Satori draws one gradient per element, so each orb is its own layer.
function Orb({ x, y, size, rgb, alpha }: { x: number; y: number; size: number; rgb: string; alpha: number }) {
  return (
    <div
      style={{
        position: "absolute",
        left: x - size / 2,
        top: y - size / 2,
        width: size,
        height: size,
        display: "flex",
        backgroundImage: `radial-gradient(closest-side, rgba(${rgb},${alpha}), rgba(${rgb},0))`,
      }}
    />
  );
}

function Orbs() {
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex" }}>
      <Orb x={1120} y={40} size={760} rgb="201,184,255" alpha={0.9} />
      <Orb x={820} y={470} size={560} rgb="163,210,255" alpha={0.55} />
      <Orb x={40} y={700} size={620} rgb="255,198,165" alpha={0.7} />
    </div>
  );
}

function Mark() {
  return (
    <div
      style={{
        width: 34,
        height: 34,
        borderRadius: 34,
        display: "flex",
        backgroundImage: "linear-gradient(135deg, #c9b8ff 0%, #a3d2ff 40%, #ade9d0 72%, #ffc6a5 100%)",
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.08)",
      }}
    />
  );
}

export async function homeOgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: PAPER, position: "relative", padding: "64px 72px", fontFamily: "Geist" }}>
        <Orbs />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Mark />
          <div style={{ fontSize: 26, fontWeight: 400, color: INK, letterSpacing: "-0.01em" }}>Akshay Kumar Sharma</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto" }}>
          <div style={{ fontFamily: "Geist Mono", fontSize: 18, letterSpacing: "0.14em", color: INK3 }}>FULL-STACK AND AI ENGINEER</div>
          <div style={{ fontSize: 112, fontWeight: 300, lineHeight: 0.95, letterSpacing: "-0.05em", color: INK, marginTop: 22, display: "flex", flexDirection: "column" }}>
            <span>I build products</span>
            <span>end to end.</span>
          </div>
          <div style={{ fontSize: 26, color: "#3a3732", marginTop: 30, display: "flex" }}>
            {`Founding engineer at ngram. Writing code since ${profile.codingSince}.`}
          </div>
        </div>
      </div>
    ),
    { ...ogSize, fonts: await fonts() },
  );
}
