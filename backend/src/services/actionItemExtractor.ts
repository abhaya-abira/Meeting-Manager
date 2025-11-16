import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export const extractActionItems = async (text: string): Promise<string[]> => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const prompt = `Extract the action items from the following meeting transcript. Return them as a JSON array of strings:\n\n${text}`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const items = JSON.parse(response.text());
    return items;
  } catch (error) {
    console.error('Error extracting action items:', error);
    throw new Error('Failed to extract action items');
  }
};
