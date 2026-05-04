
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

export type AppView = 
  | 'compliance' 
  | 'reports' 
  | 'projects' 
  | 'tuning' 
  | 'activity'
  | 'system';

export type UserRole = 'user' | 'admin' | null;

export interface Client {
  id: string;
  name: string;
  description: string;
  projectCount: number;
}

export interface Project {
  id: string;
  clientIds: string[];
  name: string;
  lastBuild: string;
  totalTokens: string;
  isPinned?: boolean;
  sections: string[];
}

export type FileType = 'PDF' | 'Excel' | 'Text';

export interface Document {
  id: string;
  projectId: string;
  name: string;
  tag: string; // 'Primary' | 'Secondary'
  fileType: FileType;
  status: 'Uploaded' | 'Processing' | 'Indexed' | 'Ready' | 'Error';
  pages: number;
  uploadTime: string;
}

export interface Citation {
  id: string;
  docName: string;
  docTag: string;
  page: number;
  text: string;
}

export interface SectionalAnswer {
  sectionName: string;
  value: string;
  evidence?: {
    [docId: string]: {
      value: string;
      page: number;
      text: string;
    }
  }
}

export interface AnalysisResult {
  id: string;
  fieldId: string;
  title: string;
  shortAnswer: string;
  sectionalAnswers?: SectionalAnswer[];
  explanation: string;
  confidence: number;
  sources: { name: string; page: number; text: string }[];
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
  toggleProjectPin: (id: string) => void;
  documents: Document[];
  setDocuments: React.Dispatch<React.SetStateAction<Document[]>>;
  isPaneCOpen: boolean;
  setIsPaneCOpen: (val: boolean) => void;
  openTabs: Citation[];
  addTab: (citation: Omit<Citation, 'id'>) => void;
  removeTab: (id: string) => void;
  activeTabId: string | null;
  setActiveTabId: (id: string | null) => void;
  hasResults: boolean;
  setHasResults: (val: boolean) => void;
  analysisResults: AnalysisResult[];
  setAnalysisResults: React.Dispatch<React.SetStateAction<AnalysisResult[]>>;
  // Comparison Modal State
  comparisonModalOpen: boolean;
  setComparisonModalOpen: (val: boolean) => void;
  activeComparisonResult: AnalysisResult | null;
  setActiveComparisonResult: (result: AnalysisResult | null) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>('admin');
  
  const [activeView, setActiveView] = useState('compliance' as AppView);
  const [isAdminConsoleOpen, setIsAdminConsoleOpen] = useState(false);
  const [isPaneCOpen, setIsPaneCOpen] = useState(false);
  const [openTabs, setOpenTabs] = useState<Citation[]>([]);
  const [activeTabId, setActiveTabId] = useState<string | null>(null);
  const [hasResults, setHasResults] = useState(false);
  const [analysisResults, setAnalysisResults] = useState<AnalysisResult[]>([]);
  
  // Comparison State
  const [comparisonModalOpen, setComparisonModalOpen] = useState(false);
  const [activeComparisonResult, setActiveComparisonResult] = useState<AnalysisResult | null>(null);

  const [clients, setClients] = useState<Client[]>([
    { id: 'c1', name: 'Meggitt Corporate', description: 'Internal testing and benchmarking', projectCount: 1 },
    { id: 'c2', name: 'Kingfisher Holdings', description: 'Legacy DB schemes', projectCount: 1 },
  ]);

  const [projects, setProjects] = useState<Project[]>([
    { 
      id: '1', 
      clientIds: ['c1'], 
      name: 'Meggitt', 
      lastBuild: '2h ago', 
      totalTokens: '142k', 
      isPinned: true,
      sections: ["1990 Section", "Dunlop Section", "Executive Section"]
    },
    { 
      id: '2', 
      clientIds: ['c2'], 
      name: 'Kingfisher', 
      lastBuild: '1d ago', 
      totalTokens: '88k',
      sections: ["Standard", "Kendall", "B&Q Transferee", "B&Q Legacy"]
    },
  ]);

  const [selectedProject, setSelectedProject] = useState<Project | null>(projects[0]);

  const toggleProjectPin = (id: string) => {
    setProjects(prev => {
      const pinnedCount = prev.filter(p => p.isPinned).length;
      return prev.map(p => {
        if (p.id === id) {
          const newPinnedState = !p.isPinned;
          if (newPinnedState && pinnedCount >= 5) return p;
          return { ...p, isPinned: newPinnedState };
        }
        return p;
      });
    });
  };

  const [documents, setDocuments] = useState<Document[]>([
    // Meggitt Documents (Project ID '1')
    { id: 'd_m1', projectId: '1', name: 'MEG_Scheme Knowledge Document.xlsm', tag: 'Primary', fileType: 'Excel', status: 'Ready', pages: 45, uploadTime: '2024-05-20 10:00' },
    { id: 'd_m2', projectId: '1', name: 'Meggitt Scheme Booklet.pdf', tag: 'Primary', fileType: 'PDF', status: 'Ready', pages: 32, uploadTime: '2024-05-20 10:05' },
    { id: 'd_m3', projectId: '1', name: 'MEG_Schedule Of Benefits By Category.pdf', tag: 'Primary', fileType: 'PDF', status: 'Ready', pages: 12, uploadTime: '2024-05-20 10:10' },
    { id: 'd_m4', projectId: '1', name: 'ExS_DJ_002 MPP-ERF-summary_years early_NL_Update KN review (005).pdf', tag: 'Primary', fileType: 'PDF', status: 'Ready', pages: 8, uploadTime: '2024-05-20 10:15' },
    { id: 'd_m5', projectId: '1', name: 'MEP_Scheme Knowledge Document.xlsm', tag: 'Primary', fileType: 'Excel', status: 'Ready', pages: 55, uploadTime: '2024-05-20 10:20' },
    { id: 'd_m6', projectId: '1', name: 'Scheme Details Form_Meggitt Pension Plan_1990 Section', tag: 'Secondary', fileType: 'PDF', status: 'Ready', pages: 110, uploadTime: '2024-05-20 10:25' },
    { id: 'd_m7', projectId: '1', name: 'Scheme Details Form - Meggitt Pension Plan_Dunlop Section.docx', tag: 'Secondary', fileType: 'PDF', status: 'Ready', pages: 40, uploadTime: '2024-05-20 10:30' },
    { id: 'd_m8', projectId: '1', name: 'Scheme Details Form - Meggitt Pension Plan_Dunlop Section (002).docx', tag: 'Secondary', fileType: 'PDF', status: 'Ready', pages: 15, uploadTime: '2024-05-20 10:35' },
    { id: 'd_m9', projectId: '1', name: 'Scheme Details Form_Meggitt Pension Plan_Executive Section', tag: 'Secondary', fileType: 'PDF', status: 'Ready', pages: 25, uploadTime: '2024-05-20 10:40' },
    
    // Kingfisher Documents (Project ID '2')
    { id: 'd_k1', projectId: '2', name: 'Kingfisher_pension.pdf', tag: 'Secondary', fileType: 'PDF', status: 'Ready', pages: 150, uploadTime: '2024-05-20 11:30' },
    { id: 'd_k2', projectId: '2', name: 'Final 2025 factor manual for sharing with Aptia', tag: 'Primary', fileType: 'Excel', status: 'Ready', pages: 60, uploadTime: '2024-05-20 11:35' },
    { id: 'd_k3', projectId: '2', name: 'Kingfisher Benefit Specification V6.0', tag: 'Secondary', fileType: 'Text', status: 'Ready', pages: 45, uploadTime: '2024-05-20 11:40' },
  ]);

  const addTab = (citation: Omit<Citation, 'id'>) => {
    const existingTabIndex = openTabs.findIndex(t => t.docName === citation.docName);
    
    if (existingTabIndex !== -1) {
      const updatedTabs = [...openTabs];
      updatedTabs[existingTabIndex] = {
        ...updatedTabs[existingTabIndex],
        page: citation.page,
        text: citation.text,
        docTag: citation.docTag
      };
      setOpenTabs(updatedTabs);
      setActiveTabId(updatedTabs[existingTabIndex].id);
    } else {
      const newId = Math.random().toString(36).substr(2, 9);
      const newTab = { ...citation, id: newId };
      setOpenTabs(prev => [...prev, newTab]);
      setActiveTabId(newId);
    }
    setIsPaneCOpen(true);
  };

  const removeTab = (id: string) => {
    setOpenTabs(prev => {
      const filtered = prev.filter(t => t.id !== id);
      if (activeTabId === id) {
        const remaining = filtered.length > 0;
        setActiveTabId(remaining ? filtered[filtered.length - 1].id : null);
        if (!remaining) setIsPaneCOpen(false);
      } else if (filtered.length === 0) {
        setIsPaneCOpen(false);
      }
      return filtered;
    });
  };

  return (
    <AppContext.Provider value={{ 
      isAuthenticated, setIsAuthenticated,
      userRole, setUserRole,
      activeView, setActiveView,
      isAdminConsoleOpen, setIsAdminConsoleOpen,
      selectedProject, setSelectedProject, 
      clients, setClients,
      projects, setProjects,
      toggleProjectPin,
      documents, setDocuments,
      isPaneCOpen, setIsPaneCOpen,
      openTabs, addTab, removeTab,
      activeTabId, setActiveTabId,
      hasResults, setHasResults,
      analysisResults, setAnalysisResults,
      comparisonModalOpen, setComparisonModalOpen,
      activeComparisonResult, setActiveComparisonResult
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
