
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // A simple check, though the guidance assumes it's always available.
  console.warn("Gemini API key is not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const suggestCategory = async (description: string, categories: string[]): Promise<string> => {
  if (!API_KEY) {
    // Return a default or random category if API key is not available
    return categories[0];
  }
  
  try {
    const prompt = `Given the following transaction categories: ${categories.join(', ')}.
    Classify this transaction description: "${description}".
    Return only the single most appropriate category name from the list provided. Do not add any other text or explanation.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    const text = response.text.trim();
    
    // Simple validation to ensure the model returns a valid category
    const foundCategory = categories.find(cat => text.toLowerCase().includes(cat.toLowerCase()));
    
    return foundCategory || text; // Return the model's text if an exact match isn't found, or the matched one.

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    // In case of an API error, we can fall back to a default or handle it gracefully.
    throw new Error('Failed to get suggestion from AI.');
  }
};
