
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

export function ViewSwitcher() {
  const { activeView, userRole, isAdminConsoleOpen } = useApp();

  // If in Workspace Mode
  if (!isAdminConsoleOpen) {
    switch (activeView) {
      case 'reports':
        return <div className="ml-[260px] p-10"><h1 className="text-3xl font-bold">Compliance Reports</h1><p className="text-muted-foreground mt-2">Global insights and export logs.</p></div>;
      default:
        return <UserWorkspace />;
    }
  }

  // If in Admin Console Mode (Role restricted)
  if (userRole !== 'admin') {
    return <UserWorkspace />;
  }

  switch (activeView) {
    case 'projects':
      return <ProjectManagement />;
    case 'tuning':
      return <PromptTuning />;
    case 'operations':
      return <OperationsLog />;
    case 'team':
      return <div className="ml-[260px] p-10"><h1 className="text-3xl font-bold">Team Management</h1><p className="text-muted-foreground mt-2">Manage roles and permissions.</p></div>;
    case 'status':
      return <div className="ml-[260px] p-10"><h1 className="text-3xl font-bold">System Status</h1><p className="text-muted-foreground mt-2">Engine health and API latency logs.</p></div>;
    default:
      return <ProjectManagement />;
  }
}

export default function Home() {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9]">
      <NavSidebar />
      <Header />
      
      <main className="relative">
        <ViewSwitcher />
      </main>
    </div>
  );
}
