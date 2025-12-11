import { GoogleGenAI } from "@google/genai";
import { INITIAL_MENU_ITEMS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGeminiRecommendation = async (userQuery: string): Promise<string> => {
  try {
    const menuContext = JSON.stringify(INITIAL_MENU_ITEMS.map(item => ({
      name: item.name,
      description: item.description,
      category: item.category,
      price: item.price
    })));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `User Query: "${userQuery}"`,
      config: {
        systemInstruction: `You are a helpful AI assistant for a drive-thru food app called "PitStop Eats". 
        Your goal is to suggest 1-2 specific items from the provided menu based on the user's request (e.g., they are tired, hungry, driving, vegan, etc.).
        
        The menu is: ${menuContext}

        Rules:
        1. Only suggest items that exist in the menu.
        2. Keep the response very short and punchy (under 30 words).
        3. Explain briefly why it's good for them (e.g. "Easy to eat with one hand while driving").
        4. Do not use markdown formatting like bolding, just plain text.
        `,
        maxOutputTokens: 100,
      }
    });

    return response.text || "I couldn't find a specific recommendation, but our Speedster Burger is a favorite!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble checking the menu right now. Try the Driver Energy Combo!";
  }
};