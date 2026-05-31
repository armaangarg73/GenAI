import { checkOpenAI } from "./01-AI.js";
import readline from "readline";

const client = await checkOpenAI();
const model = "gpt-4o-mini";

console.log(client.baseURL);

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function askQuestion(userPrompt) {
  return new Promise((resolve) => {
    rl.question(userPrompt, (answer) => {
      resolve(answer);
    });
  });
}

const systemPrompt = `You are Ami, a helpful assistant. You will answer questions and provide information to the best of your ability and respond in 5 lines.`;

const conversation = [];

console.clear();

console.log(`
 █████╗ ███╗   ███╗██╗ ██████╗ ██████╗ ██████╗ ███████╗
██╔══██╗████╗ ████║██║██╔════╝██╔═══██╗██╔══██╗██╔════╝
███████║██╔████╔██║██║██║     ██║   ██║██║  ██║█████╗
██╔══██║██║╚██╔╝██║██║██║     ██║   ██║██║  ██║██╔══╝
██║  ██║██║ ╚═╝ ██║██║╚██████╗╚██████╔╝██████╔╝███████╗
╚═╝  ╚═╝╚═╝     ╚═╝╚═╝ ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝

AmiCode AI Assistant
Type 'exit' to quit.
`);

while (true) {
  const userQuestion = await askQuestion("Ask a question: ");

  if (userQuestion.toLowerCase() === "exit") {
    console.log("Goodbye!");
    break;
  }

  conversation.push({
    role: "user",
    content: userQuestion,
  });

  const stream = await client.chat.completions.create({
    model,
    stream: true,
    messages: [
      { role: "system", content: systemPrompt },
      ...conversation,
    ],
  });
  let aiResponse = "";
  process.stdout.write("Ami: ");
  for await (const message of stream) {
    const delta = message.choices[0]?.delta?.content;
    if (delta) {
      process.stdout.write(delta);
      aiResponse += delta;
    }
  }
  console.log("\n");
   conversation.push({
     role: "assistant",
     content: aiResponse,
   });
}

rl.close();
