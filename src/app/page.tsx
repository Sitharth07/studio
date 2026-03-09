
"use client";

import React from 'react';
import { NavSidebar } from '@/components/layout/nav-sidebar';
import { Header } from '@/components/layout/header';
import { UserWorkspace } from '@/components/user/workspace';
import { ProjectManagement } from '@/components/admin/project-management';
import { PromptTuning } from '@/components/admin-mode/prompt-tuning';
import { ActivityLog } from '@/components/admin/audit-trail';
import { SystemLogs } from '@/components/admin/system-logs';
import { LoginScreen } from '@/components/auth/login-screen';
import { useApp } from '@/lib/store';
import { cn } from '@/lib/utils';

export function AdminViewSwitcher() {
  const { activeView } = useApp();

  switch (activeView) {
    case 'projects':
      return <ProjectManagement />;
    case 'tuning':
      return <PromptTuning />;
    case 'activity':
      return <ActivityLog />;
    case 'system':
      return <SystemLogs />;
    default:
      return <ProjectManagement />;
  }
}

export default function Home() {
  const { isAuthenticated, isAdminConsoleOpen } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="h-screen w-full flex overflow-hidden bg-[#f4f7f9]">
      {/* Sidebar only visible in Admin Console */}
      {isAdminConsoleOpen && <NavSidebar />}
      
      <div className={cn(
        "flex-1 flex flex-col h-full overflow-hidden transition-all duration-300",
        isAdminConsoleOpen ? "pl-[280px]" : "pl-0"
      )}>
        <Header />
        
        <main className="flex-1 overflow-hidden relative">
          {isAdminConsoleOpen ? (
            <div className="h-full overflow-y-auto custom-scrollbar">
              <AdminViewSwitcher />
            </div>
          ) : (
            <UserWorkspace />
          )}
        </main>
      </div>
    </div>
  );
}
