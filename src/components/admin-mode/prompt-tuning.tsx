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
  ChevronRight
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
  
  // Dialog states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingField, setEditingField] = useState<ExtractionField | null>(null);
  
  // Form states
  const [formData, setFormData] = useState<Partial<ExtractionField>>({
    fieldName: '',
    category: '',
    description: '',
    validValues: '',
    handlingLogic: ''
  });

  // Group fields by category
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
    <div className="p-10 bg-[#f4f7f9] min-h-[calc(100vh-64px)] w-full space-y-8 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-end justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold text-[#1a2b3c] flex items-center gap-3">
              <Settings2 className="w-8 h-8 text-primary" />
              Schema Tuning
            </h1>
            <p className="text-sm text-muted-foreground font-medium">Define AI extraction instructions and data models for automated compliance checks.</p>
          </div>

          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm} className="bg-primary hover:bg-primary/90 shadow-lg h-12 px-8 rounded-full font-bold gap-2 text-white transition-all transform hover:scale-[1.02] active:scale-[0.98]">
                <Plus className="w-5 h-5" />
                Add New Field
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
                <Button onClick={handleAddField} className="bg-primary rounded-xl font-bold h-11 px-8 text-white">Save Extraction Field</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Edit Modal */}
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
              <Button onClick={handleUpdateField} className="bg-primary rounded-xl font-bold h-11 px-8 text-white">Update Field</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="space-y-6">
          <Accordion type="multiple" className="space-y-6">
            {Object.entries(groupedFields).map(([category, catFields]) => (
              <AccordionItem key={category} value={category} className="bg-white rounded-3xl border-none shadow-sm overflow-hidden px-8 border border-border/30 transition-all hover:shadow-md">
                <AccordionTrigger className="hover:no-underline py-8 group">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center border border-primary/10 transition-colors group-hover:bg-primary/10">
                      <ListFilter className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex flex-col items-start gap-1">
                      <h2 className="text-lg font-bold text-[#1a2b3c] uppercase tracking-wider">{category}</h2>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-muted text-muted-foreground text-[10px] font-bold border-none px-2 py-0.5">
                          {catFields.length} Fields
                        </Badge>
                        <span className="text-[10px] text-muted-foreground font-medium">• Configured Schema</span>
                      </div>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-0 pb-8">
                  <div className="border-t border-border/30 pt-4">
                    <Table>
                      <TableHeader className="bg-transparent">
                        <TableRow className="hover:bg-transparent border-none">
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-6 w-[200px]">Field Name</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-6 w-[240px]">Description</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-6 w-[150px]">Valid Values</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-6">Handling Logic</TableHead>
                          <TableHead className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground py-6 text-right w-[100px]">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {catFields.map((field) => (
                          <TableRow key={field.id} className="hover:bg-muted/10 transition-colors border-b-border/30 last:border-0 group">
                            <TableCell className="py-6 align-top">
                              <p className="text-[14px] font-bold text-[#1a2b3c] leading-tight">{field.fieldName}</p>
                            </TableCell>
                            <TableCell className="text-[13px] text-muted-foreground/80 align-top py-6 leading-relaxed font-medium">
                              {field.description}
                            </TableCell>
                            <TableCell className="align-top py-6">
                              <span className="text-[11px] font-bold text-muted-foreground/50 uppercase tracking-tight">
                                {field.validValues || 'Any value'}
                              </span>
                            </TableCell>
                            <TableCell className="text-[13px] text-muted-foreground/80 align-top py-6 leading-relaxed italic whitespace-pre-wrap font-serif">
                              {field.handlingLogic}
                            </TableCell>
                            <TableCell className="text-right align-top py-6">
                              <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-9 w-9 text-muted-foreground hover:text-primary rounded-xl bg-muted/20 transition-all"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openEditModal(field);
                                  }}
                                >
                                  <Edit3 className="w-4 h-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-9 w-9 text-muted-foreground hover:text-destructive rounded-xl bg-muted/20 transition-all"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setFields(prev => prev.filter(f => f.id !== field.id));
                                  }}
                                >
                                  <Trash2 className="w-4 h-4" />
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
            <div className="py-32 text-center space-y-6 bg-white rounded-3xl shadow-sm border border-border/30">
              <div className="bg-muted/30 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-2">
                <Settings2 className="w-10 h-10 text-muted-foreground/30" />
              </div>
              <div className="space-y-2">
                <p className="text-xl font-bold text-[#1a2b3c]">No Extraction Fields Defined</p>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto font-medium">Start building your AI schema by adding new extraction fields for your pension documents.</p>
              </div>
              <Button onClick={() => setIsAddModalOpen(true)} className="bg-primary hover:bg-primary/90 rounded-full h-11 px-8 font-bold">
                Create First Field
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
