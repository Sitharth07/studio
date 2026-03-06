"use client";

import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from '@/components/ui/textarea';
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Loader2, 
  Trash2,
  Database,
  Search,
  Plus,
  Briefcase,
  Building2,
  Layers,
  ChevronRight,
  Clock,
  FileUp,
  X
} from 'lucide-react';
import { useApp, Project, Document } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';

export function ProjectManagement() {
  const { toast } = useToast();
  const { documents, setDocuments, projects, setProjects, clients, setClients } = useApp();
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [projectSearch, setProjectSearch] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newClient, setNewClient] = useState({ name: '', description: '' });
  const [newProject, setNewProject] = useState({ name: '', clientIds: [] as string[], schemeName: '', schemeType: 'DB' as Project['schemeType'] });
  const [newDocument, setNewDocument] = useState<{ name: string; tag: Document['tag']; file: File | null }>({ 
    name: '', 
    tag: 'Trust Deed',
    file: null 
  });
  
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const projectDocs = documents.filter(d => d.projectId === selectedProjectId);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(projectSearch.toLowerCase()) ||
    p.schemeName.toLowerCase().includes(projectSearch.toLowerCase())
  );

  const handleBuildKB = () => {
    if (!selectedProjectId) return;
    setIsProcessing(true);
    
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
        toast({
          title: "Knowledge Base Built",
          description: "All documents have been successfully indexed.",
        });
      }, 2000);
    }, 2000);
  };

  const handleAddClient = () => {
    if (!newClient.name) return;
    const id = `c${clients.length + 1}`;
    setClients(prev => [...prev, { ...newClient, id, projectCount: 0 }]);
    setNewClient({ name: '', description: '' });
    setIsClientModalOpen(false);
    toast({
      title: "Client Added",
      description: `${newClient.name} has been created.`,
    });
  };

  const handleAddProject = () => {
    if (!newProject.name || newProject.clientIds.length === 0) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please provide a project name and select at least one client.",
      });
      return;
    }
    const id = `${projects.length + 1}`;
    
    setProjects(prev => [...prev, { 
      ...newProject, 
      id, 
      lastBuild: 'Never', 
      totalTokens: '0' 
    }]);
    
    setClients(prev => prev.map(c => 
      newProject.clientIds.includes(c.id) ? { ...c, projectCount: c.projectCount + 1 } : c
    ));

    setNewProject({ name: '', clientIds: [], schemeName: '', schemeType: 'DB' });
    setIsProjectModalOpen(false);
    toast({
      title: "Project Created",
      description: `${newProject.name} is ready for ingestion.`,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewDocument(prev => ({ ...prev, file, name: file.name }));
    }
  };

  const handleUploadDocument = () => {
    if (!newDocument.name || !selectedProjectId) return;
    
    const id = `d${documents.length + 1}`;
    const doc: Document = {
      id,
      projectId: selectedProjectId,
      name: newDocument.name,
      tag: newDocument.tag,
      status: 'Uploaded',
      pages: Math.floor(Math.random() * 100) + 10,
      uploadTime: new Date().toISOString().replace('T', ' ').substring(0, 16)
    };

    setDocuments(prev => [...prev, doc]);
    setNewDocument({ name: '', tag: 'Trust Deed', file: null });
    setIsUploadModalOpen(false);
    toast({
      title: "Document Uploaded",
      description: `${doc.name} has been added to the project.`,
    });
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
              <X className="w-4 h-4" />
            </Button>
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold text-[#1a2b3c]">{selectedProject.name}</h1>
                <Badge className="bg-primary/10 text-primary border-none text-[10px] font-bold px-3 py-1">
                  {selectedProject.schemeType}
                </Badge>
              </div>
              <p className="text-muted-foreground text-sm font-medium">Project: {selectedProject.schemeName}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dialog open={isUploadModalOpen} onOpenChange={setIsUploadModalOpen}>
              <DialogTrigger asChild>
                <Button className="rounded-full h-12 px-6 font-bold border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 shadow-none gap-2 transition-all border">
                  <UploadCloud className="w-5 h-5" />
                  Add Documents
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">Local File Upload</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all hover:bg-muted/50",
                      newDocument.file ? "border-primary bg-primary/5" : "border-muted-foreground/20"
                    )}
                  >
                    <input 
                      type="file" 
                      className="hidden" 
                      ref={fileInputRef} 
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                    />
                    {newDocument.file ? (
                      <>
                        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                          <FileText className="w-6 h-6 text-primary" />
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-bold text-[#1a2b3c]">{newDocument.file.name}</p>
                          <p className="text-xs text-muted-foreground">{(newDocument.file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                          <FileUp className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="text-center">
                          <p className="text-sm font-bold text-[#1a2b3c]">Select local file</p>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-1">PDF or Word Documents</p>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Mandatory Document Tag</Label>
                    <Select value={newDocument.tag} onValueChange={(v: any) => setNewDocument({ ...newDocument, tag: v })}>
                      <SelectTrigger className="h-11 rounded-xl border-muted-foreground/20">
                        <SelectValue placeholder="Select type..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Trust Deed">Trust Deed</SelectItem>
                        <SelectItem value="Factor Manual">Factor Manual</SelectItem>
                        <SelectItem value="BBS">BBS</SelectItem>
                        <SelectItem value="Scheme Proforma">Scheme Proforma</SelectItem>
                        <SelectItem value="ASI">ASI</SelectItem>
                        <SelectItem value="SKD">SKD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="ghost" className="rounded-xl" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
                  <Button 
                    className="bg-primary text-white rounded-xl px-8 hover:bg-primary/90 transition-colors active:scale-95" 
                    onClick={handleUploadDocument}
                    disabled={!newDocument.file}
                  >
                    Process File
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button 
              className="bg-primary hover:bg-primary/90 rounded-full h-12 px-8 font-bold shadow-lg gap-2 text-white transition-all active:scale-[0.98]"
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
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="border-b px-8 py-6">
              <CardTitle className="text-lg font-bold">Project Details</CardTitle>
              <CardDescription className="text-xs font-medium">Core metadata and knowledge base summary</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 bg-muted/20 rounded-2xl border border-border/30">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Total Documents</p>
                  <p className="text-3xl font-black text-[#1a2b3c]">{projectDocs.length}</p>
                </div>
                <div className="p-5 bg-muted/20 rounded-2xl border border-border/30">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Knowledge Tokens</p>
                  <p className="text-3xl font-black text-[#1a2b3c]">{selectedProject.totalTokens}</p>
                </div>
              </div>
              <div className="space-y-4 pt-4 border-t border-border/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-tight">Last Build Time</span>
                  <span className="text-xs font-bold text-[#1a2b3c]">{selectedProject.lastBuild}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-muted-foreground uppercase tracking-tight">Indexing Engine</span>
                  <Badge variant="outline" className="text-[10px] font-bold border-primary/20 text-primary px-2">v2.4-stable</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="border-b px-8 py-6">
              <CardTitle className="text-lg font-bold">Documents & Ingestion</CardTitle>
              <CardDescription className="text-xs font-medium">Manage document categories and ingestion status</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-8 text-[10px] font-bold uppercase tracking-widest py-5">File Name</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Category</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Status</TableHead>
                    <TableHead className="px-8 text-right text-[10px] font-bold uppercase tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {projectDocs.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-16 text-muted-foreground text-sm font-medium">
                        No documents assigned to this project yet.
                      </TableCell>
                    </TableRow>
                  ) : (
                    projectDocs.map(doc => (
                      <TableRow key={doc.id} className="hover:bg-muted/5 group border-b-muted/30">
                        <TableCell className="px-8 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10">
                              <FileText className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-sm font-bold text-[#1a2b3c]">{doc.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-muted text-muted-foreground border-none text-[9px] font-bold uppercase tracking-widest px-2">
                            {doc.tag}
                          </Badge>
                        </TableCell>
                        <TableCell>{renderStatusBadge(doc.status)}</TableCell>
                        <TableCell className="px-8 text-right">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive rounded-lg transition-colors"
                            onClick={() => setDocuments(prev => prev.filter(d => d.id !== doc.id))}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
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
          <Dialog open={isClientModalOpen} onOpenChange={setIsClientModalOpen}>
            <DialogTrigger asChild>
              <Button className="rounded-full h-12 px-6 font-bold border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 shadow-none transition-all border gap-2">
                <Building2 className="w-5 h-5" />
                Add New Client
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">New Client Profile</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Client Name</Label>
                  <Input 
                    value={newClient.name} 
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })} 
                    placeholder="e.g. Acme Pension Holdings" 
                    className="h-11 rounded-xl focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Description</Label>
                  <Textarea 
                    value={newClient.description} 
                    onChange={(e) => setNewClient({ ...newClient, description: e.target.value })} 
                    placeholder="Brief overview of the client organization..." 
                    className="rounded-xl resize-none h-24 focus:ring-primary/20"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" className="rounded-xl" onClick={() => setIsClientModalOpen(false)}>Cancel</Button>
                <Button className="bg-primary text-white rounded-xl px-8 hover:bg-primary/90 transition-colors active:scale-95" onClick={handleAddClient}>Save Client</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={isProjectModalOpen} onOpenChange={setIsProjectModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 rounded-full h-12 px-8 font-bold shadow-lg gap-2 text-white transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                <Plus className="w-5 h-5" />
                New Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">Create Extraction Project</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Project Name</Label>
                  <Input 
                    value={newProject.name} 
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })} 
                    placeholder="e.g. 2024 Compliance Review" 
                    className="h-11 rounded-xl focus:ring-primary/20"
                  />
                </div>
                <div className="space-y-4">
                  <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Assign Clients (Select Multiple)</Label>
                  <div className="grid grid-cols-2 gap-3 max-h-[160px] overflow-y-auto p-4 border rounded-xl bg-muted/20">
                    {clients.map(c => (
                      <div key={c.id} className="flex items-center gap-3">
                        <Checkbox 
                          id={`client-${c.id}`} 
                          checked={newProject.clientIds.includes(c.id)}
                          onCheckedChange={(checked) => {
                            setNewProject(prev => ({
                              ...prev,
                              clientIds: checked 
                                ? [...prev.clientIds, c.id] 
                                : prev.clientIds.filter(id => id !== c.id)
                            }))
                          }}
                        />
                        <Label htmlFor={`client-${c.id}`} className="text-xs font-medium cursor-pointer">{c.name}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Scheme Name</Label>
                    <Input 
                      value={newProject.schemeName} 
                      onChange={(e) => setNewProject({ ...newProject, schemeName: e.target.value })} 
                      placeholder="e.g. Alpha Trust" 
                      className="h-11 rounded-xl focus:ring-primary/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Scheme Type</Label>
                    <Select value={newProject.schemeType} onValueChange={(v: any) => setNewProject({ ...newProject, schemeType: v })}>
                      <SelectTrigger className="h-11 rounded-xl border-muted-foreground/20">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DB">DB</SelectItem>
                        <SelectItem value="DC">DC</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="ghost" className="rounded-xl" onClick={() => setIsProjectModalOpen(false)}>Cancel</Button>
                <Button className="bg-primary text-white rounded-xl px-8 hover:bg-primary/90 transition-colors active:scale-95" onClick={handleAddProject}>Create Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs defaultValue="projects" onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white p-1 rounded-2xl shadow-sm border h-12">
          <TabsTrigger value="clients" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Clients</TabsTrigger>
          <TabsTrigger value="projects" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Active Projects</TabsTrigger>
        </TabsList>

        <TabsContent value="clients" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clients.map(client => (
              <Card key={client.id} className="border-none shadow-sm rounded-3xl overflow-hidden group hover:shadow-md transition-all bg-white hover:translate-y-[-2px]">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="bg-muted/40 text-muted-foreground border-none font-bold text-[10px]">
                      {client.projectCount} Projects
                    </Badge>
                  </div>
                  <CardTitle className="text-xl mt-4 font-bold text-[#1a2b3c]">{client.name}</CardTitle>
                  <CardDescription className="line-clamp-2 text-xs font-medium">{client.description}</CardDescription>
                </CardHeader>
                <CardContent className="pt-0 pb-6 flex justify-end">
                  <Button 
                    className="border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 font-bold text-xs gap-2 rounded-xl transition-all border h-9 px-4 shadow-none"
                    onClick={() => {
                      setProjectSearch(client.name);
                      setActiveTab('projects');
                    }}
                  >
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
                  <Input 
                    placeholder="Search projects..." 
                    value={projectSearch}
                    onChange={(e) => setProjectSearch(e.target.value)}
                    className="pl-10 h-10 rounded-xl bg-muted/30 border-none text-xs focus:ring-primary/20" 
                  />
                </div>
                <div className="flex items-center gap-2">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Projects: {filteredProjects.length}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-8 text-[10px] font-bold uppercase tracking-widest py-5">Project Name</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Clients</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Scheme Type</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Last Build</TableHead>
                    <TableHead className="px-8 text-right text-[10px] font-bold uppercase tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.map(project => (
                    <TableRow key={project.id} className="hover:bg-muted/5 group border-b-muted/30 transition-colors">
                      <TableCell className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 transition-colors group-hover:bg-primary/10">
                            <Layers className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#1a2b3c]">{project.name}</p>
                            <p className="text-[10px] text-muted-foreground font-medium uppercase tracking-tight">Project: {project.schemeName}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {project.clientIds.map(cid => (
                            <Badge key={cid} variant="outline" className="text-[10px] font-medium border-muted-foreground/10 bg-muted/5">
                              {clients.find(c => c.id === cid)?.name || 'Unknown'}
                            </Badge>
                          ))}
                        </div>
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
