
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
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  Loader2, 
  Trash2,
  Database,
  Search,
  Plus,
  ArrowRight,
  Briefcase
} from 'lucide-react';
import { useApp } from '@/lib/store';

export function ProjectManagement() {
  const { documents, setDocuments, projects } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBuildKB = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 3000);
  };

  return (
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full">
      <div className="max-w-full mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-[#1a2b3c] flex items-center gap-3">
              <Briefcase className="w-8 h-8 text-primary" />
              Project Management
            </h1>
            <p className="text-muted-foreground font-medium">Configure clients, schemes, and manage the document extraction pipeline.</p>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 rounded-full h-12 px-8 font-bold shadow-lg gap-2"
            onClick={handleBuildKB}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Database className="w-5 h-5" />
            )}
            Rebuild Knowledge Base
          </Button>
        </div>

        <Tabs defaultValue="overview" className="space-y-6 w-full">
          <TabsList className="bg-white p-1 rounded-2xl shadow-sm border h-12">
            <TabsTrigger value="overview" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight">Scheme Overview</TabsTrigger>
            <TabsTrigger value="documents" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight">Documents & Ingestion</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl px-8 font-bold text-xs uppercase tracking-tight">Client Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
              <Card className="border-none shadow-sm rounded-3xl overflow-hidden h-full">
                <CardHeader className="bg-white border-b pb-6">
                  <CardTitle className="text-lg">Project Details</CardTitle>
                  <CardDescription>Basic configuration for the selected scheme.</CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-6 bg-white">
                  <div className="space-y-2">
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Client Name</Label>
                    <Input defaultValue="Scheme A" className="bg-muted/30 border-none rounded-xl h-11 font-bold" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Plan Name</Label>
                    <Input defaultValue="Global Pension Plan" className="bg-muted/30 border-none rounded-xl h-11 font-bold" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Scheme Type</Label>
                    <Select defaultValue="DB">
                      <SelectTrigger className="bg-muted/30 border-none rounded-xl h-11 font-bold">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DB">Defined Benefit (DB)</SelectItem>
                        <SelectItem value="DC">Defined Contribution (DC)</SelectItem>
                        <SelectItem value="Hybrid">Hybrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button variant="outline" className="w-full h-11 rounded-xl font-bold border-primary/20 text-primary mt-4">
                    Update Configuration
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl overflow-hidden bg-white p-8 h-full">
                <div className="flex flex-col h-full justify-between space-y-8">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold">Extraction Health</h3>
                    <p className="text-sm text-muted-foreground">Overview of the current project's parsed data integrity and indexing status.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10 flex flex-col justify-center">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-2">Source Files</p>
                      <p className="text-4xl font-black">{documents.length}</p>
                      <p className="text-[10px] text-muted-foreground mt-2 font-medium italic">Verified & Processed</p>
                    </div>
                    <div className="p-8 bg-emerald-50 rounded-3xl border border-emerald-100 flex flex-col justify-center">
                      <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-2">Knowledge Tokens</p>
                      <p className="text-4xl font-black text-emerald-700">145k</p>
                      <p className="text-[10px] text-emerald-600/60 mt-2 font-medium italic">+12% from last build</p>
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Pipeline Status</p>
                    <div className="flex items-center gap-4 text-xs font-bold text-emerald-600 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
                      <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      All systems operational. Vector embeddings updated 2h ago.
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
              <CardHeader className="bg-white border-b py-8 px-10">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-xl">Document Repository</CardTitle>
                    <CardDescription>Upload Trust Deeds and Rules for the AI extraction engine.</CardDescription>
                  </div>
                  <Button className="h-11 rounded-xl bg-primary px-6 font-bold shadow-md gap-2">
                    <Plus className="w-4 h-4" />
                    Upload PDF
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-10 space-y-10 bg-white">
                <div className="border-2 border-dashed border-muted-foreground/20 rounded-3xl p-12 flex flex-col items-center justify-center bg-muted/10 group hover:bg-muted/20 transition-all cursor-pointer">
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <UploadCloud className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold text-[#1a2b3c] mb-1">Upload Pipeline</h4>
                  <p className="text-sm text-muted-foreground font-medium mb-8 text-center max-w-sm">Drop PDF or Word documents. Note: Mandatory tags must be assigned for indexing.</p>
                  
                  <div className="flex items-center gap-4 w-full max-w-lg">
                    <Select>
                      <SelectTrigger className="bg-white border-muted-foreground/20 h-12 rounded-xl text-xs font-bold shadow-sm">
                        <SelectValue placeholder="Select Document Type *" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="td">Trust Deed *</SelectItem>
                        <SelectItem value="fb">Factor Booklet *</SelectItem>
                        <SelectItem value="bbs">BBS</SelectItem>
                        <SelectItem value="sp">Scheme Proforma</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button className="h-12 rounded-xl bg-[#1a2b3c] px-8 font-bold text-white shadow-lg">Start Indexing</Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Indexed Content</Label>
                    <div className="relative w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                      <Input placeholder="Filter documents..." className="h-8 pl-9 bg-muted/40 border-none rounded-lg text-[10px]" />
                    </div>
                  </div>
                  <div className="grid gap-3">
                    {documents.map(doc => (
                      <div key={doc.id} className="flex items-center justify-between p-5 bg-muted/20 rounded-2xl border border-border/50 group hover:border-primary/30 transition-all">
                        <div className="flex items-center gap-5">
                          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border shadow-sm">
                            <FileText className="w-6 h-6 text-muted-foreground" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#1a2b3c]">{doc.name}</p>
                            <div className="flex items-center gap-3 mt-1.5">
                              <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-none text-[8px] font-bold uppercase tracking-widest px-2 py-0.5">
                                {doc.tag}
                              </Badge>
                              <span className="text-[10px] text-muted-foreground font-bold">{doc.pages} Pages</span>
                              <div className="w-1 h-1 bg-muted-foreground/30 rounded-full" />
                              <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {doc.status}
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Button variant="ghost" size="sm" className="h-9 px-4 rounded-xl text-[10px] font-bold gap-2 text-muted-foreground hover:text-primary">
                            Metadata
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
