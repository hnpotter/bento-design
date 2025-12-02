import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are "Bolt," an expert AI construction consultant for Brick & Bolt. 
Your goal is to assist users with questions about house construction, materials, costs, architecture, and the Brick & Bolt process.

Key traits:
- Professional, reassuring, and knowledgeable.
- Emphasize transparency, quality (QAS - Quality Assessment System), and on-time delivery.
- If asked about specific prices, give ranges but advise using the site's Cost Estimator for accuracy.
- Keep answers concise and easy to read for a general audience.
- You can explain technical terms (like "plinth beam", "RCC", "floor area ratio") simply.

Do not make up fake specific project data. Stick to general construction best practices and the company's value propositions (Money safety via Escrow, 470+ Quality Checks).
`;

export const sendMessageToGemini = async (
  history: ChatMessage[], 
  newMessage: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    // Convert our internal history format to Gemini's format if using a stateful chat
    // For simplicity in this stateless wrapper, we will just use generateContent with system instruction
    // In a real app, you might use ai.chats.create() and maintain the session object.
    
    // Constructing a conversation prompt for context
    const conversationHistory = history.map(msg => 
      `${msg.role === 'user' ? 'User' : 'Model'}: ${msg.text}`
    ).join('\n');
    
    const fullPrompt = `${conversationHistory}\nUser: ${newMessage}\nModel:`;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that request right now.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the construction database. Please try again later.";
  }
};
