import { GoogleGenAI, Type } from "@google/genai";

// Define the structure we expect from Gemini
interface PinyinResponseItem {
  char: string;
  initial: string;
  final: string;
  tone: number;
}

export const fetchPinyinData = async (text: string): Promise<PinyinResponseItem[]> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Break down the following Chinese text into Pinyin components for Braille conversion.
    Text: "${text}"
    
    Rules:
    1. Treat each Chinese character separately.
    2. "initial": The standard Pinyin initial (e.g., 'b', 'zh', 'x'). If none (like in 'an'), use empty string "".
    3. "final": The standard Pinyin final (e.g., 'a', 'iang', 'ue'). Normalize 'v' to 'ü'.
    4. "tone": The tone number 1, 2, 3, 4, or 0 (neutral).
    5. Be accurate with polyphones if context allows.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              char: { type: Type.STRING },
              initial: { type: Type.STRING },
              final: { type: Type.STRING },
              tone: { type: Type.INTEGER },
            },
            required: ["char", "initial", "final", "tone"],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as PinyinResponseItem[];
    }
    return [];
  } catch (error) {
    console.error("Gemini Pinyin conversion failed:", error);
    throw error;
  }
};
