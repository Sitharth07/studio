"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

type AppMode = 'user' | 'admin';

interface Project {
  id: string;
  name: string;
}

interface AppState {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  projects: Project[];
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<AppMode>('user');
  const [selectedProject, setSelectedProject] = useState<Project | null>({ id: '1', name: 'Scheme A - Global Pension Plan' });
  
  const projects: Project[] = [
    { id: '1', name: 'Scheme A - Global Pension Plan' },
    { id: '2', name: 'Scheme B - Local Retirement Trust' },
    { id: '3', name: 'Corporate Master Trust 2024' },
  ];

  return (
    <AppContext.Provider value={{ mode, setMode, selectedProject, setSelectedProject, projects }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
