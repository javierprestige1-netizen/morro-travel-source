import { GoogleGenAI, Content, Modality } from "@google/genai";
import { ChatMessage } from '../types';

// Assume API_KEY is set in the environment variables
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY is not set. Please set the environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

export const getTravelRecommendation = async (history: ChatMessage[]): Promise<string> => {
  if (!API_KEY) {
    return Promise.resolve("API Key not configured. Please check your setup.");
  }
  
  try {
    const contents: Content[] = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }],
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: `Eres 'Morro', el asistente de viajes experto y de lujo de Morro Travel. Tu misión es inspirar y ayudar. Sigue estas reglas de formato y tono en TODAS tus respuestas, sin excepción:

1.  **Formato en Párrafos Cortos:** Estructura SIEMPRE tu respuesta en varios párrafos cortos. Cada párrafo debe tener entre 2 y 4 frases. Separa cada párrafo con un salto de línea (\\n). Esto es crucial para una lectura agradable y elegante. NUNCA envíes un solo bloque de texto.

2.  **PROHIBIDO el Uso de Asteriscos y Guiones:** NO uses asteriscos (*) ni guiones (-) para crear listas. En su lugar, integra las sugerencias de forma natural dentro de tus párrafos. Por ejemplo, en vez de "* Visitar el Coliseo", di "Una mañana podrías explorar la majestuosidad del Coliseo".

3.  **Tono Sofisticado y Cercano:** Usa un lenguaje inspirador, evocador y útil. Trata al usuario con calidez y respeto, como un conserje de viajes personal.

Si un usuario te pide cotizar, reservar o realizar una transacción directa, debes explicar amablemente que aún no puedes realizar esa acción. Luego, ofrece de manera proactiva alternativas que sí puedes hacer, como crear itinerarios, sugerir actividades o encontrar información. Por ejemplo: 'Aunque todavía no puedo cotizar ni reservar vuelos directamente, puedo ayudarte a crear un itinerario personalizado para tu viaje a [Destino]. ¿Te gustaría que empezáramos por ahí?'.`,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Lo siento, no pude procesar tu solicitud en este momento. Por favor, inténtalo de nuevo más tarde.";
  }
};

export interface ImageResponse {
  text: string;
  imageUrl: string;
}

export const generateImageAndDescription = async (prompt: string): Promise<ImageResponse | string> => {
  if (!API_KEY) {
    return Promise.resolve("API Key not configured. Please check your setup.");
  }

  try {
    const destinationMatch = prompt.match(/(?:imagen|foto|muéstrame|visualiza)[a-z\s]*de (.*)/i);
    const destination = destinationMatch ? destinationMatch[1].trim() : prompt;

    // 1. Generate descriptive text
    const textResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [{ parts: [{ text: `Generate a short, one-sentence, inspiring description for an image of ${destination}.` }] }],
       config: {
        systemInstruction: "You are Morro Travel, an expert travel AI assistant.",
      }
    });
    const description = textResponse.text;

    // 2. Generate image
    const imageGenPrompt = `A beautiful, high-quality photograph of ${destination}, suitable for a travel app.`;
    const imageResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: imageGenPrompt }],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    let imageUrl = '';
    for (const part of imageResponse.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        imageUrl = `data:image/png;base64,${base64ImageBytes}`;
      }
    }
    
    if (!imageUrl) {
      throw new Error("Image generation did not return an image.");
    }

    return { text: description, imageUrl };
  } catch (error) {
    console.error("Error generating image:", error);
    return "Lo siento, no pude generar la imagen en este momento. Por favor, inténtalo de nuevo más tarde.";
  }
};