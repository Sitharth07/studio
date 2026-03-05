"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  ShieldCheck, 
  FolderKanban, 
  Settings2, 
  History, 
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
    <div className="w-[260px] h-screen bg-[#1a2b3c] flex flex-col fixed left-0 top-0 z-40 text-white/70 shadow-xl border-r border-white/5">
      {/* Brand Section */}
      <div className="p-6 flex items-center gap-3 mb-4">
        <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center text-white shadow-lg">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <span className="text-lg font-bold tracking-tight text-white">Aptia</span>
      </div>
      
      {/* Navigation Section */}
      <div className="flex-1 overflow-y-auto px-3 space-y-6">
        <div className="space-y-1">
          <p className="px-3 mb-2 text-[10px] font-bold text-white/30 uppercase tracking-[0.1em]">
            Management
          </p>
          
          <nav className="space-y-0.5">
            {adminItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium transition-all relative group",
                    isActive 
                      ? "bg-white/10 text-white" 
                      : "hover:bg-white/5 hover:text-white"
                  )}
                >
                  {/* Active Indicator Bar */}
                  {isActive && (
                    <div className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-primary rounded-full" />
                  )}
                  
                  <item.icon className={cn(
                    "w-4 h-4 shrink-0 transition-colors",
                    isActive ? "text-primary" : "text-white/40 group-hover:text-white/60"
                  )} />
                  
                  <span className="truncate">{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Footer Status */}
      <div className="p-4 mt-auto">
        <div className="bg-white/5 rounded-lg p-3 border border-white/5 text-[11px]">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-white/30 font-medium">System Status</span>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-emerald-400 font-bold uppercase tracking-wider text-[9px]">Online</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/30 font-medium">Node</span>
            <span className="text-white/60 font-mono">prod-ext-01</span>
          </div>
        </div>
      </div>
    </div>
  );
}
