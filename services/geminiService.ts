
import { GoogleGenAI, Type } from "@google/genai";
import { SIM } from "../types";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSIMDescription = async (sim: Partial<SIM>): Promise<string> => {
  const ai = getAI();
  const prompt = `Generate a compelling sales description for a ${sim.carrier} ${sim.type} SIM card with ${sim.dataLimitGB}GB of data. Mention the expiry date ${sim.expiryDate}. Keep it concise (max 3 sentences).`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "No description available.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error generating AI description.";
  }
};

export const getMarketInsights = async (inventory: SIM[]): Promise<string> => {
  const ai = getAI();
  const inventorySummary = inventory.map(s => `${s.carrier} (${s.dataLimitGB}GB) for $${s.price}`).join(', ');
  const prompt = `Act as a telecommunications market analyst. Based on this inventory of SIM cards: ${inventorySummary}, provide 3 brief strategic insights on how to sell these more effectively or what current trends suggest about their value.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Unable to retrieve insights.";
  } catch (error) {
    console.error("Gemini Insights Error:", error);
    return "Failed to analyze inventory.";
  }
};
