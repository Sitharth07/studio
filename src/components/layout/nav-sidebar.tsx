
"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  FileUp, 
  Settings2, 
  Activity, 
  Users,
  Database
} from 'lucide-react';
import { useApp, AdminView } from '@/lib/store';

interface NavItem {
  id: AdminView;
  name: string;
  icon: any;
}

const ADMIN_NAV: NavItem[] = [
  { id: 'projects', name: 'Projects', icon: LayoutDashboard },
  { id: 'ingestion', name: 'Ingestion', icon: FileUp },
  { id: 'tuning', name: 'Prompt Tuning', icon: Settings2 },
  { id: 'operations', name: 'Operations', icon: Activity },
  { id: 'team', name: 'Team', icon: Users },
];

export function NavSidebar() {
  const { adminView, setAdminView } = useApp();

  return (
    <div className="w-[240px] h-screen bg-[#1a2b3c] flex flex-col fixed left-0 top-0 z-40 text-white shadow-2xl">
      <div className="p-6 pt-10">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-8">
          COMMAND CENTER
        </p>
        
        <nav className="space-y-1">
          {ADMIN_NAV.map((item) => (
            <button
              key={item.id}
              onClick={() => setAdminView(item.id)}
              className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all group relative",
                adminView === item.id 
                  ? "bg-primary text-white shadow-lg shadow-primary/20" 
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                adminView === item.id ? "text-white" : "text-slate-500 group-hover:text-primary"
              )} />
              {item.name}
              
              {adminView === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
              )}
            </button>
          ))}
        </nav>
      </div>

      <div className="p-6 mt-auto">
        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-3">System Status</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[11px] font-medium">
              <span className="text-slate-400">Node Cluster</span>
              <span className="text-primary">Online</span>
            </div>
            <div className="h-1 bg-white/5 rounded-full overflow-hidden">
              <div className="w-full h-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
