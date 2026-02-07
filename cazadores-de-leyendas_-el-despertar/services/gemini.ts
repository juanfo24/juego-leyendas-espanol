
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function translateWord(word: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Translate the Spanish word "${word}" to English. Just provide the direct translation, nothing else.`,
    });
    return response.text || "No translation found.";
  } catch (error) {
    console.error("Translation error:", error);
    return "Error in translation.";
  }
}
