"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Progress } from '@/components/ui/progress';
import { 
  Sparkles, 
  AlertCircle, 
  Edit3, 
  ExternalLink, 
  ArrowRight,
  CheckCircle2,
  Clock,
  ThumbsUp,
  MessageSquare,
  AlertTriangle,
  History,
  ShieldCheck,
  FileText,
  ChevronDown
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { cn } from '@/lib/utils';
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function AnalysisPane() {
  const { setIsPaneCOpen, setSelectedCitation, userRole, hasResults, setHasResults } = useApp();
  const [customQuery, setCustomQuery] = useState('');

  const handleCitationClick = () => {
    setSelectedCitation({
      docName: 'Trust Deed 2023',
      page: 12,
      text: 'Clause 14.2: Final Salary Definition... benefits are calculated based on the final 3 years of pensionable service.'
    });
    setIsPaneCOpen(true);
  };

  const handleRunCustomQuery = () => {
    if (customQuery.trim()) {
      setHasResults(true);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative overflow-hidden">
      {/* Independent Scrollable Conversation History */}
      <ScrollArea className="flex-1">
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
              {/* Analysis Result Card 1: Normal Retirement Age */}
              <Card className="border border-border/50 shadow-sm rounded-[2rem] bg-white overflow-hidden p-0 group hover:shadow-md transition-all animate-in slide-in-from-bottom-4 duration-500">
                <div className="p-8 space-y-8">
                  {/* 1. Question Section */}
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Question</p>
                    <h3 className="text-xl font-bold text-[#1a2b3c]">What is the Normal Retirement Age?</h3>
                  </div>

                  {/* 2. Short Answer (Key Insight) */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Short Answer</p>
                    <div className="inline-flex flex-col items-start px-8 py-6 bg-primary/5 border border-primary/10 rounded-2xl min-w-[120px]">
                      <span className="text-4xl font-black text-primary leading-none">65</span>
                    </div>
                  </div>

                  {/* 3. Detailed Explanation */}
                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Explanation</p>
                    <div className="p-6 bg-[#f8fafc] rounded-2xl border border-border/30">
                      <p className="text-[14px] text-[#2d3748] leading-relaxed font-medium">
                        The Normal Retirement Age for a member is defined as the last day of the month in which the member attains age 65. This is specified in the context of the pension scheme's rules, indicating that retirement benefits are typically calculated based on this age milestone.
                      </p>
                    </div>
                  </div>

                  {/* 4. Confidence Score */}
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-primary" />
                        <p className="text-[11px] font-bold text-[#1a2b3c] uppercase tracking-wider">Confidence Score</p>
                      </div>
                      <span className="text-[12px] font-black text-primary">92%</span>
                    </div>
                    <Progress value={92} className="h-1.5 bg-primary/10" />
                  </div>

                  {/* 5. Sources Section */}
                  <div className="space-y-3 pt-4 border-t border-border/30">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Sources</p>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        onClick={handleCitationClick}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1a2b3c] text-[11px] font-bold hover:bg-muted/50 transition-all border border-border/80 shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        Trust Deed – Section 4.2
                      </button>
                      <button 
                        onClick={handleCitationClick}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1a2b3c] text-[11px] font-bold hover:bg-muted/50 transition-all border border-border/80 shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        Scheme Rules Document – Page 18
                      </button>
                    </div>
                  </div>
                </div>

                {userRole === 'admin' && (
                  <div className="bg-[#f8fafc] border-t px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-emerald-600 hover:bg-emerald-50">
                        <ThumbsUp className="w-3.5 h-3.5" />
                        Approve
                      </Button>
                      <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-[#4a5568] hover:bg-muted">
                        <MessageSquare className="w-3.5 h-3.5" />
                        Comment
                      </Button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl text-muted-foreground hover:text-primary">
                        <History className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-primary hover:bg-primary/5">
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit Logic
                      </Button>
                    </div>
                  </div>
                )}
              </Card>

              {/* Analysis Result Card 2: Date Accrual Ceased */}
              <Card className="border border-border/50 shadow-sm rounded-[2rem] bg-white overflow-hidden p-0 group hover:shadow-md transition-all animate-in slide-in-from-bottom-4 delay-150 duration-500">
                <div className="p-8 space-y-8">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Question</p>
                    <h3 className="text-xl font-bold text-[#1a2b3c]">When did benefit accrual cease?</h3>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Short Answer</p>
                    <div className="inline-flex flex-col items-start px-8 py-6 bg-orange-50 border border-orange-100 rounded-2xl min-w-[120px]">
                      <span className="text-4xl font-black text-orange-600 leading-none">31/03/2012</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Explanation</p>
                    <div className="p-6 bg-orange-50/20 rounded-2xl border border-orange-100/50">
                      <p className="text-[14px] text-[#2d3748] leading-relaxed font-medium">
                        The document suggests accrual ceased on 31/03/2012 for the majority of members. However, Clause 9.1 mentions an extension for a subset of members covered under the 2011 agreement. Human review is recommended for these specific edge cases.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-orange-500" />
                        <p className="text-[11px] font-bold text-[#1a2b3c] uppercase tracking-wider">Confidence Score</p>
                      </div>
                      <span className="text-[12px] font-black text-orange-600">68%</span>
                    </div>
                    <Progress value={68} className="h-1.5 bg-orange-100 [&>div]:bg-orange-500" />
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/30">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Sources</p>
                    <div className="flex flex-wrap gap-2">
                      <button 
                        onClick={handleCitationClick}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#1a2b3c] text-[11px] font-bold hover:bg-muted/50 transition-all border border-border/80 shadow-sm"
                      >
                        <FileText className="w-3.5 h-3.5 text-orange-500" />
                        Trust Deed 2023, p.45
                      </button>
                    </div>
                  </div>
                </div>

                {userRole === 'admin' && (
                  <div className="bg-orange-50/30 border-t px-8 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-orange-600 hover:bg-orange-100">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Mark Conflict
                      </Button>
                    </div>
                    <Button className="h-9 px-6 rounded-xl text-[10px] font-bold bg-[#1a2b3c] hover:bg-[#1a2b3c]/90 text-white shadow-md active:scale-95 transition-all">
                      Resolve Answer
                    </Button>
                  </div>
                )}
              </Card>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Permanently Fixed Chat Input Bar */}
      <div className="p-8 bg-gradient-to-t from-[#f4f7f9] via-[#f4f7f9] to-transparent border-t border-border/50 shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.05)] z-20">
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
