import { GoogleGenAI, Type, Modality } from "@google/genai";
import type { HairstyleSuggestion } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const textModel = 'gemini-2.5-flash';
const imageEditModel = 'gemini-2.5-flash-image-preview';

/**
 * Helper to convert a File object to a GoogleGenerativeAI.Part object.
 */
async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
}

// Defines the expected JSON structure from the text model for the concept
const conceptSchema = {
    type: Type.OBJECT,
    properties: {
        name: {
            type: Type.STRING,
            description: "A creative, catchy name for the hairstyle (e.g., 'The Innovator's Edge')."
        },
        reasoning: {
            type: Type.STRING,
            description: "A short paragraph explaining why this hairstyle suits the user's personality."
        },
        styleDescription: {
            type: Type.STRING,
            description: "A concise, descriptive instruction for a digital hairstylist AI on how to modify the hair (e.g., 'a textured bob with curtain bangs', 'long, fiery red waves')."
        }
    },
    required: ["name", "reasoning", "styleDescription"],
};


/**
 * Analyzes a user's personality to generate a hairstyle concept.
 * @param personality - The user's personality description.
 * @returns An object containing the name, reasoning, and style description.
 */
async function analyzePersonality(personality: string): Promise<{ name: string; reasoning: string; styleDescription: string; }> {
    const prompt = `You are an expert hairstylist and creative consultant. Analyze the user's personality and invent a suitable hairstyle.

    **User's Personality:** "${personality}"
    
    Based on this, generate a JSON object with three properties: "name", "reasoning", and "styleDescription".
    
    1.  **name:** A creative, catchy name for the hairstyle.
    2.  **reasoning:** A brief explanation of how this hairstyle reflects the user's personality.
    3.  **styleDescription:** A short, clear, and descriptive instruction for an AI to edit a photo. This should describe the hairstyle itself. For example: "A sleek, professional pixie cut", "long, flowing bohemian waves with subtle highlights", "an edgy, textured mohawk dyed electric blue".`;

    const response = await ai.models.generateContent({
        model: textModel,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: conceptSchema,
        },
    });

    const concept = JSON.parse(response.text);
    if (!concept.name || !concept.reasoning || !concept.styleDescription) {
        throw new Error("The AI failed to generate a complete hairstyle concept.");
    }
    return concept;
}


/**
 * Generates a hairstyle suggestion by editing the user's photo.
 * @param imageFile - The user's photo as a File object.
 * @param personality - The user's freeform text description.
 * @returns A promise that resolves to a HairstyleSuggestion object with the new look.
 */
export async function getHairstyleSuggestion(imageFile: File, personality: string): Promise<HairstyleSuggestion> {
  // Step 1: Generate the hairstyle concept from the personality description.
  const concept = await analyzePersonality(personality);

  // Step 2: Prepare the image and the editing prompt.
  const imagePart = await fileToGenerativePart(imageFile);
  const editPrompt = `You are an expert digital hairstylist. Your task is to realistically change the hairstyle of the person in the image to match the following description: "${concept.styleDescription}".

**Rules:**
*   **ONLY change the hair.** Do not alter the person's face, clothes, or the background.
*   The result must be photorealistic and blend seamlessly.
*   First, identify the gender of the person in the photo and adapt the hairstyle to be stylistically appropriate (e.g., a bob cut styled for a man vs. for a woman), unless the prompt explicitly asks for a gender-bending look.
*   The final output must be only the modified image.`;

  const textPart = { text: editPrompt };

  // Step 3: Call the image editing model.
  const response = await ai.models.generateContent({
    model: imageEditModel,
    contents: { parts: [imagePart, textPart] },
    config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });
  
  // Step 4: Extract the edited image from the response.
  const imageResponsePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

  if (!imageResponsePart || !imageResponsePart.inlineData) {
    throw new Error("The AI failed to edit the image. Please try a different photo or description.");
  }
  
  const base64ImageBytes: string = imageResponsePart.inlineData.data;
  const mimeType = imageResponsePart.inlineData.mimeType;
  const imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;

  // Step 5: Combine the results into the final suggestion object.
  return {
    name: concept.name,
    reasoning: concept.reasoning,
    imageUrl: imageUrl,
  };
}