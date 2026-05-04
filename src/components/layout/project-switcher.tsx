
"use client";

import React, { useState } from 'react';
import { Check, ChevronDown, Search, Pin, Clock, Layers } from 'lucide-react';
import { useApp, Project } from '@/lib/store';
import { cn } from '@/lib/utils';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

export function ProjectSwitcher() {
  const { 
    projects, 
    selectedProject, 
    setSelectedProject, 
    toggleProjectPin,
    setHasResults,
    setAnalysisResults
  } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');

  const pinnedProjects = projects.filter(p => p.isPinned).slice(0, 5);
  // Using last 3 projects as "Recent" for UI demo
  const recentProjects = projects.slice(0, 3);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (project: Project) => {
    setSelectedProject(project);
    // Reset analysis results to ensure data consistency when switching between different scheme structures
    setHasResults(false);
    setAnalysisResults([]);
    setIsOpen(false);
  };

  const handleTogglePin = (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();
    toggleProjectPin(projectId);
  };

  const handleKeyDown = (e: React.KeyboardEvent, project: Project) => {
    if (e.key.toLowerCase() === 'p') {
      e.preventDefault();
      toggleProjectPin(project.id);
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSelect(project);
    }
  };

  const renderProjectItem = (project: Project) => {
    const isSelected = selectedProject?.id === project.id;
    const isPinned = project.isPinned;

    return (
      <div
        key={project.id}
        tabIndex={0}
        onKeyDown={(e) => handleKeyDown(e, project)}
        onClick={() => handleSelect(project)}
        className={cn(
          "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all group cursor-pointer outline-none focus:bg-slate-50",
          isSelected 
            ? "bg-primary/10 text-primary font-bold" 
            : "hover:bg-slate-50 text-slate-600 hover:text-slate-900"
        )}
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className={cn(
            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border",
            isSelected ? "bg-white border-primary/20" : "bg-white border-slate-100 group-hover:border-slate-200"
          )}>
            <Layers className={cn("w-4 h-4", isSelected ? "text-primary" : "text-slate-400")} />
          </div>
          <div className="truncate flex-1">
            <p className="text-[13px] truncate">{project.name}</p>
            <p className={cn("text-[10px] font-medium opacity-60", isSelected ? "text-primary" : "text-slate-500")}>
              {project.totalTokens} tokens indexed
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  onClick={(e) => handleTogglePin(e, project.id)}
                  className={cn(
                    "p-1.5 rounded-md transition-all",
                    isPinned 
                      ? "text-primary opacity-100" 
                      : "text-slate-300 opacity-0 group-hover:opacity-100 hover:text-slate-500 hover:bg-slate-200/50"
                  )}
                >
                  <Pin className={cn("w-3.5 h-3.5", isPinned && "fill-current")} />
                </button>
              </TooltipTrigger>
              <TooltipContent side="top">
                <p className="text-[10px] font-bold">{isPinned ? 'Unpin project' : 'Pin project'}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {isSelected && <Check className="w-4 h-4 shrink-0" />}
        </div>
      </div>
    );
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button className="flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-slate-50 transition-colors group">
          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span className="text-[12px] font-bold text-[#1a2b3c] tracking-tight">
            {selectedProject?.name || "Select Project"}
          </span>
          <ChevronDown className={cn(
            "w-3.5 h-3.5 text-slate-400 transition-transform duration-200",
            isOpen && "rotate-180"
          )} />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-[320px] p-0 border-none shadow-2xl rounded-2xl overflow-hidden font-body" align="start">
        <div className="p-4 border-b bg-slate-50/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input 
              placeholder="Search projects..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10 bg-white border-slate-200 text-[13px] rounded-xl focus:ring-primary/20 focus:border-primary/30"
            />
          </div>
        </div>

        <ScrollArea className="h-[400px] p-2">
          {!search && (
            <>
              {pinnedProjects.length > 0 && (
                <div className="px-3 py-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                    <Pin className="w-3 h-3 text-primary fill-current" /> Pinned
                  </p>
                  <div className="space-y-1">
                    {pinnedProjects.map(renderProjectItem)}
                  </div>
                </div>
              )}

              <div className="px-3 py-2">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
                  <Clock className="w-3 h-3" /> Recent
                </p>
                <div className="space-y-1">
                  {recentProjects.map(renderProjectItem)}
                </div>
              </div>
              <div className="h-px bg-slate-100 my-2 mx-3" />
            </>
          )}

          <div className="px-3 py-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2 mb-2">
              All Projects
            </p>
            <div className="space-y-1">
              {filteredProjects.map(renderProjectItem)}
              {filteredProjects.length === 0 && (
                <div className="py-8 text-center">
                  <p className="text-[12px] text-slate-400">No projects found for "{search}"</p>
                </div>
              )}
            </div>
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
