
import { GoogleGenAI } from "@google/genai";

// IMPORTANT: This key is read from environment variables.
// It is assumed to be set in the deployment environment.
// Do not hardcode API keys in the code.
const apiKey = process.env.API_KEY;

/**
 * Fetches a professional cooking tip for a given recipe title using the Gemini API.
 * 
 * @param recipeTitle The title of the recipe to get a tip for.
 * @returns A promise that resolves to a string containing the cooking tip.
 */
export const getGeminiProTip = async (recipeTitle: string): Promise<string> => {
  if (!apiKey) {
    console.warn("API_KEY is not set. Returning a mock response.");
    // Return a mock response for development without an API key.
    return new Promise(resolve => setTimeout(() => {
        resolve(`Here's a great tip for making ${recipeTitle}:\n\nTo enhance the flavor, try toasting your spices in a dry pan for 30 seconds before using them. This awakens their aromatic oils and adds a wonderful depth to the dish! Also, always taste and adjust seasoning at the very end.`);
    }, 1000));
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const prompt = `You are a world-class chef. Give me one professional, concise, and actionable cooking tip for making "${recipeTitle}". Focus on a specific technique or ingredient pairing that elevates the dish.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    // Using response.text is the correct way to get the text output.
    const tip = response.text;
    
    if (!tip) {
        throw new Error("Received an empty response from the API.");
    }
    
    return tip.trim();

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // Provide a user-friendly error message.
    throw new Error("Failed to get a cooking tip. The culinary AI might be busy. Please try again later.");
  }
};
