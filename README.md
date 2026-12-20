# RAG Project

A Retrieval-Augmented Generation (RAG) project built with Node.js, LangChain, Pinecone, and Groq. It loads a PDF document (`data/company-policy.pdf`), chunks and embeds it into a Pinecone vector index, and answers questions strictly from the retrieved context.

## Features

- **PDF ingestion** using `PDFLoader` (`pdf-parse`) and `RecursiveCharacterTextSplitter`
- **Embeddings & vector storage** via Pinecone (`multilingual-e5-large`, 1024 dimensions, cosine metric)
- **Context-grounded QA** using Groq (`openai/gpt-oss-120b`) through `@langchain/groq`

## Project Structure

```text
rag-project/
├── data/
│   └── company-policy.pdf   # Source document for ingestion
├── src/
│   ├── ask.js               # Queries Pinecone for top 3 matches and generates an answer
│   ├── createIndex.js       # Creates the serverless Pinecone index if missing
│   ├── ingest.js            # Loads, splits, embeds, and upserts the PDF into Pinecone
│   ├── llm.js               # Groq LLM wrapper (openai/gpt-oss-120b, temperature 0)
│   └── pinecone.js          # Pinecone client, embeddings, index, and vector store helper
├── server.js                # Direct LLM prompt test (without vector retrieval)
└── package.json
```

## Prerequisites

- Node.js (with ES module support)
- A [Pinecone](https://www.pinecone.io/) API key
- A [Groq](https://console.groq.com/) API key

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   PINECONE_API_KEY=your_pinecone_api_key
   GROQ_API_KEY=your_groq_api_key
   PINECONE_API_NAME=company-policy
   ```

   `PINECONE_API_NAME` is optional and defaults to `company-policy`.

## Usage

1. **Create the Pinecone index** (run once):

   ```bash
   node src/createIndex.js
   ```

   Creates a serverless index in AWS `us-east-1` with dimension `1024` and metric `cosine` if it does not already exist.

2. **Ingest the PDF**:

   ```bash
   node src/ingest.js
   ```

   Loads `data/company-policy.pdf`, splits it into chunks (`chunkSize: 500`, `chunkOverlap: 100`), generates embeddings, and stores them in the `novabyte-policy` namespace.

3. **Ask a question**:

   ```bash
   node src/ask.js
   ```

   Runs a similarity search (top `3` chunks) against the `novabyte-policy` namespace and passes the retrieved context to Groq to answer the question.

You can also run the standalone LLM check (no retrieval) with:

```bash
node server.js
```

## Customization

- To ask a different question, update `question` in `src/ask.js`.
- To ingest a different PDF, replace or add a file under `data/` and update the path passed to `PDFLoader` in `src/ingest.js`.
- To change the Pinecone namespace, update `namespace` in `src/pinecone.js`.
