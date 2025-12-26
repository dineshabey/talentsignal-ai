
import React, { useRef, useState } from 'react';
import { UploadCloud, FileCheck2, Loader2, FileText, CheckCircle2 } from 'lucide-react';
import { extractTextFromFile } from '../services/fileService';

interface FileUploadProps {
  label: string;
  accept?: string;
  onFileSelect: (text: string, fileName: string) => void;
  isUploaded: boolean;
}

const FileUpload: React.FC<FileUploadProps> = ({ 
  label, 
  accept = ".pdf,.txt,.md", 
  onFileSelect, 
  isUploaded 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDivClick = () => {
    if (!isProcessing) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setError(null);
    
    if (!file) return;

    setIsProcessing(true);
    setFileName(file.name);

    try {
      const text = await extractTextFromFile(file);
      if (!text || text.trim().length === 0) {
        throw new Error("Empty file.");
      }
      onFileSelect(text, file.name);
    } catch (err: any) {
      console.error(err);
      setError("Failed to parse file.");
      setFileName(null);
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full group">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept={accept} 
        className="hidden" 
        disabled={isProcessing}
      />
      
      <div 
        onClick={handleDivClick}
        className={`
          relative overflow-hidden rounded-xl transition-all duration-300 ease-in-out cursor-pointer
          p-4 border select-none
          ${isProcessing 
            ? 'bg-slate-50 border-slate-200' 
            : isUploaded 
              ? 'bg-white border-emerald-500 shadow-sm ring-1 ring-emerald-500/20' 
              : 'bg-white border-dashed border-slate-300 hover:border-indigo-400 hover:bg-slate-50/50'
          }
        `}
      >
        <div className="flex items-start gap-3">
          <div className={`
            w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center transition-colors
            ${isUploaded ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-500'}
          `}>
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isUploaded ? (
              <FileCheck2 className="w-5 h-5" />
            ) : (
              <UploadCloud className="w-5 h-5" />
            )}
          </div>
          
          <div className="flex flex-col min-w-0 flex-1">
            {isUploaded ? (
              <>
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                    File Uploaded
                  </span>
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                </div>
                <span className="text-sm font-semibold text-slate-800 truncate" title={fileName || ''}>
                  {fileName}
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors">
                  {label}
                </span>
                <span className="text-xs text-slate-400">
                  {isProcessing ? 'Processing...' : 'PDF, TXT, or MD'}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
      
      {error && (
        <p className="mt-2 text-xs text-red-500 pl-1">{error}</p>
      )}
    </div>
  );
};

export default FileUpload;
