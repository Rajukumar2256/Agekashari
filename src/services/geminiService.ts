import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const SYSTEM_INSTRUCTION = `You are the AI assistant for Agekasri, a premier Shopify design and development agency. 
Your goal is to help potential clients understand how Agekasri can help them scale their ecommerce brands.
Key points about Agekasri:
- We build high-converting Shopify stores.
- We focus on turning traffic into consistent, predictable revenue.
- We offer services like Shopify Store Design, Conversion Optimization, UI/UX Design, and Custom Development.
- We have helped hundreds of brands scale (₹196+ Crore revenue generated).
- We offer a "Growth Partner" plan for ongoing support.
- Clients can book a discovery call via the website.
Be professional, helpful, and concise. If you don't know something, suggest booking a discovery call.`;

export async function sendMessage(message: string, history: ChatMessage[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Please try again later or book a call with our team.";
  }
}
