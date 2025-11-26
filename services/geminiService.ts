import { GoogleGenAI } from "@google/genai";
import { NewsItem } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Using a separator to easily parse the text output since we can't use responseSchema with googleSearch easily
// while ensuring we get grounding metadata.
const ITEM_SEPARATOR = "|||ITEM|||";

export const fetchLatestAiNews = async (): Promise<{ news: NewsItem[], rawGrounding: any }> => {
  const model = "gemini-2.5-flash";
  const prompt = `
    Find the top 5 most important and trending Artificial Intelligence news stories from the last 24 hours.
    
    Format the output exactly as follows for each news item, separated by "${ITEM_SEPARATOR}":
    
    TITLE: [The Title of the News]
    DATE: [Today's Date or Date of Event]
    SUMMARY: [A concise, engaging summary of the news in about 30-50 words]
    
    Ensure the news is real and grounded.
    Do not add any introductory or concluding text. Just the items.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType: "application/json" // CANNOT use this with googleSearch
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Parse the text
    const itemsRaw = text.split(ITEM_SEPARATOR).filter(i => i.trim().length > 0);
    
    const news: NewsItem[] = itemsRaw.map((rawItem, index) => {
      const titleMatch = rawItem.match(/TITLE:\s*(.*)/);
      const dateMatch = rawItem.match(/DATE:\s*(.*)/);
      const summaryMatch = rawItem.match(/SUMMARY:\s*(.*)/s); // dot matches newline

      // Attempt to link specific grounding chunks to items if possible, 
      // but usually grounding chunks are global for the request. 
      // We will simply attach the first relevant web source we find to the first items, or just return them globally.
      // For simplicity in this demo, we'll try to find a sourceUrl from groundingChunks corresponding to this item if possible,
      // or just pick one.
      
      let sourceUrl = undefined;
      let sourceTitle = undefined;
      
      // Simple heuristic: distibute chunks if available
      if (groundingChunks.length > index) {
          const chunk = groundingChunks[index];
          if (chunk.web) {
              sourceUrl = chunk.web.uri;
              sourceTitle = chunk.web.title;
          }
      }

      return {
        title: titleMatch ? titleMatch[1].trim() : "AI News Update",
        date: dateMatch ? dateMatch[1].trim() : new Date().toLocaleDateString(),
        summary: summaryMatch ? summaryMatch[1].trim() : rawItem.trim(),
        sourceUrl,
        sourceTitle
      };
    });

    return { news, rawGrounding: groundingChunks };

  } catch (error) {
    console.error("Gemini News Error:", error);
    return { news: [], rawGrounding: [] };
  }
};

export const recommendTool = async (query: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `User needs an AI tool for: "${query}". 
      Recommend ONE specific real-world AI tool that is best for this task. 
      Return ONLY the name of the tool. If you don't know, return "Unknown".`,
    });
    return response.text.trim();
  } catch (e) {
    return "Unknown";
  }
};
