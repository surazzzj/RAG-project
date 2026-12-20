import { Pinecone } from '@pinecone-database/pinecone';
import { PineconeEmbeddings, PineconeStore } from '@langchain/pinecone';
import dotenv from 'dotenv';

dotenv.config();

export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large",
    apiKey: process.env.PINECONE_API_KEY,
});

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
});

export const pineconeIndex = pc.Index(process.env.PINECONE_API_NAME ?? "company-policy");
export const namespace = "novabyte-policy";

export const getVectorStore = () =>
    PineconeStore.fromExistingIndex(embeddings, {
        pineconeIndex,
        namespace,
    });

