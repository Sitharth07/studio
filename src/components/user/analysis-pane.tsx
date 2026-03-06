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
} from 'lucide-react';
import { useApp } from '@/lib/store';

interface AnalysisResult {
  id: string;
  title: string;
  shortAnswer: string;
  explanation: string;
  confidence: number;
  sources: { name: string; page: number; text: string }[];
}

const MOCK_RESULTS: AnalysisResult[] = [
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
  const [customQuery, setCustomQuery] = useState('');

  const handleSourceClick = (docName: string, page: number, text: string) => {
    addTab({ docName, page, text });
  };

  const handleRunCustomQuery = () => {
    if (customQuery.trim()) {
      setHasResults(true);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative overflow-hidden">
      {/* Scrollable Conversation History */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-4 px-6 py-8">
          
          {!hasResults ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700 h-full min-h-[400px]">
              <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-[#1a2b3c] mb-2 tracking-tight">Ready for Analysis</h2>
              <p className="text-muted-foreground text-xs font-medium max-w-sm leading-relaxed">
                Select questions from the library on the left or type a custom query below to start extracting scheme insights.
              </p>
            </div>
          ) : (
            <div className="space-y-4 pb-10">
              {MOCK_RESULTS.map((result) => (
                <Card key={result.id} className="border border-border/40 shadow-sm rounded-xl bg-white overflow-hidden p-5 space-y-3 group hover:shadow-md transition-all animate-in slide-in-from-bottom-2 duration-300">
                  
                  {/* 1. Question Title */}
                  <h2 className="text-[10px] font-black text-[#1a2b3c] uppercase tracking-[0.12em] leading-none">
                    {result.title}
                  </h2>

                  {/* 2. Direct Answer Section */}
                  <div className="bg-primary/5 border border-primary/10 rounded-lg p-3 space-y-1">
                    <p className="text-[8px] font-bold text-primary/70 uppercase tracking-widest">
                      Direct Answer
                    </p>
                    <div className="text-2xl font-black text-[#1a2b3c] tracking-tight">{result.shortAnswer}</div>
                  </div>

                  {/* 3. Detailed Explanation */}
                  <div className="space-y-1.5">
                    <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Explanation</p>
                    <p className="text-[12px] text-[#2d3748] leading-relaxed font-medium">
                      {result.explanation}
                    </p>
                  </div>

                  {/* 4. Sources Section */}
                  <div className="space-y-2 pt-2 border-t border-border/20">
                    <p className="text-[8px] font-bold text-muted-foreground uppercase tracking-widest">Sources</p>
                    <div className="flex flex-wrap gap-1.5">
                      {result.sources.map((source, idx) => (
                        <button 
                          key={idx}
                          onClick={() => handleSourceClick(source.name, source.page, source.text)}
                          className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-white text-[#1a2b3c] text-[9px] font-bold hover:bg-muted/50 transition-all border border-border/60 shadow-sm"
                        >
                          <FileText className="w-2.5 h-2.5 text-primary" />
                          {source.name} – P.{source.page}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* 5. Confidence Score & Admin Actions */}
                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-border/10">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3 h-3 text-primary" />
                        <span className="text-[9px] font-bold text-[#1a2b3c] uppercase tracking-wider">Confidence Score: {result.confidence}%</span>
                      </div>
                      <Progress value={result.confidence} className="w-16 h-1 bg-primary/10" />
                    </div>

                    {userRole === 'admin' && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="h-7 px-2 rounded-md text-[8px] font-bold gap-1.5 text-primary border-primary/20 hover:bg-primary/5"
                      >
                        <Edit3 className="w-2.5 h-2.5" />
                        Edit Answer
                      </Button>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Permanently Fixed Chat Input Bar */}
      <div className="shrink-0 p-6 bg-gradient-to-t from-[#f4f7f9] via-[#f4f7f9] to-transparent border-t border-border/50 shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-3xl mx-auto relative group">
          <Input 
            className="pl-6 pr-14 py-6 bg-white border-none shadow-xl rounded-2xl text-xs placeholder:text-muted-foreground/50 transition-all focus-visible:ring-2 focus-visible:ring-primary/20 h-14"
            placeholder={userRole === 'admin' ? "Admin: Query the scheme knowledge base..." : "Ask a custom compliance question..."}
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunCustomQuery()}
          />
          <Button 
            className="absolute right-2.5 top-1/2 -translate-y-1/2 h-10 w-10 p-0 rounded-xl bg-primary hover:bg-primary/90 text-white shadow-lg transition-all active:scale-90 disabled:bg-muted-foreground/20"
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
