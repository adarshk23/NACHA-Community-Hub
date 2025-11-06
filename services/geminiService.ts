import { GoogleGenAI } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

// Fix: Use process.env.API_KEY to get the API key as per the guidelines, which resolves the 'ImportMeta' error.
const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | undefined;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
} else {
  console.warn("Gemini API key not found. Using mock response. Please set the API_KEY environment variable.");
}

export const generateCaptionForImage = async (base64ImageData: string, mimeType: string): Promise<string> => {
  if (!API_KEY || !ai) {
    // Mock response for development if API key is not available
    return new Promise(resolve => setTimeout(() => resolve("A beautiful photo from a NACHA community event! #NACHA #Community"), 1000));
  }
  
  try {
    const imagePart = {
      inlineData: {
        data: base64ImageData,
        mimeType: mimeType,
      },
    };

    const textPart = {
      text: "Generate a short, friendly, and engaging caption for this image from a community event. Include a relevant hashtag like #NACHA or #Chhattisgarh. The caption should be suitable for a community app.",
    };

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
    });
    
    const text = response.text;
    if (!text) {
      throw new Error("No text returned from Gemini API.");
    }
    
    // Clean up the response, removing potential markdown or extra quotes
    return text.replace(/["*]/g, "").trim();

  } catch (error) {
    console.error("Error generating caption with Gemini:", error);
    throw new Error("Failed to generate caption. Please check your API key and network connection.");
  }
};
