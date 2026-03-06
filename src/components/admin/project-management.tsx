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
  X,
  Book,
  ShieldCheck,
  Edit3
} from 'lucide-react';
import { useApp, Project, Document, Client } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PendingUpload {
  id: string;
  file: File;
  tag: Document['tag'];
}

export function ProjectManagement() {
  const { toast } = useToast();
  const { documents, setDocuments, projects, setProjects, clients, setClients } = useApp();
  const [activeTab, setActiveTab] = useState('projects');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [projectSearch, setProjectSearch] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [newClient, setNewClient] = useState({ name: '', description: '' });
  const [newProject, setNewProject] = useState({ name: '', clientIds: [] as string[] });
  
  const [pendingUploads, setPendingUploads] = useState<PendingUpload[]>([]);
  
  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  // Access Management State
  const [isAccessModalOpen, setIsAccessModalOpen] = useState(false);
  const [accessClientId, setAccessClientId] = useState<string | null>(null);
  const [accessSelectedProjectIds, setAccessSelectedProjectIds] = useState<string[]>([]);

  const selectedProject = projects.find(p => p.id === selectedProjectId);
  const projectDocs = documents.filter(d => d.projectId === selectedProjectId);
  const hasUnprocessedDocs = projectDocs.some(doc => doc.status === 'Uploaded');

  const filteredProjects = projects.filter(p => {
    const searchTerm = projectSearch.toLowerCase();
    const matchesProjectName = p.name.toLowerCase().includes(searchTerm);
    const matchesClientName = p.clientIds.some(cid => 
      clients.find(c => c.id === cid)?.name.toLowerCase().includes(searchTerm)
    );
    return matchesProjectName || matchesClientName;
  });

  const handleBuildKB = () => {
    if (!selectedProjectId) return;
    setIsProcessing(true);
    
    setDocuments(prev => prev.map(d => 
      (d.projectId === selectedProjectId && d.status === 'Uploaded') ? { ...d, status: 'Processing' } : d
    ));

    setTimeout(() => {
      setDocuments(prev => prev.map(d => 
        (d.projectId === selectedProjectId && d.status === 'Processing') ? { ...d, status: 'Indexed' } : d
      ));
      
      setTimeout(() => {
        setDocuments(prev => prev.map(d => 
          (d.projectId === selectedProjectId && d.status === 'Indexed') ? { ...d, status: 'Ready' } : d
        ));
        setIsProcessing(false);
        toast({
          title: "Knowledge Base Updated",
          description: "All new documents have been successfully processed.",
        });
      }, 1500);
    }, 1500);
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
    const id = `${Date.now()}`;
    
    setProjects(prev => [...prev, { 
      ...newProject, 
      id, 
      lastBuild: 'Never', 
      totalTokens: '0' 
    }]);
    
    setClients(prev => prev.map(c => 
      newProject.clientIds.includes(c.id) ? { ...c, projectCount: c.projectCount + 1 } : c
    ));

    setNewProject({ name: '', clientIds: [] });
    setIsProjectModalOpen(false);
    toast({
      title: "Project Created",
      description: `${newProject.name} is ready for ingestion.`,
    });
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    setDocuments(prev => prev.filter(d => d.projectId !== id));
    
    // Update client counts
    setClients(prev => prev.map(c => ({
      ...c,
      projectCount: projects.filter(p => p.id !== id && p.clientIds.includes(c.id)).length
    })));

    toast({
      title: "Project Deleted",
      description: "The project and its documents have been removed.",
    });
  };

  const handleOpenAccessModal = (client: Client) => {
    setAccessClientId(client.id);
    const linkedProjects = projects.filter(p => p.clientIds.includes(client.id)).map(p => p.id);
    setAccessSelectedProjectIds(linkedProjects);
    setIsAccessModalOpen(true);
  };

  const handleSaveAccess = () => {
    if (!accessClientId) return;

    const updatedProjects = projects.map(p => {
      const isSelected = accessSelectedProjectIds.includes(p.id);
      const hasClient = p.clientIds.includes(accessClientId);

      if (isSelected && !hasClient) {
        return { ...p, clientIds: [...p.clientIds, accessClientId] };
      } else if (!isSelected && hasClient) {
        return { ...p, clientIds: p.clientIds.filter(id => id !== accessClientId) };
      }
      return p;
    });

    setProjects(updatedProjects);
    
    // Update client project counts
    setClients(prev => prev.map(c => ({
      ...c,
      projectCount: updatedProjects.filter(p => p.clientIds.includes(c.id)).length
    })));

    setIsAccessModalOpen(false);
    toast({
      title: "Access Updated",
      description: "Project associations have been successfully updated.",
    });
  };

  const toggleProjectInAccess = (projectId: string) => {
    setAccessSelectedProjectIds(prev => 
      prev.includes(projectId) 
        ? prev.filter(id => id !== projectId) 
        : [...prev, projectId]
    );
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files);
      const newUploads: PendingUpload[] = files.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file,
        tag: 'Trust Deed'
      }));
      setPendingUploads(prev => [...prev, ...newUploads]);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemovePending = (id: string) => {
    setPendingUploads(prev => prev.filter(u => u.id !== id));
  };

  const handleUpdateTag = (id: string, tag: Document['tag']) => {
    setPendingUploads(prev => prev.map(u => u.id === id ? { ...u, tag } : u));
  };

  const handleUploadDocuments = () => {
    if (pendingUploads.length === 0 || !selectedProjectId) return;
    
    const newDocs: Document[] = pendingUploads.map((u, index) => ({
      id: `d${Date.now()}${index}`,
      projectId: selectedProjectId,
      name: u.file.name,
      tag: u.tag,
      status: 'Uploaded',
      pages: Math.floor(Math.random() * 100) + 10,
      uploadTime: new Date().toISOString().replace('T', ' ').substring(0, 16)
    }));

    setDocuments(prev => [...prev, ...newDocs]);
    setPendingUploads([]);
    setIsUploadModalOpen(false);
    toast({
      title: "Documents Uploaded",
      description: `${newDocs.length} files added for processing.`,
    });
  };

  const renderStatusBadge = (status: Document['status']) => {
    switch (status) {
      case 'Ready':
        return <Badge className="bg-emerald-50 text-emerald-600 border-emerald-100 hover:bg-emerald-50 gap-1.5 px-2">
          <CheckCircle2 className="w-3 h-3" /> Processed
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
      <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300 font-body">
        <div className="flex items-center justify-between max-w-6xl mx-auto">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full bg-white shadow-sm border hover:bg-primary/10 hover:text-primary transition-all"
              onClick={() => setSelectedProjectId(null)}
            >
              <X className="w-4 h-4" />
            </Button>
            <div className="space-y-1">
              <h1 className="text-2xl font-bold text-[#1a2b3c]">{selectedProject.name}</h1>
              <p className="text-xs font-medium text-muted-foreground">Manage documents and run knowledge base builds</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Dialog open={isUploadModalOpen} onOpenChange={(open) => {
              setIsUploadModalOpen(open);
              if (!open) setPendingUploads([]);
            }}>
              <DialogTrigger asChild>
                <Button variant="outline" className="rounded-xl h-11 px-6 font-bold border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 shadow-none gap-2 transition-all border">
                  <UploadCloud className="w-5 h-5" />
                  Add Documents
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl font-body">
                <DialogHeader>
                  <DialogTitle className="text-xl font-bold">Local File Upload</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className={cn(
                      "border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 cursor-pointer transition-all hover:bg-muted/50",
                      pendingUploads.length > 0 ? "border-primary bg-primary/5" : "border-muted-foreground/20"
                    )}
                  >
                    <input 
                      type="file" 
                      className="hidden" 
                      ref={fileInputRef} 
                      onChange={handleFileChange}
                      accept=".pdf,.doc,.docx"
                      multiple
                    />
                    <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center">
                      <FileUp className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-[#1a2b3c]">Select local files</p>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest mt-1">PDF or Word Documents</p>
                    </div>
                  </div>

                  {pendingUploads.length > 0 && (
                    <ScrollArea className="max-h-[300px] rounded-xl border p-4 bg-white/50">
                      <div className="space-y-4">
                        {pendingUploads.map((u) => (
                          <div key={u.id} className="flex items-center gap-4 p-3 bg-white rounded-xl border border-border/50 group">
                            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                              <FileText className="w-5 h-5 text-primary" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-[#1a2b3c] truncate">{u.file.name}</p>
                              <p className="text-[10px] text-muted-foreground">{(u.file.size / 1024 / 1024).toFixed(2)} MB</p>
                            </div>
                            <div className="w-[180px]">
                              <Select value={u.tag} onValueChange={(v: any) => handleUpdateTag(u.id, v)}>
                                <SelectTrigger className="h-9 text-[11px] rounded-lg border-muted-foreground/20">
                                  <SelectValue placeholder="Tag..." />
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
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => handleRemovePending(u.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  )}
                </div>
                <DialogFooter>
                  <Button variant="ghost" className="rounded-xl" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
                  <Button 
                    className="bg-primary text-white rounded-xl px-8 hover:bg-primary/90 transition-colors active:scale-95" 
                    onClick={handleUploadDocuments}
                    disabled={pendingUploads.length === 0}
                  >
                    Upload
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Button 
              className="bg-primary hover:bg-primary/90 rounded-xl h-11 px-8 font-bold shadow-lg gap-2 text-white transition-all active:scale-[0.98] disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
              onClick={handleBuildKB}
              disabled={isProcessing || !hasUnprocessedDocs}
            >
              {isProcessing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Book className="w-5 h-5" />
              )}
              Build Knowledge Base
            </Button>
          </div>
        </div>

        <div className="max-w-6xl mx-auto">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white">
            <CardHeader className="border-b px-8 py-6">
              <CardTitle className="text-lg font-bold">Documents & Ingestion</CardTitle>
              <CardDescription className="text-xs font-medium">Manage document categories and ingestion status</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-8 text-[10px] font-bold uppercase tracking-widest py-4">File Name</TableHead>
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
                        <TableCell className="px-8 py-3">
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
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300 font-body">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-[#1a2b3c] flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-primary" />
            Projects
          </h1>
          <p className="text-sm text-muted-foreground font-medium">Manage Clients, Projects, and Ingestion Pipeline</p>
        </div>
        <div className="flex items-center gap-3">
          <Dialog open={isClientModalOpen} onOpenChange={setIsClientModalOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="rounded-xl h-11 px-6 font-bold border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 shadow-none transition-all border gap-2">
                <Building2 className="w-5 h-5" />
                Add New Client
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md font-body">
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
              <Button className="bg-primary hover:bg-primary/90 rounded-xl h-11 px-8 font-bold shadow-lg gap-2 text-white transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                <Plus className="w-5 h-5" />
                New Project
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md font-body">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">Create Project</DialogTitle>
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
              </div>
              <DialogFooter>
                <Button variant="ghost" className="rounded-xl" onClick={() => setIsProjectModalOpen(false)}>Cancel</Button>
                <Button className="bg-primary text-white rounded-xl px-8 hover:bg-primary/90 transition-colors active:scale-95" onClick={handleAddProject}>Create Project</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-white p-1 rounded-2xl shadow-sm border h-11">
          <TabsTrigger value="clients" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Clients</TabsTrigger>
          <TabsTrigger value="projects" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight data-[state=active]:bg-primary data-[state=active]:text-white transition-all">Projects</TabsTrigger>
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
                    variant="outline"
                    className="border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 font-bold text-xs gap-2 rounded-xl transition-all border h-9 px-4 shadow-none"
                    onClick={() => handleOpenAccessModal(client)}
                  >
                    Add/Remove Projects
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
                  {projectSearch && (
                    <button 
                      onClick={() => setProjectSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Total Projects: {filteredProjects.length}</p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader className="bg-muted/10">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="px-8 text-[10px] font-bold uppercase tracking-widest py-4">Project Name</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Clients</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase tracking-widest">Last Build</TableHead>
                    <TableHead className="px-8 text-right text-[10px] font-bold uppercase tracking-widest">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProjects.map(project => (
                    <TableRow key={project.id} className="hover:bg-muted/5 group border-b-muted/30 transition-colors">
                      <TableCell className="px-8 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-primary/5 flex items-center justify-center border border-primary/10 transition-colors group-hover:bg-primary/10">
                            <Layers className="w-4.5 h-4.5 text-primary" />
                          </div>
                          <p className="text-sm font-bold text-[#1a2b3c]">{project.name}</p>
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
                        <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                          <Clock className="w-3.5 h-3.5" />
                          {project.lastBuild}
                        </div>
                      </TableCell>
                      <TableCell className="px-8 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-muted-foreground hover:text-destructive rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                            onClick={() => handleDeleteProject(project.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          <Button 
                            onClick={() => setSelectedProjectId(project.id)}
                            className="h-8 px-4 rounded-xl bg-[#1a2b3c] hover:bg-primary text-white text-[10px] font-bold gap-2 shadow-sm transition-all"
                          >
                            Manage Ingestion
                            <ChevronRight className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Manage Project Access Modal */}
      <Dialog open={isAccessModalOpen} onOpenChange={setIsAccessModalOpen}>
        <DialogContent className="max-w-md font-body">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <DialogTitle className="text-xl font-bold">Manage Project Access</DialogTitle>
                <p className="text-xs font-medium text-muted-foreground">
                  Control project visibility for <span className="text-primary font-bold">{clients.find(c => c.id === accessClientId)?.name}</span>
                </p>
              </div>
            </div>
          </DialogHeader>
          
          <div className="py-6 space-y-4">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Select Associated Projects</Label>
            <ScrollArea className="h-[300px] rounded-2xl border bg-muted/20 p-4">
              <div className="space-y-3">
                {projects.map(project => (
                  <div 
                    key={project.id} 
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer",
                      accessSelectedProjectIds.includes(project.id) 
                        ? "bg-white border-primary/30 shadow-sm" 
                        : "bg-transparent border-transparent hover:bg-white/50"
                    )}
                    onClick={() => toggleProjectInAccess(project.id)}
                  >
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                        accessSelectedProjectIds.includes(project.id) ? "bg-primary/10" : "bg-muted"
                      )}>
                        <Layers className={cn(
                          "w-4 h-4",
                          accessSelectedProjectIds.includes(project.id) ? "text-primary" : "text-muted-foreground"
                        )} />
                      </div>
                      <span className="text-sm font-bold text-[#1a2b3c]">{project.name}</span>
                    </div>
                    <Checkbox 
                      checked={accessSelectedProjectIds.includes(project.id)}
                      onCheckedChange={() => toggleProjectInAccess(project.id)}
                      className="rounded-full h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                  </div>
                ))}
                {projects.length === 0 && (
                  <div className="py-12 text-center text-muted-foreground text-xs">
                    No projects available in the system.
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>

          <DialogFooter className="gap-3">
            <Button variant="ghost" className="rounded-xl font-bold" onClick={() => setIsAccessModalOpen(false)}>Cancel</Button>
            <Button 
              className="bg-[#1a2b3c] text-white rounded-xl px-8 hover:bg-primary transition-all font-bold" 
              onClick={handleSaveAccess}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
