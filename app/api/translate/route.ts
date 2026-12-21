import { NextResponse } from "next/server";

interface TranslateBody {
  text?: string;
  context?: string;
}

const SYSTEM_INSTRUCTION =
  "You are a bilingual editorial copywriter for a Vietnamese storytelling photography studio (limfphoto, @limf.photo, @cametory). " +
  "Translate the Vietnamese source text into natural, refined English. " +
  "Preserve brand names, handles, proper nouns, and exact numbers/prices unless naturally adapted. " +
  "Keep line breaks and formatting. Return ONLY the English translation without quotes or commentary.";

async function translateWithGemini(text: string, context: string, apiKey: string): Promise<string | null> {
  const model = process.env.GEMINI_TRANSLATE_MODEL || "gemini-2.5-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: [
        {
          role: "user",
          parts: [{ text: `Field context: ${context || "general"}\nVietnamese:\n${text}` }],
        },
      ],
      generationConfig: { temperature: 0.25 },
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const out = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
  return out || null;
}

async function translateWithFallback(text: string): Promise<string | null> {
  const chunks = text.split("\n");
  const translatedChunks: string[] = [];

  for (const chunk of chunks) {
    if (!chunk.trim()) {
      translatedChunks.push("");
      continue;
    }
    const q = encodeURIComponent(chunk.slice(0, 480));
    const res = await fetch(`https://api.mymemory.translated.net/get?q=${q}&langpair=vi|en`);
    if (!res.ok) return null;
    const data = (await res.json()) as { responseData?: { translatedText?: string } };
    const out = data.responseData?.translatedText?.trim();
    if (!out) return null;
    translatedChunks.push(out);
  }
  return translatedChunks.join("\n");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as TranslateBody;
    const text = body.text?.trim() || "";
    if (!text) {
      return NextResponse.json({ ok: false, error: "EMPTY_SOURCE" }, { status: 400 });
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    const translated =
      (geminiKey ? await translateWithGemini(text, body.context || "", geminiKey) : null) ||
      (await translateWithFallback(text));

    if (!translated) {
      return NextResponse.json({ ok: false, error: "TRANSLATE_FAILED" }, { status: 502 });
    }

    return NextResponse.json({ ok: true, translatedText: translated });
  } catch {
    return NextResponse.json({ ok: false, error: "SERVER_ERROR" }, { status: 500 });
  }
}