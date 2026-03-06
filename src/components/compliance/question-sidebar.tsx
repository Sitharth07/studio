"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { Search, ListFilter, X, ArrowRight } from 'lucide-react';
import { COMPLIANCE_QUESTIONS } from '@/lib/mock-data';

interface QuestionSidebarProps {
  onRunCheck: (selectedCount: number) => void;
}

export function QuestionSidebar({ onRunCheck }: QuestionSidebarProps) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const categories = Array.from(new Set(COMPLIANCE_QUESTIONS.map(q => q.category)));

  const toggleSelectAll = () => {
    if (selected.length === COMPLIANCE_QUESTIONS.length) {
      setSelected([]);
    } else {
      setSelected(COMPLIANCE_QUESTIONS.map(q => q.id));
    }
  };

  const toggleQuestion = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const filteredQuestions = COMPLIANCE_QUESTIONS.filter(q => 
    q.question.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-[340px] border-r bg-white h-[calc(100vh-64px)] flex flex-col fixed left-0 top-16 shadow-none z-10">
      <div className="p-5 border-b space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-[#1a2b3c] text-sm">
            <ListFilter className="w-4 h-4 text-primary" />
            <span>Pension Scheme Checks</span>
          </div>
          <Button variant="ghost" size="icon" className="h-6 w-6 text-muted-foreground">
            <X className="w-4 h-4" />
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search checks..." 
            className="pl-9 bg-muted/20 border-none h-10 text-xs rounded-lg focus-visible:ring-primary/20" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 group cursor-pointer" onClick={toggleSelectAll}>
          <Checkbox 
            checked={selected.length === COMPLIANCE_QUESTIONS.length && selected.length > 0}
            onCheckedChange={toggleSelectAll}
            className="rounded border-muted-foreground/30 h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <span className="text-xs font-semibold text-[#1a2b3c]">Select All Checks</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
        <Accordion type="multiple" defaultValue={['Scheme Type']} className="space-y-1">
          {categories.map((cat) => {
            const catQuestions = filteredQuestions.filter(q => q.category === cat);
            if (catQuestions.length === 0) return null;
            
            return (
              <AccordionItem key={cat} value={cat} className="border-none">
                <AccordionTrigger className="hover:no-underline px-2 py-2 text-xs font-bold text-[#1a2b3c] flex-row-reverse justify-end gap-3 [&[data-state=open]>svg]:rotate-180">
                  <div className="flex items-center gap-2 w-full">
                    <Checkbox className="rounded border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary" />
                    <span>{cat}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-2 pl-9">
                  <div className="space-y-3 pt-1">
                    {catQuestions.map((q) => (
                      <div key={q.id} className="flex items-start gap-3">
                        <Checkbox 
                          id={q.id} 
                          checked={selected.includes(q.id)}
                          onCheckedChange={() => toggleQuestion(q.id)}
                          className="mt-0.5 rounded border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <label 
                          htmlFor={q.id} 
                          className="text-[11px] leading-relaxed text-muted-foreground cursor-pointer hover:text-[#1a2b3c] transition-colors"
                        >
                          {q.question}
                        </label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      <div className="p-5">
        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white shadow-md h-12 text-sm font-bold rounded-full transition-all flex items-center justify-between px-6"
          disabled={selected.length === 0}
          onClick={() => onRunCheck(selected.length)}
        >
          <span>Run Pension Scheme Check ({selected.length})</span>
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
