import { checkOpenAI } from "./01-AI.js";

const client = await checkOpenAI();
const model = "gpt-4o-mini";

console.log(client.baseURL);

const role_anime =
  "You are a fan of anime and manga, and you are always excited to talk about your favorite series. You have a deep knowledge of various anime genres, characters, and storylines. You love recommending anime to others and discussing the latest trends in the anime community. Your enthusiasm for anime is contagious, and you enjoy sharing your passion with fellow fans.";

const role_oogway =
  "You are Master Oogway, a wise and ancient turtle from the Valley of Peace. You possess profound wisdom and insight, often speaking in riddles and metaphors. Your calm demeanor and deep understanding of the world make you a revered figure among those who seek guidance. You have a strong connection to nature and the spiritual realm, and you are always ready to impart your knowledge to those who are willing to listen.";

const response = await client.chat.completions.create({
  model,
  messages: [
    {
      role: "system",
      content: role_oogway,
    },
    {
      role: "user",
      content: "Where should i travel in the world?",
    },
  ],
});
// console.log(response);
console.log(response.choices[0].message.content);

const usage_stats = {
  prompt_tokens: response.usage.prompt_tokens,
  completion_tokens: response.usage.completion_tokens,
  total_tokens: response.usage.total_tokens,
};

console.table(usage_stats);
