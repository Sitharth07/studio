"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Send, FileText, Sparkles, MessageSquare, X, ArrowRight } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

interface AnalysisWorkspaceProps {
  isRunning: boolean;
}

export function AnalysisWorkspace({ isRunning }: AnalysisWorkspaceProps) {
  const { mode } = useApp();
  const [customQuery, setCustomQuery] = useState('');

  return (
    <div className={cn(
      "flex flex-1 min-h-[calc(100vh-64px)] transition-all bg-[#f4f7f9]",
      mode === 'user' ? "ml-[340px]" : "ml-0"
    )}>
      {/* Middle Panel - Analysis Area */}
      <div className="flex-1 p-8 space-y-8 relative overflow-y-auto">
        <div className="max-w-3xl mx-auto space-y-8 pb-32">
          
          <Card className="border-none shadow-sm rounded-2xl bg-white overflow-hidden p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                <MessageSquare className="w-3 h-3" />
                <span>AI Analysis</span>
              </div>
              <Badge className="bg-orange-100 text-orange-600 hover:bg-orange-100 border-none px-3 py-1 font-bold text-[9px] uppercase tracking-wider">
                Medium Confidence
              </Badge>
            </div>

            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#1a2b3c]">Custom Query</h1>
              <p className="text-sm text-[#4a5568] leading-relaxed">
                Based on the <span className="font-semibold italic">Trust Deed and Rules (2023)</span>, the date accrual ceased is determined by Clause 14.2. Specifically, it states that benefits are calculated based on the final 3 years of pensionable service.
              </p>
            </div>

            <div className="pt-6 border-t space-y-4">
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Sources</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" className="h-8 rounded-full border-muted-foreground/10 bg-muted/20 text-[10px] gap-2 px-3 font-semibold text-[#1a2b3c]">
                  <FileText className="w-3 h-3 text-muted-foreground" />
                  Trust Deed 2023, p.12
                </Button>
                <Button variant="outline" className="h-8 rounded-full border-muted-foreground/10 bg-muted/20 text-[10px] gap-2 px-3 font-semibold text-[#1a2b3c]">
                  <FileText className="w-3 h-3 text-muted-foreground" />
                  Scheme Rules, p.45
                </Button>
              </div>
            </div>
          </Card>

          {/* Bottom Fixed Query Input */}
          <div className="fixed bottom-8 left-[340px] right-[420px] px-8">
            <div className="max-w-3xl mx-auto relative group">
              <Input 
                className="pl-6 pr-16 py-7 bg-white border-none shadow-xl rounded-2xl text-sm placeholder:text-muted-foreground/50 transition-all focus:ring-1 focus:ring-primary/20"
                placeholder="Ask a custom compliance question..."
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
              />
              <Button 
                className="absolute right-3 top-2.5 h-9 w-9 p-0 rounded-full bg-[#718096] hover:bg-[#4a5568] text-white transition-all"
                disabled={!customQuery.trim()}
              >
                <ArrowRight className="w-4 h-4 rotate-[-45deg]" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Document Reference */}
      <div className="w-[420px] bg-white border-l h-[calc(100vh-64px)] flex flex-col fixed right-0 top-16 shadow-none">
        <div className="p-5 border-b flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#1a2b3c]">Trust Deed 2023</p>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest">PAGE 12</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 bg-white relative">
          <div className="absolute top-0 left-0 bottom-0 w-1 bg-primary/20 ml-6" />
          <div className="space-y-6 pl-4">
            <p className="text-muted-foreground text-[13px] italic">... previous clauses ...</p>
            
            <div className="bg-yellow-50 border-y border-yellow-200 p-6 relative rounded-sm shadow-sm">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400" />
              <p className="text-[13px] font-serif leading-relaxed text-[#2d3748]">
                <span className="font-bold">Clause 12.9:</span> Clause 14.2: Final Salary Definition...
              </p>
            </div>

            <p className="text-muted-foreground text-[13px] italic leading-relaxed">
              ... subsequent rules and regulations governing the scheme administration and member benefits as defined in the 2023 amendment ...
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}