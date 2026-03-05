
"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Download, Bell, Search, Settings2, LayoutDashboard, ShieldCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from '@/lib/utils';

export function Header() {
  const { 
    userRole, 
    isAdminConsoleOpen, 
    setIsAdminConsoleOpen,
    setActiveView,
    projects,
    selectedProject,
    setSelectedProject
  } = useApp();

  const handleToggleAdminConsole = () => {
    if (isAdminConsoleOpen) {
      setIsAdminConsoleOpen(false);
      setActiveView('compliance');
    } else {
      setIsAdminConsoleOpen(true);
      setActiveView('projects');
    }
  };

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-50 transition-all shadow-sm">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-md shadow-primary/20">
            <ShieldCheck className="w-5 h-5 fill-white/20" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#1a2b3c]">AptiaOne</span>
        </div>

        {/* Project Selector - Only visible in Workspace Mode */}
        {!isAdminConsoleOpen && (
          <div className="flex items-center gap-3">
            <div className="h-6 w-px bg-border mx-2" />
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hidden md:inline">Project:</span>
              <Select 
                value={selectedProject?.id} 
                onValueChange={(id) => {
                  const p = projects.find(proj => proj.id === id);
                  if (p) setSelectedProject(p);
                }}
              >
                <SelectTrigger className="h-9 border-none bg-primary/5 text-primary font-bold text-[11px] rounded-lg min-w-[180px] hover:bg-primary/10 transition-colors">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                    <SelectValue placeholder="Select Project" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl border-none shadow-2xl">
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id} className="text-xs font-semibold py-2.5 rounded-lg">
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {!isAdminConsoleOpen && (
          <div className="relative max-w-xs w-full ml-4 hidden lg:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search Workspace..." 
              className="pl-9 h-10 bg-muted/20 border-none rounded-xl text-xs font-medium placeholder:text-muted-foreground/60 w-full"
            />
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {userRole === 'admin' && (
          <Button 
            onClick={handleToggleAdminConsole}
            variant={isAdminConsoleOpen ? "secondary" : "outline"} 
            className={cn(
              "h-10 rounded-xl text-[11px] font-bold gap-2 px-4 shadow-sm border-primary/20 transition-all",
              isAdminConsoleOpen ? "bg-primary/10 text-primary border-primary/30" : "text-primary hover:bg-primary/5"
            )}
          >
            {isAdminConsoleOpen ? (
              <>
                <LayoutDashboard className="w-3.5 h-3.5" />
                Workspace
              </>
            ) : (
              <>
                <Settings2 className="w-3.5 h-3.5" />
                Admin Console
              </>
            )}
          </Button>
        )}

        {!isAdminConsoleOpen && (
          <Button variant="outline" size="sm" className="h-10 rounded-xl text-[11px] font-bold border-muted-foreground/10 hover:bg-muted/30 gap-2 px-4 hidden sm:flex">
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </Button>
        )}

        <div className="flex items-center gap-3 pl-4 border-l h-9">
          <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-muted-foreground hover:bg-muted/40 hidden xs:flex">
            <Bell className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold text-[#1a2b3c] leading-tight">
                {userRole === 'admin' ? 'Sarah Mitchell' : 'Senior Analyst'}
              </p>
              <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-[0.1em] mt-0.5">
                {userRole === 'admin' ? (isAdminConsoleOpen ? 'SYSTEM ADMIN' : 'ADMIN MODE') : 'ANALYST'}
              </p>
            </div>
            <Avatar className="w-10 h-10 border-2 border-primary/10 bg-muted shadow-sm cursor-pointer hover:border-primary/30 transition-all">
              <AvatarImage src={`https://picsum.photos/seed/${userRole === 'admin' ? 'sarah' : 'analyst'}/40/40`} />
              <AvatarFallback className="font-bold text-xs">{userRole === 'admin' ? 'SM' : 'AN'}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
