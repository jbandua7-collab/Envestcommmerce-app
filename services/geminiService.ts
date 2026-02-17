
import { GoogleGenAI } from "@google/genai";

// Always initialize with the named parameter and process.env.API_KEY directly.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Humanizes a message based on the business context and user input.
 */
export async function humanizeMessage(originalText: string, context: string): Promise<string> {
  try {
    // Correct usage of generateContent with model name and prompt/contents.
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Transforme esta mensagem em algo extremamente natural e humanizado para WhatsApp, como se fosse um atendente real da Angola (use gírias leves se apropriado como "estamos juntos", "fixe").
      
      Mensagem original: "${originalText}"
      Contexto do Negócio: "${context}"
      
      Regras:
      1. Seja amigável e profissional.
      2. Não pareça um robô.
      3. Use emojis de forma moderada.
      4. Retorne apenas a mensagem final.`,
    });

    // Access the text property directly (not as a method).
    return response.text || originalText;
  } catch (error) {
    console.error("Error humanizing message:", error);
    return originalText;
  }
}
