
# Demo Walkthrough Script

Use this guide to record the 3-5 minute demo video required for submission.

## 🎬 Scene 1: Introduction (0:00 - 0:30)
*   **Visual**: Open the Web App.
*   **Voiceover**: "Hi, this is [Your Name]. This is my submission for the Assessment: 'TalentSignal AI'. It's a comprehensive tool designed to screen resumes using RAG and LLMs entirely in the browser."
*   **Action**: Show the clean, modern UI. Point out the "Upload Resume" and "Upload Job Description" sections.

## 🎬 Scene 2: Analysis Workflow (0:30 - 2:00)
*   **Action 1**: Click "Upload Resume" and select `sample_data/resume_sample.txt`.
*   **Action 2**: Click "Upload Job Description" and select `sample_data/jd_sample.txt`.
*   **Visual**: Show the loading states/spinners (UX Polish).
*   **Action 3**: Click "Analyze Match".
*   **Outcome**: The "Match Analysis" dashboard appears.
*   **Voiceover**: "The system extracts text from the files and sends it to Gemini 2.5 Flash. We get a Match Score, Key Strengths, and even a Consistency Check between the CV and JD."

## 🎬 Scene 3: RAG Chat (2:00 - 3:30)
*   **Voiceover**: "Now, the critical requirement: Actual RAG implementation. Instead of sending the whole resume blindly, we retrieve specific chunks."
*   **Action 1**: Type in Chat: *"Does this candidate have experience with Node.js?"*
*   **Outcome**: Bot answers specifically citing the experience.
*   **Action 2 (Context)**: Type: *"How about Python?"*
*   **Outcome**: Bot understands we are still talking about the candidate's skills.
*   **Voiceover**: "The bot uses vector embeddings to find the relevant section of the resume before answering."

## 🎬 Scene 4: Code & Architecture (3:30 - 4:30)
*   **Visual**: Switch to VS Code / IDE.
*   **Action**: Briefly show `services/ragService.ts` and `services/geminiService.ts`.
*   **Voiceover**: "Here is the Logic Layer. In `ragService.ts`, you can see the custom Chunking logic and the Cosine Similarity search function that powers the RAG retrieval directly in the client."

## 🎬 Scene 5: Conclusion (4:30 - 5:00)
*   **Visual**: Back to App.
*   **Voiceover**: "This covers all requirements: PDF parsing, Embeddings, RAG, and a functional UI. Thank you."
