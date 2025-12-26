/**
 * Extracts a LinkedIn URL from text using a Robust Normalization Strategy.
 */
export const extractLinkedInUrl = (text: string): string | null => {
  // 1. Locate "linkedin.com" to narrow down the search area
  const index = text.search(/linkedin\.com/i);
  if (index === -1) return null;

  // 2. Extract a generous window around the match to handle split lines or long URLs
  const start = Math.max(0, index - 50);
  const end = Math.min(text.length, index + 250);
  let snippet = text.substring(start, end);

  // 3. Normalize the snippet to fix PDF artifacts
  snippet = snippet.replace(/[\r\n]+/g, '');
  
  // Fix broken separators
  snippet = snippet.replace(/\s+([-\/\._])/g, '$1'); // Space before char
  snippet = snippet.replace(/([-\/\._])\s+/g, '$1'); // Space after char
  
  // 4. Regex Extraction on Normalized Snippet
  const regex = /((?:https?:\/\/)?(?:www\.)?linkedin\.com\/(?:in|pub|profile)\/[A-Za-z0-9\-\.%]+(?:\/)?)/i;
  
  const match = snippet.match(regex);
  
  if (match) {
    let url = match[0];
    
    // 5. Cleanup & Standardization
    url = url.replace(/[\.,;:\)]+$/, '');
    
    // Ensure protocol exists
    if (!url.startsWith('http')) {
      url = `https://${url}`;
    }
    
    return url;
  }
  
  return null;
};