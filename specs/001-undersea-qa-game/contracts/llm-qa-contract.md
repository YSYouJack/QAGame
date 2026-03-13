# Contract: LLM QA Interface

## Request (Prompt Template)

```text
你是一個負責為台灣小學生設計問題的小幫手。
請產生一個關於台灣、適合國小 [GRADE_LEVEL] 年級程度的問題。

規則：
1. 必須是繁體中文。
2. 必須提供兩個選項 (option_1, option_2)。
3. 選項必須是正確或錯誤，只有一個正確答案。
4. 提供一個 'correct_index' (0 或 1)。
5. 內容必須與台灣地理、歷史、自然或文化相關。
6. 以 JSON 格式回覆。

JSON Schema:
{
  "prompt": "問題文字",
  "options": ["選項1", "選項2"],
  "correct_index": 0
}
```

## Response Schema (Expected)

```json
{
  "type": "object",
  "required": ["prompt", "options", "correct_index"],
  "properties": {
    "prompt": { "type": "string" },
    "options": { 
      "type": "array",
      "minItems": 2,
      "maxItems": 2,
      "items": { "type": "string" }
    },
    "correct_index": { "type": "number", "enum": [0, 1] }
  }
}
```

## Fallback Mechanism
If the LLM fails (timeout, invalid JSON, safety filter), the system MUST load a pre-defined JSON file from `src/assets/fallback_questions.json` indexed by `GRADE_LEVEL`.
