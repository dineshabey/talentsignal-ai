import React, { useState, useCallback, useRef } from 'react';
import { Sparkles, BrainCircuit, ArrowRight, LayoutDashboard, FileSearch, Linkedin, Zap } from 'lucide-react';
import FileUpload from './components/FileUpload';
import AnalysisDisplay from './components/AnalysisDisplay';
import ChatInterface from './components/ChatInterface';
import DocumentViewer from './components/DocumentViewer';
import LinkedInAnalysisModal from './components/LinkedInAnalysisModal';
import { AnalysisResult, Message, DocumentChunk, LinkedInInsight } from './types';
import { analyzeResumeMatch, answerQuestionWithRAG, analyzeLinkedInProfile } from './services/geminiService';
import { processDocumentForRAG, retrieveContext } from './services/ragService';
import { extractLinkedInUrl } from './utils/linkedinUtils';

const App: React.FC = () => {
  // State
  const [resumeText, setResumeText] = useState<string | null>(null);
  const [jdText, setJdText] = useState<string | null>(null);
  const [resumeName, setResumeName] = useState<string>('');
  const [jdName, setJdName] = useState<string>('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [resumeChunks, setResumeChunks] = useState<DocumentChunk[]>([]);

  // LinkedIn State
  const [linkedInUrl, setLinkedInUrl] = useState<string | null>(null);
  const [isLinkedInModalOpen, setIsLinkedInModalOpen] = useState(false);
  const [isLinkedInAnalyzing, setIsLinkedInAnalyzing] = useState(false);
  const [linkedInInsight, setLinkedInInsight] = useState<LinkedInInsight | null>(null);

  // View State
  const [activeView, setActiveView] = useState<'insights' | 'documents'>('insights');

  // Refs
  const chatSectionRef = useRef<HTMLDivElement>(null);

  // Handlers
  const handleResumeUpload = useCallback((text: string, name: string) => {
    setResumeText(text);
    setResumeName(name);
    setAnalysisResult(null); // Reset analysis on new file
    setResumeChunks([]);
    setMessages([]);
    setLinkedInInsight(null);

    // Check for LinkedIn URL
    const url = extractLinkedInUrl(text);
    if (url) {
      setLinkedInUrl(url);
    }
  }, []);

  const handleJdUpload = useCallback((text: string, name: string) => {
    setJdText(text);
    setJdName(name);
    setAnalysisResult(null);
  }, []);

  const runAnalysis = async () => {
    if (!resumeText || !jdText) return;

    setIsAnalyzing(true);
    setActiveView('insights'); // Switch to insights view on analysis
    try {
      // Step 1: Process document for RAG first
      const chunks = await processDocumentForRAG(resumeText);
      setResumeChunks(chunks);

      // Delay slightly to avoid hitting concurrency limits/quota bursts
      await new Promise(resolve => setTimeout(resolve, 800));

      // Step 2: Run analysis
      const result = await analyzeResumeMatch(resumeText, jdText);
      setAnalysisResult(result);
    } catch (error) {
      console.error("Analysis failed", error);
      alert("Analysis failed. Please ensure your API Key is valid and that you have quota available in Google AI Studio.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLinkedInAnalysis = async () => {
    if (!resumeText || !linkedInUrl) return;

    setIsLinkedInModalOpen(true);

    // If we already have insights for this specific URL, don't fetch again unless it changed
    if (linkedInInsight && linkedInInsight.foundUrl === linkedInUrl) return;

    setIsLinkedInAnalyzing(true);
    try {
      const insight = await analyzeLinkedInProfile(resumeText, linkedInUrl);
      setLinkedInInsight(insight);
    } catch (error) {
      console.error("LinkedIn analysis failed", error);
    } finally {
      setIsLinkedInAnalyzing(false);
    }
  };

  const handleChatMessage = async (text: string) => {
    const currentHistory = messages.map(m => ({
      role: m.role,
      parts: [{ text: m.text }]
    }));

    const newMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, newMessage]);
    setIsChatLoading(true);

    try {
      const contextChunks = await retrieveContext(text, resumeChunks);
      const answer = await answerQuestionWithRAG(text, contextChunks, currentHistory);

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: answer,
        timestamp: Date.now(),
        retrievedChunks: contextChunks
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat error", error);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleStartVerification = () => {
    chatSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex flex-col md:flex-row print:block print:min-h-0 print:h-auto print:bg-white">

      {/* 1. LEFT SIDEBAR (Fixed Width 280px on desktop) */}
      <aside className="w-full md:w-[280px] bg-white border-r border-slate-200 flex-shrink-0 flex flex-col h-screen sticky top-0 overflow-y-auto print:hidden">

        {/* Brand */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-600/20">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold text-slate-900 tracking-tight">TalentSignal AI</span>
        </div>

        <div className="flex-1 p-6 space-y-8">

          {/* Upload Section */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Upload Documents</h3>

            <FileUpload
              label="Upload Resume"
              onFileSelect={handleResumeUpload}
              isUploaded={!!resumeText}
            />

            <FileUpload
              label="Job Description"
              onFileSelect={handleJdUpload}
              isUploaded={!!jdText}
            />

            <button
              onClick={runAnalysis}
              disabled={!resumeText || !jdText || isAnalyzing}
              className={`
                  w-full py-3.5 px-4 rounded-xl font-bold text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 transform active:scale-[0.98]
                  flex items-center justify-center gap-2 text-sm
                  ${(!resumeText || !jdText)
                  ? 'bg-slate-300 shadow-none cursor-not-allowed'
                  : isAnalyzing
                    ? 'bg-indigo-500 cursor-wait'
                    : 'bg-gradient-to-r from-[#7A3FFC] to-[#6C4CFD] hover:brightness-110'}
                `}
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-white" />
                  Analyze Match
                </>
              )}
            </button>
          </div>

          {/* Social Intelligence */}
          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Social Intelligence</h3>

            <div className="space-y-3">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Linkedin className="h-4 w-4 text-slate-400" />
                </div>
                <input
                  type="text"
                  value={linkedInUrl || ''}
                  onChange={(e) => setLinkedInUrl(e.target.value)}
                  placeholder="linkedin.com/in/..."
                  className="block w-full pl-9 pr-3 py-2.5 border border-slate-200 rounded-xl text-xs bg-slate-50 placeholder-slate-400 text-slate-700 font-medium focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#7A3FFC] transition-all"
                />
              </div>

              <button
                onClick={handleLinkedInAnalysis}
                disabled={!linkedInUrl || !resumeText}
                className={`
                    w-full py-2.5 px-4 rounded-xl font-semibold border transition-all duration-200 flex items-center justify-center gap-2 text-xs
                    ${(!linkedInUrl || !resumeText)
                    ? 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                    : 'text-indigo-600 bg-white border-indigo-200 hover:bg-indigo-50 hover:border-indigo-300'}
                  `}
              >
                Deep Profile Scan
              </button>
            </div>
          </div>

          {/* Footer Card */}
          <div className="mt-auto bg-gradient-to-br from-[#0D1224] to-[#1B2141] rounded-2xl p-5 text-white shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center mb-3 backdrop-blur-sm border border-white/5 relative z-10">
              <BrainCircuit className="w-4 h-4 text-indigo-300" />
            </div>
            <h4 className="font-bold text-sm mb-1 relative z-10">Gemini 3 Powered</h4>
            <p className="text-xs text-slate-400 leading-relaxed relative z-10">
              Utilizing advanced reasoning models and vector embeddings for deep talent signal.
            </p>
          </div>

        </div>
      </aside>

      {/* 2. MAIN CONTENT AREA */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto h-screen scroll-smooth print:h-auto print:overflow-visible print:p-0">

        <div className="max-w-[1160px] mx-auto space-y-8 print:w-full print:max-w-none">

          {/* View Tabs */}
          <div className="flex items-center space-x-2 bg-white p-1 rounded-xl border border-slate-200 w-fit shadow-sm print:hidden">
            <button
              onClick={() => setActiveView('insights')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeView === 'insights'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-500 hover:text-slate-700'
                }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              Talent Dashboard
            </button>
            <button
              onClick={() => setActiveView('documents')}
              disabled={!resumeText && !jdText}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeView === 'documents'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-500 hover:text-slate-700 disabled:opacity-50'
                }`}
            >
              <FileSearch className="w-4 h-4" />
              Source Documents
            </button>
          </div>

          {/* Content Switcher */}
          {activeView === 'insights' ? (
            analysisResult ? (
              <div className="space-y-8">
                <AnalysisDisplay
                  result={analysisResult}
                  onStartVerification={handleStartVerification}
                  candidateName={resumeName}
                />
                <div ref={chatSectionRef} className="print:hidden">
                  <ChatInterface
                    messages={messages}
                    onSendMessage={handleChatMessage}
                    isTyping={isChatLoading}
                  />
                </div>
              </div>
            ) : (
              <div className="h-[600px] flex flex-col items-center justify-center text-center space-y-6 rounded-[24px] border-2 border-dashed border-slate-200 bg-white">
                <div className="w-20 h-20 bg-indigo-50 rounded-2xl flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-indigo-100 rounded-2xl animate-ping opacity-20"></div>
                  <LayoutDashboard className="w-10 h-10 text-indigo-300" />
                </div>
                <div className="max-w-md">
                  <h3 className="text-xl font-bold text-slate-800 mb-2">Ready to Scout</h3>
                  <p className="text-slate-500">Upload candidate documents to initialize the reasoning engine.</p>
                </div>
              </div>
            )
          ) : (
            <DocumentViewer resumeText={resumeText} jdText={jdText} />
          )}

        </div>
      </main>

      {/* LinkedIn Modal */}
      <LinkedInAnalysisModal
        isOpen={isLinkedInModalOpen}
        onClose={() => setIsLinkedInModalOpen(false)}
        insight={linkedInInsight}
        isLoading={isLinkedInAnalyzing}
      />
    </div>
  );
};

export default App;