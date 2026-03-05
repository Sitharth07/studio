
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

export function AdminViewSwitcher() {
  const { adminView, userRole } = useApp();

  // Guard against unauthorized access to admin views
  if (userRole !== 'admin') return <UserWorkspace />;

  switch (adminView) {
    case 'projects':
      return <ProjectManagement />;
    case 'ingestion':
      return <ProjectManagement />; // Reusing ingestion logic from ProjectManagement for now
    case 'tuning':
      return <PromptTuning />;
    case 'operations':
      return <OperationsLog />;
    case 'team':
      return <div className="ml-[240px] p-10">Team Management Coming Soon</div>;
    default:
      return <ProjectManagement />;
  }
}

export default function Home() {
  const { mode, isAuthenticated, userRole } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9]">
      {/* Side nav only visible for admin role and in admin mode */}
      {userRole === 'admin' && mode === 'admin' && <NavSidebar />}
      <Header />
      
      <main className="relative">
        {mode === 'user' || userRole !== 'admin' ? (
          <UserWorkspace />
        ) : (
          <AdminViewSwitcher />
        )}
      </main>
    </div>
  );
}
