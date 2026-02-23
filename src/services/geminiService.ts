import { GoogleGenAI, Type } from "@google/genai";
import { Recommendation } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getFashionRecommendation(occasion: string, gender: string = "unisex"): Promise<Recommendation> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `As a high-end fashion stylist, provide a comprehensive clothing recommendation for a ${gender} attending a ${occasion}. 
    Provide at least 5-7 specific clothing items/accessories and at least 5-7 professional style tips. 
    Include a recommended color palette. Focus on current trends and high-fashion aesthetics.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING, description: "e.g., Outerwear, Top, Bottom, Shoes, Watch, Bag, Jewelry" },
                suggestion: { type: Type.STRING },
                reasoning: { type: Type.STRING }
              },
              required: ["category", "suggestion", "reasoning"]
            }
          },
          styleTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          colorPalette: {
            type: Type.ARRAY,
            items: { type: Type.STRING, description: "Color names or hex codes" }
          }
        },
        required: ["title", "description", "items", "styleTips", "colorPalette"]
      }
    }
  });

  const recommendation = JSON.parse(response.text || "{}") as Recommendation;
  
  // Generate an image for the recommendation
  try {
    const imageResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: {
        parts: [
          {
            text: `A professional fashion photography shot of a ${gender} outfit for a ${occasion}. 
            The outfit consists of: ${recommendation.items.map(i => i.suggestion).join(", ")}. 
            High-end editorial style, clean background, soft lighting.`
          }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of imageResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        recommendation.imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        break;
      }
    }
  } catch (error) {
    console.error("Failed to generate image:", error);
  }

  return recommendation;
}
