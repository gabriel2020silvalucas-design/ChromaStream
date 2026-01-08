
import { GoogleGenAI } from "@google/genai";

// Extension for window object to support AI Studio methods
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // Removed readonly to fix: All declarations of 'aistudio' must have identical modifiers.
    aistudio: AIStudio;
  }
}

/**
 * Expands a simple user prompt into a rich, descriptive one for better video results.
 */
export const enhancePrompt = async (simplePrompt: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Expand this short video prompt into a rich, detailed, and highly visual description (about 40 words) optimized for a high-end video AI. Focus on lighting, textures, camera movement, and atmosphere. Return ONLY the expanded description text. Original prompt: "${simplePrompt}"`,
    });
    return response.text || simplePrompt;
  } catch (error) {
    console.error("Prompt enhancement failed:", error);
    return simplePrompt;
  }
};

export const generateVideoWithVeo = async (prompt: string): Promise<string> => {
  // Check if key is selected
  const hasKey = await window.aistudio.hasSelectedApiKey();
  if (!hasKey) {
    await window.aistudio.openSelectKey();
    // Proceeding assuming success as per guidelines to handle the race condition
  }

  // Create a new GoogleGenAI instance right before making an API call to ensure it always uses the most up-to-date API key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });

    while (!operation.done) {
      // Poll every 10 seconds as suggested for video generation
      await new Promise(resolve => setTimeout(resolve, 10000));
      operation = await ai.operations.getVideosOperation({operation: operation});
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) throw new Error("Failed to get video URI");
    
    // The response.body contains the MP4 bytes. You must append an API key when fetching from the download link.
    return `${downloadLink}&key=${process.env.API_KEY}`;
  } catch (error: any) {
    // If the request fails with "Requested entity was not found.", reset the key selection state and prompt the user to select a key again via openSelectKey()
    if (error?.message?.includes("Requested entity was not found")) {
      await window.aistudio.openSelectKey();
    }
    throw error;
  }
};
