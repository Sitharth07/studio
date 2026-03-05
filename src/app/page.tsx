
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

export default function Home() {
  const { mode, isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  return (
    <div className="min-h-screen bg-[#f4f7f9]">
      {mode === 'admin' && <NavSidebar />}
      <Header />
      
      <main className="relative">
        {mode === 'user' ? (
          <UserWorkspace />
        ) : (
          <div className="space-y-0">
            {/* For the dev mockup, we default to Project Management. 
                In a real app, these would be routed by URL. */}
            <ProjectManagement />
          </div>
        )}
      </main>
    </div>
  );
}
