
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AppView = 
  | 'compliance' 
  | 'reports' 
  | 'projects' 
  | 'tuning' 
  | 'operations' 
  | 'team' 
  | 'status';

export type UserRole = 'user' | 'admin' | null;

export interface Project {
  id: string;
  name: string;
  clientName: string;
  schemeType: 'DB' | 'DC' | 'Hybrid';
}

export interface Document {
  id: string;
  name: string;
  tag: 'Trust Deed' | 'Factor Booklet' | 'BBS' | 'Scheme Proforma' | 'Member Booklet';
  status: 'Uploaded' | 'Parsed' | 'Embedded' | 'Ready' | 'Error';
  pages: number;
}

interface AppState {
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  isAdminConsoleOpen: boolean;
  setIsAdminConsoleOpen: (val: boolean) => void;
  selectedProject: Project | null;
  setSelectedProject: (project: Project | null) => void;
  projects: Project[];
  documents: Document[];
  setDocuments: React.Dispatch<React.SetStateAction<Document[]>>;
  isPaneCOpen: boolean;
  setIsPaneCOpen: (val: boolean) => void;
  selectedCitation: { docName: string; page: number; text: string } | null;
  setSelectedCitation: (val: { docName: string; page: number; text: string } | null) => void;
  hasResults: boolean;
  setHasResults: (val: boolean) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [activeView, setActiveView] = useState<AppView>('compliance');
  const [isAdminConsoleOpen, setIsAdminConsoleOpen] = useState(false);
  const [isPaneCOpen, setIsPaneCOpen] = useState(false);
  const [selectedCitation, setSelectedCitation] = useState<{ docName: string; page: number; text: string } | null>(null);
  const [hasResults, setHasResults] = useState(false);
  
  const projects: Project[] = [
    { id: '1', name: 'Global Pension Plan', clientName: 'Scheme A', schemeType: 'DB' },
    { id: '2', name: 'Local Retirement Trust', clientName: 'Scheme B', schemeType: 'DC' },
    { id: '3', name: 'Master Trust 2024', clientName: 'Corporate', schemeType: 'Hybrid' },
  ];

  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0]);

  const [documents, setDocuments] = useState<Document[]>([
    { id: 'd1', name: 'Trust Deed 2023.pdf', tag: 'Trust Deed', status: 'Ready', pages: 142 },
    { id: 'd2', name: 'Early Retirement Factors.pdf', tag: 'Factor Booklet', status: 'Ready', pages: 24 },
  ]);

  return (
    <AppContext.Provider value={{ 
      isAuthenticated, setIsAuthenticated,
      userRole, setUserRole,
      activeView, setActiveView,
      isAdminConsoleOpen, setIsAdminConsoleOpen,
      selectedProject, setSelectedProject, 
      projects,
      documents, setDocuments,
      isPaneCOpen, setIsPaneCOpen,
      selectedCitation, setSelectedCitation,
      hasResults, setHasResults
    }}>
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
