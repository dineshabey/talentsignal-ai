import React from 'react';
import { AnalysisResult } from '../types';
import { 
  CheckCircle2, TrendingUp, Target, Award, 
  Zap, BrainCircuit, Users, AlertTriangle, 
  ShieldCheck, Briefcase, Gauge, Lightbulb, Download, Info
} from 'lucide-react';

interface AnalysisDisplayProps {
  result: AnalysisResult;
  onStartVerification?: () => void;
  candidateName?: string;
}

// --- Reusable Micro-Components ---

const SummaryCard: React.FC<{ 
  title: string; 
  score: number; 
  icon: React.ElementType; 
  color: 'indigo' | 'emerald' | 'amber' | 'blue';
  description?: string;
}> = ({ title, score, icon: Icon, color, description }) => {
  
  const colors = {
    indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', bar: 'bg-indigo-500' },
    emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', bar: 'bg-emerald-500' },
    amber: { bg: 'bg-amber-50', text: 'text-amber-600', bar: 'bg-amber-500' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', bar: 'bg-blue-500' }
  };

  const theme = colors[color];

  return (
    <div className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col justify-between h-[120px] print:break-inside-avoid group relative transition-all hover:shadow-md">
      {description && (
        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity print:hidden">
           <div className="group/tooltip relative">
             <Info className="w-4 h-4 text-slate-300 hover:text-slate-500 cursor-help" />
             <div className="absolute bottom-full right-0 mb-2 w-48 bg-slate-800 text-white text-[10px] p-2 rounded-lg shadow-xl pointer-events-none opacity-0 group-hover/tooltip:opacity-100 transition-opacity z-50 font-medium leading-relaxed">
               {description}
             </div>
           </div>
        </div>
      )}
      
      <div className="flex items-start justify-between">
        <div className={`p-2 rounded-xl ${theme.bg}`}>
          <Icon className={`w-5 h-5 ${theme.text}`} />
        </div>
        <span className="text-2xl font-bold text-slate-800">{score}</span>
      </div>
      <div>
        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{title}</h4>
        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${theme.bar} transition-all duration-1000`} 
            style={{ width: `${score}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

const RedFlagItem: React.FC<{ flag: string; severity: 'high' | 'medium' | 'low'; confidence: number }> = ({ flag, severity, confidence }) => {
  const isHigh = severity === 'high';
  return (
    <div className={`flex items-start gap-3 p-3 rounded-xl border ${isHigh ? 'bg-red-50 border-red-100' : 'bg-amber-50 border-amber-100'}`}>
      <AlertTriangle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isHigh ? 'text-red-500' : 'text-amber-500'}`} />
      <div className="flex-1">
        <p className={`text-sm font-semibold ${isHigh ? 'text-red-800' : 'text-amber-800'} leading-snug`}>{flag}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className={`text-[10px] uppercase font-bold tracking-wide ${isHigh ? 'text-red-400' : 'text-amber-400'}`}>
            {severity} Severity
          </span>
          <span className="text-[10px] text-slate-400 font-medium">| {confidence}% Confidence</span>
        </div>
      </div>
    </div>
  );
};

// --- Main Layout ---

const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ result, onStartVerification, candidateName = "Candidate" }) => {
  const { 
    matchScore, 
    subScores = { skillFit: 0, experienceFit: 0, growthPotential: 0, culturalFit: 0 },
    consistencyMatrix = [],
    redFlags = [],
    personalityTraits = [],
    recommendation
  } = result;

  // Gauge Calculation
  const radius = 42; 
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (matchScore / 100) * circumference;
  
  let scoreColor = "#00C476"; // Success Green
  let statusText = "Excellent Match";
  
  if (matchScore < 80) { scoreColor = "#2F80ED"; statusText = "Good Match"; } // Blue
  if (matchScore < 60) { scoreColor = "#F2C94C"; statusText = "Moderate Match"; } // Yellow
  if (matchScore < 40) { scoreColor = "#EB5757"; statusText = "Low Match"; } // Red

  // Clean filename extension for display
  const displayName = candidateName.replace(/\.[^/.]+$/, "");

  const handleDownloadReport = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    const reportContent = `
TALENT SIGNAL REPORT
Candidate: ${displayName}
Date: ${new Date().toLocaleDateString()}
Match Score: ${matchScore}/100 - ${statusText}

EXECUTIVE SUMMARY
${result.summary}

SCORES
- Skill Fit: ${subScores.skillFit}%
- Experience Fit: ${subScores.experienceFit}%
- Growth Potential: ${subScores.growthPotential}%
- Cultural Fit: ${subScores.culturalFit}%

CONSISTENCY CHECK
${consistencyMatrix.map(c => `- ${c.category}: ${c.score}% | ${c.observation}`).join('\n')}

RED FLAGS
${redFlags.length > 0 ? redFlags.map(f => `- [${f.severity.toUpperCase()}] ${f.flag}`).join('\n') : "No critical red flags detected."}

RECOMMENDATION
${recommendation?.suggestedRole} (${recommendation?.level})
"${recommendation?.hiringManagerNotes}"
    `.trim();

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${displayName.replace(/\s+/g, '_')}_Analysis_Report.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in-up print:animate-none">
      
      {/* --- PRINT HEADER (Visible only in Print) --- */}
      <div className="hidden print:block border-b-2 border-slate-800 pb-6 mb-8">
          <div className="flex justify-between items-end">
              <div>
                  <div className="flex items-center gap-2 mb-3">
                        <div className="p-2 bg-slate-900 rounded-lg">
                          <BrainCircuit className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight">TalentSignal AI</span>
                  </div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-1">{displayName}</h1>
                  <p className="text-sm text-slate-500 font-medium">Talent Intelligence Assessment Report</p>
              </div>
              <div className="text-right">
                  <div className="bg-slate-100 px-3 py-1 rounded-md inline-block mb-2">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Confidential</span>
                  </div>
                  <p className="text-xs text-slate-400">Generated: {new Date().toLocaleDateString()}</p>
              </div>
          </div>
      </div>

      {/* --- SCREEN HEADER (Hidden in Print) --- */}
      <div className="print:hidden flex justify-between items-end mb-2">
         <div>
            <h2 className="text-2xl font-bold text-slate-800">{displayName}</h2>
            <p className="text-slate-500 text-sm font-medium">AI-Powered Match Analysis</p>
         </div>
         {/* Action Bar */}
         <div className="relative z-50 flex items-center gap-2">
          <button 
            type="button"
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 text-xs font-bold uppercase tracking-wider hover:bg-slate-50 transition-colors shadow-sm active:bg-slate-100 active:scale-95 transform"
          >
            <Download className="w-4 h-4" />
            Download TXT
          </button>
        </div>
      </div>

      {/* 1. Recruiter Summary Cards (Top Row) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard 
          title="Skill Fit" 
          score={subScores.skillFit} 
          icon={Zap} 
          color="indigo" 
          description="Match between candidate's hard skills and JD technical requirements."
        />
        <SummaryCard 
          title="Experience" 
          score={subScores.experienceFit} 
          icon={Briefcase} 
          color="blue" 
          description="Assessment of role seniority, tenure, and industry relevance."
        />
        <SummaryCard 
          title="Growth Potential" 
          score={subScores.growthPotential} 
          icon={TrendingUp} 
          color="emerald" 
          description="Indicators of learning agility, leadership, and career trajectory."
        />
        <SummaryCard 
          title="Cultural Fit" 
          score={subScores.culturalFit} 
          icon={Users} 
          color="amber" 
          description="Alignment with company values and soft skill requirements inferred from text."
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Main Content Column (Left - 8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* AI Hiring Recommendation */}
          <div className="bg-white rounded-[20px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden print:break-inside-avoid">
             <div className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                   <div className="flex items-center gap-3">
                      <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl shadow-md shadow-indigo-200 print:shadow-none">
                        <BrainCircuit className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 leading-none">AI Strategic Recommendation</h3>
                        <span className="text-xs text-slate-400 font-medium">Generated via Gemini 3 Reasoning</span>
                      </div>
                   </div>
                   {recommendation && (
                     <div className="bg-slate-50 border border-slate-200 px-4 py-2 rounded-lg text-right">
                       <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-0.5">Suggested Role</span>
                       <span className="text-sm font-bold text-indigo-600">{recommendation.suggestedRole}</span>
                     </div>
                   )}
                </div>
                
                <div className="prose prose-sm max-w-none text-slate-600 leading-relaxed bg-slate-50/50 p-5 rounded-xl border border-slate-100/50 mb-4">
                   {result.summary}
                </div>

                {recommendation && (
                   <div className="flex items-start gap-3 p-4 bg-indigo-50/30 rounded-xl border border-indigo-100">
                      <Lightbulb className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wide mb-1">Executive Notes</h4>
                        <p className="text-sm text-indigo-900/80 leading-relaxed">
                          {recommendation.hiringManagerNotes}
                        </p>
                      </div>
                   </div>
                )}
             </div>
          </div>

          {/* CV <-> JD Consistency Checker */}
          <div className="bg-white rounded-[20px] shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-slate-100 overflow-hidden print:break-inside-avoid">
             <div className="p-5 border-b border-slate-100 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-800">Fact-Check & Consistency</h3>
             </div>
             
             <div className="overflow-x-auto">
               <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[11px] tracking-wider">
                     <tr>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4 w-32">Match %</th>
                        <th className="px-6 py-4">Observation</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                     {consistencyMatrix.map((item, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition-colors group">
                           <td className="px-6 py-4 font-bold text-slate-700">{item.category}</td>
                           <td className="px-6 py-4">
                              <div className="flex flex-col gap-1.5">
                                 <span className="text-xs font-bold text-slate-700">{item.score}%</span>
                                 <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div 
                                       className={`h-full rounded-full transition-all duration-500 ${item.score > 70 ? 'bg-gradient-to-r from-emerald-500 to-teal-400' : item.score > 40 ? 'bg-amber-400' : 'bg-red-400'}`} 
                                       style={{ width: `${item.score}%` }}
                                    ></div>
                                 </div>
                              </div>
                           </td>
                           <td className="px-6 py-4 text-slate-500 text-xs leading-relaxed group-hover:text-slate-700">
                              {item.observation}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:break-inside-avoid">
             {/* Personality Matrix */}
             <div className="bg-white rounded-[20px] shadow-sm border border-slate-100 p-6 print:break-inside-avoid">
                <div className="flex items-center gap-2 mb-6">
                   <Users className="w-5 h-5 text-purple-600" />
                   <h3 className="font-bold text-slate-800">Behavioral Matrix</h3>
                </div>
                <div className="space-y-5">
                   {personalityTraits.map((trait, idx) => (
                      <div key={idx} className="group">
                         <div className="flex justify-between items-center mb-1.5">
                            <span className="text-sm font-medium text-slate-700 group-hover:text-purple-700 transition-colors">{trait.trait}</span>
                            <span className="text-xs font-bold text-slate-400">{trait.score}/10</span>
                         </div>
                         <div className="flex gap-1">
                           {[...Array(10)].map((_, i) => (
                             <div 
                               key={i} 
                               className={`h-2 flex-1 rounded-sm transition-colors ${i < trait.score ? 'bg-purple-500' : 'bg-slate-100'}`}
                             ></div>
                           ))}
                         </div>
                      </div>
                   ))}
                </div>
             </div>

             {/* Key Insights (Split Cards) */}
             <div className="space-y-4">
                {/* Strengths */}
                <div className="bg-[#E6F6EF] rounded-[20px] p-6 border border-emerald-100/50 print:break-inside-avoid">
                   <h4 className="flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wide mb-4">
                      <Award className="w-4 h-4" /> Key Strengths
                   </h4>
                   <ul className="space-y-2.5">
                      {result.strengths.slice(0, 4).map((s, i) => (
                         <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-emerald-900/80 font-medium leading-tight">{s}</span>
                         </li>
                      ))}
                   </ul>
                </div>

                {/* Gaps */}
                <div className="bg-[#FDECEA] rounded-[20px] p-6 border border-amber-100/50 print:break-inside-avoid">
                   <h4 className="flex items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-wide mb-4">
                      <Target className="w-4 h-4" /> Gap Areas
                   </h4>
                   <ul className="space-y-2.5">
                      {result.gaps.slice(0, 3).map((g, i) => (
                         <li key={i} className="flex items-start gap-2.5">
                            <div className="w-4 h-4 rounded-full border border-amber-400 flex items-center justify-center flex-shrink-0 mt-0.5 bg-white">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                            </div>
                            <span className="text-sm text-amber-900/80 font-medium leading-tight">{g}</span>
                         </li>
                      ))}
                   </ul>
                </div>
             </div>
          </div>

        </div>

        {/* Right Column (4 cols - Fixed Widgets) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Main Match Gauge Card */}
          <div className="bg-white p-6 rounded-[24px] shadow-sm border border-slate-100 flex flex-col items-center relative overflow-hidden print:break-inside-avoid">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 z-10">Match Signal</h3>
            
            <div className="relative w-48 h-48 z-10 mb-4">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r={radius} stroke="#f1f5f9" strokeWidth="8" fill="none" />
                <circle 
                  cx="50" cy="50" r={radius} 
                  stroke={scoreColor} 
                  strokeWidth="8" 
                  fill="none" 
                  strokeDasharray={circumference} 
                  strokeDashoffset={offset} 
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out drop-shadow-sm" 
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-5xl font-extrabold text-slate-800 tracking-tight">{matchScore}</span>
                 <span className="text-sm font-medium text-slate-400">/ 100</span>
              </div>
            </div>

            <div 
              className="px-4 py-1.5 rounded-full text-sm font-bold border z-10"
              style={{ backgroundColor: `${scoreColor}15`, color: scoreColor, borderColor: `${scoreColor}30` }}
            >
               {statusText}
            </div>
          </div>

          {/* Red Flags Card */}
          <div className="bg-white rounded-[20px] shadow-sm border border-slate-100 overflow-hidden print:break-inside-avoid">
             <div className="px-5 py-4 bg-red-50/50 border-b border-red-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <AlertTriangle className="w-4 h-4 text-red-600" />
                   <h3 className="font-bold text-red-800 text-sm">Risk Signals</h3>
                </div>
                {redFlags.length > 0 && (
                  <span className="flex items-center justify-center w-5 h-5 bg-red-100 text-red-600 text-[10px] font-bold rounded-full">
                    {redFlags.length}
                  </span>
                )}
             </div>
             <div className="p-4 space-y-3">
                {redFlags.length > 0 ? (
                  redFlags.map((flag, idx) => (
                    <RedFlagItem key={idx} {...flag} />
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-6 text-center">
                     <CheckCircle2 className="w-10 h-10 text-emerald-300 mb-3" />
                     <p className="text-sm font-bold text-slate-700">Clean Profile</p>
                     <p className="text-xs text-slate-400 mt-1">No critical inconsistencies found.</p>
                  </div>
                )}
             </div>
          </div>

          {/* Recruiter Tip */}
          <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-[20px] shadow-lg p-6 text-white relative overflow-hidden group print:hidden">
             <div className="relative z-10">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4 backdrop-blur-md border border-white/10">
                   <Gauge className="w-5 h-5 text-indigo-100" />
                </div>
                <h3 className="font-bold text-lg mb-2">Agentic Suggestion</h3>
                <p className="text-sm text-indigo-100/90 leading-relaxed mb-6">
                   Use the chat assistant below to verify the <strong>{consistencyMatrix.find(c => c.score < 70)?.category || "Skill"}</strong> gaps identified in the consistency check.
                </p>
                <button 
                   onClick={onStartVerification}
                   className="w-full py-3 bg-white text-indigo-900 font-bold text-xs uppercase tracking-wider rounded-xl hover:bg-indigo-50 transition-colors shadow-md"
                >
                   Start Verification
                </button>
             </div>
             {/* Decor */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -mr-10 -mt-10"></div>
             <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -ml-10 -mb-10"></div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default AnalysisDisplay;