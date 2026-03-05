"use client";

import React, { useState } from 'react';
import { NavSidebar } from '@/components/layout/nav-sidebar';
import { Header } from '@/components/layout/header';
import { QuestionSidebar } from '@/components/compliance/question-sidebar';
import { AnalysisWorkspace } from '@/components/user-mode/analysis-workspace';
import { PromptTuning } from '@/components/admin-mode/prompt-tuning';
import { useApp } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { mode } = useApp();
  const { toast } = useToast();
  const [isAnalysisRunning, setIsAnalysisRunning] = useState(false);

  const handleRunCheck = (count: number) => {
    setIsAnalysisRunning(true);
    toast({
      title: "Analysis Started",
      description: `Processing ${count} compliance questions using AI...`,
    });
    
    // Simulate API delay
    setTimeout(() => {
      // Logic to actually finish or stream results would go here
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {mode === 'admin' && <NavSidebar />}
      <Header />
      
      <main className="relative">
        {mode === 'user' ? (
          <div className="flex">
            <QuestionSidebar onRunCheck={handleRunCheck} />
            <AnalysisWorkspace isRunning={isAnalysisRunning} />
          </div>
        ) : (
          <PromptTuning />
        )}
      </main>
    </div>
  );
}
