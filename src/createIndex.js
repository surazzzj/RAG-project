
import { Pinecone } from '@pinecone-database/pinecone';
import dotenv from 'dotenv';

dotenv.config();

const pc = new Pinecone({apiKey:process.env.PINECONE_API_KEY}); 
const indexName = process.env.PINECONE_API_NAME?.trim() || 'company-policy';

const { indexes } = await pc.listIndexes();
const existingIndex = indexes?.find((index) => index.name === indexName);

if (existingIndex) {
  console.log(`Index "${indexName}" already exists`);
} else {
  await pc.createIndex({
    name: indexName,
    dimension: 1024,
    metric: 'cosine',
    spec: { serverless: { cloud: "aws", region: "us-east-1" } },
    waitUntilReady: true,
  });

  console.log(`Index "${indexName}" created`);
}