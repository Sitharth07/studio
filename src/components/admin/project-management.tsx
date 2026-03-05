
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { UploadCloud, FileText, CheckCircle2, Loader2, Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/lib/store';

export function ProjectManagement() {
  const { documents, setDocuments } = useApp();
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBuildKB = () => {
    setIsProcessing(true);
    setTimeout(() => setIsProcessing(false), 3000);
  };

  return (
    <div className="ml-64 p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)]">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-[#1a2b3c]">Project & Document Management</h1>
            <p className="text-muted-foreground font-medium">Configure project metadata and build the AI knowledge base.</p>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 rounded-full h-12 px-8 font-bold shadow-lg"
            onClick={handleBuildKB}
            disabled={isProcessing}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Building Knowledge Base...
              </>
            ) : (
              'Build Knowledge Base'
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Project Details */}
          <Card className="lg:col-span-1 border-none shadow-sm rounded-3xl overflow-hidden">
            <CardHeader className="bg-white border-b pb-6">
              <CardTitle className="text-lg">Project Details</CardTitle>
              <CardDescription>Primary configuration for this scheme.</CardDescription>
            </CardHeader>
            <CardContent className="p-8 space-y-6 bg-white">
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Client Name</Label>
                <Input defaultValue="Scheme A" className="bg-muted/30 border-none rounded-xl h-11" />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Plan Name</Label>
                <Input defaultValue="Global Pension Plan" className="bg-muted/30 border-none rounded-xl h-11" />
              </div>
              <div className="space-y-2">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Scheme Type</Label>
                <Select defaultValue="DB">
                  <SelectTrigger className="bg-muted/30 border-none rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="DB">Defined Benefit (DB)</SelectItem>
                    <SelectItem value="DC">Defined Contribution (DC)</SelectItem>
                    <SelectItem value="Hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button variant="outline" className="w-full h-11 rounded-xl font-bold border-primary/20 text-primary">
                Save Project Metadata
              </Button>
            </CardContent>
          </Card>

          {/* Document Ingestion */}
          <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl overflow-hidden">
            <CardHeader className="bg-white border-b pb-6">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Document Ingestion</CardTitle>
                  <CardDescription>Upload and tag mandatory project documents.</CardDescription>
                </div>
                <Badge variant="outline" className="rounded-full px-3 py-1 font-bold text-[10px] text-primary border-primary/20">
                  {documents.length} Files Total
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="p-8 space-y-8 bg-white">
              <div className="border-2 border-dashed border-muted-foreground/20 rounded-3xl p-10 flex flex-col items-center justify-center bg-muted/10 group hover:bg-muted/20 transition-all cursor-pointer">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <UploadCloud className="w-8 h-8 text-primary" />
                </div>
                <h4 className="text-lg font-bold text-[#1a2b3c] mb-1">Drag & Drop Documents</h4>
                <p className="text-sm text-muted-foreground font-medium mb-6">Support for PDF, DOCX up to 50MB</p>
                
                <div className="flex items-center gap-4 w-full max-w-md">
                  <Select>
                    <SelectTrigger className="bg-white border-muted-foreground/20 h-11 rounded-xl text-xs font-semibold">
                      <SelectValue placeholder="Mandatory Tagging *" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="td">Trust Deed *</SelectItem>
                      <SelectItem value="fb">Factor Booklet *</SelectItem>
                      <SelectItem value="bbs">BBS</SelectItem>
                      <SelectItem value="sp">Scheme Proforma</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button className="h-11 rounded-xl bg-primary px-6 font-bold shadow-md">Add File</Button>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Ingested Files</Label>
                {documents.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl border border-border/50 group hover:border-primary/30 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border shadow-sm">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1a2b3c]">{doc.name}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className="bg-primary/10 text-primary hover:bg-primary/10 border-none text-[9px] font-bold uppercase tracking-wider px-2">
                            {doc.tag}
                          </Badge>
                          <span className="text-[10px] text-muted-foreground font-semibold">{doc.pages} pages</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-primary mr-4">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        READY
                      </div>
                      <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
