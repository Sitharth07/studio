
"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  FileUp, 
  Settings2, 
  Activity, 
  Users,
  ShieldCheck,
  Database
} from 'lucide-react';
import { useApp } from '@/lib/store';

const ADMIN_NAV = [
  { name: 'Projects', icon: LayoutDashboard, href: '#projects' },
  { name: 'Ingestion', icon: FileUp, href: '#ingestion' },
  { name: 'Schema Tuning', icon: Settings2, href: '#tuning' },
  { name: 'Audit Logs', icon: Database, href: '#audit' },
  { name: 'Team', icon: Users, href: '#team' },
];

export function NavSidebar() {
  const { mode } = useApp();

  return (
    <div className="w-64 h-screen bg-[#1a2b3c] flex flex-col fixed left-0 top-0 z-40 text-white shadow-2xl">
      <div className="p-8 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-xl">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tight text-white leading-none">AptiaOne</span>
          <span className="text-[9px] uppercase tracking-widest text-primary font-bold mt-1">Admin Suite</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-8 space-y-2">
        {ADMIN_NAV.map((item) => (
          <button
            key={item.name}
            className={cn(
              "w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all group",
              item.name === 'Projects' 
                ? "bg-primary text-white shadow-lg" 
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn("w-5 h-5", item.name === 'Projects' ? "text-white" : "text-slate-500 group-hover:text-primary transition-colors")} />
            {item.name}
          </button>
        ))}
      </nav>

      <div className="p-6 mt-auto">
        <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-3">System Health</p>
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[11px] font-medium">
              <span className="text-slate-400">Knowledge Base</span>
              <span className="text-primary">98% Ready</span>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div className="w-[98%] h-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
