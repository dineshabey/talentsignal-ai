
import React, { useState } from 'react';
import { LinkedInInsight } from '../types';
import { 
  X, Linkedin, ShieldCheck, TrendingUp, Users, AlertTriangle, 
  CheckCircle2, Share2, Zap, Activity, Briefcase, FileCheck,
  BrainCircuit, ExternalLink, GraduationCap, Award, BookOpen, Quote,
  HeartHandshake, Globe, Lightbulb, Smile, Scale, ChevronDown, ChevronUp
} from 'lucide-react';

interface LinkedInAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  insight: LinkedInInsight | null;
  isLoading: boolean;
}

// --- sub-components ---

const SectionHeader: React.FC<{ icon: React.ElementType, title: string, color?: string }> = ({ icon: Icon, title, color = "text-slate-800" }) => (
  <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-slate-100">
    <div className={`p-1.5 rounded-lg bg-slate-50 border border-slate-100`}>
      <Icon className={`w-4 h-4 ${color}`} />
    </div>
    <h3 className="font-semibold text-slate-800 text-sm tracking-tight uppercase">{title}</h3>
  </div>
);

const MetricRow: React.FC<{ label: string; value: string | number; sub?: string }> = ({ label, value, sub }) => (
  <div className="flex justify-between items-end py-1">
    <span className="text-sm text-slate-500 font-medium">{label}</span>
    <div className="text-right">
      <div className="text-sm font-bold text-slate-800">{value}</div>
      {sub && <div className="text-[10px] text-slate-400">{sub}</div>}
    </div>
  </div>
);

const ProgressBar: React.FC<{ value: number; colorClass?: string; height?: string }> = ({ value, colorClass = "bg-indigo-600", height = "h-2" }) => (
  <div className={`w-full bg-slate-100 rounded-full ${height} overflow-hidden`}>
    <div 
      className={`${colorClass} ${height} rounded-full transition-all duration-700 ease-out`} 
      style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
    ></div>
  </div>
);

const MiniScoreRing: React.FC<{ score: number; label: string }> = ({ score, label }) => {
  // SVG Logic: 48px box. Center at 24. Radius 18. Stroke 4.
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 10) * circumference;
  
  const getColor = (s: number) => {
    if (s >= 8) return "text-emerald-500";
    if (s >= 6) return "text-indigo-500";
    return "text-amber-500";
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all w-full h-full">
      <div className="relative w-12 h-12 flex-shrink-0">
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 48 48">
          <circle cx="24" cy="24" r={radius} stroke="#e2e8f0" strokeWidth="4" fill="none" />
          <circle 
            cx="24" cy="24" r={radius} 
            stroke="currentColor" 
            strokeWidth="4" 
            fill="none" 
            strokeDasharray={circumference} 
            strokeDashoffset={offset} 
            strokeLinecap="round"
            className={`${getColor(score)} transition-all duration-1000 ease-out`} 
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold text-slate-700 leading-none">{score}</span>
        </div>
      </div>
      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide text-center leading-tight">
        {label}
      </span>
    </div>
  );
};

// --- Main Component ---

const LinkedInAnalysisModal: React.FC<LinkedInAnalysisModalProps> = ({ isOpen, onClose, insight, isLoading }) => {
  const [isEducationOpen, setIsEducationOpen] = useState(false);

  if (!isOpen) return null;

  const getRecommendation = (score: number) => {
    if (score >= 8.5) return { text: "Hiring Recommended: Strong Senior Candidate", color: "bg-emerald-50 text-emerald-800 border-emerald-200" };
    if (score >= 7.0) return { text: "Hiring Recommended: High Potential", color: "bg-indigo-50 text-indigo-800 border-indigo-200" };
    if (score >= 5.0) return { text: "Review Needed: Verify Skill Gaps", color: "bg-amber-50 text-amber-800 border-amber-200" };
    return { text: "High Risk: Significant Gaps Detected", color: "bg-red-50 text-red-800 border-red-200" };
  };

  const recommendation = insight ? getRecommendation(insight.talentScore) : null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-[#f8fafc] w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh] border border-white/20 ring-1 ring-black/5">
        
        {/* Sticky Container */}
        <div className="sticky top-0 z-20 shadow-sm bg-white">
          {/* Enterprise Header */}
          <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="bg-[#0077B5] p-2 rounded-lg shadow-sm shadow-blue-200">
                <Linkedin className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 tracking-tight leading-none">
                  Talent Intelligence Report
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-medium text-slate-500">AI-Verified Profile Analysis</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span className="text-[10px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-100 uppercase tracking-wide">Beta v1.3</span>
                </div>
              </div>
            </div>
            <button 
              onClick={onClose} 
              className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-2 rounded-full transition-colors focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          {/* Sticky Insight Banner */}
          {insight && recommendation && (
            <div className={`px-6 py-2.5 flex items-center justify-between border-b ${recommendation.color}`}>
               <div className="flex items-center gap-2">
                 <BrainCircuit className="w-4 h-4" />
                 <span className="text-xs font-bold uppercase tracking-wide">{recommendation.text}</span>
               </div>
               <div className="flex items-center gap-2">
                  <span className="text-[10px] font-medium opacity-80 uppercase tracking-wider">Growth Potential</span>
                  <div className="flex gap-0.5">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className={`w-1.5 h-1.5 rounded-full ${i <= Math.ceil(insight.subScores.growthMomentum/2) ? 'bg-current' : 'bg-current opacity-20'}`}></div>
                    ))}
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden scroll-smooth bg-slate-50">
          {isLoading ? (
            <div className="h-[500px] flex flex-col items-center justify-center space-y-8">
              <div className="relative flex items-center justify-center">
                <div className="absolute w-24 h-24 bg-blue-400/20 rounded-full animate-ping"></div>
                <div className="absolute w-32 h-32 bg-indigo-400/10 rounded-full animate-ping [animation-delay:0.2s]"></div>
                <div className="relative z-10 bg-white p-4 rounded-2xl shadow-xl border border-slate-100">
                  <BrainCircuit className="w-10 h-10 text-indigo-600 animate-pulse" />
                </div>
              </div>
              <div className="text-center space-y-2 max-w-xs">
                <h3 className="text-lg font-semibold text-slate-900">Constructing Profile</h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Analyzing resume signals to project professional digital footprint and behavioral traits...
                </p>
              </div>
            </div>
          ) : insight ? (
            <div className="p-6 lg:p-8 space-y-8">
              
              {/* 1. HERO SCORECARD */}
              <div className="bg-white rounded-2xl p-1 shadow-sm border border-slate-200">
                <div className="bg-slate-50/50 rounded-xl p-6 lg:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12 relative overflow-hidden">
                  
                  {/* Main Gauge */}
                  <div className="flex flex-col items-center justify-center relative z-10 lg:w-1/4 lg:border-r border-slate-200 lg:pr-8">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Overall Signal Strength</h3>
                    <div className="relative w-40 h-40">
                      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" stroke="#f1f5f9" strokeWidth="6" fill="none" />
                        <circle 
                          cx="50" cy="50" r="45" 
                          stroke="url(#gradient)" 
                          strokeWidth="6" 
                          fill="none" 
                          strokeDasharray={283} 
                          strokeDashoffset={283 - (283 * insight.talentScore / 10)} 
                          strokeLinecap="round"
                          className="drop-shadow-sm transition-all duration-1000 ease-out"
                        />
                        <defs>
                          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#6366f1" />
                            <stop offset="100%" stopColor="#a855f7" />
                          </linearGradient>
                        </defs>
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                         <span className="text-4xl font-extrabold text-slate-800 tracking-tight">{insight.talentScore}</span>
                         <span className="text-xs font-medium text-slate-400 uppercase">out of 10</span>
                      </div>
                    </div>
                  </div>

                  {/* Summary & Metrics */}
                  <div className="flex-1 flex flex-col justify-center relative z-10">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        {/* Candidate Name */}
                        <h1 className="text-2xl font-extrabold text-slate-900 mb-1 leading-tight">
                          {insight.candidateName}
                        </h1>
                        <h2 className="text-lg font-medium text-slate-600 mb-2 leading-snug">
                          {insight.professionalHeadline}
                        </h2>
                        
                        <a 
                          href={insight.foundUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0077B5] hover:text-[#005e93] transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          View Profile
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                      <MiniScoreRing label="Credibility" score={insight.subScores.credibility} />
                      <MiniScoreRing label="Comm." score={insight.subScores.communication} />
                      <MiniScoreRing label="Culture Fit" score={insight.subScores.cultureFit} />
                      <MiniScoreRing label="Trajectory" score={insight.subScores.growthMomentum} />
                    </div>

                    <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4">
                       <div className="flex items-center gap-2 mb-2">
                          <Zap className="w-4 h-4 text-blue-600" />
                          <h4 className="text-xs font-bold text-blue-700 uppercase tracking-wide">Technical Background & Executive Summary</h4>
                       </div>
                       <p className="text-sm text-slate-700 leading-relaxed">
                         "{insight.recruiterSummary}"
                       </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. ABOUT SECTION */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                <SectionHeader icon={BookOpen} title="About" color="text-slate-700" />
                <div className="prose prose-sm prose-slate max-w-none">
                  <p className="text-slate-600 leading-relaxed whitespace-pre-wrap">
                    {insight.aboutSection}
                  </p>
                </div>
              </div>

              {/* 3. MAIN GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* COLUMN LEFT */}
                <div className="space-y-8">
                  
                  {/* Career Section with HIGHLIGHTED PREDICTION */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                    <SectionHeader icon={TrendingUp} title="Trajectory & Stability" color="text-indigo-600" />
                    
                    <div className="space-y-6">
                      <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                         <div className="flex flex-col gap-2 mb-2">
                           <span className="text-xs font-semibold text-slate-500 uppercase">Pattern</span>
                           <span className="text-sm font-bold text-indigo-700 bg-indigo-50 px-2 py-1 rounded border border-indigo-100 leading-snug self-start">
                             {insight.careerTrajectory.historyPattern}
                           </span>
                         </div>
                         <div className="h-px bg-slate-200 my-3"></div>
                         <div>
                            <span className="text-xs font-semibold text-slate-500 uppercase block mb-1">Signals</span>
                            <p className="text-sm text-slate-700">{insight.careerTrajectory.leadershipSignals}</p>
                         </div>
                      </div>
                      
                      {/* HIGHLIGHTED PREDICTION BOX */}
                      <div className="relative group overflow-hidden rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 p-6 shadow-lg shadow-indigo-500/20 text-white">
                        <div className="absolute top-0 right-0 -mr-4 -mt-4 w-24 h-24 bg-white/10 rounded-full blur-xl group-hover:bg-white/20 transition-all"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="p-1.5 bg-white/20 rounded-lg backdrop-blur-sm">
                                <BrainCircuit className="w-5 h-5 text-white" />
                              </div>
                              <span className="text-xs font-bold uppercase tracking-wider text-indigo-100">AI Career Prediction</span>
                            </div>
                            <p className="text-lg font-medium leading-relaxed text-white text-shadow-sm">
                              "{insight.careerTrajectory.prediction}"
                            </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Social Contribution & Impact */}
                  {insight.socialContribution && (
                     <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-6 shadow-sm border border-teal-100/50">
                        <SectionHeader icon={HeartHandshake} title="Social Impact & Responsible Leadership" color="text-teal-700" />
                        <div className="flex items-start gap-4 mb-4">
                            <div className="flex-1">
                                <p className="text-sm text-slate-700 leading-relaxed mb-3">
                                    {insight.socialContribution.summary}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {insight.socialContribution.highlights.map((h, i) => (
                                        <span key={i} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-teal-200 rounded-md text-[11px] font-medium text-teal-800 shadow-sm">
                                            <Globe className="w-3 h-3" />
                                            {h}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col items-center justify-center bg-white p-3 rounded-xl shadow-sm border border-teal-100 min-w-[80px]">
                                <span className="text-2xl font-bold text-teal-600">{insight.socialContribution.impactScore}</span>
                                <span className="text-[10px] text-slate-400 uppercase font-bold text-center">Impact Score</span>
                            </div>
                        </div>
                        <div className="mt-4 pt-4 border-t border-teal-200/50">
                            <div className="flex items-center gap-2 mb-1">
                                 <ShieldCheck className="w-4 h-4 text-teal-700" />
                                 <h4 className="text-xs font-bold text-teal-800 uppercase">Responsible AI Leadership Assessment</h4>
                            </div>
                            <p className="text-xs text-slate-600 italic">
                                "{insight.socialContribution.responsibleAiLeadership}"
                            </p>
                        </div>
                     </div>
                  )}

                  {/* Skills & Influence */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                     <SectionHeader icon={Zap} title="Skill & Influence Intelligence" color="text-amber-500" />
                     
                     <div className="mb-6">
                       <div className="flex justify-between items-end mb-3">
                         <span className="text-sm font-semibold text-slate-700">Digital Influence Score</span>
                         <span className="text-xl font-bold text-slate-800">{insight.contentAnalysis.influenceScore}<span className="text-sm text-slate-400 font-normal">/100</span></span>
                       </div>
                       <ProgressBar value={insight.contentAnalysis.influenceScore} colorClass="bg-gradient-to-r from-amber-400 to-orange-500" height="h-2.5" />
                       <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                         {insight.contentAnalysis.mainThemes.map((theme, i) => (
                           <span key={i} className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded whitespace-nowrap">
                             #{theme}
                           </span>
                         ))}
                       </div>
                     </div>

                     <div>
                       <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold text-slate-400 uppercase">Verified Skill Profile</span>
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100 font-semibold">Depth: {insight.skillIntelligence.skillDepthScore}/10</span>
                       </div>
                       <div className="flex flex-wrap gap-2">
                         {insight.skillIntelligence.verifiedSkills.map((skill, i) => (
                           <div key={i} className="flex items-center gap-1.5 bg-white border border-slate-200 px-2.5 py-1.5 rounded-md shadow-sm">
                             <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                             <span className="text-xs font-medium text-slate-700">{skill}</span>
                           </div>
                         ))}
                       </div>
                     </div>
                  </div>

                  {/* Recommendations */}
                  {insight.recommendations && insight.recommendations.length > 0 && (
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                      <SectionHeader icon={Quote} title="Recommendations (Top Endorsements)" color="text-teal-600" />
                      <div className="space-y-4">
                        {insight.recommendations.map((rec, i) => (
                           <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 relative">
                             <Quote className="absolute top-4 left-4 w-6 h-6 text-slate-200 fill-slate-200" />
                             <p className="text-sm text-slate-600 italic leading-relaxed pl-8 mb-3">
                               "{rec.text}"
                             </p>
                             <div className="flex items-center gap-2 pl-8">
                               <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center text-teal-700 font-bold text-xs">
                                 {rec.author.charAt(0)}
                               </div>
                               <div>
                                 <h4 className="text-xs font-bold text-slate-800">{rec.author}</h4>
                                 <p className="text-[10px] text-slate-500">{rec.role}</p>
                               </div>
                             </div>
                           </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* COLUMN RIGHT */}
                <div className="space-y-8">
                   
                   {/* Education & Certifications (Collapsible) */}
                   <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                     <div 
                         className="p-6 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition-colors"
                         onClick={() => setIsEducationOpen(!isEducationOpen)}
                     >
                         <div className="flex items-center gap-2.5">
                            <div className={`p-1.5 rounded-lg bg-slate-50 border border-slate-100`}>
                              <GraduationCap className={`w-4 h-4 text-blue-600`} />
                            </div>
                            <h3 className="font-semibold text-slate-800 text-sm tracking-tight uppercase">Education & Licenses</h3>
                         </div>
                         <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                            <span>{isEducationOpen ? 'Hide' : 'Show Details'}</span>
                            {isEducationOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                         </div>
                     </div>
                     
                     {isEducationOpen && (
                        <div className="px-6 pb-6 pt-0 space-y-6 animate-in slide-in-from-top-1 border-t border-slate-50 mt-2">
                           {/* Education List */}
                           <div className="space-y-4 mt-4">
                             {insight.education && insight.education.length > 0 ? (
                                insight.education.map((edu, i) => (
                                  <div key={i} className="flex gap-3">
                                    <div className="mt-1 min-w-[32px] h-8 bg-blue-50 rounded flex items-center justify-center border border-blue-100">
                                      <GraduationCap className="w-4 h-4 text-blue-500" />
                                    </div>
                                    <div>
                                      <h4 className="text-sm font-bold text-slate-800 leading-snug">{edu.school}</h4>
                                      <p className="text-xs text-slate-600">{edu.degree}</p>
                                      <span className="text-[10px] text-slate-400">{edu.year}</span>
                                    </div>
                                  </div>
                                ))
                             ) : (
                               <p className="text-xs text-slate-400 italic">No education details found.</p>
                             )}
                           </div>

                           {/* Divider */}
                           {(insight.certifications && insight.certifications.length > 0) && (
                             <div className="h-px bg-slate-100"></div>
                           )}

                           {/* Certs List (Enhanced UI) */}
                           <div className="space-y-4">
                              {insight.certifications && insight.certifications.length > 0 && (
                                <div className="space-y-3">
                                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2 flex items-center gap-2">
                                    <Award className="w-3 h-3" />
                                    Licenses & Certifications
                                  </h4>
                                  <div className="grid grid-cols-1 gap-3">
                                    {insight.certifications.map((cert, i) => (
                                      <div key={i} className="flex items-center gap-3 p-3 bg-amber-50/50 rounded-xl border border-amber-100/50 hover:bg-amber-50 transition-colors">
                                        <div className="min-w-[40px] h-10 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center shadow-sm border border-white">
                                          <Award className="w-5 h-5 text-amber-600" />
                                        </div>
                                        <div className="flex-1">
                                          <h4 className="text-sm font-bold text-slate-800 leading-snug">{cert.name}</h4>
                                          <div className="flex justify-between items-center mt-0.5">
                                            <p className="text-xs text-slate-600 font-medium">{cert.issuer}</p>
                                            <span className="text-[10px] text-slate-400 font-medium bg-white px-1.5 py-0.5 rounded border border-slate-100">
                                              {cert.year}
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                           </div>
                        </div>
                     )}
                   </div>

                   {/* Brand Analysis */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                    <SectionHeader icon={Users} title="Brand Archetype & Traits" color="text-purple-600" />
                    
                    <div className="flex items-center justify-between mb-6 bg-purple-50 rounded-lg p-4 border border-purple-100">
                      <div>
                        <span className="text-xs text-purple-600 font-bold uppercase block mb-1">Primary Archetype</span>
                        <span className="text-lg font-bold text-slate-800">{insight.brandAnalysis.archetype}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-purple-600 font-bold uppercase block mb-1">Style</span>
                        <span className="text-sm font-medium text-slate-700">{insight.brandAnalysis.postingStyle}</span>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {insight.brandAnalysis.behavioralTraits.map((trait, i) => (
                        <div key={i}>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-slate-700">{trait.name}</span>
                            <span className="text-xs font-bold text-slate-500">{trait.score}/10</span>
                          </div>
                          <ProgressBar value={trait.score * 10} colorClass="bg-purple-500" height="h-1.5" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Personality & Work Style (New) */}
                  {insight.personality && (
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                      <SectionHeader icon={Smile} title="Personality & Work Style" color="text-pink-600" />
                      <div className="space-y-4">
                        <div className="bg-pink-50 p-4 rounded-lg border border-pink-100">
                          <h4 className="text-xs font-bold text-pink-700 uppercase mb-1">Team Behavior</h4>
                          <p className="text-sm text-slate-700">{insight.personality.teamBehavior}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Communication</h4>
                            <p className="text-sm font-medium text-slate-700">{insight.personality.communicationStyle}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-slate-400 uppercase mb-1">Culture Note</h4>
                            <p className="text-sm font-medium text-slate-700">{insight.personality.culturalFitNote}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Consistency & Risk (Updated) */}
                  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
                    <SectionHeader icon={ShieldCheck} title="Verification & Consistency" color="text-emerald-600" />
                    
                    <div className="space-y-5">
                      <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                        <div>
                          <MetricRow label="Skills Alignment" value={`${insight.consistencyCheck.skillsMatch}%`} />
                          <ProgressBar value={insight.consistencyCheck.skillsMatch} colorClass="bg-emerald-500" height="h-1.5" />
                        </div>
                        <div>
                          <MetricRow label="Role Chronology" value={`${insight.consistencyCheck.roleChronologyMatch}%`} />
                          <ProgressBar value={insight.consistencyCheck.roleChronologyMatch} colorClass={insight.consistencyCheck.roleChronologyMatch > 70 ? "bg-emerald-500" : "bg-amber-500"} height="h-1.5" />
                        </div>
                        <div>
                          <MetricRow label="Experience" value={`${insight.consistencyCheck.experienceMatch}%`} />
                          <ProgressBar value={insight.consistencyCheck.experienceMatch} colorClass="bg-emerald-500" height="h-1.5" />
                        </div>
                        <div>
                          <MetricRow label="Achievements" value={`${insight.consistencyCheck.achievementsMatch}%`} />
                          <ProgressBar value={insight.consistencyCheck.achievementsMatch} colorClass="bg-emerald-500" height="h-1.5" />
                        </div>
                      </div>

                      {insight.redFlags.length > 0 ? (
                        <div className="mt-6 bg-red-50 rounded-lg border border-red-100 overflow-hidden">
                          <div className="bg-red-100/50 px-4 py-2 flex items-center gap-2 border-b border-red-100">
                            <AlertTriangle className="w-4 h-4 text-red-600" />
                            <span className="text-xs font-bold text-red-700 uppercase">Risk Factors Detected</span>
                          </div>
                          <ul className="p-4 space-y-2">
                            {insight.redFlags.map((flag, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0"></span>
                                <span className="text-sm text-red-800 leading-snug">{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                         <div className="mt-4 p-4 bg-emerald-50 rounded-lg border border-emerald-100 flex items-center gap-3">
                           <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                           <span className="text-sm font-medium text-emerald-800">No critical inconsistencies detected.</span>
                         </div>
                      )}
                    </div>
                  </div>

                </div>
              </div>

            </div>
          ) : (
            <div className="h-full flex items-center justify-center">
              <div className="text-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm max-w-md">
                <AlertTriangle className="w-10 h-10 text-red-500 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-800 mb-2">Analysis Unavailable</h3>
                <p className="text-sm text-slate-500">
                  We could not generate a profile analysis at this time. This may be due to insufficient resume data or service connectivity issues.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-6 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg text-sm transition-colors"
                >
                  Close Report
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Enterprise Footer */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex justify-between items-center text-[10px] uppercase tracking-wider text-slate-400 font-medium">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3 h-3 text-slate-400" />
            <span>Encrypted • GDPR Compliant • AI-Verified</span>
          </div>
          <span>Confidential • Internal Use Only</span>
        </div>

      </div>
    </div>
  );
};

export default LinkedInAnalysisModal;
