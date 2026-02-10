import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function askAI(question) {
  try {
    // 1. Ensure you use 'gemini-1.5-flash'
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // 2. Generate content
    const result = await model.generateContent(`Answer in one word only: ${question}`);
    
    // 3. Await the response object specifically
    const response = await result.response;
    const text = response.text();

    if (!text) return "No response";

    return text.trim().split(/\s+/)[0];
  } catch (err) {
    // THIS LOG WILL TELL US THE TRUTH:
    console.error("--- Gemini API Error ---");
    console.error("Message:", err.message);
    if (err.response) console.error("Details:", err.response.data);
    return "Unknown";
  }
}