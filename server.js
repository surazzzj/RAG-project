import llm from './src/llm.js'

let prompt = "how many unused leaves can a novabyte employee carry forward"

let response = await llm(prompt);
console.log(response)