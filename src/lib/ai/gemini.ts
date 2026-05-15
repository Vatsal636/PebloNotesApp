import { GoogleGenerativeAI } from "@google/generative-ai";
import { AIMode } from "../validators/ai";

export const GEMINI_MODEL_NAME = "gemini-flash-latest";

const apiKey = process.env.GEMINI_API_KEY;

let genAI: GoogleGenerativeAI | null = null;
if (apiKey) {
  genAI = new GoogleGenerativeAI(apiKey);
}

export interface AIResponse {
  content?: string;
  structuredJson?: unknown;
  tokensUsed?: number;
  error?: string;
}

export async function generateNoteAI(noteContent: string, mode: AIMode): Promise<AIResponse> {
  if (!genAI) {
    return { error: "Gemini API key is not configured." };
  }

  const model = genAI.getGenerativeModel({ model: GEMINI_MODEL_NAME });

  let prompt = "";
  let isJson = false;

  switch (mode) {
    case "SUMMARY":
      prompt = `Generate a concise 3-5 sentence summary of the following note. Keep it clear and useful.\n\nNote:\n${noteContent}`;
      break;
    case "ACTION_ITEMS":
      prompt = `Extract practical action items from the following note. Return them strictly as a JSON array of strings. If no action items exist, return an empty array [].\n\nNote:\n${noteContent}`;
      isJson = true;
      break;
    case "TITLE_SUGGESTION":
      prompt = `Suggest one clean, professional title for the following note. Maximum 8 words. Do not include quotes or extra text.\n\nNote:\n${noteContent}`;
      break;
    case "ALL":
      prompt = `Analyze the following note and return a strictly formatted JSON object exactly matching this structure:
{
  "summary": "concise 3-5 sentence summary",
  "action_items": ["action item 1", "action item 2"],
  "suggested_title": "suggested clean professional title max 8 words"
}
If no action items exist, return an empty array. Do not include markdown formatting.\n\nNote:\n${noteContent}`;
      isJson = true;
      break;
  }

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: isJson ? { responseMimeType: "application/json" } : undefined,
    });
    
    const response = result.response;
    const text = response.text();
    const tokensUsed = response.usageMetadata?.totalTokenCount || 0;

    if (mode === "ALL") {
      try {
        const parsed = JSON.parse(text);
        return {
          content: parsed.summary, // store summary as main content
          structuredJson: parsed,
          tokensUsed
        };
      } catch {
        return { error: "Failed to parse AI JSON response." };
      }
    } else if (mode === "ACTION_ITEMS") {
      try {
        const parsed = JSON.parse(text);
        return {
          content: Array.isArray(parsed) ? parsed.map(i => `- ${i}`).join("\n") : text,
          structuredJson: parsed,
          tokensUsed
        };
      } catch {
        return { error: "Failed to parse AI Action Items response." };
      }
    }

    return { content: text.trim(), tokensUsed };

  } catch (error) {
    console.error("Gemini AI Error:", error);
    return { error: "Failed to generate AI response. Please try again." };
  }
}
