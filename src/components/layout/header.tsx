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
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Header() {
  const { mode, setMode, selectedProject, setSelectedProject, projects } = useApp();

  return (
    <header className={cn(
      "h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-50 transition-all",
      mode === 'admin' ? "ml-64" : "ml-0"
    )}>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-white font-bold text-lg">
            A
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1a2b3c]">AptiaOne</span>
        </div>
        
        <div className="ml-4 flex items-center">
          <Select 
            value={selectedProject?.id} 
            onValueChange={(id) => setSelectedProject(projects.find(p => p.id === id) || null)}
          >
            <SelectTrigger className="w-[140px] bg-muted/30 border-none h-8 font-medium text-xs rounded-full gap-2">
              <div className="w-2 h-2 bg-primary rounded-full" />
              <SelectValue placeholder="demo" />
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex p-1 bg-muted/40 rounded-full border border-border/50 h-9">
          <button 
            onClick={() => setMode('user')}
            className={cn(
              "px-4 text-[11px] font-bold rounded-full transition-all",
              mode === 'user' ? "bg-white text-primary shadow-sm" : "text-muted-foreground"
            )}
          >
            User
          </button>
          <button 
            onClick={() => setMode('admin')}
            className={cn(
              "px-4 text-[11px] font-bold rounded-full transition-all",
              mode === 'admin' ? "bg-white text-primary shadow-sm" : "text-muted-foreground"
            )}
          >
            Admin
          </button>
        </div>

        <div className="flex items-center gap-3 pl-4 border-l h-8">
          <div className="text-right">
            <p className="text-xs font-bold text-[#1a2b3c]">Sarah M.</p>
            <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-wider">User Mode</p>
          </div>
          <Avatar className="w-9 h-9 border bg-muted shadow-sm">
            <AvatarImage src="https://picsum.photos/seed/sarah/40/40" />
            <AvatarFallback>SM</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}