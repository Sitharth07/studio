
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  ShieldCheck, 
  BookOpen, 
  BarChart3, 
  FolderKanban, 
  Settings2, 
  History, 
  Users2, 
  Activity,
  ChevronRight
} from 'lucide-react';
import { useApp, AppView } from '@/lib/store';

interface NavItem {
  id: AppView;
  name: string;
  icon: any;
  adminOnly?: boolean;
}

const SIDEBAR_SECTIONS = [
  {
    label: 'Workspace',
    items: [
      { id: 'compliance', name: 'Compliance Workspace', icon: ShieldCheck },
      { id: 'library', name: 'Questions Library', icon: BookOpen },
      { id: 'reports', name: 'Reports / Export', icon: BarChart3 },
    ] as NavItem[]
  },
  {
    label: 'Knowledge Management',
    adminOnly: true,
    items: [
      { id: 'projects', name: 'Projects', icon: FolderKanban },
      { id: 'tuning', name: 'Schema Tuning', icon: Settings2 },
    ] as NavItem[]
  },
  {
    label: 'Platform',
    adminOnly: true,
    items: [
      { id: 'operations', name: 'Operations', icon: History },
      { id: 'team', name: 'Team', icon: Users2 },
      { id: 'status', name: 'System Status', icon: Activity },
    ] as NavItem[]
  }
];

export function NavSidebar() {
  const { activeView, setActiveView, userRole } = useApp();

  return (
    <div className="w-[260px] h-screen bg-[#1a2b3c] flex flex-col fixed left-0 top-0 z-40 text-white shadow-2xl border-r border-white/5">
      <div className="p-6 pt-10 flex items-center gap-3 border-b border-white/5 pb-8 mb-4">
        <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
          <ShieldCheck className="w-6 h-6 fill-white/20" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white font-headline">AptiaOne</span>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar px-4 space-y-8 py-4">
        {SIDEBAR_SECTIONS.map((section) => {
          if (section.adminOnly && userRole !== 'admin') return null;

          return (
            <div key={section.label} className="space-y-2">
              <p className="px-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                {section.label}
              </p>
              
              <nav className="space-y-1">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveView(item.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all group relative",
                      activeView === item.id 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={cn(
                        "w-4.5 h-4.5 transition-colors",
                        activeView === item.id ? "text-white" : "text-slate-500 group-hover:text-primary"
                      )} />
                      {item.name}
                    </div>
                    
                    {activeView === item.id ? (
                      <div className="w-1 h-4 bg-white/40 rounded-full" />
                    ) : (
                      <ChevronRight className="w-3.5 h-3.5 text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </button>
                ))}
              </nav>
            </div>
          );
        })}
      </div>

      <div className="p-6 border-t border-white/5 bg-black/10">
        <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Knowledge Engine</p>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[11px] font-medium">
              <span className="text-slate-500">Status</span>
              <span className="text-primary font-bold">Optimized</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
