
"use client";

import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { FileText, X, ChevronLeft, ChevronRight, Search, ZoomIn, ZoomOut } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function EvidencePane() {
  const { openTabs, activeTabId, setActiveTabId, removeTab, setIsPaneCOpen } = useApp();

  const activeTab = openTabs.find(t => t.id === activeTabId);

  useEffect(() => {
    if (!activeTabId && openTabs.length > 0) {
      setActiveTabId(openTabs[0].id);
    }
  }, [activeTabId, openTabs, setActiveTabId]);

  return (
    <div className="w-[480px] bg-white border-l h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300 z-30 overflow-hidden shrink-0">
      <div className="shrink-0 bg-slate-50 border-b flex overflow-x-auto no-scrollbar">
        {openTabs.map((tab) => (
          <div
            key={tab.id}
            onClick={() => setActiveTabId(tab.id)}
            className={cn(
              "flex items-center gap-3 px-4 py-3 border-r min-w-[140px] max-w-[200px] cursor-pointer transition-all relative group",
              activeTabId === tab.id 
                ? "bg-white border-b-white" 
                : "bg-transparent hover:bg-slate-100"
            )}
          >
            {activeTabId === tab.id && (
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary" />
            )}
            <FileText className={cn("w-3.5 h-3.5 shrink-0", activeTabId === tab.id ? "text-primary" : "text-muted-foreground/60")} />
            <span className={cn(
              "text-[10px] font-bold truncate flex-1 tracking-tight",
              activeTabId === tab.id ? "text-[#1a2b3c]" : "text-muted-foreground/70"
            )}>
              {tab.docName}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeTab(tab.id);
              }}
              className="p-1 rounded-md opacity-0 group-hover:opacity-100 hover:bg-slate-200 text-muted-foreground/50 hover:text-destructive transition-all"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
        <div className="flex-1 flex justify-end items-center px-4">
          <Button 
            variant="ghost" 
            size="icon" 
            className="h-8 w-8 rounded-full text-muted-foreground/60 hover:bg-slate-200"
            onClick={() => setIsPaneCOpen(false)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {activeTab ? (
        <>
          <div className="shrink-0 p-6 border-b flex items-center justify-between bg-white">
            <div className="flex items-center gap-4">
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center border",
                activeTab.docTag === 'Primary' ? "bg-emerald-50 border-emerald-100" : "bg-indigo-50 border-indigo-100"
              )}>
                <FileText className={cn("w-5 h-5", activeTab.docTag === 'Primary' ? "text-emerald-600" : "text-indigo-600")} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1a2b3c]">{activeTab.docName}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <Badge className={cn(
                    "border-none text-[8px] font-bold uppercase tracking-widest px-1.5 py-0.5",
                    activeTab.docTag === 'Primary' ? "bg-emerald-100 text-emerald-700" : "bg-indigo-100 text-indigo-700"
                  )}>
                    {activeTab.docTag === 'Primary' ? 'PRIMARY SOURCE' : 'SECONDARY SOURCE'}
                  </Badge>
                  <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-widest">PAGE {activeTab.page}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="shrink-0 bg-slate-50/50 px-6 py-2 border-b flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-7 w-7"><ChevronLeft className="w-3.5 h-3.5" /></Button>
              <span className="text-[10px] font-bold text-muted-foreground mx-2">{activeTab.page} / 142</span>
              <Button variant="ghost" size="icon" className="h-7 w-7"><ChevronRight className="w-3.5 h-3.5" /></Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="h-7 w-7"><ZoomOut className="w-3.5 h-3.5" /></Button>
              <Button variant="ghost" size="icon" className="h-7 w-7"><ZoomIn className="w-3.5 h-3.5" /></Button>
              <div className="h-4 w-px bg-slate-200 mx-1" />
              <Button variant="ghost" size="icon" className="h-7 w-7"><Search className="w-3.5 h-3.5" /></Button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-10 bg-[#f4f7f9] custom-scrollbar">
            <div className="max-w-full mx-auto bg-white shadow-sm p-12 min-h-[800px] border relative rounded-sm">
              <div className={cn(
                "absolute top-0 left-0 bottom-0 w-1 ml-8",
                activeTab.docTag === 'Primary' ? "bg-emerald-500/10" : "bg-indigo-500/10"
              )} />
              
              <div className="space-y-8 pl-6 text-[13px] text-[#2d3748] font-serif leading-[1.8]">
                <p className="italic text-muted-foreground/60 text-xs">... [Previous sections of document omitted for analytical focus] ...</p>
                
                <div className="relative p-6 bg-yellow-50/40 border-y border-yellow-200/30 shadow-[inset_0_1px_4px_rgba(0,0,0,0.02)]">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-400/80" />
                  <p className="font-bold mb-3 text-[#1a2b3c] uppercase tracking-wider text-[10px] flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-yellow-400" />
                    Source Extract (Page {activeTab.page})
                  </p>
                  <p className="leading-relaxed whitespace-pre-wrap font-serif text-[14px]">
                    {activeTab.text}
                  </p>
                </div>

                <p className="italic text-muted-foreground/60 text-xs">... [Subsequent rules and regulations governing the scheme administration as defined in the 2023 amendment continue] ...</p>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-muted-foreground p-10 text-center bg-slate-50/30">
          <div className="w-16 h-16 bg-slate-200/50 rounded-full flex items-center justify-center mb-4">
            <FileText className="w-8 h-8 opacity-20" />
          </div>
          <p className="text-sm font-bold text-[#1a2b3c]">No Document Loaded</p>
          <p className="text-xs text-muted-foreground mt-1">Select a source citation from the analysis to view evidence.</p>
        </div>
      )}
    </div>
  );
}
