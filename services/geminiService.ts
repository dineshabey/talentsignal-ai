import { GoogleGenerativeAI } from "@google/generative-ai";
import { AnalysisResult, LinkedInInsight } from "../types";
import { cleanJsonString } from "../utils/textUtils";

// Initialize Gemini Client
let aiClient: GoogleGenerativeAI | null = null;

const getAiClient = (): GoogleGenerativeAI => {
  if (!aiClient) {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API_KEY is missing. Please set it in your .env.local file.");
    }
    aiClient = new GoogleGenerativeAI(apiKey);
  }
  return aiClient;
};

// Models
// We use 2.5-Flash for everything to maximize quota availability in this environment
const REASONING_MODEL = 'models/gemini-2.5-flash';
const FAST_MODEL = 'models/gemini-2.5-flash';
const EMBEDDING_MODEL = 'models/text-embedding-004';

/**
 * Generates embeddings for a given text using the embedding model.
 */
export const generateEmbedding = async (text: string): Promise<number[]> => {
  try {
    const model = getAiClient().getGenerativeModel({ model: EMBEDDING_MODEL });
    const response = await model.embedContent(text);
    return response.embedding.values;
  } catch (error) {
    console.error("Error generating embedding:", error);
    return [];
  }
};

/**
 * Analyzes the resume against the JD.
 * Uses Gemini 1.5 Pro for superior reasoning on consistency and red flags.
 */
export const analyzeResumeMatch = async (resumeText: string, jdText: string): Promise<AnalysisResult> => {
  // Gemini 1.5 Pro has a massive context window, but we keep safety limits.
  const safeResume = resumeText.substring(0, 30000);
  const safeJd = jdText.substring(0, 10000);

  const prompt = `
    You are a Principal Talent Analyst using the Gemini reasoning engine. 
    Perform a rigorous "Talent Intelligence" assessment of the Candidate vs the Job Description.

    JOB DESCRIPTION:
    ${safeJd}

    CANDIDATE RESUME:
    ${safeResume}

    INSTRUCTIONS:
    1. Calculate a global 'matchScore' (0-100) based on weighted requirements.
    2. Generate sub-scores for 'skillFit', 'experienceFit', 'growthPotential', 'culturalFit'.
    3. Analyze Consistency: Cross-reference dates, skills, and claims. Detect exaggerations.
    4. Detect Red Flags: Look for job hopping, unexplained gaps, or inconsistent titles.
    5. Infer Personality: Analyze writing style, action verbs, and career choices.
    6. Recommendation: Provide a "Hire" or "No Hire" leaning with executive notes.

    OUTPUT JSON STRICTLY matching this schema:
    {
      "matchScore": number,
      "summary": string (Professional executive summary),
      "strengths": [string],
      "gaps": [string],
      "subScores": {
        "skillFit": number (0-100),
        "experienceFit": number (0-100),
        "growthPotential": number (0-100),
        "culturalFit": number (0-100)
      },
      "consistencyMatrix": [
        { "category": string, "score": number (0-100), "observation": string }
      ],
      "redFlags": [
        { "flag": string, "severity": "high"|"medium"|"low", "confidence": number (0-100) }
      ],
      "personalityTraits": [
        { "trait": string, "score": number (1-10) }
      ],
      "recommendation": {
        "suggestedRole": string,
        "level": string,
        "hiringManagerNotes": string
      }
    }
  `;

  try {
    const model = getAiClient().getGenerativeModel({
      model: REASONING_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.2,
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    if (!text) throw new Error("No response from AI");

    text = cleanJsonString(text);
    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Analysis failed:", error);
    throw error;
  }
};

/**
 * Simulates a Deep Talent Intelligence Analysis.
 */
export const analyzeLinkedInProfile = async (resumeText: string, url: string): Promise<LinkedInInsight> => {
  const safeResumeContext = resumeText.substring(0, 20000);

  const prompt = `
    You are an AI Talent Intelligence Engine used by Fortune 500 Headhunters.
    
    TASK:
    Based on the provided RESUME content and the LINKEDIN URL, generate a comprehensive "Talent Signal Report".
    
    CRITICAL INSTRUCTION:
    1. Extract candidate's name strictly from the RESUME HEADER.
    2. PREDICT the candidate's TECHNICAL BACKGROUND based on the resume.
    3. Generate a professional "About" section in the FIRST PERSON (as if written by the candidate).
    4. EXTRACT ALL Licenses & Certifications found in the text.
    5. EXTRACT ALL Recommendations found in the text.
    6. PREDICT PERSONALITY & WORK STYLE based on writing tone and career choices.
    7. CHECK CONSISTENCY: Compare implied LinkedIn data vs Resume.

    RESUME CONTEXT:
    ${safeResumeContext}

    LINKEDIN URL:
    ${url}

    GENERATE A JSON OBJECT WITH THIS EXACT STRUCTURE:

    {
      "candidateName": string,
      "talentScore": number (0-10),
      "subScores": {
        "credibility": number (0-10),
        "communication": number (0-10),
        "cultureFit": number (0-10),
        "growthMomentum": number (0-10)
      },
      "professionalHeadline": string,
      "aboutSection": string,
      "education": [ 
        { "school": string, "degree": string, "year": string } 
      ],
      "certifications": [ 
        { "name": string, "issuer": string, "year": string } 
      ],
      "socialContribution": {
        "impactScore": number (0-100),
        "summary": string,
        "highlights": [ string ],
        "responsibleAiLeadership": string
      },
      "recommendations": [
        { "author": string, "role": string, "text": string }
      ],
      "careerTrajectory": {
        "historyPattern": string,
        "leadershipSignals": string,
        "prediction": string
      },
      "brandAnalysis": {
        "archetype": string,
        "postingStyle": string,
        "behavioralTraits": [
          { "name": string, "score": number (1-10) }
        ]
      },
      "personality": {
        "teamBehavior": string,
        "communicationStyle": string,
        "culturalFitNote": string
      },
      "contentAnalysis": {
        "engagementLevel": string,
        "influenceScore": number (0-100),
        "mainThemes": [ string ]
      },
      "skillIntelligence": {
        "verifiedSkills": [ string ],
        "skillDepthScore": number (0-10)
      },
      "consistencyCheck": {
        "skillsMatch": number (0-100),
        "experienceMatch": number (0-100),
        "roleChronologyMatch": number (0-100),
        "achievementsMatch": number (0-100)
      },
      "redFlags": [ string ],
      "recruiterSummary": string
    }
  `;

  try {
    const model = getAiClient().getGenerativeModel({
      model: REASONING_MODEL,
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.35,
      }
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();

    if (!text) throw new Error("No response from AI");

    text = cleanJsonString(text);

    const data = JSON.parse(text);
    return { ...data, foundUrl: url };
  } catch (error) {
    console.error("LinkedIn Analysis failed:", error);
    throw error;
  }
};

/**
 * RAG-based Question Answering with Context Awareness
 * Uses Gemini 2.5 Flash for low latency and high speed.
 */
export const answerQuestionWithRAG = async (
  question: string,
  relevantChunks: { text: string }[],
  chatHistory: { role: string, parts: { text: string }[] }[]
): Promise<string> => {

  const contextText = relevantChunks.map(c => c.text).join("\n---\n");

  const systemInstruction = `
    You are a helpful assistant analyzing a candidate's resume for a specific job.
    Use the provided RESUME CONTEXT to answer the user's question.
    If the answer is not in the context, say you don't know based on the resume.
    Be professional and concise.
  `;

  const currentTurn = {
    role: 'user',
    parts: [
      { text: `RESUME CONTEXT: \n${contextText} ` },
      { text: `QUESTION: ${question} ` }
    ]
  };

  const contents = [...chatHistory, currentTurn];

  try {
    const model = getAiClient().getGenerativeModel({
      model: FAST_MODEL,
      systemInstruction: systemInstruction
    });

    const result = await model.generateContent({
      contents: contents
    });

    const response = await result.response;
    return response.text() || "I couldn't generate an answer.";
  } catch (error) {
    console.error("Chat failed:", error);
    return "Sorry, I encountered an error processing your request.";
  }
};