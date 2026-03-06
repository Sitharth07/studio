
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  FolderKanban, 
  Settings2, 
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { useApp, AppView } from '@/lib/store';
import { AptiaLogo } from '@/components/ui/aptia-logo';

interface NavItem {
  id: AppView;
  name: string;
  icon: any;
}

export function NavSidebar() {
  const { activeView, setActiveView } = useApp();

  const adminItems: NavItem[] = [
    { id: 'projects', name: 'Projects & Clients', icon: FolderKanban },
    { id: 'tuning', name: 'CCW Fields', icon: Settings2 },
    { id: 'audit', name: 'Audit Trail', icon: ShieldCheck },
    { id: 'system', name: 'System Logs', icon: Terminal },
  ];

  return (
    <div className="w-[280px] h-screen bg-[#1a2b3c] flex flex-col fixed left-0 top-0 z-40 text-white/70 shadow-xl border-r border-white/5">
      {/* Brand Section */}
      <div className="p-8 flex flex-col items-center mb-4">
        <AptiaLogo className="bg-transparent p-0" />
      </div>
      
      {/* Navigation Section */}
      <div className="flex-1 overflow-y-auto px-4 space-y-6">
        <div className="space-y-2">
          <p className="px-3 mb-3 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
            Management
          </p>
          
          <nav className="space-y-1">
            {adminItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={cn(
                    "w-full flex items-center gap-4 px-4 py-3 rounded-lg text-[14px] font-semibold transition-all relative group",
                    isActive 
                      ? "bg-white/10 text-white shadow-sm" 
                      : "hover:bg-white/5 hover:text-white"
                  )}
                >
                  {/* Active Indicator Bar */}
                  {isActive && (
                    <div className="absolute left-0 top-2 bottom-2 w-1 bg-primary rounded-full" />
                  )}
                  
                  <item.icon className={cn(
                    "w-4.5 h-4.5 shrink-0 transition-colors",
                    isActive ? "text-primary" : "text-white/40 group-hover:text-white/60"
                  )} />
                  
                  <span className="truncate">{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
