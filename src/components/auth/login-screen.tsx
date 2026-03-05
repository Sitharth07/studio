
"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck, Lock, AlertCircle } from 'lucide-react';
import { useApp } from '@/lib/store';

export function LoginScreen() {
  const { setIsAuthenticated, setUserRole, setMode } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (username === 'admin' && password === 'admin') {
      setUserRole('admin');
      setIsAuthenticated(true);
      setMode('admin');
    } else if (username === 'user' && password === 'user') {
      setUserRole('user');
      setIsAuthenticated(true);
      setMode('user');
    } else {
      setError('Invalid username or password. Please use admin/admin or user/user.');
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f4f7f9] p-4 font-body">
      <Card className="w-full max-w-md border-none shadow-2xl rounded-3xl overflow-hidden bg-white">
        <div className="bg-primary h-2 w-full" />
        <CardHeader className="space-y-4 pt-10 pb-8 text-center">
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-bold tracking-tight text-[#1a2b3c]">AptiaOne</CardTitle>
            <CardDescription className="text-base text-muted-foreground">Document Intelligence Platform</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="px-10 pb-10 space-y-6">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="username" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Username</Label>
              <Input 
                id="username"
                type="text" 
                placeholder="Enter username" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="h-12 rounded-xl bg-muted/30 border-none px-4 focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Password</Label>
              <Input 
                id="password"
                type="password" 
                placeholder="Enter password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-12 rounded-xl bg-muted/30 border-none px-4 focus:ring-2 focus:ring-primary/20"
                required
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 bg-red-50 text-red-600 rounded-xl text-xs font-medium animate-in fade-in duration-300">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <Button 
              type="submit"
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-base shadow-lg transition-all flex items-center justify-center gap-3 mt-2"
            >
              <Lock className="w-5 h-5" />
              Sign in with Corporate SSO
            </Button>
          </form>
          
          <p className="text-center text-[11px] text-muted-foreground leading-relaxed">
            Protected by enterprise-grade 256-bit encryption. <br />
            Access is restricted to authorized Aptia analysts only.
          </p>
        </CardContent>
        <CardFooter className="bg-muted/10 border-t py-6 justify-center">
          <p className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/60">
            Aptia Enterprise Systems
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
