
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AppView = 
  | 'compliance' 
  | 'reports' 
  | 'projects' 
  | 'tuning' 
  | 'operations';

export type UserRole = 'user' | 'admin' | null;

export interface Client {
  id: string;
  name: string;
  description: string;
  projectCount: number;
}

export interface Project {
  id: string;
  clientIds: string[]; // Changed to support multiple clients
  name: string;
  schemeName: string;
  schemeType: 'DB' | 'DC' | 'Hybrid';
  lastBuild: string;
  totalTokens: string;
}

export interface Document {
  id: string;
  projectId: string;
  name: string;
  tag: 'Trust Deed' | 'Factor Manual' | 'BBS' | 'Scheme Proforma' | 'ASI' | 'SKD';
  status: 'Uploaded' | 'Processing' | 'Indexed' | 'Ready' | 'Error';
  pages: number;
  uploadTime: string;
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
  clients: Client[];
  setClients: React.Dispatch<React.SetStateAction<Client[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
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
  const [activeView, setActiveView] = useState('compliance' as AppView);
  const [isAdminConsoleOpen, setIsAdminConsoleOpen] = useState(false);
  const [isPaneCOpen, setIsPaneCOpen] = useState(false);
  const [selectedCitation, setSelectedCitation] = useState<{ docName: string; page: number; text: string } | null>(null);
  const [hasResults, setHasResults] = useState(false);
  
  const [clients, setClients] = useState<Client[]>([
    { id: 'c1', name: 'Aptia Corporate', description: 'Internal testing and benchmarking', projectCount: 2 },
    { id: 'c2', name: 'Scheme A Holdings', description: 'Legacy DB schemes', projectCount: 1 },
  ]);

  const [projects, setProjects] = useState<Project[]>([
    { id: '1', clientIds: ['c2'], name: 'Global Pension Plan', schemeName: 'GPP-2024', schemeType: 'DB', lastBuild: '2h ago', totalTokens: '142k' },
    { id: '2', clientIds: ['c1'], name: 'Local Retirement Trust', schemeName: 'LRT-V2', schemeType: 'DC', lastBuild: '1d ago', totalTokens: '88k' },
    { id: '3', clientIds: ['c1'], name: 'Master Trust 2024', schemeName: 'MT-Alpha', schemeType: 'Hybrid', lastBuild: 'Never', totalTokens: '0' },
  ]);

  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0]);

  const [documents, setDocuments] = useState<Document[]>([
    { id: 'd1', projectId: '1', name: 'Trust Deed 2023.pdf', tag: 'Trust Deed', status: 'Ready', pages: 142, uploadTime: '2024-05-20 10:00' },
    { id: 'd2', projectId: '1', name: 'Early Retirement Factors.pdf', tag: 'Factor Manual', status: 'Ready', pages: 24, uploadTime: '2024-05-20 11:30' },
    { id: 'd3', projectId: '2', name: 'BBS Rules.pdf', tag: 'BBS', status: 'Uploaded', pages: 12, uploadTime: '2024-05-21 09:00' },
  ]);

  return (
    <AppContext.Provider value={{ 
      isAuthenticated, setIsAuthenticated,
      userRole, setUserRole,
      activeView, setActiveView,
      isAdminConsoleOpen, setIsAdminConsoleOpen,
      selectedProject, setSelectedProject, 
      clients, setClients,
      projects, setProjects,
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
