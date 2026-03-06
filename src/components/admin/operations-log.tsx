"use client";

import React from 'react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Database, Search, Download, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { AUDIT_LOGS } from '@/lib/mock-data';

export function OperationsLog() {
  return (
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-[#1a2b3c] flex items-center gap-3">
              <Database className="w-8 h-8 text-primary" />
              Auditing & Operations Log
            </h1>
            <p className="text-muted-foreground font-medium">Full traceability for compliance and AI-human interaction.</p>
          </div>
          <Button className="rounded-full font-bold border-primary text-primary bg-transparent h-11 px-6 shadow-none gap-2 transition-all hover:bg-primary/10 active:bg-primary/15 border">
            <Download className="w-4 h-4" />
            Export Audit Trail
          </Button>
        </div>

        <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
          <CardHeader className="border-b px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search logs by user, question, or content..." className="pl-11 bg-muted/30 border-none rounded-xl h-11 focus:ring-primary/20" />
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="font-bold text-xs gap-2 rounded-xl">
                  <Filter className="w-3.5 h-3.5" />
                  Filter
                </Button>
                <div className="h-6 w-px bg-border" />
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Showing last 500 entries
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/10">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest py-6">Timestamp</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">User</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Action</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Question Asked</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">AI Result</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest text-primary">Human Edit</TableHead>
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest text-right">Source</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {AUDIT_LOGS.map((log) => (
                  <TableRow key={log.id} className="hover:bg-muted/5 transition-colors border-b-border/30">
                    <TableCell className="px-8 py-5 text-[11px] font-medium text-muted-foreground whitespace-nowrap">
                      {log.timestamp}
                    </TableCell>
                    <TableCell className="font-bold text-[13px] text-[#1a2b3c] whitespace-nowrap">
                      {log.user}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="text-[9px] font-bold uppercase tracking-widest bg-muted/50 border-none px-2">
                        {log.actionType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-[12px] font-semibold text-[#1a2b3c]">
                      {log.questionAsked}
                    </TableCell>
                    <TableCell className="text-[12px] text-muted-foreground italic font-serif">
                      "{log.aiAnswer}"
                    </TableCell>
                    <TableCell>
                      {log.humanEdit ? (
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold text-red-400/60 line-through">{log.aiAnswer}</span>
                          <span className="text-[12px] font-bold text-primary">{log.humanEdit}</span>
                        </div>
                      ) : (
                        <span className="text-[11px] text-muted-foreground/30">—</span>
                      )}
                    </TableCell>
                    <TableCell className="px-8 text-right">
                      <Badge className="bg-primary/5 text-primary hover:bg-primary/5 border-none text-[9px] font-bold italic">
                        {log.sourceCited}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
