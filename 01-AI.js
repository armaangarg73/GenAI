import dotenv from "dotenv";

dotenv.config();

const API_KEY = process.env.OPEN_API_KEY;

export const apiKeyChecker = () => {
  if (!API_KEY) {
    console.error(
      "API key is missing. Please set the OPEN_API_KEY environment variable.",
    );
    process.exit(1);
  }
};

export const checkOpenAI = async () => {
  const openai = (await import("openai")).default;
  const client = new openai.OpenAI({
    apiKey: API_KEY,
  });
  if(!client) {
    console.error("Failed to initialize OpenAI client.");
    process.exit(1);
  }
  console.log("OpenAI client initialized successfully.");
  return client ;
};
