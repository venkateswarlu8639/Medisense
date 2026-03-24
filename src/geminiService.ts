import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function analyzeSymptoms(symptoms: string, language: string) {
  const model = "gemini-3-flash-preview";
  const prompt = `
    Analyze the following symptoms and provide a severity assessment and medical advice in ${language}.
    Symptoms: ${symptoms}
    
    Response format (JSON):
    {
      "severity": "green" | "yellow" | "red",
      "advice": "string",
      "nextSteps": "string"
    }
    
    Green: Home care (Mild symptoms)
    Yellow: Doctor visit (Moderate symptoms, needs professional check)
    Red: Emergency (Severe symptoms, immediate care needed)
    
    Ensure the advice and next steps are in ${language} and are easy to understand.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { responseMimeType: "application/json" }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return { severity: "yellow", advice: "Please consult a doctor for accurate diagnosis.", nextSteps: "Visit nearest clinic." };
  }
}

export async function chatWithAI(message: string, language: string, history: any[]) {
  const model = "gemini-3-flash-preview";
  const chat = ai.chats.create({
    model,
    config: {
      systemInstruction: `You are a friendly healthcare assistant named MediSense. 
      Respond in ${language}. 
      Always maintain a helpful and friendly tone. 
      Include a smile emoji 😊 occasionally in your responses. 
      Keep responses concise and easy to understand for rural and semi-urban users.`
    }
  });

  try {
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "I'm sorry, I'm having trouble connecting to my brain right now.";
  }
}
