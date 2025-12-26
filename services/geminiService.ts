
import { GoogleGenAI, Type } from "@google/genai";
import { AuthenticityLevel, VerificationResult } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async analyzeContent(content: string, type: 'text' | 'image' | 'link'): Promise<VerificationResult> {
    const model = 'gemini-3-pro-preview'; // High-reasoning model for fact checking
    
    const prompt = `
      Act as a high-precision misinformation detection expert. 
      Analyze the following ${type}: "${content}"
      
      Your task:
      1. Check for factual accuracy using Google Search.
      2. Identify cognitive biases or manipulative language.
      3. Determine if the information is likely AI-generated or digitally manipulated.
      4. Provide a structured response with a confidence score and reasoning.
      
      Response must be in JSON format.
    `;

    try {
      const response = await this.ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              level: {
                type: Type.STRING,
                description: 'VERIFIED, SUSPICIOUS, MISLEADING, or UNVERIFIED',
              },
              confidence: {
                type: Type.NUMBER,
                description: 'Scale 0.0 to 1.0',
              },
              reasoning: {
                type: Type.STRING,
              },
              summary: {
                type: Type.STRING,
              },
              aiGeneratedProb: {
                type: Type.NUMBER,
                description: 'Probability 0.0 to 1.0',
              }
            },
            required: ['level', 'confidence', 'reasoning', 'summary', 'aiGeneratedProb']
          }
        }
      });

      const data = JSON.parse(response.text || '{}');
      
      // Extract grounding sources if available
      const sourceUrls: string[] = [];
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (chunks) {
        chunks.forEach((chunk: any) => {
          if (chunk.web?.uri) sourceUrls.push(chunk.web.uri);
        });
      }

      return {
        level: data.level as AuthenticityLevel,
        confidence: data.confidence,
        reasoning: data.reasoning,
        summary: data.summary,
        aiGeneratedProb: data.aiGeneratedProb,
        sourceUrls: Array.from(new Set(sourceUrls)).slice(0, 3)
      };
    } catch (error) {
      console.error("Gemini Analysis Error:", error);
      return {
        level: AuthenticityLevel.UNVERIFIED,
        confidence: 0,
        reasoning: "Analysis failed due to a technical error.",
        summary: "Unable to verify content at this time.",
        aiGeneratedProb: 0,
        sourceUrls: []
      };
    }
  }
}

export const geminiService = new GeminiService();
