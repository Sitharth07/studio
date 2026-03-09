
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
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { 
  ShieldCheck, 
  Search, 
  Download, 
  Briefcase, 
  ChevronDown, 
  ChevronRight, 
  FileText, 
  History, 
  Cpu,
  Check,
  Layers
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AUDIT_LOGS } from '@/lib/mock-data';
import { useApp, Project } from '@/lib/store';
import { cn } from '@/lib/utils';

export function ActivityLog() {
  const { projects, selectedProject, setSelectedProject } = useApp();
  const [activeProject, setActiveProject] = useState<Project | null>(selectedProject || projects[0]);
  const [search, setSearch] = useState('');
  const [projectSearch, setProjectSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [isProjectPickerOpen, setIsProjectPickerOpen] = useState(false);

  const filteredLogs = AUDIT_LOGS.filter(log => {
    const matchesProject = log.projectId === activeProject?.id;
    const matchesSearch = 
      log.user.toLowerCase().includes(search.toLowerCase()) ||
      log.questionAsked.toLowerCase().includes(search.toLowerCase()) ||
      log.aiAnswer.toLowerCase().includes(search.toLowerCase());
    return matchesProject && matchesSearch;
  });

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(projectSearch.toLowerCase())
  );

  const renderConfidence = (confidence: string) => {
    switch (confidence) {
      case 'High':
        return <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50 px-2 py-0.5 text-[10px] font-bold">High</Badge>;
      case 'Medium':
        return <Badge className="bg-amber-50 text-amber-600 border-amber-100 hover:bg-amber-50 px-2 py-0.5 text-[10px] font-bold">Medium</Badge>;
      case 'Low':
        return <Badge className="bg-rose-50 text-rose-600 border-rose-100 hover:bg-rose-50 px-2 py-0.5 text-[10px] font-bold">Low</Badge>;
      default:
        return null;
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300 font-body">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-[#1a2b3c] flex items-center gap-3">
              <ShieldCheck className="w-7 h-7 text-primary" />
              Activity Log
            </h1>
            <p className="text-sm text-muted-foreground font-medium">Full traceability for AI extractions and administrative overrides.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Project:</span>
              
              <Popover open={isProjectPickerOpen} onOpenChange={setIsProjectPickerOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="h-10 rounded-xl min-w-[240px] bg-white border shadow-sm text-xs font-bold justify-between px-4 hover:bg-white active:scale-[0.98] transition-all">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-3.5 h-3.5 text-primary" />
                      <span className="truncate">{activeProject?.name || "Select Project"}</span>
                    </div>
                    <ChevronDown className={cn("w-3.5 h-3.5 text-muted-foreground transition-transform", isProjectPickerOpen && "rotate-180")} />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[320px] p-0 border-none shadow-2xl rounded-2xl overflow-hidden" align="end">
                  <div className="p-3 border-b bg-slate-50/50">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input 
                        placeholder="Search projects..." 
                        value={projectSearch}
                        onChange={(e) => setProjectSearch(e.target.value)}
                        className="pl-9 h-10 bg-white border-slate-200 text-[13px] rounded-xl focus:ring-primary/20"
                      />
                    </div>
                  </div>
                  <ScrollArea className="h-[280px] p-2">
                    <div className="space-y-1">
                      {filteredProjects.map((project) => (
                        <div
                          key={project.id}
                          onClick={() => {
                            setActiveProject(project);
                            setIsProjectPickerOpen(false);
                          }}
                          className={cn(
                            "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer group",
                            activeProject?.id === project.id 
                              ? "bg-primary/10 text-primary font-bold" 
                              : "hover:bg-slate-50 text-slate-600"
                          )}
                        >
                          <div className="flex items-center gap-3 truncate">
                            <div className={cn(
                              "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border",
                              activeProject?.id === project.id ? "bg-white border-primary/20" : "bg-white border-slate-100"
                            )}>
                              <Layers className={cn("w-4 h-4", activeProject?.id === project.id ? "text-primary" : "text-slate-400")} />
                            </div>
                            <span className="text-[13px] truncate">{project.name}</span>
                          </div>
                          {activeProject?.id === project.id && <Check className="w-4 h-4 shrink-0" />}
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </PopoverContent>
              </Popover>
            </div>
            <Button variant="outline" className="rounded-xl font-bold border-primary text-primary bg-transparent h-10 px-6 shadow-none gap-2 transition-all hover:bg-primary/5 border text-xs">
              <Download className="w-3.5 h-3.5" />
              Export Log
            </Button>
          </div>
        </div>

        <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
          <CardHeader className="border-b px-8 py-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input 
                  placeholder="Search activity by user, field, or result..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 bg-muted/30 border-none rounded-xl h-10 text-xs focus:ring-primary/20" 
                />
              </div>
              <div className="flex items-center gap-3">
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                  {filteredLogs.length} Events Logged
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-muted/5">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[40px] px-8"></TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest py-5">Timestamp</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">User</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Field or Question</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">AI Result</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest text-primary">Human Edit</TableHead>
                  <TableHead className="font-bold text-[10px] uppercase tracking-widest">Confidence</TableHead>
                  <TableHead className="px-8 font-bold text-[10px] uppercase tracking-widest text-right">Source</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="py-20 text-center text-muted-foreground text-sm font-medium">
                      No activity events found for the selected criteria.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLogs.map((log) => (
                    <React.Fragment key={log.id}>
                      <TableRow 
                        className={cn(
                          "hover:bg-muted/5 cursor-pointer transition-colors border-b-border/30",
                          expandedId === log.id && "bg-muted/5"
                        )}
                        onClick={() => toggleExpand(log.id)}
                      >
                        <TableCell className="px-8">
                          {expandedId === log.id ? <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronRight className="w-3.5 h-3.5 text-muted-foreground" />}
                        </TableCell>
                        <TableCell className="py-4 text-[11px] font-medium text-muted-foreground whitespace-nowrap">
                          {log.timestamp}
                        </TableCell>
                        <TableCell className="font-bold text-[13px] text-[#1a2b3c] whitespace-nowrap">
                          {log.user}
                        </TableCell>
                        <TableCell className="text-[12px] font-semibold text-[#1a2b3c]">
                          {log.questionAsked}
                        </TableCell>
                        <TableCell className="text-[12px] text-muted-foreground italic">
                          "{log.aiAnswer}"
                        </TableCell>
                        <TableCell>
                          {log.humanEdit ? (
                            <span className="text-[12px] font-bold text-primary">{log.humanEdit}</span>
                          ) : (
                            <span className="text-[11px] text-muted-foreground/30">—</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {renderConfidence(log.confidence)}
                        </TableCell>
                        <TableCell className="px-8 text-right">
                          <Badge className="bg-primary/5 text-primary hover:bg-primary/5 border-none text-[9px] font-bold italic">
                            {log.sourceCited}
                          </Badge>
                        </TableCell>
                      </TableRow>
                      {expandedId === log.id && (
                        <TableRow className="bg-muted/5 border-b-border/30">
                          <TableCell colSpan={8} className="px-8 py-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-6 bg-white rounded-2xl border shadow-sm">
                              <div className="space-y-4">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                                  <History className="w-3.5 h-3.5" />
                                  Change History
                                </p>
                                <div className="space-y-3">
                                  <div className="space-y-1">
                                    <p className="text-[9px] font-bold text-muted-foreground uppercase">Original AI Result</p>
                                    <p className="text-sm font-medium text-muted-foreground italic">"{log.aiAnswer}"</p>
                                  </div>
                                  {log.humanEdit && (
                                    <div className="space-y-1">
                                      <p className="text-[9px] font-bold text-primary uppercase">Modified Value</p>
                                      <p className="text-sm font-bold text-[#1a2b3c]">{log.humanEdit}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <div className="space-y-4">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                                  <Cpu className="w-3.5 h-3.5" />
                                  Model Insights
                                </p>
                                <div className="space-y-3">
                                  <div className="space-y-1">
                                    <p className="text-[9px] font-bold text-muted-foreground uppercase">Model Version</p>
                                    <p className="text-sm font-bold text-[#1a2b3c]">{log.modelVersion}</p>
                                  </div>
                                  <div className="space-y-1">
                                    <p className="text-[9px] font-bold text-muted-foreground uppercase">Confidence Explanation</p>
                                    <p className="text-[12px] text-muted-foreground leading-relaxed">
                                      The model identified this field with {log.confidence} confidence based on textual proximity to definitions in the primary trust deed.
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-4">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                                  <FileText className="w-3.5 h-3.5" />
                                  Source Context
                                </p>
                                <div className="space-y-3">
                                  <div className="space-y-1">
                                    <p className="text-[9px] font-bold text-muted-foreground uppercase">Reference</p>
                                    <p className="text-sm font-bold text-primary italic underline decoration-primary/30 cursor-pointer">{log.sourceCited}</p>
                                  </div>
                                  {log.notes && (
                                    <div className="space-y-1">
                                      <p className="text-[9px] font-bold text-muted-foreground uppercase">Administrator Notes</p>
                                      <p className="text-[12px] text-muted-foreground italic">"{log.notes}"</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
