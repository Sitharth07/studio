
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
  Clock
} from 'lucide-react';
import { useApp } from '@/lib/store';
import { cn } from '@/lib/utils';

export function AnalysisPane() {
  const { setIsPaneCOpen, setSelectedCitation, isPaneCOpen } = useApp();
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
        <div className="max-w-3xl mx-auto space-y-10 pb-32">
          
          {/* Answer Card 1: Standard Response */}
          <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden p-8 space-y-6 group hover:shadow-md transition-all">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-[#1a2b3c]">Normal Retirement Age</h3>
              </div>
              <Badge className="bg-emerald-100 text-emerald-600 hover:bg-emerald-100 border-none px-3 py-1 font-bold text-[9px] uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-3 h-3" />
                High Confidence
              </Badge>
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

            <div className="pt-6 border-t flex items-center justify-between">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AptiaOne System Extraction</p>
              <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-bold gap-2 text-muted-foreground hover:text-primary">
                <Edit3 className="w-3.5 h-3.5" />
                Edit Answer
              </Button>
            </div>
          </Card>

          {/* Answer Card 2: Human Review Required */}
          <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden group hover:shadow-md transition-all">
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

              <div className="pt-6 border-t flex items-center justify-between">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Verification Pending</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="h-8 rounded-lg text-[10px] font-bold border-orange-200 text-orange-600">Review Conflict</Button>
                  <Button variant="ghost" size="sm" className="h-8 rounded-lg text-[10px] font-bold gap-2 text-muted-foreground hover:text-primary">
                    <Edit3 className="w-3.5 h-3.5" />
                    Edit Answer
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </ScrollArea>

      {/* Bottom Query Input */}
      <div className={cn(
        "fixed bottom-8 px-10 transition-all",
        isPaneCOpen ? "right-[420px] left-[340px]" : "right-0 left-[340px]"
      )}>
        <div className="max-w-3xl mx-auto relative group">
          <Input 
            className="pl-8 pr-16 py-8 bg-white border-none shadow-2xl rounded-3xl text-sm placeholder:text-muted-foreground/50 transition-all focus:ring-2 focus:ring-primary/20"
            placeholder="Ask a custom compliance question (e.g. How is revaluation calculated?)"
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
