
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Loader2, 
  Trash2,
  Database,
  Search,
  Plus,
  ArrowLeft,
  Briefcase,
  Building2,
  Layers,
  ChevronRight,
  Clock,
  ExternalLink
} from 'lucide-react';
import { useApp, Project, Client, Document } from '@/lib/store';
import { cn } from '@/lib/utils';

export function ProjectManagement() {
  const { documents, setDocuments, projects, clients } = useApp();
  const [activeTab, setActiveTab] = useState('clients');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const projectDocs = documents.filter(d => d.projectId === selectedProjectId);

  const handleBuildKB = () => {
    if (!selectedProjectId) return;
    setIsProcessing(true);
    
    // Simulate pipeline progression
    setDocuments(prev => prev.map(d => 
      d.projectId === selectedProjectId ? { ...d, status: 'Processing' } : d
    ));

    setTimeout(() => {
      setDocuments(prev => prev.map(d => 
        d.projectId === selectedProjectId ? { ...d, status: 'Indexed' } : d
      ));
      
      setTimeout(() => {
        setDocuments(prev => prev.map(d => 
          d.projectId === selectedProjectId ? { ...d, status: 'Ready' } : d
        ));
        setIsProcessing(false);
      }, 2000);
    }, 2000);
  };

  const renderStatusBadge = (status: Document['status']) => {
    switch (status) {
      case 'Ready':
        return <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50 gap-1.5 px-2">
          <CheckCircle2 className="w-3 h-3" /> Ready
        </Badge>;
      case 'Processing':
        return <Badge className="bg-primary/5 text-primary border-primary/20 hover:bg-primary/5 gap-1.5 px-2 animate-pulse">
          <Loader2 className="w-3 h-3 animate-spin" /> Processing
        </Badge>;
      case 'Indexed':
        return <Badge className="bg-blue-50 text-blue-600 border-blue-100 hover:bg-blue-50 gap-1.5 px-2">
          <Layers className="w-3 h-3" /> Indexed
        </Badge>;
      default:
        return <Badge variant="outline" className="text-muted-foreground bg-muted/20 border-none px-2">{status}</Badge>;
    }
  };

  if (selectedProjectId && selectedProject) {
    return (
      <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full bg-white shadow-sm border"
              onClick={() => setSelectedProjectId(null)}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-[#1a2b3c]">{selectedProject.name}</h1>
                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold px-3 py-1">
                  {selectedProject.schemeType}
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm font-medium">Scheme: {selectedProject.schemeName}</p>
            </div>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 rounded-full h-12 px-8 font-bold shadow-lg gap-2 text-white"
            onClick={handleBuildKB}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Database className="w-5 h-5" />
            )}
            Build Knowledge Base
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Metadata & Ingestion */}
          <div className="lg:col-span-1 space-y-8">
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
              <CardHeader className="border-b">
                <CardTitle className="text-lg">Project Dashboard</CardTitle>
                <CardDescription>Knowledge Base Summary</CardDescription>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/20 rounded-2xl border">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Documents</p>
                    <p className="text-2xl font-black">{projectDocs.length}</p>
                  </div>
                  <div className="p-4 bg-muted/20 rounded-2xl border">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Tokens</p>
                    <p className="text-2xl font-black">{selectedProject.totalTokens}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-medium">Last Build</span>
                    <span className="font-bold text-[#1a2b3c]">{selectedProject.lastBuild}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground font-medium">Pipeline Status</span>
                    <span className="font-bold text-emerald-600 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3" /> Operational
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
              <CardHeader className="border-b">
                <CardTitle className="text-lg">Metadata</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Scheme Type</Label>
                  <Input defaultValue={selectedProject.schemeType} className="bg-muted/30 border-none rounded-xl h-11" readOnly />
                </div>
                <div className="space-y-2">
                  <Label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Scheme Name</Label>
                  <Input defaultValue={selectedProject.schemeName} className="bg-muted/30 border-none rounded-xl h-11" readOnly />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Ingestion Pipeline */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
              <CardHeader className="border-b p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Documents & Ingestion</CardTitle>
                    <CardDescription>Manage your project's knowledge source files</CardDescription>
                  </div>
                  <Button variant="outline" className="rounded-xl font-bold h-11 px-6 border-primary/20 text-primary hover:bg-primary/5 gap-2">
                    <Plus className="w-4 h-4" />
                    New Upload
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="p-8 border-b bg-muted/5">
                  <div className="border-2 border-dashed border-muted-foreground/20 rounded-3xl p-10 flex flex-col items-center justify-center bg-white group hover:border-primary/40 transition-all cursor-pointer">
                    <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center mb-4">
                      <UploadCloud className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="font-bold text-sm mb-1">Upload Pipeline</h4>
                    <p className="text-xs text-muted-foreground mb-6">Drop PDF or Word files to start ingestion</p>
                    
                    <div className="flex items-center gap-3 w-full max-w-md">
                      <Select>
                        <SelectTrigger className="h-11 rounded-xl bg-muted/30 border-none text-xs font-bold">
                          <SelectValue placeholder="Category *" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Trust Deed">Trust Deed *</SelectItem>
                          <SelectItem value="Factor Manual">Factor Manual *</SelectItem>
                          <SelectItem value="BBS">BBS</SelectItem>
                          <SelectItem value="Scheme Proforma">Scheme Proforma</SelectItem>
                          <SelectItem value="ASI">ASI</SelectItem>
                          <SelectItem value="SKD">SKD</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button className="h-11 rounded-xl bg-[#1a2b3c] px-8 font-bold text-white shadow-md">Upload</Button>
                    </div>
                  </div>
                </div>

                <Table>
                  <TableHeader className="bg-muted/10">
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="px-8 text-[10px] font-bold uppercase tracking-widest py-5">File Name</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest">Category</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest">Status</TableHead>
                      <TableHead className="text-[10px] font-bold uppercase tracking-widest">Uploaded</TableHead>
                      <TableHead className="px-8 text-right text-[10px] font-bold uppercase tracking-widest">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {projectDocs.map(doc => (
                      <TableRow key={doc.id} className="hover:bg-muted/5 group border-b-muted/30">
                        <TableCell className="px-8 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center border">
                              <FileText className="w-4 h-4 text-muted-foreground" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-[#1a2b3c]">{doc.name}</p>
                              <p className="text-[10px] text-muted-foreground font-medium">{doc.pages} pages</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="bg-muted/20 border-none text-[9px] font-bold uppercase tracking-widest px-2">
                            {doc.tag}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {renderStatusBadge(doc.status)}
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground font-medium">
                          {doc.uploadTime}
                        </TableCell>
                        <TableCell className="px-8 text-right">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {projectDocs.length === 0 && (
                  <div className="py-20 text-center space-y-2">
                    <p className="text-sm font-bold text-muted-foreground">No documents indexed yet.</p>
                    <p className="text-xs text-muted-foreground/60">Upload files above to build the knowledge base.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold text-[#1a2b3c] flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-primary" />
            Projects & Ingestion
          </h1>
          <p className="text-muted-foreground font-medium">Manage Clients, Projects, and Ingestion Pipeline</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-full h-12 px-6 font-bold border-primary/20 text-primary bg-white shadow-sm gap-2">
            <Building2 className="w-5 h-5" />
            Add New Client
          </Button>
          <Button className="bg-primary hover:bg-primary/90 rounded-full h-12 px-8 font-bold shadow-lg gap-2 text-white">
            <Plus className="w-5 h-5" />
            New Project
          </Button>
        </div>
      </div>

      <Tabs defaultValue="projects" onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white p-1 rounded-2xl shadow-sm border h-12">
          <TabsTrigger value="clients" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-white">Clients</TabsTrigger>
          <TabsTrigger value="projects" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-white">Active Projects</TabsTrigger>
        </TabsList>

        <TabsContent value="clients" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map(client => (
              <Card key={client.id} className="border-none shadow-sm rounded-3xl overflow-hidden group hover:shadow-md transition-all cursor-pointer bg-white">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-muted/40 text-muted-foreground border-none font-bold text-[10px]">
                      {client.projectCount} Projects
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mt-4">{client.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{client.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 pb-6 flex justify-end">
                  <Button variant="ghost" className="text-primary font-bold text-xs gap-2 hover:bg-primary/5">
                    Manage Client
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="projects" className="space-y-6">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="border-b px-8 py-6">
              <div className="flex items-center justify-between">
                <div className="relative w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Search projects..." className="pl-10 h-10 rounded-xl bg-muted/30 border-none text-xs" />
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Projects: {projects.length}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-8 text-[10px] font-bold uppercase tracking-widest py-5">Project Name</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Client</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Scheme Type</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Last Build</TableHead>
                    <TableHead className="px-8 text-right text-[10px] font-bold uppercase tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projects.map(project => (
                    <TableRow key={project.id} className="hover:bg-muted/5 group border-b-muted/30">
                      <TableCell className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10">
                            <Layers className="w-4.5 h-4.5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#1a2b3c]">{project.name}</p>
                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">Scheme: {project.schemeName}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-xs font-bold text-[#1a2b3c]">
                          {clients.find(c => c.id === project.clientId)?.name || 'Unknown'}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/10 text-[10px] font-bold">
                          {project.schemeType}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          {project.lastBuild}
                        </div>
                      </TableCell>
                      <TableCell className="px-8 text-right">
                        <Button 
                          onClick={() => setSelectedProjectId(project.id)}
                          className="h-9 px-4 rounded-xl bg-[#1a2b3c] hover:bg-primary text-white text-[10px] font-bold gap-2 shadow-sm transition-all"
                        >
                          Manage Ingestion
                          <ChevronRight className="w-3.5 h-3.5" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
