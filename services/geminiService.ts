
import { GoogleGenAI } from "@google/genai";

export const editWeddingImage = async (base64Image: string, prompt: string, mimeType: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType,
            },
          },
          {
            text: `Actúa como un colorista senior de cine de bodas. Aplica el siguiente cambio estético a esta imagen manteniendo el realismo y la elegancia: ${prompt}. Asegúrate de que el resultado parezca un fotograma de una película de bodas profesional.`,
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No se pudo generar la imagen.");
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
};
