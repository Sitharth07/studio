"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bell, Settings2, LayoutDashboard } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from '@/lib/utils';
import { AptiaLogo } from '@/components/ui/aptia-logo';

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
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-50 shadow-sm transition-all font-body">
      <div className="flex items-center gap-6 flex-1">
        {!isAdminConsoleOpen ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <AptiaLogo size="sm" showText={false} className="bg-transparent p-0 shadow-none" />
              <span className="text-xl font-bold tracking-tight text-[#1a2b3c]">Aptia</span>
            </div>
            <div className="h-6 w-px bg-border mx-2" />
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest hidden md:inline">Project:</span>
              <Select 
                value={selectedProject?.id} 
                onValueChange={(id) => {
                  const p = projects.find(proj => proj.id === id);
                  if (p) setSelectedProject(p);
                }}
              >
                <SelectTrigger className="h-9 border border-border bg-white text-foreground font-semibold text-[12px] rounded-full min-w-[200px] hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <SelectValue placeholder="Select Project" />
                  </div>
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  {projects.map((p) => (
                    <SelectItem key={p.id} value={p.id} className="text-xs font-medium">
                      {p.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-[0.2em]">Admin Mode</p>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {userRole === 'admin' && (
          <Button 
            onClick={handleToggleAdminConsole}
            className={cn(
              "h-9 rounded-full text-[11px] font-bold gap-2 px-4 transition-all shadow-none border",
              isAdminConsoleOpen 
                ? "bg-primary text-white hover:bg-primary/90 border-primary" 
                : "border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15"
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

        <div className="flex items-center gap-3 pl-4 border-l h-8">
          <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full text-muted-foreground hidden sm:flex">
            <Bell className="w-4.5 h-4.5" />
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-[12px] font-bold text-[#1a2b3c] leading-tight">
                Sarah Mitchell
              </p>
              <p className="text-[10px] text-muted-foreground font-medium mt-0.5">
                {userRole === 'admin' ? (isAdminConsoleOpen ? 'Administrator' : 'Admin Mode') : 'Scheme Analyst'}
              </p>
            </div>
            <Avatar className="w-9 h-9 border border-border bg-primary">
              <AvatarFallback className="font-bold text-[11px] text-white bg-transparent">
                SM
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}