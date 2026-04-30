
"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bell, Settings2, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProjectSwitcher } from './project-switcher';
import { UploadModal } from '../user/upload-modal';

export function Header() {
  const { 
    userRole, 
    isAdminConsoleOpen, 
    setIsAdminConsoleOpen,
    setActiveView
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
              <span className="text-xl font-bold tracking-tight text-[#1a2b3c]">Aptia</span>
            </div>
            <div className="h-6 w-px bg-border mx-2" />
            <ProjectSwitcher />
            <div className="ml-2">
              <UploadModal />
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Admin Mode</p>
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
