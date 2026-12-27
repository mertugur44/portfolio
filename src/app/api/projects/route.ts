import { getProjectsPayload } from "@/lib/github";

export async function GET(): Promise<Response> {
  const payload = await getProjectsPayload();
  return Response.json(payload);
}
