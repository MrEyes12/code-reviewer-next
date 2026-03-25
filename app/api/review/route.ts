// import openai  from "../../lib/openai";

// export async function POST(req: Request) {
//   const { code } = await req.json();

//   const prompt = `
// You are a senior software engineer.

// Review the following code and provide:
// 1. Bugs
// 2. Improvements
// 3. Best practices
// 4. Optimized version

// Code:
// ${code}
// `;

//   const response = await openai.chat.completions.create({
//     model: "gpt-4o-mini",
//     messages: [{ role: "user", content: prompt }],
//   });

//   return Response.json({
//     result: response.choices[0].message.content,
//   });
// }



import { model } from "../../lib/gemini";

export async function POST(req: Request) {
  const { code } = await req.json();

  const prompt = `
You are a senior software engineer.

Review the following code and respond in this format:

## Bugs
- ...

## Improvements
- ...

## Best Practices
- ...

## Optimized Code
\`\`\`javascript
// improved code here
\`\`\`

Code:
${code}
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();

  return Response.json({ result: text });
}