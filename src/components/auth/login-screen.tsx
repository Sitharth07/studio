
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Lock } from 'lucide-react';
import { useApp } from '@/lib/store';

export function LoginScreen() {
  const { setIsAuthenticated } = useApp();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#f4f7f9] p-4">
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
          <div className="bg-muted/30 p-6 rounded-2xl border border-border/50 space-y-4">
            <p className="text-sm font-medium text-center text-[#4a5568]">
              Enterprise Authentication Required
            </p>
            <Button 
              className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-full font-bold text-base shadow-lg transition-all flex items-center justify-center gap-3"
              onClick={() => setIsAuthenticated(true)}
            >
              <Lock className="w-5 h-5" />
              Sign in with Corporate SSO
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground">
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
