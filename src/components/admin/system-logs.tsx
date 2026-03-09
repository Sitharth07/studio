
"use client";

import React, { useState } from 'react';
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
import { Terminal, Search, Loader2, AlertCircle, CheckCircle2, Filter, History, Clock, Hash } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SYSTEM_LOGS, SystemLog } from '@/lib/mock-data';
import { cn } from '@/lib/utils';

export function SystemLogs() {
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredLogs = SYSTEM_LOGS.filter(log => 
    log.service.toLowerCase().includes(search.toLowerCase()) ||
    log.message.toLowerCase().includes(search.toLowerCase()) ||
    log.traceId.toLowerCase().includes(search.toLowerCase())
  );

  const renderStatus = (status: string) => {
    switch (status) {
      case 'Success':
      case 'Completed':
        return (
          <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50 gap-1.5 px-2 py-0.5 text-[10px] font-bold">
            <CheckCircle2 className="w-3 h-3" />
            {status}
          </Badge>
        );
      case 'Processing':
        return (
          <Badge className="bg-primary/5 text-primary border-primary/20 hover:bg-primary/5 gap-1.5 px-2 py-0.5 text-[10px] font-bold animate-pulse">
            <Loader2 className="w-3 h-3 animate-spin" />
            {status}
          </Badge>
        );
      case 'Error':
        return (
          <Badge className="bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-50 gap-1.5 px-2 py-0.5 text-[10px] font-bold">
            <AlertCircle className="w-3 h-3" />
            {status}
          </Badge>
        );
      default:
        return <Badge variant="outline" className="text-[10px] font-bold">{status}</Badge>;
    }
  };

  return (
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300 font-body">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#1a2b3c] flex items-center gap-3">
              <Terminal className="w-7 h-7 text-primary" />
              System Logs
            </h1>
            <p className="text-sm text-muted-foreground font-medium">Real-time technical activity across ingestion, indexing, and AI services.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="rounded-xl font-bold border-muted-foreground/20 text-[#1a2b3c] bg-white h-10 px-6 shadow-sm gap-2 transition-all hover:bg-muted/10 border text-xs">
              <History className="w-3.5 h-3.5" />
              Clear Buffer
            </Button>
            <div className="h-6 w-px bg-border" />
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Live Feed Active</span>
            </div>
          </div>
        </div>

        <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
          <CardHeader className="border-b px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input 
                  placeholder="Filter by service, trace ID, or message..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-muted/30 border-none rounded-xl h-10 text-xs focus:ring-primary/20" 
                />
              </div>
              <div className="flex items-center gap-3">
                <Button variant="ghost" size="sm" className="font-bold text-[10px] gap-2 rounded-xl uppercase tracking-widest">
                  <Filter className="w-3 h-3" />
                  Filter Level
                </Button>
                <div className="h-6 w-px bg-border" />
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  Showing 500 Entries
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/5">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest py-5">Timestamp</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Service</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Event Type</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Status</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Message</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Trace ID</TableHead>
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest text-right">Latency</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <React.Fragment key={log.id}>
                    <TableRow 
                      className={cn(
                        "hover:bg-muted/5 cursor-pointer transition-colors border-b-border/30",
                        log.status === 'Error' && "bg-rose-50/10",
                        expandedId === log.id && "bg-muted/10"
                      )}
                      onClick={() => setExpandedId(expandedId === log.id ? null : log.id)}
                    >
                      <TableCell className="px-8 py-4 text-[11px] font-medium text-muted-foreground whitespace-nowrap">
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
                      <TableCell className="text-[12px] text-muted-foreground font-medium max-w-[300px] truncate">
                        {log.message}
                      </TableCell>
                      <TableCell className="text-[11px] font-mono text-muted-foreground/60">
                        {log.traceId}
                      </TableCell>
                      <TableCell className="px-8 text-right font-mono text-[11px] text-muted-foreground">
                        {log.latency}
                      </TableCell>
                    </TableRow>
                    {expandedId === log.id && (
                      <TableRow className="bg-muted/5 border-b-border/30">
                        <TableCell colSpan={7} className="px-8 py-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-[#0f172a] rounded-2xl border-none shadow-xl text-slate-300">
                            <div className="space-y-4">
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5" />
                                Execution Details
                              </p>
                              <div className="space-y-2 font-mono text-[11px]">
                                <div className="flex justify-between border-b border-slate-800 pb-1">
                                  <span className="text-slate-500">Service Node:</span>
                                  <span className="text-emerald-400">node-ai-prod-02</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-800 pb-1">
                                  <span className="text-slate-500">Component:</span>
                                  <span>{log.service}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-800 pb-1">
                                  <span className="text-slate-500">Operation:</span>
                                  <span>{log.eventType}</span>
                                </div>
                                <div className="flex justify-between border-b border-slate-800 pb-1">
                                  <span className="text-slate-500">Duration:</span>
                                  <span className="text-amber-400">{log.latency}</span>
                                </div>
                              </div>
                            </div>
                            <div className="space-y-4">
                              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                                <Hash className="w-3.5 h-3.5" />
                                Diagnostic Trace
                              </p>
                              <div className="bg-slate-950 p-4 rounded-xl font-mono text-[11px] text-slate-400 overflow-x-auto border border-slate-800">
                                {log.details ? (
                                  <pre className="whitespace-pre-wrap text-rose-400">{log.details}</pre>
                                ) : (
                                  <div className="space-y-1 text-slate-500">
                                    <p>[10:00:01] INFO: Initializing extraction sequence...</p>
                                    <p>[10:00:02] INFO: Context windows loaded (PROJ-{log.projectId})</p>
                                    <p>[10:00:03] INFO: Successful inference. Returning MediaPart.</p>
                                    <p>[10:00:04] COMPLETED: Transaction closed {log.traceId}</p>
                                  </div>
                                )}
                              </div>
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
