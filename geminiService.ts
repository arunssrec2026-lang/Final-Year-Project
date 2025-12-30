
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSmartInsights = async (attendanceData: any[], language: string) => {
  try {
    const prompt = `
      You are an AI Campus Analytics Assistant. 
      Analyze the following attendance data: ${JSON.stringify(attendanceData)}.
      The user's current language preference is ${language}.
      Provide 3 short, actionable insights or encouraging messages for the student/staff in that specific language.
      Format the output as a simple list of strings.
      Example (English): 
      - Great job! You have 100% attendance in your morning classes this week.
      - Don't forget your library session at 2 PM.
      - Your consistency in the 'Advanced Mobility' class is improving your grade prediction.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No insights available at the moment.";
  } catch (error) {
    console.error("Error fetching Gemini insights:", error);
    return "Failed to load smart insights.";
  }
};
