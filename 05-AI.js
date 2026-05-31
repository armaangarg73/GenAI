import { checkOpenAI } from "./01-AI.js";

const client = await checkOpenAI();
const model = "gpt-4o-mini";

console.log(client.baseURL);

const conversation = [];

async function askQuestion(systemPrompts, userPrompt, history = []) {
  const response = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content: systemPrompts,
      },
      ...history,
      {
        role: "user",
        content: userPrompt,
      },
    ],
  });
  history.push({ role: "user", content: userPrompt });
  history.push({
    role: "assistant",
    content: response.choices[0].message.content,
  });

  return response.choices[0].message.content;
}

const userQuestion =
  "My name is Armaan and I am a software developer, tell me a 1 line joke";

const response1 = await askQuestion(
  "You always respond in 1 line.",
  userQuestion,
  conversation,
);

console.log("++++++ Response 1: ++++++");
console.log(response1);

const userQuestion2 = "Tell me my name";
const response2 = await askQuestion(
  "You always respond in 1 line. ",
  userQuestion2,
  conversation,
);
console.log("++++++ Response 2: ++++++");
console.log(response2);