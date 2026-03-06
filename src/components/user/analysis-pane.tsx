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
  History,
  FileText,
} from 'lucide-react';
import { useApp } from '@/lib/store';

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
        <div className="max-w-4xl mx-auto space-y-8 px-10 py-10">
          
          {!hasResults ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700 h-full min-h-[400px]">
              <div className="w-20 h-20 bg-primary/10 rounded-[2.5rem] flex items-center justify-center mb-6">
                <ShieldCheck className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-[#1a2b3c] mb-2 tracking-tight">Ready for Analysis</h2>
              <p className="text-muted-foreground text-sm font-medium max-w-sm leading-relaxed">
                Select questions from the library on the left or type a custom query below to start extracting scheme insights.
              </p>
            </div>
          ) : (
            <div className="space-y-8 pb-10">
              {/* Analysis Result Card */}
              <Card className="border border-border/40 shadow-sm rounded-3xl bg-white overflow-hidden p-8 space-y-6 group hover:shadow-md transition-all animate-in slide-in-from-bottom-4 duration-500">
                
                {/* 1. Question Title */}
                <h2 className="text-[12px] font-black text-primary uppercase tracking-[0.15em] leading-none">
                  Normal Retirement Age
                </h2>

                {/* 2. Direct Answer Section */}
                <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6 space-y-2">
                  <p className="text-[10px] font-bold text-primary/70 uppercase tracking-widest">
                    Direct Answer
                  </p>
                  <div className="text-4xl font-black text-[#1a2b3c] tracking-tight">65</div>
                </div>

                {/* 3. Detailed Explanation */}
                <div className="space-y-3">
                  <p className="text-[14px] text-[#2d3748] leading-relaxed font-medium">
                    The Normal Retirement Age for members of the scheme is generally defined as age 65, specifically stated as the last day of the month in which the member attains this age. However, it is noted that some members may have a Normal Retirement Age of 60, depending on their category. This is referenced in the scheme documents, particularly in chunk_296 and chunk_007.
                  </p>
                </div>

                {/* 4. Sources Section */}
                <div className="space-y-3 pt-4 border-t border-border/30">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Sources</p>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      onClick={() => handleSourceClick('Trust Deed 2023', 12, 'Clause 14.2: Final Salary Definition... benefits are calculated based on the final 3 years of pensionable service.')}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1a2b3c] text-[11px] font-bold hover:bg-muted/50 transition-all border border-border/80 shadow-sm"
                    >
                      <FileText className="w-3.5 h-3.5 text-primary" />
                      Trust Deed – Section 4.2
                    </button>
                    <button 
                      onClick={() => handleSourceClick('Scheme Rules Document', 18, 'Page 18: Standard retirement ages defined. The Normal Retirement Age for a member is age 65.')}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1a2b3c] text-[11px] font-bold hover:bg-muted/50 transition-all border border-border/80 shadow-sm"
                    >
                      <FileText className="w-3.5 h-3.5 text-primary" />
                      Scheme Rules Document – Page 18
                    </button>
                  </div>
                </div>

                {/* 5. Confidence Score & Admin Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border/10">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span className="text-[11px] font-bold text-[#1a2b3c] uppercase tracking-wider">Confidence Score: 92%</span>
                    </div>
                    <Progress value={92} className="w-24 h-1.5 bg-primary/10" />
                  </div>

                  {userRole === 'admin' && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="h-9 px-4 rounded-xl text-[10px] font-bold gap-2 text-primary border-primary/20 hover:bg-primary/5 ml-auto"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit Answer
                    </Button>
                  )}
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>

      {/* Permanently Fixed Chat Input Bar */}
      <div className="shrink-0 p-8 bg-gradient-to-t from-[#f4f7f9] via-[#f4f7f9] to-transparent border-t border-border/50 shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-4xl mx-auto relative group">
          <Input 
            className="pl-8 pr-16 py-8 bg-white border-none shadow-2xl rounded-3xl text-sm placeholder:text-muted-foreground/50 transition-all focus-visible:ring-2 focus-visible:ring-primary/20 h-16"
            placeholder={userRole === 'admin' ? "Admin: Query the scheme knowledge base..." : "Ask a custom compliance question..."}
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunCustomQuery()}
          />
          <Button 
            className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 p-0 rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg transition-all active:scale-90 disabled:bg-muted-foreground/20"
            disabled={!customQuery.trim()}
            onClick={handleRunCustomQuery}
          >
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
