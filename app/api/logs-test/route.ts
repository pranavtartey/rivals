import { missingThing } from "@/lib/this-file-does-not-exist";

export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ok: true, value: missingThing() });
}
