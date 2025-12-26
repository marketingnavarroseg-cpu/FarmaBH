
import { GoogleGenAI } from "@google/genai";
import { SearchResult } from "../types";

export const searchMedicinePrices = async (medicineName: string): Promise<SearchResult> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key não configurada.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const prompt = `
    Você é um assistente de compras especializado em medicamentos em Belo Horizonte (MG).
    Pesquise os preços atuais do medicamento "${medicineName}" nas principais farmácias de Belo Horizonte (como Drogaria Araujo, Droga Raia, Drogasil, Pacheco, e Pague Menos).
    
    Por favor, retorne uma lista formatada do menor para o maior preço contendo:
    1. Nome da Farmácia
    2. Preço encontrado
    3. Condições (se houver, como desconto fidelidade)
    4. Link direto para o produto se disponível.
    
    Seja preciso e use informações em tempo real via Google Search.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text || "Não foi possível obter uma resposta detalhada.";
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return {
      text,
      sources,
    };
  } catch (error) {
    console.error("Erro na busca Gemini:", error);
    throw new Error("Ocorreu um erro ao buscar os preços. Tente novamente mais tarde.");
  }
};
