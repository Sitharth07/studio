
"use client";

import React, { useState, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UploadCloud, FileUp, X, CheckCircle2, Loader2, Plus } from 'lucide-react';
import { useApp, Project, Document } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

export function UploadModal() {
  const { toast } = useToast();
  const { projects, setProjects, setDocuments, setSelectedProject } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [tag, setTag] = useState<string>('Primary');
  const [selectedProjectId, setSelectedProjectId] = useState<string>('');
  const [newProjectName, setNewProjectName] = useState('');
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setSelectedFiles(Array.from(e.target.files));
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const resetModal = () => {
    setSelectedFiles([]);
    setTag('Primary');
    setSelectedProjectId('');
    setNewProjectName('');
    setIsCreatingNew(false);
    setIsUploading(false);
  };

  const handleUpload = () => {
    if (selectedFiles.length === 0) return;
    if (!isCreatingNew && !selectedProjectId) {
      toast({
        variant: "destructive",
        title: "Selection Required",
        description: "Please select an existing collection or create a new one.",
      });
      return;
    }
    if (isCreatingNew && !newProjectName.trim()) {
      toast({
        variant: "destructive",
        title: "Name Required",
        description: "Please provide a name for the new collection.",
      });
      return;
    }

    setIsUploading(true);

    // Simulate upload delay
    setTimeout(() => {
      let targetProjectId = selectedProjectId;

      if (isCreatingNew) {
        const newProj: Project = {
          id: `p-${Date.now()}`,
          clientIds: [],
          name: newProjectName,
          lastBuild: 'Just now',
          totalTokens: '0',
          isPinned: false
        };
        setProjects(prev => [...prev, newProj]);
        targetProjectId = newProj.id;
        setSelectedProject(newProj);
      }

      const newDocs: Document[] = selectedFiles.map((file, idx) => ({
        id: `doc-${Date.now()}-${idx}`,
        projectId: targetProjectId,
        name: file.name,
        tag: tag,
        status: 'Ready',
        pages: Math.floor(Math.random() * 50) + 1,
        uploadTime: new Date().toISOString().replace('T', ' ').substring(0, 16)
      }));

      setDocuments(prev => [...prev, ...newDocs]);
      setIsUploading(false);
      setIsOpen(false);
      resetModal();

      toast({
        title: "Upload Successful",
        description: `${newDocs.length} documents have been ingested and tagged as ${tag}.`,
      });
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      setIsOpen(open);
      if (!open) resetModal();
    }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="h-9 rounded-full text-[11px] font-bold gap-2 px-4 border-primary text-primary bg-transparent hover:bg-primary/10 active:bg-primary/15 transition-all shadow-none">
          <UploadCloud className="w-3.5 h-3.5" />
          Upload Documents
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md font-body">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">Ingest Documents</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* File Selection */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Select Files</Label>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={cn(
                "border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all hover:bg-muted/50",
                selectedFiles.length > 0 ? "border-primary bg-primary/5" : "border-muted-foreground/20"
              )}
            >
              <input 
                type="file" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileChange}
                multiple 
              />
              <FileUp className={cn("w-6 h-6", selectedFiles.length > 0 ? "text-primary" : "text-muted-foreground")} />
              <div className="text-center">
                <p className="text-xs font-bold text-[#1a2b3c]">Click to browse files</p>
                <p className="text-[9px] text-muted-foreground uppercase font-bold tracking-widest mt-1">PDF, DOCX, or Excel</p>
              </div>
            </div>
            
            {selectedFiles.length > 0 && (
              <ScrollArea className="max-h-[120px] mt-3">
                <div className="space-y-2">
                  {selectedFiles.map((f, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-white border rounded-lg group">
                      <span className="text-[11px] font-medium truncate max-w-[200px]">{f.name}</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={(e) => { e.stopPropagation(); removeFile(i); }}>
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </div>

          {/* Tagging */}
          <div className="space-y-2">
            <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Document Type Tag</Label>
            <Select value={tag} onValueChange={setTag}>
              <SelectTrigger className="h-10 rounded-xl focus:ring-primary/20">
                <SelectValue placeholder="Select tag..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Primary">Primary (Core Analysis)</SelectItem>
                <SelectItem value="Source">Source (Supporting Evidence)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Collection Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Target Collection</Label>
              <button 
                onClick={() => setIsCreatingNew(!isCreatingNew)}
                className="text-[10px] font-bold text-primary flex items-center gap-1 hover:underline"
              >
                {isCreatingNew ? "Use Existing" : "Create New Collection"}
              </button>
            </div>

            {isCreatingNew ? (
              <div className="space-y-2 animate-in fade-in slide-in-from-top-1 duration-200">
                <Input 
                  placeholder="Enter collection name (e.g. Project Apollo)"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  className="h-10 rounded-xl focus:ring-primary/20"
                />
              </div>
            ) : (
              <Select value={selectedProjectId} onValueChange={setSelectedProjectId}>
                <SelectTrigger className="h-10 rounded-xl focus:ring-primary/20">
                  <SelectValue placeholder="Select existing collection..." />
                </SelectTrigger>
                <SelectContent>
                  {projects.map(p => (
                    <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" className="rounded-xl font-bold" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button 
            className="bg-primary text-white rounded-xl px-8 font-bold gap-2 transition-all active:scale-95 shadow-md"
            onClick={handleUpload}
            disabled={selectedFiles.length === 0 || isUploading}
          >
            {isUploading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CheckCircle2 className="w-4 h-4" />
            )}
            {isUploading ? "Uploading..." : "Finish & Upload"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
