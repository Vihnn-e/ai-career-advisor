import { NextResponse } from "next/server";
import { getAdvice } from "@/lib/gemini";
import type { Profile } from "@/types/advice";

function isStringList(value: unknown, maxItems: number, maxLen: number) {
  return (
    Array.isArray(value) &&
    value.length <= maxItems &&
    value.every((v) => typeof v === "string" && v.length <= maxLen)
  );
}

function toProfile(body: unknown): Profile | null {
  const b = body as Partial<Profile> | null;
  if (
    !b ||
    typeof b.education !== "string" ||
    b.education.length === 0 ||
    b.education.length > 80 ||
    typeof b.goals !== "string" ||
    b.goals.length > 300 ||
    !isStringList(b.interests, 12, 60) ||
    !isStringList(b.skills, 40, 60) ||
    (b.interests as string[]).length === 0
  ) {
    return null;
  }
  return b as Profile;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const profile = toProfile(body);
  if (!profile) {
    return NextResponse.json({ error: "Invalid profile." }, { status: 400 });
  }

  try {
    const advice = await getAdvice(profile);
    return NextResponse.json(advice);
  } catch (error) {
    console.error("Advisor error:", error);
    return NextResponse.json(
      { error: "Could not generate advice. Please try again." },
      { status: 502 }
    );
  }
}