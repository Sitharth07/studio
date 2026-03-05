
"use client";

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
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
  Search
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
  const { setIsPaneCOpen, setSelectedCitation, isPaneCOpen, userRole, hasResults, setHasResults } = useApp();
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

  if (!hasResults) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center h-full bg-[#f4f7f9] p-10 text-center animate-in fade-in duration-700">
        <div className="w-24 h-24 bg-primary/10 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner shadow-primary/5">
          <ShieldCheck className="w-12 h-12 text-primary" />
        </div>
        <h2 className="text-3xl font-black text-[#1a2b3c] mb-4 tracking-tight">Ready for Analysis</h2>
        <p className="text-muted-foreground font-medium max-w-md leading-relaxed mb-10">
          Select questions from the library on the left or type a custom query below to start the compliance check.
        </p>
        
        <div className="w-full max-w-xl relative group">
          <Input 
            className="pl-12 pr-16 py-8 bg-white border-none shadow-2xl rounded-3xl text-sm placeholder:text-muted-foreground/50 transition-all focus:ring-2 focus:ring-primary/20 h-16"
            placeholder="Ask a custom compliance question..."
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunCustomQuery()}
          />
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/40" />
          <Button 
            className="absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 p-0 rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg transition-all"
            disabled={!customQuery.trim()}
            onClick={handleRunCustomQuery}
          >
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>

        <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl w-full">
          <div className="p-6 bg-white rounded-3xl shadow-sm border border-border/40 text-left">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <p className="text-xs font-bold text-[#1a2b3c] mb-1">High Precision</p>
            <p className="text-[10px] text-muted-foreground leading-normal">Optimized extraction from trust deeds and technical rules.</p>
          </div>
          <div className="p-6 bg-white rounded-3xl shadow-sm border border-border/40 text-left">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
              <ExternalLink className="w-5 h-5 text-primary" />
            </div>
            <p className="text-xs font-bold text-[#1a2b3c] mb-1">Direct Citations</p>
            <p className="text-[10px] text-muted-foreground leading-normal">Every answer is backed by verifiable document source text.</p>
          </div>
          <div className="p-6 bg-white rounded-3xl shadow-sm border border-border/40 text-left">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <AlertCircle className="w-5 h-5 text-orange-600" />
            </div>
            <p className="text-xs font-bold text-[#1a2b3c] mb-1">Risk Detection</p>
            <p className="text-[10px] text-muted-foreground leading-normal">Automatic flagging of non-standard responses for review.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative overflow-hidden">
      <ScrollArea className="flex-1 h-full">
        <div className="max-w-4xl mx-auto space-y-10 px-10 py-10 pb-40">
          
          {/* Answer Card 1: Standard Response */}
          <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden p-0 group hover:shadow-md transition-all animate-in slide-in-from-bottom-4 duration-500">
            <div className="px-8 py-6 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1a2b3c]">Normal Retirement Age</h3>
                </div>
                <div className="flex items-center gap-3">
                  <Badge className="bg-emerald-100 text-emerald-600 hover:bg-emerald-100 border-none px-3 py-1 font-bold text-[9px] uppercase tracking-wider flex items-center gap-1.5">
                    <CheckCircle2 className="w-3 h-3" />
                    High Confidence
                  </Badge>
                  {userRole === 'admin' && (
                    <Badge variant="outline" className="text-[9px] font-bold border-emerald-200 text-emerald-600 px-2 uppercase tracking-tight">
                      VERIFIED
                    </Badge>
                  )}
                </div>
              </div>

              <div className="p-6 bg-muted/20 rounded-2xl border border-border/50">
                <p className="text-[15px] text-[#2d3748] leading-relaxed font-medium">
                  The Normal Retirement Age is defined as <span className="text-primary font-bold">65</span> for all members after the 2023 amendment.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button 
                  onClick={handleCitationClick}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 text-primary text-[10px] font-bold hover:bg-primary/10 transition-colors border border-primary/20"
                >
                  <ExternalLink className="w-3 h-3" />
                  Trust Deed 2023, p.12
                </button>
              </div>
            </div>

            {/* Contextual Admin Controls */}
            {userRole === 'admin' && (
              <div className="bg-[#f8fafc] border-t px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-emerald-600 hover:bg-emerald-50">
                          <ThumbsUp className="w-3.5 h-3.5" />
                          Approve
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>Mark as compliant</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>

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

          {/* Answer Card 2: Human Review Required */}
          <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden p-0 group hover:shadow-md transition-all animate-in slide-in-from-bottom-4 delay-150 duration-500">
            <div className="bg-orange-500 px-8 py-2.5 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-white" />
              <p className="text-[10px] font-bold text-white uppercase tracking-widest">Non-Standard Response: Human Review Required</p>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#1a2b3c]">Date Accrual Ceased</h3>
                <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-100 border-none px-3 py-1 font-bold text-[9px] uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3 h-3" />
                  Medium Confidence
                </Badge>
              </div>

              <div className="p-6 bg-orange-50/50 rounded-2xl border border-orange-200/50">
                <p className="text-[15px] text-[#2d3748] leading-relaxed font-medium">
                  The document suggests accrual ceased on <span className="text-orange-600 font-bold underline decoration-orange-300">31/03/2012</span>, however, Clause 9.1 mentions an extension for a subset of members.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                <button 
                  onClick={handleCitationClick}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 text-primary text-[10px] font-bold hover:bg-primary/10 transition-colors border border-primary/20"
                >
                  <ExternalLink className="w-3 h-3" />
                  Trust Deed 2023, p.45
                </button>
              </div>
            </div>

            {/* Admin Controls for Conflict */}
            {userRole === 'admin' && (
              <div className="bg-orange-50/30 border-t px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-orange-600 hover:bg-orange-50">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Mark Conflict
                  </Button>
                </div>
                <Button className="h-9 px-6 rounded-xl text-[10px] font-bold bg-primary hover:bg-primary/90 text-white shadow-md">
                  Resolve Answer
                </Button>
              </div>
            )}
          </Card>
        </div>
      </ScrollArea>

      {/* Unified Chat Input */}
      <div className={cn(
        "absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-4xl px-10 transition-all duration-300",
        isPaneCOpen ? "pr-[430px]" : ""
      )}>
        <div className="relative group">
          <Input 
            className="pl-8 pr-16 py-8 bg-white border-none shadow-2xl rounded-3xl text-sm placeholder:text-muted-foreground/50 transition-all focus:ring-2 focus:ring-primary/20 h-16"
            placeholder={userRole === 'admin' ? "Admin: Query the scheme knowledge base..." : "Ask a custom compliance question..."}
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRunCustomQuery()}
          />
          <Button 
            className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 p-0 rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg transition-all"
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
