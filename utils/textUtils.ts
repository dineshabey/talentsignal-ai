/**
 * Helper to clean JSON strings from Markdown code blocks and extra text.
 * Finds the first '{' and last '}' to extract the valid JSON object.
 */
export const cleanJsonString = (text: string): string => {
  let cleaned = text;
  
  // 1. Try to extract from markdown block first
  const match = text.match(/```json\s*([\s\S]*?)\s*```/);
  if (match && match[1]) {
    cleaned = match[1];
  }

  // 2. Find outermost braces to ignore preamble/postscript
  const firstOpen = cleaned.indexOf('{');
  const lastClose = cleaned.lastIndexOf('}');
  
  if (firstOpen !== -1 && lastClose !== -1 && lastClose > firstOpen) {
    return cleaned.substring(firstOpen, lastClose + 1);
  }
  
  return cleaned;
};

/**
 * Splits text into chunks.
 * Optimized for Resumes: Respects newlines and paragraphs to keep bullet points together.
 */
export const chunkText = (text: string, chunkSize: number = 600): string[] => {
  const cleanText = text.replace(/\r\n/g, '\n');
  // Split by double newlines (paragraphs) first to preserve semantic grouping
  const paragraphs = cleanText.split(/\n\s*\n/);
  const chunks: string[] = [];
  
  let currentChunk = "";

  for (const para of paragraphs) {
    // If adding this paragraph exceeds chunk size, push current and start new
    if ((currentChunk + "\n" + para).length > chunkSize) {
      if (currentChunk) chunks.push(currentChunk.trim());
      currentChunk = para;
    } else {
      // Append to current chunk
      currentChunk = currentChunk ? currentChunk + "\n" + para : para;
    }
  }
  
  if (currentChunk.trim().length > 0) chunks.push(currentChunk.trim());
  
  // Fallback: If a single chunk is still too massive (rare), force split it
  if (chunks.length === 1 && chunks[0].length > chunkSize) {
      return chunks[0].match(new RegExp(`.{1,${chunkSize}}`, 'g')) || [text];
  }
  
  return chunks;
};