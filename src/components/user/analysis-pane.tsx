
"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  ShieldCheck, 
  ArrowRight,
  Eye,
  Table as TableIcon
} from 'lucide-react';
import { useApp, AnalysisResult } from '@/lib/store';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function AnalysisPane() {
  const { addTab, hasResults, analysisResults, setHasResults, setAnalysisResults } = useApp();
  const [customQuery, setCustomQuery] = useState('');

  const handleSourceClick = (docName: string, page: number, text: string) => {
    addTab({ docName, page, text });
  };

  const handleRunCustomQuery = () => {
    if (customQuery.trim()) {
      const newResult: AnalysisResult = {
        id: `custom-${Date.now()}`,
        fieldId: 'custom',
        title: customQuery.toUpperCase(),
        shortAnswer: "N/A",
        sectionalAnswers: [
          { sectionName: "1990 Section", value: "Pending" },
          { sectionName: "Dunlop Section", value: "Pending" },
          { sectionName: "Executive Section", value: "Pending" }
        ],
        explanation: "Custom query processing...",
        confidence: 100,
        sources: [
          { name: 'KB Scan', page: 1, text: "Scanning document for: " + customQuery }
        ]
      };
      setAnalysisResults(prev => [newResult, ...prev]);
      setHasResults(true);
      setCustomQuery('');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#f4f7f9] relative overflow-hidden font-body">
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-[95%] mx-auto py-8">
          
          {!hasResults || analysisResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700 h-full min-h-[400px]">
              <div className="w-16 h-16 bg-primary/10 rounded-[2rem] flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-[#1a2b3c] mb-2 tracking-tight">Scheme Analysis Ready</h2>
              <p className="text-muted-foreground text-xs font-medium max-w-sm leading-relaxed">
                Select CCW fields from the sidebar to extract cross-sectional compliance data.
              </p>
            </div>
          ) : (
            <div className="space-y-6 pb-10">
              <div className="flex items-center justify-between px-2 mb-2">
                <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
                  <TableIcon className="w-3.5 h-3.5" />
                  Sectional Extraction Matrix
                </h3>
              </div>

              <Card className="border border-border/40 shadow-xl rounded-2xl bg-white overflow-hidden">
                <Table>
                  <TableHeader className="bg-slate-50/80">
                    <TableRow className="hover:bg-transparent border-b">
                      <TableHead className="w-[30%] px-6 h-12 text-[10px] font-black uppercase tracking-widest text-slate-500">
                        Compliance Field
                      </TableHead>
                      <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center border-l">
                        1990 Section
                      </TableHead>
                      <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center border-l">
                        Dunlop Section
                      </TableHead>
                      <TableHead className="h-12 text-[10px] font-black uppercase tracking-widest text-slate-500 text-center border-l">
                        Executive Section
                      </TableHead>
                      <TableHead className="w-[100px] h-12 text-[10px] font-black uppercase tracking-widest text-slate-500 text-right px-6 border-l">
                        View
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analysisResults.map((result) => (
                      <TableRow key={result.id} className="hover:bg-slate-50/30 transition-colors group">
                        <TableCell className="px-6 py-5">
                          <span className="text-[11px] font-black text-[#1a2b3c] uppercase tracking-wider block">
                            {result.title}
                          </span>
                        </TableCell>
                        
                        {/* Sectional Values */}
                        {(result.sectionalAnswers || []).map((sec, idx) => (
                          <TableCell key={idx} className="text-center py-5 border-l">
                            <span className="text-lg font-black text-[#1a2b3c] tracking-tight">
                              {sec.value}
                            </span>
                          </TableCell>
                        ))}

                        {/* If no sectional answers, fill with general answer or dashes */}
                        {(!result.sectionalAnswers || result.sectionalAnswers.length === 0) && (
                          <>
                            <TableCell className="text-center py-5 border-l">
                              <span className="text-lg font-black text-[#1a2b3c] tracking-tight">{result.shortAnswer}</span>
                            </TableCell>
                            <TableCell className="text-center py-5 border-l">—</TableCell>
                            <TableCell className="text-center py-5 border-l">—</TableCell>
                          </>
                        )}

                        <TableCell className="px-6 py-5 text-right border-l">
                          <div className="flex justify-end items-center gap-1.5">
                            {result.sources.slice(0, 1).map((source, idx) => (
                              <TooltipProvider key={idx} delayDuration={300}>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <button 
                                      onClick={() => handleSourceClick(source.name, source.page, source.text)}
                                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-primary/5 text-primary hover:bg-primary hover:text-white transition-all border border-primary/10"
                                    >
                                      <Eye className="w-4 h-4" />
                                    </button>
                                  </TooltipTrigger>
                                  <TooltipContent side="left">
                                    <p className="text-[10px] font-bold">{source.name} (P.{source.page})</p>
                                  </TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            ))}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>
          )}
        </div>
      </div>

      <div className="shrink-0 p-6 bg-gradient-to-t from-[#f4f7f9] via-[#f4f7f9] to-transparent border-t border-border/50 shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.05)] z-20">
        <div className="max-w-3xl mx-auto relative group">
          <Input 
            className="pl-6 pr-14 py-6 bg-white border-none shadow-xl rounded-2xl text-xs placeholder:text-muted-foreground/50 transition-all focus-visible:ring-2 focus-visible:ring-primary/20 h-14"
            placeholder="Ask a custom compliance question about this scheme..."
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
