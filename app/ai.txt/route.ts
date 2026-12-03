import { llmsText } from "@/lib/llms";

export const dynamic = "force-static";

// Kept at the address the previous site used; same content as /llms.txt.
export function GET() {
  return new Response(llmsText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
