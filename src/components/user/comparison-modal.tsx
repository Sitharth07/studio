
"use client";

import React, { useState } from 'react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { 
  FileText, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  Eye,
  FileSpreadsheet,
  File
} from 'lucide-react';
import { useApp, Document } from '@/lib/store';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

export function ComparisonModal() {
  const { 
    comparisonModalOpen, 
    setComparisonModalOpen, 
    activeComparisonResult, 
    documents,
    selectedProject
  } = useApp();

  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [activeCell, setActiveCell] = useState<{ rowId: string, docId: string } | null>(null);

  if (!activeComparisonResult || !selectedProject) return null;

  const projectDocs = documents.filter(d => d.projectId === selectedProject.id);

  const handleCellClick = (sectionName: string, docId: string) => {
    if (expandedRow === sectionName && activeCell?.docId === docId) {
      setExpandedRow(null);
      setActiveCell(null);
    } else {
      setExpandedRow(sectionName);
      setActiveCell({ rowId: sectionName, docId });
    }
  };

  const activeEvidence = activeCell ? 
    activeComparisonResult.sectionalAnswers?.find(s => s.sectionName === activeCell.rowId)?.evidence?.[activeCell.docId] 
    : null;

  const activeDoc = activeCell ? projectDocs.find(d => d.id === activeCell.docId) : null;

  const getFileTypeIcon = (type: Document['fileType']) => {
    switch (type) {
      case 'Excel':
        return <FileSpreadsheet className="w-3 h-3 text-emerald-600" />;
      case 'Text':
        return <File className="w-3 h-3 text-slate-500" />;
      default:
        return <FileText className="w-3 h-3 text-red-500" />;
    }
  };

  return (
    <Dialog open={comparisonModalOpen} onOpenChange={setComparisonModalOpen}>
      <DialogContent className="max-w-[90vw] h-[85vh] p-0 overflow-hidden flex flex-col font-body">
        <DialogHeader className="px-8 py-6 border-b shrink-0 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Search className="w-5 h-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold uppercase tracking-tight text-[#1a2b3c]">
                {activeComparisonResult.title}
              </DialogTitle>
              <p className="text-xs font-medium text-muted-foreground mt-0.5">
                Compare extraction values across all project documents
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto bg-[#f4f7f9] p-8 custom-scrollbar">
          <div className="max-w-[98%] mx-auto space-y-6">
            <Card className="bg-white border-none shadow-sm rounded-2xl overflow-hidden">
              <Table>
                <TableHeader className="bg-slate-50/50">
                  <TableRow className="hover:bg-transparent border-b">
                    <TableHead className="w-[180px] px-8 py-5 text-[10px] font-black uppercase tracking-widest text-slate-500">
                      Category / Section
                    </TableHead>
                    {projectDocs.map(doc => (
                      <TableHead key={doc.id} className="text-center py-5 text-[10px] font-black uppercase tracking-widest text-slate-500 border-l px-4">
                        <div className="flex flex-col items-center gap-1.5">
                          <div className="flex items-center gap-1.5">
                            {getFileTypeIcon(doc.fileType)}
                            <span className="truncate max-w-[150px]">{doc.name}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Badge 
                              variant="outline" 
                              className={cn(
                                "text-[8px] font-bold px-1.5 py-0 border",
                                doc.tag === 'Primary' 
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                                  : "bg-indigo-50 text-indigo-700 border-indigo-200"
                              )}
                            >
                              {doc.tag.toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="text-[8px] font-bold px-1.5 py-0 bg-slate-100 text-slate-600 border-slate-200">
                              {doc.fileType}
                            </Badge>
                          </div>
                        </div>
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeComparisonResult.sectionalAnswers?.map((section) => (
                    <React.Fragment key={section.sectionName}>
                      <TableRow className={cn(
                        "hover:bg-slate-50/50 transition-colors border-b-slate-100",
                        expandedRow === section.sectionName && "bg-slate-50/80"
                      )}>
                        <TableCell className="px-8 py-6">
                          <span className="text-[12px] font-bold text-[#1a2b3c] uppercase tracking-tight">
                            {section.sectionName}
                          </span>
                        </TableCell>
                        {projectDocs.map(doc => {
                          const evidence = section.evidence?.[doc.id];
                          const isActive = activeCell?.rowId === section.sectionName && activeCell?.docId === doc.id;
                          
                          return (
                            <TableCell 
                              key={doc.id} 
                              onClick={() => evidence && handleCellClick(section.sectionName, doc.id)}
                              className={cn(
                                "text-center py-6 border-l transition-all cursor-pointer group relative min-w-[150px]",
                                !evidence && "bg-slate-50/30 cursor-not-allowed opacity-30",
                                isActive && "bg-primary/10 shadow-[inset_0_0_0_2px_hsl(var(--primary))]"
                              )}
                            >
                              <div className="flex flex-col items-center gap-2">
                                <span className={cn(
                                  "text-[14px] font-black tracking-tight",
                                  isActive ? "text-primary" : "text-[#1a2b3c]"
                                )}>
                                  {evidence?.value || "—"}
                                </span>
                                {evidence && (
                                  <div className={cn(
                                    "flex items-center gap-1.5 text-[9px] font-bold uppercase transition-colors",
                                    isActive ? "text-primary" : "text-muted-foreground group-hover:text-primary"
                                  )}>
                                    <Eye className="w-3 h-3" />
                                    <span>View Source</span>
                                  </div>
                                )}
                              </div>
                            </TableCell>
                          );
                        })}
                      </TableRow>

                      {expandedRow === section.sectionName && (
                        <TableRow className="bg-white border-b-slate-100">
                          <TableCell colSpan={projectDocs.length + 1} className="p-0">
                            <div className="animate-in slide-in-from-top-2 duration-300">
                              <div className="p-8 space-y-4">
                                <div className="flex items-center justify-between px-2">
                                  <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-slate-100 rounded-md">
                                      {getFileTypeIcon(activeDoc?.fileType || 'PDF')}
                                    </div>
                                    <span className="text-[11px] font-bold text-[#1a2b3c] uppercase tracking-widest">
                                      {activeDoc?.name}
                                    </span>
                                    <Badge 
                                      className={cn(
                                        "border-none text-[9px] font-bold px-2 py-0.5",
                                        activeDoc?.tag === 'Primary' 
                                          ? "bg-emerald-100 text-emerald-700" 
                                          : "bg-indigo-100 text-indigo-700"
                                      )}
                                    >
                                      PAGE {activeEvidence?.page}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomOut className="w-3.5 h-3.5" /></Button>
                                    <Button variant="ghost" size="icon" className="h-8 w-8"><ZoomIn className="w-3.5 h-3.5" /></Button>
                                  </div>
                                </div>

                                <div className="bg-[#f4f7f9] rounded-2xl border p-10 min-h-[400px] relative shadow-inner">
                                  <div className="max-w-4xl mx-auto bg-white shadow-xl p-12 min-h-[500px] border relative rounded-sm font-serif">
                                    <div className={cn(
                                      "absolute top-0 left-0 bottom-0 w-1 ml-8",
                                      activeDoc?.tag === 'Primary' ? "bg-emerald-500/20" : "bg-indigo-500/20"
                                    )} />
                                    <div className="space-y-8 pl-6 text-[14px] text-[#2d3748] leading-[1.8]">
                                      <p className="italic text-muted-foreground/40 text-xs">... [Previous rules and clauses omitted for focus] ...</p>
                                      
                                      <div className="relative p-6 bg-yellow-50/60 border-y border-yellow-200/50 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400" />
                                        <p className="font-bold mb-3 text-primary uppercase tracking-wider text-[10px]">Source Evidence</p>
                                        <p className="leading-relaxed whitespace-pre-wrap">
                                          {activeEvidence?.text}
                                        </p>
                                      </div>

                                      <p className="italic text-muted-foreground/40 text-xs">... [Subsequent document context continues] ...</p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Card({ children, className }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("rounded-2xl border bg-white text-card-foreground shadow-sm", className)}>
      {children}
    </div>
  );
}
