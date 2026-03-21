import { GoogleGenerativeAI, SchemaType } from "@google/generative-ai";
import { Question } from "../core/types";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");

const schema = {
  description: "Question structure for the game",
  type: SchemaType.OBJECT,
  properties: {
    prompt: {
      type: SchemaType.STRING,
      description: "The question text in Traditional Chinese (Mandarin)",
      nullable: false,
    },
    options: {
      type: SchemaType.ARRAY,
      description: "Exactly two answer options",
      items: {
        type: SchemaType.STRING,
      },
      minItems: 2,
      maxItems: 2,
      nullable: false,
    },
    correct_index: {
      type: SchemaType.NUMBER,
      description: "Index of the correct option (0 or 1)",
      nullable: false,
    },
  },
  required: ["prompt", "options", "correct_index"],
};

export const generateQuestion = async (grade: number): Promise<Partial<Question>> => {
  const model = genAI.getGenerativeModel(
    {
      model: "gemini-2.5-flash-lite",
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    },
    { apiVersion: "v1beta" }
  );

  const prompt = `你是一個負責為台灣小學生設計問題的小幫手。
請產生一個關於台灣、適合國小 ${grade} 年級程度的問題。

規則：
1. 必須是繁體中文。
2. 必須提供兩個選項 (option_1, option_2)。
3. 選項必須是正確或錯誤，只有一個正確答案。
4. 提供一個 'correct_index' (0 或 1)。
5. 內容必須與台灣地理、歷史、自然或文化相關。`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    const data = JSON.parse(text);
    
    return {
      prompt: data.prompt,
      options: data.options,
      correctIndex: data.correct_index,
      difficulty: grade,
      source: 'LLM',
    };
  } catch (error) {
    console.error("Failed to generate question from Gemini:", error);
    throw error;
  }
};
