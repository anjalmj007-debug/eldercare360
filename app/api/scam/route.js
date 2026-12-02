import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { checkRules } from "@/lib/scamRules";

const FALLBACK_EN = {
  safe: "No warning signs found, but stay careful.",
  suspicious: "Be careful. Do not click links or share OTP or bank details. Ask a family member.",
  scam: "This looks like a scam. Do not click links or share OTP or bank details. Ask a family member.",
};
const FALLBACK_ML = {
  safe: "അപകടകരമായ സൂചനകൾ ഒന്നും കണ്ടില്ല, എങ്കിലും ശ്രദ്ധിക്കുക.",
  suspicious: "ശ്രദ്ധിക്കുക. ലിങ്കിൽ ക്ലിക്ക് ചെയ്യരുത്. OTP, ബാങ്ക് വിവരങ്ങൾ ആരോടും പറയരുത്. വീട്ടിലെ ആരോടെങ്കിലും ചോദിക്കുക.",
  scam: "ഇത് തട്ടിപ്പ് സന്ദേശമാണെന്ന് തോന്നുന്നു. ലിങ്കിൽ ക്ലിക്ക് ചെയ്യരുത്. OTP, ബാങ്ക് വിവരങ്ങൾ ആരോടും പറയരുത്. വീട്ടിലെ ആരോടെങ്കിലും ചോദിക്കുക.",
};

export async function POST(req) {
  const { text } = await req.json();
  if (!text || !text.trim()) {
    return NextResponse.json({ error: "No text" }, { status: 400 });
  }

  const { verdict, reasons } = checkRules(text);
  let advice_en = FALLBACK_EN[verdict];
  let advice_ml = FALLBACK_ML[verdict];

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const r = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Message: "${text}"
Rule-based verdict: ${verdict}. Reasons: ${reasons.join("; ") || "none"}.
Explain in 2 short, simple sentences for an elderly person what to do.
Return ONLY JSON: {"en":"...","ml":"..."} where "ml" is the same advice in simple Malayalam script.`,
      config: { responseMimeType: "application/json" },
    });
    const parsed = JSON.parse(r.text);
    if (parsed.en) advice_en = parsed.en;
    if (parsed.ml) advice_ml = parsed.ml;
  } catch (e) {
    console.error("GEMINI ERROR:", e.message);
  }

  return NextResponse.json({ verdict, reasons, advice_en, advice_ml });
}