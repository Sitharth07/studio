
"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ShieldCheck, Download, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Header() {
  const { mode, setMode, selectedProject, setSelectedProject, projects } = useApp();

  return (
    <header className={cn(
      "h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-50 transition-all",
      mode === 'admin' ? "ml-64" : "ml-0"
    )}>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1a2b3c]">AptiaOne</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Select 
            value={selectedProject?.id} 
            onValueChange={(id) => setSelectedProject(projects.find(p => p.id === id) || null)}
          >
            <SelectTrigger className="w-auto min-w-[180px] bg-muted/30 border-none h-8 font-semibold text-xs rounded-full gap-3 px-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                <SelectValue placeholder="Select Project" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>
                  {p.clientName} - {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {mode === 'user' && (
          <Button variant="outline" size="sm" className="h-8 rounded-full text-[11px] font-bold border-muted-foreground/20 hover:bg-muted/50 gap-2">
            <Download className="w-3.5 h-3.5" />
            Export to CSV
          </Button>
        )}

        <div className="flex p-1 bg-muted/40 rounded-full border border-border/50 h-9">
          <button 
            onClick={() => setMode('user')}
            className={cn(
              "px-5 text-[10px] font-bold rounded-full transition-all uppercase tracking-wider",
              mode === 'user' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            User
          </button>
          <button 
            onClick={() => setMode('admin')}
            className={cn(
              "px-5 text-[10px] font-bold rounded-full transition-all uppercase tracking-wider",
              mode === 'admin' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
            )}
          >
            Admin
          </button>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l h-8">
          <div className="text-right">
            <p className="text-xs font-bold text-[#1a2b3c]">Sarah M.</p>
            <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">
              {mode === 'user' ? 'User Mode' : 'Admin Console'}
            </p>
          </div>
          <Avatar className="w-9 h-9 border bg-muted shadow-sm hover:ring-2 hover:ring-primary/20 transition-all cursor-pointer">
            <AvatarImage src="https://picsum.photos/seed/sarah/40/40" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
