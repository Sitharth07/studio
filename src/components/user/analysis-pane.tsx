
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
  X,
  Table as TableIcon
} from 'lucide-react';
import { useApp, AnalysisResult } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function AnalysisPane() {
  const { addTab, userRole, hasResults, setHasResults, analysisResults, setAnalysisResults } = useApp();
  const { toast } = useToast();
  const [customQuery, setCustomQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleSourceClick = (docName: string, page: number, text: string) => {
    addTab({ docName, page, text });
  };

  const handleRunCustomQuery = () => {
    if (customQuery.trim()) {
      const newResult: AnalysisResult = {
        id: `custom-${Date.now()}`,
        fieldId: 'custom',
        title: customQuery.toUpperCase(),
        shortAnswer: "Analysis Pending",
        explanation: "Custom compliance queries are processed against the indexed scheme knowledge base.",
        confidence: 85,
        sources: [
          { name: 'Knowledge Base', page: 1, text: "Scanning indexed documents for contextual matches..." }
        ]
      };
      setAnalysisResults(prev => [newResult, ...prev]);
      setHasResults(true);
      setCustomQuery('');
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    toast({
      title: "Copied",
      description: "Result copied to clipboard.",
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const startEditing = (result: AnalysisResult) => {
    setEditingId(result.id);
    setEditValue(result.shortAnswer);
  };

  const saveEdit = (id: string) => {
    setAnalysisResults(prev => prev.map(r => r.id === id ? { ...r, shortAnswer: editValue } : r));
    setEditingId(null);
    toast({
      title: "Answer Updated",
      description: "The analysis answer has been modified by admin.",
    });
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative overflow-hidden font-body">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-3xl mx-auto space-y-4 px-6 py-8">
          
          {!hasResults || analysisResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700 h-full min-h-[400px]">
              <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-[#1a2b3c] mb-2 tracking-tight">Ready for Analysis</h2>
              <p className="text-muted-foreground text-xs font-medium max-w-sm leading-relaxed">
                Select fields from the library or type a custom query to start extracting scheme insights.
              </p>
            </div>
          ) : (
            <div className="space-y-6 pb-10">
              <div className="flex items-center justify-between px-2">
                <h3 className="text-[11px] font-bold text-muted-foreground uppercase tracking-[0.15em]">
                  Extraction Results ({analysisResults.length})
                </h3>
              </div>
              {analysisResults.map((result) => (
                <Card key={result.id} className="border border-border/40 shadow-sm rounded-xl bg-white overflow-hidden p-6 space-y-5 group hover:shadow-md transition-all animate-in slide-in-from-bottom-2 duration-300">
                  
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-[13px] font-black text-[#1a2b3c] uppercase tracking-[0.12em] leading-tight flex-1">
                      {result.title}
                    </h2>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[10px] font-bold text-[#1a2b3c] uppercase tracking-wider">Confidence: {result.confidence}%</span>
                      </div>
                      <Progress value={result.confidence} className="w-20 h-1.5 bg-primary/10" />
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-4">
                    <div className="flex items-center justify-between px-1">
                      <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <TableIcon className="w-3 h-3" />
                        Extraction Results by Group
                      </p>
                      <div className="flex items-center gap-2">
                        {userRole === 'admin' && !result.sectionalAnswers && (
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-7 px-2.5 rounded-lg text-[10px] font-bold gap-1.5 text-primary hover:bg-primary/5 transition-all shadow-none"
                            onClick={() => startEditing(result)}
                          >
                            <Edit3 className="w-3 h-3" />
                            Admin Edit
                          </Button>
                        )}
                      </div>
                    </div>

                    {result.sectionalAnswers ? (
                      <div className="rounded-lg border bg-white overflow-hidden shadow-sm">
                        <Table>
                          <TableHeader className="bg-slate-50">
                            <TableRow className="hover:bg-transparent border-b">
                              {result.sectionalAnswers.map((sec, i) => (
                                <TableHead key={i} className="text-[10px] font-bold uppercase tracking-tight py-2 h-9 text-slate-500 border-r last:border-r-0">
                                  {sec.sectionName}
                                </TableHead>
                              ))}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            <TableRow className="hover:bg-transparent border-none">
                              {result.sectionalAnswers.map((sec, i) => (
                                <TableCell key={i} className="py-4 text-center border-r last:border-r-0">
                                  <span className="text-xl font-black text-[#1a2b3c] tracking-tight">{sec.value}</span>
                                </TableCell>
                              ))}
                            </TableRow>
                          </TableBody>
                        </Table>
                      </div>
                    ) : (
                      <div className="p-4 bg-white rounded-lg border shadow-sm">
                        {editingId === result.id ? (
                          <div className="flex items-center gap-2">
                            <Input 
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="text-2xl font-black text-[#1a2b3c] tracking-tight bg-white border-primary/20 h-14"
                              autoFocus
                            />
                            <div className="flex flex-col gap-1">
                              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-lg text-emerald-600 hover:bg-emerald-50" onClick={() => saveEdit(result.id)}><Save className="w-3.5 h-3.5" /></Button>
                              <Button variant="ghost" size="sm" className="h-7 w-7 p-0 rounded-lg text-rose-600 hover:bg-rose-50" onClick={() => setEditingId(null)}><X className="w-3.5 h-3.5" /></Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center justify-between">
                            <span className="text-2xl font-black text-[#1a2b3c] tracking-tight">{result.shortAnswer}</span>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="h-7 px-2.5 rounded-lg text-[10px] font-bold gap-1.5 text-primary hover:bg-primary/5 shadow-none"
                              onClick={() => handleCopy(result.shortAnswer, result.id)}
                            >
                              {copiedId === result.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              Copy
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Analysis Details</p>
                    <p className="text-[13px] text-[#2d3748] leading-relaxed font-medium">
                      {result.explanation}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border/20">
                    <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Verified Sources</p>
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
        <div className="max-w-3xl mx-auto relative group">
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
