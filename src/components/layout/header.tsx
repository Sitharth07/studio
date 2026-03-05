"use client";

import React from 'react';
import { useApp } from '@/lib/store';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Bell, ChevronDown, UserCircle } from 'lucide-react';
import { Button } from '../ui/button';

export function Header() {
  const { mode, setMode, selectedProject, setSelectedProject, projects } = useApp();

  return (
    <header className="h-16 border-b bg-white/80 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-8 ml-64">
      <div className="flex items-center gap-6">
        <div className="w-64">
          <Select 
            value={selectedProject?.id} 
            onValueChange={(id) => setSelectedProject(projects.find(p => p.id === id) || null)}
          >
            <SelectTrigger className="w-full bg-muted/50 border-none h-10 font-medium">
              <SelectValue placeholder="Select Project" />
            </SelectTrigger>
            <SelectContent>
              {projects.map((p) => (
                <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3 bg-muted/50 px-4 py-1.5 rounded-full border border-border">
          <Label htmlFor="mode-toggle" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {mode === 'admin' ? 'Admin Mode' : 'User Mode'}
          </Label>
          <Switch 
            id="mode-toggle" 
            checked={mode === 'admin'} 
            onCheckedChange={(checked) => setMode(checked ? 'admin' : 'user')} 
          />
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full border-2 border-white" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 px-2 hover:bg-muted rounded-full transition-colors">
                <Avatar className="w-8 h-8 border">
                  <AvatarImage src="https://picsum.photos/seed/user/40/40" />
                  <AvatarFallback><UserCircle className="w-6 h-6" /></AvatarFallback>
                </Avatar>
                <div className="text-left hidden sm:block">
                  <p className="text-sm font-semibold leading-none">James Wilson</p>
                  <p className="text-xs text-muted-foreground">Pension Analyst</p>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile Settings</DropdownMenuItem>
              <DropdownMenuItem>Security</DropdownMenuItem>
              <DropdownMenuItem>Activity Log</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
