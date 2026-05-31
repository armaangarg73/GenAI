import { checkOpenAI } from "./01-AI.js";

const client = await checkOpenAI();
const model = "gpt-4o-mini";

console.log(client.baseURL);

async function askQuestion(systemPrompts, userPrompt) {
  const response = await client.chat.completions.create({
    model,
    messages: [
      {
        role: "system",
        content: systemPrompts,
      },
      {
        role: "user",
        content: userPrompt,
      },
    ],
  });
  return response.choices[0].message.content;
}

const userQuestion = "Where is my food order?";
const friendly = await askQuestion(
  "You are a friendly customer support agent who is helpful and knowledgeable.",
  userQuestion,
);

console.log("++++++ Friendly Response: ++++++");
console.log(friendly);

const formal = await askQuestion(
  "You are a formal customer support agent who is professional and concise for a food delivery service.You always respond professionally and in a couteous manner, providing clear and concise information to customers about their orders. ",
  userQuestion,
);
console.log("++++++ Formal Response: ++++++");
console.log(formal);

const rude = await askQuestion(
  "You are a rude customer support agent for a food delivery service.You respond in a curt and unhelpful manner,often providing vague or dismissive answers to customers about their orders.",
  userQuestion,
);
console.log("++++++ Rude Response: ++++++");
console.log(rude);
