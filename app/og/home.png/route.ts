import { homeOgImage } from "@/lib/og";

export const dynamic = "force-static";

// Written to out/og/home.png, so GitHub Pages serves it as image/png.
export function GET() {
  return homeOgImage();
}
