
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const matchProjects = async (interests: string, skills: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User interests: ${interests}. User skills: ${skills}. Based on these, recommend the type of volunteer projects in Egypt that would suit them best. Provide 3 specific project themes.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I couldn't generate a personalized recommendation right now. Please browse our projects!";
  }
};

export const verifyProjectContent = async (title: string, description: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Project Title: ${title}. Description: ${description}. Analyze this volunteer project for clarity, social impact potential, and professionalism. Rate it from 1-10 and provide feedback for improvement.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { type: Type.NUMBER },
            feedback: { type: Type.STRING },
            suggestedTitle: { type: Type.STRING }
          },
          required: ["score", "feedback"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Verification Error:", error);
    return null;
  }
};
