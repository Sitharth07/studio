
"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { 
  ShieldCheck, 
  Edit3, 
  ArrowRight,
  FileText,
  Copy,
  Check,
  Save,
  X
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

interface AnalysisResult {
  id: string;
  title: string;
  shortAnswer: string;
  explanation: string;
  confidence: number;
  sources: { name: string; page: number; text: string }[];
}

const INITIAL_RESULTS: AnalysisResult[] = [
  {
    id: 'res1',
    title: 'NORMAL RETIREMENT AGE',
    shortAnswer: '65',
    explanation: 'The Normal Retirement Age for members of the scheme is generally defined as age 65, specifically stated as the last day of the month in which the member attains this age. This is specified in the context of the pension scheme\'s rules, indicating that retirement benefits are typically calculated based on this age milestone.',
    confidence: 92,
    sources: [
      { name: 'Trust Deed 2023', page: 12, text: 'Clause 14.2: Final Salary Definition... benefits are calculated based on the final 3 years of pensionable service.' },
      { name: 'Scheme Rules Document', page: 18, text: 'Page 18: Standard retirement ages defined. The Normal Retirement Age for a member is age 65.' }
    ]
  },
  {
    id: 'res2',
    title: 'MINIMUM RETIREMENT AGE',
    shortAnswer: '55',
    explanation: 'The Minimum Retirement Age for the main UK scheme is not explicitly stated in the provided context. However, it is implied that a member must have reached the Minimum Pension Age to retire early, which typically aligns with age 55 in the UK. There are no specific jurisdictional differences mentioned for the Channel Islands in the provided context.',
    confidence: 88,
    sources: [
      { name: 'Trust Deed 2023', page: 14, text: 'Early retirement is subject to the Minimum Pension Age as defined by the Finance Act 2004.' }
    ]
  }
];

export function AnalysisPane() {
  const { addTab, userRole, hasResults, setHasResults } = useApp();
  const { toast } = useToast();
  const [customQuery, setCustomQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [results, setResults] = useState<AnalysisResult[]>(INITIAL_RESULTS);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleSourceClick = (docName: string, page: number, text: string) => {
    addTab({ docName, page, text });
  };

  const handleRunCustomQuery = () => {
    if (customQuery.trim()) {
      setHasResults(true);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast({
      title: "Copied",
      description: "Direct answer copied to clipboard.",
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const startEditing = (result: AnalysisResult) => {
    setEditingId(result.id);
    setEditValue(result.shortAnswer);
  };

  const saveEdit = (id: string) => {
    setResults(prev => prev.map(r => r.id === id ? { ...r, shortAnswer: editValue } : r));
    setEditingId(null);
    toast({
      title: "Answer Updated",
      description: "The direct answer has been modified successfully.",
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative overflow-hidden">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-2xl mx-auto space-y-4 px-6 py-8">
          
          {!hasResults ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700 h-full min-h-[400px]">
              <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-[#1a2b3c] mb-2 tracking-tight">Ready for Analysis</h2>
              <p className="text-muted-foreground text-xs font-medium max-w-sm leading-relaxed">
                Select checks from the library on the left or type a custom query below to start extracting scheme insights.
              </p>
            </div>
          ) : (
            <div className="space-y-6 pb-10">
              {results.map((result) => (
                <Card key={result.id} className="border border-border/40 shadow-sm rounded-xl bg-white overflow-hidden p-6 space-y-5 group hover:shadow-md transition-all animate-in slide-in-from-bottom-2 duration-300">
                  
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-[13px] font-black text-[#1a2b3c] uppercase tracking-[0.12em] leading-tight">
                      {result.title}
                    </h2>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold text-[#1a2b3c] uppercase tracking-wider">Confidence Score: {result.confidence}%</span>
                      </div>
                      <Progress value={result.confidence} className="w-20 h-1.5 bg-primary/10" />
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[9px] font-bold text-primary/70 uppercase tracking-widest">
                        Direct Answer
                      </p>
                      <div className="flex items-center gap-2">
                        {editingId === result.id ? (
                          <div className="flex items-center gap-1">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-7 w-7 p-0 rounded-lg text-emerald-600 hover:bg-emerald-50"
                              onClick={() => saveEdit(result.id)}
                            >
                              <Save className="w-3.5 h-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-7 w-7 p-0 rounded-lg text-rose-600 hover:bg-rose-50"
                              onClick={() => setEditingId(null)}
                            >
                              <X className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        ) : (
                          <>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="h-7 px-2.5 rounded-lg text-[10px] font-bold gap-1.5 border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 transition-all shadow-none"
                              onClick={() => handleCopy(result.shortAnswer, result.id)}
                            >
                              {copiedId === result.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              {copiedId === result.id ? 'Copied' : 'Copy'}
                            </Button>
                            {userRole === 'admin' && (
                              <Button 
                                variant="outline" 
                                size="sm" 
                                className="h-7 px-2.5 rounded-lg text-[10px] font-bold gap-1.5 border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 transition-all shadow-none"
                                onClick={() => startEditing(result)}
                              >
                                <Edit3 className="w-3 h-3" />
                                Edit Answer
                              </Button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                    {editingId === result.id ? (
                      <Input 
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="text-3xl font-black text-[#1a2b3c] tracking-tight bg-white border-primary/20 h-14"
                        autoFocus
                      />
                    ) : (
                      <div className="text-3xl font-black text-[#1a2b3c] tracking-tight">{result.shortAnswer}</div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Explanation</p>
                    <p className="text-[13px] text-[#2d3748] leading-relaxed font-medium">
                      {result.explanation}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/20">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Sources</p>
                    <div className="flex flex-wrap gap-2">
                      {result.sources.map((source, idx) => (
                        <button 
                          key={idx}
                          onClick={() => handleSourceClick(source.name, source.page, source.text)}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-[#1a2b3c] text-[10px] font-bold hover:bg-muted/50 transition-all border border-border/60 shadow-sm"
                        >
                          <FileText className="w-3 h-3 text-primary" />
                          {source.name} – P.{source.page}
                        </button>
                      ))}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="shrink-0 p-6 bg-gradient-to-t from-[#f4f7f9] via-[#f4f7f9] to-transparent border-t border-border/50 shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-2xl mx-auto relative group">
          <Input 
            className="pl-6 pr-14 py-6 bg-white border-none shadow-xl rounded-2xl text-xs placeholder:text-muted-foreground/50 transition-all focus-visible:ring-2 focus-visible:ring-primary/20 h-14"
            placeholder={userRole === 'admin' ? "Admin: Query the scheme knowledge base..." : "Ask a custom compliance question..."}
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunCustomQuery()}
          />
          <Button 
            className="absolute right-2.5 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg transition-all active:scale-95 disabled:bg-muted-foreground/20"
            disabled={!customQuery.trim()}
            onClick={handleRunCustomQuery}
          >
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
