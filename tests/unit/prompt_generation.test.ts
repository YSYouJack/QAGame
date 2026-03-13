import { describe, it, expect, vi } from 'vitest';
import { generateQuestion } from '../../src/services/gemini';

// Mock the GoogleGenerativeAI
vi.mock('@google/generative-ai', () => {
  return {
    GoogleGenerativeAI: vi.fn().mockImplementation(() => ({
      getGenerativeModel: vi.fn().mockImplementation(() => ({
        generateContent: vi.fn().mockResolvedValue({
          response: {
            text: () => JSON.stringify({
              prompt: "這是測試問題嗎？",
              options: ["是", "不是"],
              correct_index: 0
            })
          }
        })
      }))
    })),
    SchemaType: {
        OBJECT: 'OBJECT',
        STRING: 'STRING',
        ARRAY: 'ARRAY',
        NUMBER: 'NUMBER'
    }
  };
});

describe('LLM Prompt Generation', () => {
  it('correctly parses LLM response into Question object', async () => {
    const question = await generateQuestion(1);
    expect(question.prompt).toBe("這是測試問題嗎？");
    expect(question.options).toContain("是");
    expect(question.correctIndex).toBe(0);
    expect(question.difficulty).toBe(1);
  });
});
