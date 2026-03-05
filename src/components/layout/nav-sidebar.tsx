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
  ShieldCheck
} from 'lucide-react';
import { useApp } from '@/lib/store';

const NAV_ITEMS = [
  { name: 'Projects', icon: LayoutDashboard, href: '/' },
  { name: 'Ingestion', icon: FileUp, href: '/ingestion' },
  { name: 'Prompt Tuning', icon: Settings2, href: '/prompt-tuning', adminOnly: true },
  { name: 'Operations', icon: Activity, href: '/operations' },
  { name: 'Team', icon: Users, href: '/team' },
];

export function NavSidebar() {
  const pathname = usePathname();
  const { mode } = useApp();

  const filteredNavItems = NAV_ITEMS.filter(item => !item.adminOnly || mode === 'admin');

  return (
    <div className="w-64 h-screen border-r bg-white flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg">
          <ShieldCheck className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold tracking-tight text-primary">AptiaOne</span>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {filteredNavItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                isActive 
                  ? "bg-primary text-white shadow-sm" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-muted-foreground")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t mt-auto">
        <div className="bg-muted/30 rounded-lg p-4 text-center">
          <p className="text-xs text-muted-foreground mb-2">Aptia Enterprise v1.2.0</p>
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <div className="w-3/4 h-full bg-accent" />
          </div>
        </div>
      </div>
    </div>
  );
}
