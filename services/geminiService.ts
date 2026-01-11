import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from "../types";

// Using the NanoBanana model mapping: 'gemini-2.5-flash-image'
const MODEL_NAME = 'gemini-2.5-flash-image';

if (!process.env.API_KEY) {
  console.error("API_KEY is missing from environment variables");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateImage = async (
  prompt: string,
  style: string,
  aspectRatio: AspectRatio,
  referenceImages: string[] = [] // Changed to accept an array of strings
): Promise<string> => {
  try {
    const finalPrompt = style && style !== "No Style" 
      ? `${prompt}, in ${style} style, high quality, detailed`
      : prompt;

    // Construct parts: add all images first, then text
    const parts: any[] = [];

    // Process all provided reference images
    if (referenceImages && referenceImages.length > 0) {
      referenceImages.forEach((imgBase64) => {
        if (!imgBase64) return;
        
        // Extract base64 data and mime type
        const matches = imgBase64.match(/^data:(image\/[a-zA-Z]+);base64,(.+)$/);
        
        if (matches && matches.length === 3) {
          parts.push({
            inlineData: {
              mimeType: matches[1],
              data: matches[2],
            },
          });
        } else {
          // Fallback
          parts.push({
            inlineData: {
              mimeType: 'image/png',
              data: imgBase64.replace(/^data:image\/\w+;base64,/, ''),
            },
          });
        }
      });
    }

    parts.push({ text: finalPrompt });

    // Use generateContent for nano banana series models
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: { parts },
      config: {
        imageConfig: {
          aspectRatio: aspectRatio,
        },
      },
    });

    let imageUrl = '';
    
    // Iterate through parts to find the inline data
    if (response.candidates && response.candidates[0]?.content?.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          const base64EncodeString = part.inlineData.data;
          // The MIME type usually comes back as image/jpeg or image/png
          const mimeType = part.inlineData.mimeType || 'image/png';
          imageUrl = `data:${mimeType};base64,${base64EncodeString}`;
          break; // Found the image
        }
      }
    }

    if (!imageUrl) {
      throw new Error("No image data found in the response.");
    }

    return imageUrl;

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};