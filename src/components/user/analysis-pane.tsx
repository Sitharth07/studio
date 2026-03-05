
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
  History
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
  const { setIsPaneCOpen, setSelectedCitation, isPaneCOpen, userRole } = useApp();
  const [customQuery, setCustomQuery] = useState('');

  const handleCitationClick = () => {
    setSelectedCitation({
      docName: 'Trust Deed 2023',
      page: 12,
      text: 'Clause 14.2: Final Salary Definition... benefits are calculated based on the final 3 years of pensionable service.'
    });
    setIsPaneCOpen(true);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative">
      <ScrollArea className="flex-1 px-10 py-10">
        <div className="max-w-3xl mx-auto space-y-10 pb-40">
          
          {/* Answer Card 1: Standard Response */}
          <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden p-0 group hover:shadow-md transition-all">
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
            {userRole === 'admin' ? (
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
                      <TooltipContent>Mark as compliant and verified</TooltipContent>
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
            ) : (
              <div className="px-8 py-4 border-t flex items-center justify-between bg-[#f8fafc]">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AptiaOne System Extraction</p>
                <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-bold gap-2 text-muted-foreground hover:text-primary">
                  <Edit3 className="w-3.5 h-3.5" />
                  Suggest Edit
                </Button>
              </div>
            )}
          </Card>

          {/* Answer Card 2: Human Review Required */}
          <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden p-0 group hover:shadow-md transition-all">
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
                <button 
                  onClick={handleCitationClick}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 text-primary text-[10px] font-bold hover:bg-primary/10 transition-colors border border-primary/20"
                >
                  <ExternalLink className="w-3 h-3" />
                  Scheme Rules, p.8
                </button>
              </div>
            </div>

            {/* Admin Specific Conflicts */}
            {userRole === 'admin' ? (
              <div className="bg-orange-50/30 border-t px-8 py-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-orange-600 hover:bg-orange-50">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Mark Conflict
                  </Button>
                  <Button variant="ghost" size="sm" className="h-9 px-3 rounded-xl text-[10px] font-bold gap-2 text-[#4a5568] hover:bg-muted">
                    <MessageSquare className="w-3.5 h-3.5" />
                    Review Note
                  </Button>
                </div>
                <Button className="h-9 px-6 rounded-xl text-[10px] font-bold bg-primary hover:bg-primary/90 text-white shadow-md">
                  Resolve Answer
                </Button>
              </div>
            ) : (
              <div className="pt-6 px-8 pb-8 border-t flex items-center justify-between bg-[#f8fafc]">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Verification Pending</p>
                <Button variant="outline" size="sm" className="h-9 rounded-xl text-[10px] font-bold border-orange-200 text-orange-600 hover:bg-orange-50">
                  Submit for Admin Review
                </Button>
              </div>
            )}
          </Card>
        </div>
      </ScrollArea>

      {/* Bottom Query Input */}
      <div className={cn(
        "fixed bottom-10 px-10 transition-all",
        isPaneCOpen ? "right-[420px] left-[360px]" : "right-10 left-[360px]"
      )}>
        <div className="max-w-3xl mx-auto relative group">
          <Input 
            className="pl-8 pr-16 py-8 bg-white border-none shadow-2xl rounded-3xl text-sm placeholder:text-muted-foreground/50 transition-all focus:ring-2 focus:ring-primary/20"
            placeholder={userRole === 'admin' ? "Admin direct query: Ask anything about the scheme..." : "Ask a custom compliance question..."}
            value={customQuery}
            onChange={(e) => setCustomQuery(e.target.value)}
          />
          <Button 
            className="absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 p-0 rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg transition-all"
            disabled={!customQuery.trim()}
          >
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
