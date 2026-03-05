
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
import { ShieldCheck, Download, Bell } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Header() {
  const { mode, setMode, selectedProject, setSelectedProject, projects, userRole } = useApp();

  return (
    <header className={cn(
      "h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-50 transition-all",
      (mode === 'admin' && userRole === 'admin') ? "ml-[240px]" : "ml-0"
    )}>
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-sm">
            <ShieldCheck className="w-5 h-5 fill-white/20" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1a2b3c] font-headline">AptiaOne</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Select 
            value={selectedProject?.id} 
            onValueChange={(id) => setSelectedProject(projects.find(p => p.id === id) || null)}
          >
            <SelectTrigger className="w-auto min-w-[200px] bg-muted/30 border-none h-9 font-semibold text-[11px] rounded-full gap-3 px-5 transition-all hover:bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-primary rounded-full ring-4 ring-primary/20" />
                <SelectValue placeholder="Select Project" />
              </div>
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id} className="text-xs font-medium">
                  {p.clientName} - {p.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {mode === 'user' && (
          <Button variant="outline" size="sm" className="h-9 rounded-full text-[11px] font-bold border-muted-foreground/20 hover:bg-muted/50 gap-2 px-5">
            <Download className="w-3.5 h-3.5" />
            Export to CSV
          </Button>
        )}

        {/* Only show the toggle if the user is an admin */}
        {userRole === 'admin' && (
          <div className="flex p-1 bg-muted/40 rounded-full border border-border/50 h-10">
            <button 
              onClick={() => setMode('user')}
              className={cn(
                "px-6 text-[10px] font-bold rounded-full transition-all uppercase tracking-widest",
                mode === 'user' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              User
            </button>
            <button 
              onClick={() => setMode('admin')}
              className={cn(
                "px-6 text-[10px] font-bold rounded-full transition-all uppercase tracking-widest",
                mode === 'admin' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Admin
            </button>
          </div>
        )}

        <div className="flex items-center gap-5 pl-5 border-l h-9">
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-muted-foreground">
            <Bell className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-xs font-bold text-[#1a2b3c] leading-tight">
                {userRole === 'admin' ? 'Sarah M.' : 'Analyst'}
              </p>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-[0.1em] mt-0.5">
                {mode === 'user' ? 'USER WORKSPACE' : 'ADMIN CONSOLE'}
              </p>
            </div>
            <Avatar className="w-9 h-9 border bg-muted shadow-sm ring-2 ring-transparent hover:ring-primary/20 transition-all cursor-pointer">
              <AvatarImage src={`https://picsum.photos/seed/${userRole === 'admin' ? 'sarah' : 'analyst'}/40/40`} />
              <AvatarFallback className="font-bold text-xs">{userRole === 'admin' ? 'SM' : 'AN'}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
