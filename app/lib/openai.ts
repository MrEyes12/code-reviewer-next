import OpenAI from "openai";

const apiKey = process.env.VITE_OPENAI_API_KEY;

console.log(apiKey)

 const openai = new OpenAI({apiKey});

export default openai;