
"use client";

import React from 'react';
import { NavSidebar } from '@/components/layout/nav-sidebar';
import { Header } from '@/components/layout/header';
import { UserWorkspace } from '@/components/user/workspace';
import { ProjectManagement } from '@/components/admin/project-management';
import { PromptTuning } from '@/components/admin-mode/prompt-tuning';
import { OperationsLog } from '@/components/admin/operations-log';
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
    case 'operations':
      return <OperationsLog />;
    case 'team':
      return <div className="p-10"><h1 className="text-3xl font-bold text-[#1a2b3c]">Team Management</h1><p className="text-muted-foreground mt-2 font-medium">Manage corporate roles and permissions.</p></div>;
    case 'status':
      return <div className="p-10"><h1 className="text-3xl font-bold text-[#1a2b3c]">System Status</h1><p className="text-muted-foreground mt-2 font-medium">Real-time health of AI extraction engines.</p></div>;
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
    <div className="min-h-screen bg-[#f4f7f9] flex">
      {/* Sidebar only visible in Admin Console */}
      {isAdminConsoleOpen && <NavSidebar />}
      
      <div className={cn(
        "flex-1 flex flex-col min-h-screen transition-all duration-300",
        isAdminConsoleOpen ? "pl-[260px]" : "pl-0"
      )}>
        <Header />
        
        <main className="flex-1 overflow-hidden relative">
          {isAdminConsoleOpen ? (
            <AdminViewSwitcher />
          ) : (
            <UserWorkspace />
          )}
        </main>
      </div>
    </div>
  );
}
