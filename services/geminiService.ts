import { GoogleGenAI } from "@google/genai";
import { HttpMethod } from "../types";

const apiKey = process.env.API_KEY || '';

// Mock fallback if no API key is present (for development safety)
const mockResponse = (endpoint: string) => ({
  message: `Simulated response from ${endpoint}`,
  note: "Add API_KEY to env for dynamic AI responses"
});

export const simulateApiCall = async (
  method: HttpMethod,
  endpoint: string,
  body: string
): Promise<{ status: number; data: any }> => {
  if (!apiKey) {
    // Basic mock logic if no key
    await new Promise(r => setTimeout(r, 800)); // Fake latency
    return {
      status: 200,
      data: mockResponse(endpoint)
    };
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are a realistic REST API simulator.
    The user sent a ${method} request to the endpoint: "${endpoint}".
    The request body was: ${body || "{}"}.
    
    Rules:
    1. Return ONLY valid JSON.
    2. If the endpoint implies a list (e.g. /users, /products), return an array of realistic mock objects (3-5 items).
    3. If the endpoint implies a single item (e.g. /users/1), return a single object.
    4. If the method is POST/PUT/PATCH, reflect the created/updated data in the response with an ID.
    5. If the method is DELETE, return a success message.
    6. If the endpoint seems completely invalid or nonsense, return a 404 error structure.
    7. Be creative with the data (names, prices, descriptions).
    8. Do not include markdown formatting (like \`\`\`json), just the raw JSON string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });
    
    const text = response.text || "{}";
    const data = JSON.parse(text);
    
    // Simple heuristic for status code based on response content or method
    let status = 200;
    if (method === 'POST') status = 201;
    if (data.error || data.status === 404) status = 404;

    return { status, data };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      status: 500,
      data: { error: "Internal Server Error (AI Simulation Failed)" }
    };
  }
};

export const getTutorHelp = async (question: string): Promise<string> => {
  if (!apiKey) return "Please configure the API_KEY to use the AI Tutor.";

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert API instructor. Explain this concept clearly and concisely to a beginner student in Italian: "${question}"`,
    });
    return response.text || "Non ho potuto generare una risposta.";
  } catch (e) {
    return "Errore di connessione con il tutor.";
  }
};