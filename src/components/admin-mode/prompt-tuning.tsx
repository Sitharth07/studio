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
  Search, 
  Edit2, 
  Trash2, 
  Settings2,
  Filter,
  ArrowUpDown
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

export function PromptTuning() {
  const [search, setSearch] = useState('');
  const [fields, setFields] = useState<ExtractionField[]>(EXTRACTION_FIELDS);

  const filteredFields = fields.filter(f => 
    f.fieldName.toLowerCase().includes(search.toLowerCase()) ||
    f.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="ml-64 p-8 bg-background min-h-[calc(100vh-64px)]">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h1 className="text-2xl font-bold text-primary flex items-center gap-2">
              <Settings2 className="w-6 h-6" />
              Prompt Tuning
            </h1>
            <p className="text-sm text-muted-foreground">Configure how the AI extracts and interprets compliance data from documents.</p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 shadow-md">
                <Plus className="w-4 h-4 mr-2" />
                Add New Field
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create Extraction Field</DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2">
                  <Label>Field Name</Label>
                  <Input placeholder="e.g. Normal Retirement Age" />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Input placeholder="e.g. Definitions" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Description</Label>
                  <Textarea placeholder="What does this field represent?" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Valid Values</Label>
                  <Input placeholder="e.g. Yes / No, or Any numeric value" />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>Handling Logic / Instruction</Label>
                  <Textarea placeholder="Describe exactly how the AI should find this information..." className="h-32" />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button className="bg-primary">Save Extraction Field</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl border shadow-sm">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search by field name or category..." 
              className="pl-9 bg-muted/20" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button variant="outline" size="sm" className="h-10">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>

        <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow>
                <TableHead className="w-[280px]">
                  <div className="flex items-center gap-2">
                    Field Name
                    <ArrowUpDown className="w-3 h-3" />
                  </div>
                </TableHead>
                <TableHead>Description</TableHead>
                <TableHead className="w-[150px]">Valid Values</TableHead>
                <TableHead>Handling Logic</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredFields.map((field) => (
                <TableRow key={field.id} className="hover:bg-muted/10 transition-colors">
                  <TableCell className="font-medium align-top">
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">{field.fieldName}</p>
                      <Badge variant="outline" className="text-[10px] uppercase font-bold text-accent border-accent/30 bg-accent/5">
                        {field.category}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground align-top py-4">
                    {field.description}
                  </TableCell>
                  <TableCell className="align-top py-4">
                    <Badge variant="secondary" className="text-[10px] bg-muted/50 text-muted-foreground border-none">
                      {field.validValues}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground align-top py-4 max-w-[300px]">
                    {field.handlingLogic}
                  </TableCell>
                  <TableCell className="text-right align-top py-4">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                        <Edit2 className="w-3.5 h-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredFields.length === 0 && (
            <div className="py-20 text-center space-y-3">
              <div className="bg-muted w-12 h-12 rounded-full flex items-center justify-center mx-auto">
                <Search className="w-6 h-6 text-muted-foreground/50" />
              </div>
              <p className="text-sm text-muted-foreground">No extraction fields found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
