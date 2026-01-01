
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getFootballCommentary(goals: number, lastUpgrade?: string): Promise<string> {
  try {
    const prompt = `Você é um narrador de futebol brasileiro muito engraçado e empolgado, estilo Galvão Bueno ou Milton Leite. 
    O jogador tem ${goals.toLocaleString()} gols acumulados no jogo idle clicker "FutClicker". 
    ${lastUpgrade ? `Ele acabou de comprar: ${lastUpgrade}.` : ''}
    Gere UMA frase curta de efeito (máximo 15 palavras) sobre o progresso dele. Use gírias de futebol.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        // Fix: Per coding guidelines, when maxOutputTokens is set, thinkingBudget should also be defined to ensure room for the response.
        maxOutputTokens: 100,
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.8,
      }
    });

    return response.text.trim() || "QUE BELEZA! SEGUE O JOGO!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "OLHA O GOL, OLHA O GOL, OLHA O GOL!";
  }
}
