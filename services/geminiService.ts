
import { GoogleGenAI } from "@google/genai";
import type { SearchResult, GroundingChunk } from '../types';

export async function findBoardViewFile(query: string): Promise<SearchResult> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Search Google for board view files, specifically with a .brd extension, for the following circuit board: '${query}'. List any direct download links or websites where these files can be found.`,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks as GroundingChunk[] || [];
    
    // Filter out any potential non-web sources if any
    const webSources = sources.filter(source => source.web && source.web.uri);

    return { text, sources: webSources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return { text: `An error occurred: ${error.message}`, sources: [] };
    }
    return { text: "An unknown error occurred while searching.", sources: [] };
  }
}
