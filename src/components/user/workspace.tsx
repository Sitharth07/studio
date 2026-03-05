
"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { QuestionPane } from './question-pane';
import { AnalysisPane } from './analysis-pane';
import { EvidencePane } from './evidence-pane';
import { cn } from '@/lib/utils';

export function UserWorkspace() {
  const { isPaneCOpen } = useApp();

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-[#f4f7f9] ml-[260px]">
      {/* Pane A: Selection (Left Sidebar) */}
      <QuestionPane />

      {/* Pane B: Analysis (Center) */}
      <AnalysisPane />

      {/* Pane C: Evidence (Right Sidebar) */}
      {isPaneCOpen && <EvidencePane />}
    </div>
  );
}
