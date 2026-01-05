# TalentSignal AI 🚀
### Intelligent Recruitment Intelligence & Talent Signal Platform

TalentSignal AI is a state-of-the-art, full-stack recruitment tool that leverages **Google Gemini 2.5 Flash** to provide deep reasoning, automated candidate screening, and evidence-based talent insights.

Built for modern recruiters, it combines advanced LLMs with **RAG (Retrieval-Augmented Generation)** to ensure every insight is grounded in data directly from the candidate's resume.

---

## ✨ Key Features

### 🧠 Deep Talent Reasoning
- **Match Analysis**: Automated 0-100% match scoring against job descriptions, broken down by Skill Fit, Experience, and Cultural Alignment.
- **Consistency Matrix**: Detects exaggerations or inconsistencies by cross-referencing claims across the document.
- **Red Flag Detection**: Identifies career gaps, job hopping patterns, or suspicious experience claims with AI confidence scoring.

### 🌐 Social Intelligence (LinkedIn Integration)
- **Deep Profile Scan**: Predicts technical background, career stability, and leadership potential from LinkedIn profile data.
- **Personality Matrix**: Infers behavioral traits, collaboration style, and professional brand archetype.
- **Career Trajectory Prediction**: Uses current signals to model the candidate's future leadership potential.

### 💬 RAG-Powered Chat Interface
- **Talk to the Resume**: Ask complex questions like *"Does this candidate have practical experience with AWS Lambda in a production environment?"*
- **Evidence-Based Answers**: Answers are strictly grounded in retrieved document chunks, avoiding AI hallucinations.
- **Context Awareness**: Remembers previous questions for a natural, deep-dive scouting experience.

### 📄 Intelligent Document Processing
- **In-Browser Parsing**: Extracts text from PDFs (via PDF.js), TXT, and Markdown files entirely on the client side.
- **Source Highlighting**: Easily verify AI claims by viewing the original source text in the dashboard.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons
- **AI Engine**: [Google Generative AI SDK](https://github.com/google-gemini/generative-ai-js)
- **Models**: 
  - Reasoning & Chat: `gemini-2.5-flash`
  - Embeddings: `text-embedding-004`
- **RAG Implementation**: In-memory vector similarity search (Cosine Similarity)
- **File Processing**: PDF.js (Client-side)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- A Google Gemini API Key from [Google AI Studio](https://aistudio.google.com/)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/talentsignal-ai.git
   cd talentsignal-ai
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_google_api_key_here
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

---

## 📁 Project Structure

```text
/
├── components/         # High-precision UI components (Analysis, Chat, Upload)
├── services/           # Core Logic (Gemini API, RAG Engine, File Service)
├── utils/              # Text processing and LinkedIn extraction helpers
├── types.ts            # Centralized TypeScript definitions
├── styles/             # Global styling patterns
└── sample_data/        # Sample resumes and JDs for testing
```

---

## 🎬 Demo

- **Watch the project demo:** https://www.youtube.com/watch?v=cu18eKZqKtk

- **Screenshots:**

![Screenshot 1](assets/img_1.jpg)

![Screenshot 2](assets/img_2.jpg)

![Screenshot 3](assets/img_3.jpg)

![Screenshot 4](assets/img_4.jpg)

---

## 🔁 RAG Pipeline (Diagram)

Below is the RAG pipeline diagram showing how documents flow from ingestion to answers with sources.

![RAG Pipeline Diagram](assets/rag_pipeline.svg)

---

## 🛡️ Privacy & Security
- **No Backend**: All document processing happens directly in your browser.
- **Direct API Call**: Documents are analyzed via direct calls to the Google Gemini API, ensuring no persistent storage of resumes on third-party servers outside of the inference task.

---

