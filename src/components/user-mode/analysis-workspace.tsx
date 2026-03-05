"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Send, FileText, Sparkles, AlertCircle, Info } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Badge } from '../ui/badge';

interface AnalysisWorkspaceProps {
  isRunning: boolean;
}

export function AnalysisWorkspace({ isRunning }: AnalysisWorkspaceProps) {
  const { selectedProject } = useApp();
  const [customQuery, setCustomQuery] = useState('');

  return (
    <div className="ml-[calc(256px+320px)] p-8 min-h-[calc(100vh-64px)] bg-background">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {!isRunning && (
          <div className="text-center py-20 space-y-6">
            <div className="bg-white p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto shadow-sm border">
              <Sparkles className="w-12 h-12 text-accent animate-pulse" />
            </div>
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight text-primary">Ready for Analysis</h1>
              <p className="text-muted-foreground max-w-md mx-auto">
                Select questions from the library on the left or type a custom query below to start the compliance check on <span className="font-semibold text-foreground">{selectedProject?.name}</span>.
              </p>
            </div>
          </div>
        )}

        {isRunning && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ActivityIcon className="w-5 h-5 text-primary" />
                Live Analysis Results
              </h2>
              <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-accent/20">
                Processing Document...
              </Badge>
            </div>
            
            <div className="grid gap-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-xs font-semibold text-primary uppercase tracking-wider">Extraction</p>
                        <h3 className="font-semibold text-lg">Compliance Check Question {i}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          Extracted value from page 12: "The Normal Retirement Age is 65 for all members who joined after the effective date..."
                        </p>
                      </div>
                      <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Compliant</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <div className="fixed bottom-8 left-[calc(256px+320px+32px)] right-8 max-w-4xl mx-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Sparkles className="h-5 w-5 text-accent transition-colors group-focus-within:text-primary" />
            </div>
            <Input 
              className="pl-12 pr-16 py-7 bg-white shadow-xl border-border/50 focus:ring-accent rounded-2xl text-base"
              placeholder="Ask a custom compliance question about this document..."
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
            />
            <Button 
              className="absolute right-2 top-2 h-10 w-10 p-0 rounded-xl bg-primary hover:bg-primary/90 shadow-lg"
              disabled={!customQuery.trim()}
            >
              <Send className="w-5 h-5 text-white" />
            </Button>
          </div>
          <div className="mt-3 flex items-center justify-center gap-4 text-[10px] text-muted-foreground font-medium uppercase tracking-widest">
            <span className="flex items-center gap-1.5"><FileText className="w-3 h-3" /> PDF Scheme Rules v2.1</span>
            <span className="w-1 h-1 bg-muted-foreground/30 rounded-full" />
            <span className="flex items-center gap-1.5"><Info className="w-3 h-3" /> Last Synced: 2 mins ago</span>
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
