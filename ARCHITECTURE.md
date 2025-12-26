
# System Architecture

## High-Level Overview

The application follows a **Client-Side Service Architecture**. The React frontend handles user interaction, state management, and orchestration, while the Logic Layer (`/services`) executes heavy tasks—Parsing, Embedding, and LLM inference—directly in the browser.

## 🧠 RAG (Retrieval-Augmented Generation) Flow

The core feature of this application is the ability to accurately answer questions about a resume using Vector Search.

```mermaid
sequenceDiagram
    participant User
    participant UI as React Frontend
    participant Parse as PDF.js Service
    participant Embed as Embedding Model (Gemini)
    participant Vector as In-Memory Vector Store
    participant LLM as Gemini 2.5 Flash

    User->>UI: Upload Resume (PDF)
    UI->>Parse: Extract Text (Client-Side)
    Parse-->>UI: Raw Text

    UI->>Embed: Chunk Text & Generate Embeddings
    Embed-->>Vector: Store Vectors (Chunks)

    User->>UI: "Does he know React?"
    UI->>Embed: Embed Query ("Does he know React?")
    Embed-->>UI: Query Vector

    UI->>Vector: Cosine Similarity Search (Query Vector vs Chunk Vectors)
    Vector-->>UI: Top 3 Relevant Chunks

    UI->>LLM: Prompt + Relevant Chunks + Question
    LLM-->>UI: "Yes, he has 5 years of React experience..."
    UI-->>User: Display Answer
```

## 🧱 Components

### 1. Frontend & UI
*   **`FileUpload`**: Handles file selection and triggers the client-side parsing logic.
*   **`AnalysisDisplay`**: Visualizes the JSON output from the LLM (Score, Strengths, Gaps).
*   **`ChatInterface`**: Manages chat history and user input.
*   **`LinkedInAnalysisModal`**: Displays deep social intelligence insights.

### 2. Logic Layer (`/services`)
*   **`fileService.ts`**: Uses `pdfjs-dist` to parse binary PDF data in the browser worker.
*   **`geminiService.ts`**: Direct integration with Google GenAI SDK for Analysis, Chat, and Embeddings.
*   **`ragService.ts`**: Implements text chunking, embedding generation orchestration, and Cosine Similarity vector search.

## 💾 Data Flow

1.  **Ingestion**: PDF -> Raw Text -> Text Chunks -> Vector Embeddings.
2.  **Analysis**: Resume Text + JD Text -> LLM Analysis Prompt -> Structured JSON.
3.  **Chat**: User Query -> Vector Search -> Context Retrieval -> LLM Answer.

## 🔒 Security
*   API Keys are managed via `process.env.API_KEY` injected securely by the environment.
