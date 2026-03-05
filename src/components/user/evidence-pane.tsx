
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { FileText, X, ChevronLeft, ChevronRight, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Badge } from '@/components/ui/badge';

export function EvidencePane() {
  const { setIsPaneCOpen, selectedCitation } = useApp();

  return (
    <div className="w-[420px] bg-white border-l h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
      <div className="p-6 border-b flex items-center justify-between bg-white">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#1a2b3c]">{selectedCitation?.docName || 'Trust Deed 2023'}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge className="bg-primary/10 text-primary border-none text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5">
                PRIMARY SOURCE
              </Badge>
              <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">PAGE {selectedCitation?.page || 12}</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-muted" onClick={() => setIsPaneCOpen(false)}>
          <X className="w-4 h-4 text-muted-foreground" />
        </Button>
      </div>

      <div className="bg-muted/30 px-6 py-2 border-b flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-7 w-7"><ChevronLeft className="w-3.5 h-3.5" /></Button>
          <span className="text-[10px] font-bold text-muted-foreground mx-2">12 / 142</span>
          <Button variant="ghost" size="icon" className="h-7 w-7"><ChevronRight className="w-3.5 h-3.5" /></Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-7 w-7"><ZoomOut className="w-3.5 h-3.5" /></Button>
          <Button variant="ghost" size="icon" className="h-7 w-7"><ZoomIn className="w-3.5 h-3.5" /></Button>
          <div className="h-4 w-px bg-border mx-1" />
          <Button variant="ghost" size="icon" className="h-7 w-7"><Search className="w-3.5 h-3.5" /></Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-10 bg-[#f4f7f9] relative">
        <div className="max-w-full mx-auto bg-white shadow-sm p-12 min-h-[800px] border relative">
          <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-primary/10 ml-8" />
          
          <div className="space-y-8 pl-6 text-[13px] text-[#2d3748] font-serif leading-[1.8]">
            <p className="italic text-muted-foreground">... 12.8 Any increase in the benefits payable to a Member or in respect of a Member which is not required by statute or by the Rules may only be made if the Employer has given its prior written consent ...</p>
            
            <div className="relative p-6 bg-yellow-50 border-y border-yellow-200/50 shadow-sm">
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow-400" />
              <p className="font-bold mb-2 text-[#1a2b3c] uppercase tracking-wider text-[11px]">Clause 14.2: Normal Retirement Provisions</p>
              <p className="leading-relaxed">
                {selectedCitation?.text || "The Normal Retirement Age for all members shall be age 65. Benefits shall be calculated based on the Pensionable Service completed up to the date of retirement, or the date accrual ceased, whichever is earlier. For members with service prior to the 1995 Equalisation Date, special provisions under Schedule 2 apply."}
              </p>
            </div>

            <p className="italic text-muted-foreground">... 14.3 Late Retirement. A Member who remains in Service after his Normal Retirement Date may, with the consent of the Trustees and the Employer, defer the commencement of his pension ...</p>
            
            <p>14.4 Cash Alternative. A Member may, at the time the pension becomes payable, elect to commute up to the maximum permitted by the Finance Act 2004 for a tax-free lump sum.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
