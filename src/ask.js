import getLlmResponse from "./llm.js";
import { getVectorStore } from "./pinecone.js";

let question = "How many day can a novabyte employee does work from home";

let vectorStore = await getVectorStore();

const result = await vectorStore.similaritySearch(question, 3);

const context = result.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the questions from only this context 
if the answer is not in the context just say "i don't know"

context: ${context}

question: ${question}
`;

const response = await getLlmResponse(prompt);
console.log(response.content);