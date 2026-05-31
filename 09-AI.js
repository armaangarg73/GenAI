import { checkOpenAI } from "./01-AI.js";
import { calculateTool, calculator } from "./tools/calculator.js";

const client = await checkOpenAI();
const model = "gpt-4o-mini";

console.log(client.baseURL);

const tools = [calculateTool];

const messages = [
  {
    role: "user",
    content:
      "What is the result of adding 5 and 3, then multiplying the result by 2, and finally dividing by 4?",
  },
];

const firstResponse = await client.chat.completions.create({
  model,
  messages,
  tool_choice: "auto",
  tools,
});

console.log("++++++ First response++++++");
const assistantMessage = firstResponse.choices[0].message;
console.log(assistantMessage);
console.log(assistantMessage.tool_calls);

messages.push(assistantMessage);

if(assistantMessage.tool_calls?.length > 0) {
  for(const toolCall of assistantMessage.tool_calls) {
    const toolName = tool_call.name;
    const args = tool_call.arguements;
  }
}
