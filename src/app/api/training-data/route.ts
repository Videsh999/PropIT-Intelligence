import type { NextRequest } from "next/server";
import {
  buildTrainingDataPayload,
  buildTrainingJsonl,
} from "@/lib/training-data";

export async function GET(request: NextRequest) {
  const format = request.nextUrl.searchParams.get("format")?.toLowerCase() ?? "json";
  const generatedAt = new Date().toISOString();

  if (format === "jsonl" || format === "ndjson") {
    return new Response(buildTrainingJsonl(generatedAt), {
      status: 200,
      headers: {
        "Content-Type": "application/x-ndjson; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="propit-hyderabad-intelligence.jsonl"',
        "Cache-Control": "no-store",
      },
    });
  }

  if (format !== "json") {
    return Response.json(
      {
        error: "Unsupported format. Use format=json or format=jsonl.",
      },
      { status: 400 },
    );
  }

  return Response.json(buildTrainingDataPayload(generatedAt), {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
