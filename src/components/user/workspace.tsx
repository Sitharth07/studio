"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { QuestionPane } from './question-pane';
import { AnalysisPane } from './analysis-pane';
import { EvidencePane } from './evidence-pane';

export function UserWorkspace() {
  const { isPaneCOpen } = useApp();

  return (
    <div className="flex h-full w-full overflow-hidden bg-[#f4f7f9] relative">
      {/* Pane A: Selection (Left Sidebar Panel - Fixed & Independent Scroll) */}
      <QuestionPane />

      {/* Pane B: Analysis (Center Feed - Independent Scroll with Fixed Input) */}
      <AnalysisPane />

      {/* Pane C: Evidence (Right Sidebar Panel - Fixed) */}
      {isPaneCOpen && <EvidencePane />}
    </div>
  );
}
