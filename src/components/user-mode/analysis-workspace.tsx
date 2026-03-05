"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Send, FileText, Sparkles, AlertCircle, Info } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';

interface AnalysisWorkspaceProps {
  isRunning: boolean;
}

export function AnalysisWorkspace({ isRunning }: AnalysisWorkspaceProps) {
  const { selectedProject, mode } = useApp();
  const [customQuery, setCustomQuery] = useState('');

  return (
    <div className={cn(
      "p-8 min-h-[calc(100vh-64px)] bg-[#f8fafc] transition-all duration-300",
      mode === 'user' ? "ml-[380px]" : "ml-0"
    )}>
      <div className="max-w-4xl mx-auto space-y-8">
        
        {!isRunning && (
          <div className="text-center py-32 space-y-6">
            <div className="bg-white p-8 rounded-3xl w-28 h-28 flex items-center justify-center mx-auto shadow-xl border border-muted/50">
              <Sparkles className="w-12 h-12 text-accent animate-pulse" />
            </div>
            <div className="space-y-3">
              <h1 className="text-3xl font-bold tracking-tight text-primary">Ready for Analysis</h1>
              <p className="text-muted-foreground max-w-md mx-auto text-sm leading-relaxed">
                Select questions from the library on the left or type a custom query below to start the compliance check on <span className="font-semibold text-foreground">{selectedProject?.name}</span>.
              </p>
            </div>
          </div>
        )}

        {isRunning && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <h2 className="text-xl font-bold flex items-center gap-2 text-primary">
                  <ActivityIcon className="w-5 h-5" />
                  Live Analysis Results
                </h2>
                <p className="text-xs text-muted-foreground font-medium">Analyzing current scheme rules against selected criteria.</p>
              </div>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 px-3 py-1 font-bold uppercase text-[10px] tracking-wider">
                Processing Document...
              </Badge>
            </div>
            
            <div className="grid gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all duration-200 bg-white rounded-2xl overflow-hidden group">
                  <div className="h-full w-1.5 bg-accent absolute left-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-2">
                        <Badge variant="outline" className="text-[10px] font-bold uppercase text-primary border-primary/20 bg-primary/5">Extraction Field {i}</Badge>
                        <h3 className="font-bold text-lg text-foreground">Compliance Check Question {i}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          Extracted value from page 12: "The Normal Retirement Age is 65 for all members who joined after the effective date..."
                        </p>
                        <div className="pt-2 flex items-center gap-4">
                           <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest flex items-center gap-1.5">
                             <FileText className="w-3 h-3" /> Page 12, Section 4.2
                           </span>
                        </div>
                      </div>
                      <Badge className="bg-green-500/10 text-green-600 border-green-500/20 px-3 py-1 font-bold">Compliant</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className={cn(
          "fixed bottom-8 left-0 right-0 max-w-4xl mx-auto px-8 transition-all duration-300",
          mode === 'user' ? "pl-[calc(380px+32px)]" : ""
        )}>
          <div className="relative group shadow-2xl rounded-2xl">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
              <Sparkles className="h-5 w-5 text-accent transition-colors group-focus-within:text-primary" />
            </div>
            <Input 
              className="pl-14 pr-16 py-8 bg-white border-muted shadow-lg focus:ring-accent focus:border-accent rounded-2xl text-base placeholder:text-muted-foreground/50 transition-all"
              placeholder="Ask a custom compliance question..."
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
            />
            <Button 
              className="absolute right-3 top-3 h-10 w-10 p-0 rounded-xl bg-primary hover:bg-primary/90 shadow-lg"
              disabled={!customQuery.trim()}
            >
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
            <span className="flex items-center gap-2"><FileText className="w-3.5 h-3.5" /> PDF Scheme Rules v2.1</span>
            <div className="w-1 h-1 bg-muted-foreground/20 rounded-full" />
            <span className="flex items-center gap-2"><Info className="w-3.5 h-3.5" /> Last Synced: 2 mins ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ActivityIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  );
}
