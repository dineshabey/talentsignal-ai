import { DocumentChunk } from "../types";
import { generateEmbedding } from "./geminiService";
import { chunkText } from "../utils/textUtils";

/**
 * Calculates Cosine Similarity.
 */
const cosineSimilarity = (vecA: number[], vecB: number[]): number => {
  if (vecA.length !== vecB.length) return 0;
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  return (normA === 0 || normB === 0) ? 0 : dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};

/**
 * Processes text into embedded chunks.
 */
export const processDocumentForRAG = async (text: string): Promise<DocumentChunk[]> => {
  console.time("RAG Processing");
  const textChunks = chunkText(text);
  console.log(`Generated ${textChunks.length} chunks from document.`);
  
  const chunks: DocumentChunk[] = [];

  // Process sequentially to avoid rate limits in demo
  for (let i = 0; i < textChunks.length; i++) {
    const embedding = await generateEmbedding(textChunks[i]);
    chunks.push({
      id: i.toString(),
      text: textChunks[i],
      embedding
    });
  }
  console.timeEnd("RAG Processing");
  return chunks;
};

/**
 * Retrieves relevant context chunks.
 * Returns the actual DocumentChunk objects with scores.
 */
export const retrieveContext = async (query: string, chunks: DocumentChunk[], topK: number = 3): Promise<DocumentChunk[]> => {
  console.log(`🔍 RAG Search for: "${query}"`);
  
  const queryEmbedding = await generateEmbedding(query);
  if (!queryEmbedding.length) return [];

  const scoredChunks = chunks.map(chunk => ({
    ...chunk,
    score: chunk.embedding ? cosineSimilarity(queryEmbedding, chunk.embedding) : -1
  }));

  scoredChunks.sort((a, b) => (b.score || 0) - (a.score || 0));
  
  const topMatches = scoredChunks.slice(0, topK);
  
  console.log("✅ Top Retrieved Contexts:", topMatches.map(c => ({ text: c.text.substring(0, 50) + "...", score: c.score })));

  return topMatches;
};