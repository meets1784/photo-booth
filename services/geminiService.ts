
import { GoogleGenAI, Modality } from "@google/genai";
import { ImageData } from '../types';

export async function generateImage(prompt: string, image: ImageData): Promise<string> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

  const imagePart = {
    inlineData: {
      data: image.base64,
      mimeType: image.mimeType,
    },
  };

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return part.inlineData.data;
      }
    }
    throw new Error('No image data found in the response.');

  } catch (error) {
    console.error('Error generating image:', error);
    if (error instanceof Error) {
        return Promise.reject(error.message);
    }
    return Promise.reject('An unknown error occurred during image generation.');
  }
}
