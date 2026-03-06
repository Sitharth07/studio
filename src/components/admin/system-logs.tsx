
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
import { Terminal, Search, Loader2, AlertCircle, CheckCircle2, Filter, History } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SYSTEM_LOGS } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function SystemLogs() {
  const renderStatus = (status: string) => {
    switch (status) {
      case 'Success':
      case 'Completed':
        return (
          <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50 gap-1.5 px-2 py-1 text-[10px] font-bold">
            <CheckCircle2 className="w-3 h-3" />
            {status}
          </Badge>
        );
      case 'Processing':
        return (
          <Badge className="bg-primary/5 text-primary border-primary/20 hover:bg-primary/5 gap-1.5 px-2 py-1 text-[10px] font-bold animate-pulse">
            <Loader2 className="w-3 h-3 animate-spin" />
            {status}
          </Badge>
        );
      case 'Error':
        return (
          <Badge className="bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-50 gap-1.5 px-2 py-1 text-[10px] font-bold">
            <AlertCircle className="w-3 h-3" />
            {status}
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-[#1a2b3c] flex items-center gap-3">
              <Terminal className="w-8 h-8 text-primary" />
              System Logs
            </h1>
            <p className="text-muted-foreground font-medium">Real-time technical activity across ingestion, indexing, and AI services.</p>
          </div>
          <Button variant="outline" className="rounded-full font-bold border-muted-foreground/20 text-[#1a2b3c] bg-white h-11 px-6 shadow-sm gap-2 transition-all hover:bg-muted/10 active:scale-95 border">
            <History className="w-4 h-4" />
            Clear Session Logs
          </Button>
        </div>

        <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
          <CardHeader className="border-b px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Filter by service or event..." className="pl-11 bg-muted/30 border-none rounded-xl h-11 focus:ring-primary/20" />
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="font-bold text-xs gap-2 rounded-xl">
                  <Filter className="w-3.5 h-3.5" />
                  Filter
                </Button>
                <div className="h-6 w-px bg-border" />
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                  Live Stream Active
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/10">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest py-6">Timestamp</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Service</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Event Type</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Status</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Project ID</TableHead>
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest text-right">Latency</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {SYSTEM_LOGS.map((log) => (
                  <React.Fragment key={log.id}>
                    <TableRow className={cn(
                      "hover:bg-muted/5 transition-colors border-b-border/30",
                      log.status === 'Error' && "bg-rose-50/20"
                    )}>
                      <TableCell className="px-8 py-5 text-[11px] font-medium text-muted-foreground whitespace-nowrap">
                        {log.timestamp}
                      </TableCell>
                      <TableCell className="font-bold text-[12px] text-[#1a2b3c] whitespace-nowrap">
                        {log.service}
                      </TableCell>
                      <TableCell className="text-[12px] font-semibold text-[#1a2b3c]">
                        {log.eventType}
                      </TableCell>
                      <TableCell>
                        {renderStatus(log.status)}
                      </TableCell>
                      <TableCell className="text-[11px] font-bold text-muted-foreground/60 uppercase tracking-tighter">
                        PROJ-{log.projectId}
                      </TableCell>
                      <TableCell className="px-8 text-right font-mono text-[11px] text-muted-foreground">
                        {log.latency}
                      </TableCell>
                    </TableRow>
                    {log.details && (
                      <TableRow className="bg-rose-50/10 border-b-border/30">
                        <TableCell colSpan={6} className="px-8 py-3">
                          <div className="flex items-start gap-3 p-3 rounded-lg border border-rose-100 bg-white/50">
                            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                            <div className="space-y-1">
                              <p className="text-[11px] font-bold text-rose-600 uppercase tracking-widest">Error Trace</p>
                              <p className="text-[12px] text-muted-foreground font-medium leading-relaxed">{log.details}</p>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
