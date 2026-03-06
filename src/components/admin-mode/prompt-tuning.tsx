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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Edit3,
  Trash2,
  Settings2,
  ListFilter,
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { EXTRACTION_FIELDS, ExtractionField } from '@/lib/mock-data';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export function PromptTuning() {
  const { toast } = useToast();
  const [fields, setFields] = useState<ExtractionField[]>(EXTRACTION_FIELDS);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<ExtractionField | null>(null);
  
  const [formData, setFormData] = useState<Partial<ExtractionField>>({
    fieldName: '',
    category: '',
    description: '',
    validValues: '',
    handlingLogic: ''
  });

  const categories = Array.from(new Set(fields.map(f => f.category)));
  const groupedFields = categories.reduce((acc, cat) => {
    const catFields = fields.filter(f => f.category === cat);
    if (catFields.length > 0) {
      acc[cat] = catFields;
    }
    return acc;
  }, {} as Record<string, ExtractionField[]>);

  const handleAddField = () => {
    if (!formData.fieldName || !formData.handlingLogic) {
      toast({
        variant: "destructive",
        title: "Mandatory Fields Required",
        description: "Please provide both a Field Name and Handling Logic.",
      });
      return;
    }

    const newField: ExtractionField = {
      id: `f${Date.now()}`,
      fieldName: formData.fieldName!,
      question: formData.fieldName!,
      category: formData.category || 'GENERAL',
      description: formData.description || '',
      validValues: formData.validValues || 'Any value',
      handlingLogic: formData.handlingLogic!
    };

    setFields(prev => [newField, ...prev]);
    setIsAddModalOpen(false);
    resetForm();
    toast({
      title: "Field Created",
      description: `"${newField.fieldName}" has been added to the extraction schema.`,
    });
  };

  const handleUpdateField = () => {
    if (!formData.fieldName || !formData.handlingLogic || !editingField) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Field Name and Handling Logic are required.",
      });
      return;
    }

    const updatedField: ExtractionField = {
      ...editingField,
      fieldName: formData.fieldName!,
      question: formData.fieldName!,
      category: formData.category || editingField.category,
      description: formData.description || '',
      validValues: formData.validValues || 'Any value',
      handlingLogic: formData.handlingLogic!
    };

    setFields(prev => prev.map(f => f.id === updatedField.id ? updatedField : f));
    setIsEditModalOpen(false);
    setEditingField(null);
    resetForm();
    toast({
      title: "Field Updated",
      description: "Extraction logic has been successfully modified.",
    });
  };

  const openEditModal = (field: ExtractionField) => {
    setEditingField(field);
    setFormData({
      fieldName: field.fieldName,
      category: field.category,
      description: field.description,
      validValues: field.validValues,
      handlingLogic: field.handlingLogic
    });
    setIsEditModalOpen(true);
  };

  const resetForm = () => {
    setFormData({
      fieldName: '',
      category: '',
      description: '',
      validValues: '',
      handlingLogic: ''
    });
  };

  return (
    <div className="p-8 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full animate-in fade-in duration-300">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h1 className="text-2xl font-bold text-[#1a2b3c] flex items-center gap-2.5">
              <Settings2 className="w-6 h-6 text-primary" />
              Schema Tuning
            </h1>
            <p className="text-sm text-muted-foreground font-medium">Define AI extraction instructions and data models for automated compliance checks.</p>
          </div>

          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm} className="bg-primary hover:bg-primary/90 shadow-sm h-10 px-6 rounded-lg font-bold gap-2 text-white transition-all active:scale-[0.98]">
                <Plus className="w-4 h-4" />
                Add Field
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-xl font-bold">Create Extraction Field</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-6 py-6">
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    Field Name <span className="text-destructive">*</span>
                  </Label>
                  <Input 
                    value={formData.fieldName} 
                    onChange={e => setFormData({...formData, fieldName: e.target.value})}
                    placeholder="e.g. Normal Retirement Age" 
                    className="h-11 rounded-xl focus:ring-primary/20" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</Label>
                  <Input 
                    value={formData.category} 
                    onChange={e => setFormData({...formData, category: e.target.value})}
                    placeholder="e.g. DEFINITIONS" 
                    className="h-11 rounded-xl focus:ring-primary/20" 
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description</Label>
                  <Textarea 
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    placeholder="What does this field represent?" 
                    className="rounded-xl resize-none h-24 focus:ring-primary/20" 
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Valid Values</Label>
                  <Input 
                    value={formData.validValues} 
                    onChange={e => setFormData({...formData, validValues: e.target.value})}
                    placeholder="e.g. Any numeric value, Yes / No" 
                    className="h-11 rounded-xl focus:ring-primary/20" 
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                    Handling Logic / Instruction <span className="text-destructive">*</span>
                  </Label>
                  <Textarea 
                    value={formData.handlingLogic} 
                    onChange={e => setFormData({...formData, handlingLogic: e.target.value})}
                    placeholder="Describe exactly how the AI should find this information..." 
                    className="h-32 rounded-xl resize-none focus:ring-primary/20" 
                  />
                </div>
              </div>
              <DialogFooter className="gap-3">
                <Button variant="ghost" className="rounded-xl font-bold h-11 px-6" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                <Button onClick={handleAddField} className="bg-primary rounded-xl font-bold h-11 px-8 text-white hover:bg-primary/90 transition-colors active:scale-95">Save Extraction Field</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Edit Extraction Field</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-6 py-6">
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  Field Name <span className="text-destructive">*</span>
                </Label>
                <Input 
                  value={formData.fieldName} 
                  onChange={e => setFormData({...formData, fieldName: e.target.value})}
                  placeholder="e.g. Normal Retirement Age" 
                  className="h-11 rounded-xl focus:ring-primary/20" 
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Category</Label>
                <Input 
                  value={formData.category} 
                  onChange={e => setFormData({...formData, category: e.target.value})}
                  placeholder="e.g. DEFINITIONS" 
                  className="h-11 rounded-xl focus:ring-primary/20" 
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Description</Label>
                <Textarea 
                  value={formData.description} 
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  placeholder="What does this field represent?" 
                  className="rounded-xl resize-none h-24 focus:ring-primary/20" 
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Valid Values</Label>
                <Input 
                  value={formData.validValues} 
                  onChange={e => setFormData({...formData, validValues: e.target.value})}
                  placeholder="e.g. Any numeric value, Yes / No" 
                  className="h-11 rounded-xl focus:ring-primary/20" 
                />
              </div>
              <div className="col-span-2 space-y-2">
                <Label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  Handling Logic / Instruction <span className="text-destructive">*</span>
                </Label>
                <Textarea 
                  value={formData.handlingLogic} 
                  onChange={e => setFormData({...formData, handlingLogic: e.target.value})}
                  placeholder="Describe exactly how the AI should find this information..." 
                  className="h-32 rounded-xl resize-none focus:ring-primary/20" 
                />
              </div>
            </div>
            <DialogFooter className="gap-3">
              <Button variant="ghost" className="rounded-xl font-bold h-11 px-6" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
              <Button onClick={handleUpdateField} className="bg-primary rounded-xl font-bold h-11 px-8 text-white hover:bg-primary/90 transition-colors active:scale-95">Update Field</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="space-y-2">
          <Accordion type="multiple" className="space-y-1.5">
            {Object.entries(groupedFields).map(([category, catFields]) => (
              <AccordionItem key={category} value={category} className="bg-white rounded-lg border border-border/40 shadow-sm overflow-hidden px-4 hover:border-border transition-all">
                <AccordionTrigger className="hover:no-underline h-[60px] py-0 group">
                  <div className="flex items-center justify-between w-full pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center border border-primary/10 transition-colors group-hover:bg-primary/10 shrink-0">
                        <ListFilter className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-bold text-[#1a2b3c] uppercase tracking-wide">{category}</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-[11px] font-bold text-muted-foreground/80 uppercase tracking-tight">Configured Schema</span>
                      </div>
                      <Badge variant="secondary" className="bg-muted text-muted-foreground text-[10px] font-bold border-none px-2 py-0.5 rounded-md min-w-[50px] justify-center">
                        {catFields.length} {catFields.length === 1 ? 'Field' : 'Fields'}
                      </Badge>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-0 pb-4">
                  <div className="border-t border-border/30 pt-4 overflow-hidden">
                    <Table>
                      <TableHeader className="bg-muted/5">
                        <TableRow className="hover:bg-transparent border-none">
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-3 w-[150px]">Field Name</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-3 w-[180px]">Description</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-3">Handling Logic</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-3 w-[100px]">Valid Values</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-3 text-right w-[80px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {catFields.map((field) => (
                          <TableRow key={field.id} className="hover:bg-muted/10 transition-colors border-b-border/30 last:border-0 group">
                            <TableCell className="py-4 align-top">
                              <p className="text-[13px] font-bold text-[#1a2b3c] leading-tight">{field.fieldName}</p>
                            </TableCell>
                            <TableCell className="text-[12px] text-muted-foreground/80 align-top py-4 leading-relaxed font-medium">
                              <div className="line-clamp-2">{field.description}</div>
                            </TableCell>
                            <TableCell className="text-[11px] text-muted-foreground/70 align-top py-4 leading-relaxed font-mono">
                              <div className="line-clamp-2 italic flex items-start gap-1.5">
                                <Terminal className="w-3 h-3 mt-0.5 shrink-0 opacity-40" />
                                {field.handlingLogic}
                              </div>
                            </TableCell>
                            <TableCell className="align-top py-4">
                              <span className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-tight truncate block">
                                {field.validValues || 'Any value'}
                              </span>
                            </TableCell>
                            <TableCell className="text-right align-top py-4">
                              <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                <Button 
                                  variant="ghost"
                                  className="h-8 w-8 text-primary hover:bg-primary/5 rounded-md border-none p-0 shadow-none"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditModal(field);
                                  }}
                                >
                                  <Edit3 className="w-3.5 h-3.5" />
                                </Button>
                                <Button 
                                  variant="ghost"
                                  className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-md border-none p-0 shadow-none"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFields(prev => prev.filter(f => f.id !== field.id));
                                  }}
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          {Object.keys(groupedFields).length === 0 && (
            <div className="py-24 text-center space-y-4 bg-white rounded-xl shadow-sm border border-border/30">
              <div className="bg-muted/30 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-2">
                <Settings2 className="w-8 h-8 text-muted-foreground/30" />
              </div>
              <div className="space-y-1">
                <p className="text-lg font-bold text-[#1a2b3c]">No Extraction Fields Defined</p>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto font-medium">Start building your AI schema by adding new extraction fields.</p>
              </div>
              <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary hover:bg-primary/90 rounded-full h-10 px-8 font-bold text-white transition-all">
                Create First Field
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}