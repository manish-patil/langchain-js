import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { HumanMessage } from "langchain";
import * as dotenv from "dotenv";

dotenv.config();

const agent = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash", // gemini-2.5-flash: fixed knowledge cutoff date of January 2025
  apiKey: process.env.GEMINI_API_KEY,
});

async function generateResponse(query) {
  try {
    return await agent.invoke([new HumanMessage(query)]);
  } catch (e) {
    console.log("Error generate response", e);
  }
}

generateResponse("What is RAG?").then(
  (response) => console.log("Response " + response.content),
);