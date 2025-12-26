import React, { useState } from 'react';
import { Message } from '../types';
import { Send, Bot, Sparkles } from 'lucide-react';
import { useScrollToBottom } from '../hooks/useScrollToBottom';

interface ChatInterfaceProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isTyping: boolean;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isTyping }) => {
  const [inputValue, setInputValue] = useState('');
  
  // Use custom hook for auto-scrolling
  const messagesEndRef = useScrollToBottom([messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !isTyping) {
      onSendMessage(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="bg-white rounded-[24px] shadow-sm border border-slate-200 flex flex-col h-[600px] overflow-hidden relative">
      
      {/* Header */}
      <div className="px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur-sm z-10 absolute top-0 w-full flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
            <Bot className="w-5 h-5 text-slate-600" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Recruiter Assistant</h2>
            <p className="text-xs text-emerald-500 font-bold flex items-center gap-1.5 uppercase tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Online & Context Aware
            </p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-6 space-y-6 bg-white pt-24 pb-24 scroll-smooth">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center opacity-40">
            <Sparkles className="w-12 h-12 text-slate-300 mb-4" />
            <p className="text-slate-500 text-sm font-medium max-w-xs leading-relaxed">
              Ask specific questions about the resume. <br/>
              "Does the candidate have experience with AWS?"
            </p>
          </div>
        )}
        
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex w-full flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`
                max-w-[85%] px-5 py-3.5 rounded-2xl text-[15px] leading-relaxed relative
                ${msg.role === 'user' 
                  ? 'bg-[#7A3FFC] text-white rounded-br-none shadow-md shadow-indigo-500/20' 
                  : 'bg-slate-100 text-slate-700 rounded-bl-none'}
              `}
            >
              <p className="whitespace-pre-wrap">{msg.text}</p>
            </div>
            <span className="text-[10px] text-slate-300 mt-1.5 px-1">
              {new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
            </span>
          </div>
        ))}

        {isTyping && (
          <div className="flex w-full justify-start">
             <div className="bg-slate-50 rounded-2xl rounded-bl-none px-5 py-4">
                <div className="flex space-x-1.5">
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                </div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="absolute bottom-0 w-full p-6 bg-white border-t border-slate-100">
        <form onSubmit={handleSubmit} className="flex gap-3 items-center relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a question about the candidate..."
            disabled={isTyping}
            className="w-full pl-5 pr-14 py-3.5 bg-slate-50 border-0 rounded-xl text-slate-800 placeholder:text-slate-400 focus:ring-2 focus:ring-[#7A3FFC] focus:bg-white transition-all font-medium"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isTyping}
            className="absolute right-2 p-2 bg-[#7A3FFC] text-white rounded-lg hover:bg-[#6C4CFD] disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-md shadow-indigo-200"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;