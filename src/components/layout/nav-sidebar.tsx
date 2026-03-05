"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  ShieldCheck, 
  FolderKanban, 
  Settings2, 
  History, 
  ChevronRight,
} from 'lucide-react';
import { useApp, AppView } from '@/lib/store';

interface NavItem {
  id: AppView;
  name: string;
  icon: any;
}

export function NavSidebar() {
  const { activeView, setActiveView } = useApp();

  const adminItems: NavItem[] = [
    { id: 'projects', name: 'Projects & Ingestion', icon: FolderKanban },
    { id: 'tuning', name: 'Schema Tuning', icon: Settings2 },
    { id: 'operations', name: 'Operations Log', icon: History },
  ];

  return (
    <div className="w-[260px] h-screen bg-sidebar-background flex flex-col fixed left-0 top-0 z-40 text-sidebar-foreground shadow-xl">
      <div className="p-6 pt-8 flex items-center gap-3 border-b border-sidebar-border/30 pb-6 mb-4">
        <div className="w-9 h-9 bg-primary rounded-md flex items-center justify-center text-white shadow-lg">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">Aptia</span>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar px-3 space-y-8 py-4">
        <div className="space-y-2">
          <p className="px-4 text-[10px] font-bold text-sidebar-foreground/40 uppercase tracking-widest">
            Management
          </p>
          
          <nav className="space-y-1">
            {adminItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={cn(
                  "w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all group",
                  activeView === item.id 
                    ? "bg-sidebar-accent text-sidebar-primary-foreground" 
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon className={cn(
                    "w-4.5 h-4.5 transition-colors",
                    activeView === item.id ? "text-primary" : "text-sidebar-foreground/40 group-hover:text-primary"
                  )} />
                  {item.name}
                </div>
                
                {activeView === item.id && (
                  <div className="w-1.5 h-1.5 bg-primary rounded-full shadow-glow" />
                )}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <div className="p-4 border-t border-sidebar-border/30">
        <div className="bg-white/5 rounded-lg p-3 border border-white/5 text-[11px]">
          <div className="flex items-center justify-between mb-1">
            <span className="text-sidebar-foreground/40">Status</span>
            <span className="text-primary font-bold">Connected</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sidebar-foreground/40">Node</span>
            <span className="text-sidebar-foreground/80">Production-01</span>
          </div>
        </div>
      </div>
    </div>
  );
}
