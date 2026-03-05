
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
    <div className="flex h-full overflow-hidden bg-[#f4f7f9] relative">
      {/* Pane A: Selection (Left Sidebar Panel) */}
      <QuestionPane />

      {/* Pane B: Analysis (Center Feed) */}
      <AnalysisPane />

      {/* Pane C: Evidence (Right Sidebar Panel) */}
      {isPaneCOpen && <EvidencePane />}
    </div>
  );
}
