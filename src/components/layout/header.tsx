
"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { ProjectSwitcher } from './project-switcher';
import { UploadModal } from '../user/upload-modal';

export function Header() {
  const { 
    isAdminConsoleOpen
  } = useApp();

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
        {/* Profile and Admin controls removed per user request for Phase 1 */}
      </div>
    </header>
  );
}
