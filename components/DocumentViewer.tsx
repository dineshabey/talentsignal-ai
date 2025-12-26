import React, { useState, useMemo } from 'react';
import { Search, FileText, Briefcase } from 'lucide-react';

interface DocumentViewerProps {
  resumeText: string | null;
  jdText: string | null;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ resumeText, jdText }) => {
  const [activeDoc, setActiveDoc] = useState<'resume' | 'jd'>('resume');
  const [searchQuery, setSearchQuery] = useState('');

  const activeText = activeDoc === 'resume' ? resumeText : jdText;

  // Helper to highlight text
  const renderHighlightedText = useMemo(() => {
    if (!activeText) return <p className="text-slate-400 italic">No document content available.</p>;
    if (!searchQuery.trim()) return <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">{activeText}</p>;

    const regex = new RegExp(`(${searchQuery})`, 'gi');
    const parts = activeText.split(regex);

    return (
      <p className="whitespace-pre-wrap text-slate-700 leading-relaxed">
        {parts.map((part, i) => 
          part.toLowerCase() === searchQuery.toLowerCase() ? (
            <mark key={i} className="bg-yellow-200 text-slate-900 rounded-sm px-0.5 font-medium">
              {part}
            </mark>
          ) : (
            part
          )
        )}
      </p>
    );
  }, [activeText, searchQuery]);

  const matchCount = useMemo(() => {
    if (!activeText || !searchQuery.trim()) return 0;
    const regex = new RegExp(searchQuery, 'gi');
    return (activeText.match(regex) || []).length;
  }, [activeText, searchQuery]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 flex flex-col h-[800px]">
      {/* Header & Search */}
      <div className="p-4 border-b border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex space-x-2 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveDoc('resume')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeDoc === 'resume' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              Resume
            </button>
            <button
              onClick={() => setActiveDoc('jd')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeDoc === 'jd' 
                  ? 'bg-white text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              Job Description
            </button>
          </div>
          
          {searchQuery && (
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
              {matchCount} matches found
            </span>
          )}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search in document..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all outline-none"
          />
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 scroll-smooth">
        <div className="max-w-none prose prose-slate prose-sm">
          {renderHighlightedText}
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;