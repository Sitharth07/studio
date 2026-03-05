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
import { Search, Library, CheckCircle2 } from 'lucide-react';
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
    <div className="w-[380px] border-r bg-white h-[calc(100vh-64px)] flex flex-col fixed left-0 top-16 shadow-sm z-10">
      <div className="p-6 border-b space-y-4 bg-muted/5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-primary tracking-tight">
            <Library className="w-5 h-5" />
            <span>Questions Library</span>
          </div>
          <Button 
            variant="link" 
            size="sm" 
            className="h-auto p-0 text-[10px] font-bold uppercase tracking-wider text-accent hover:text-accent/80"
            onClick={toggleSelectAll}
          >
            {selected.length === COMPLIANCE_QUESTIONS.length ? 'Deselect All' : 'Select All'}
          </Button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search questions..." 
            className="pl-9 bg-white border-muted shadow-sm h-10 text-sm" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-white">
        <Accordion type="multiple" defaultValue={categories} className="space-y-2">
          {categories.map((cat) => {
            const catQuestions = filteredQuestions.filter(q => q.category === cat);
            if (catQuestions.length === 0) return null;
            
            const catSelectedCount = catQuestions.filter(q => selected.includes(q.id)).length;
            
            return (
              <AccordionItem key={cat} value={cat} className="border border-muted rounded-xl overflow-hidden shadow-sm">
                <AccordionTrigger className="hover:no-underline hover:bg-muted/30 px-4 py-3 text-sm font-bold text-foreground">
                  <div className="flex items-center justify-between w-full pr-4">
                    <span className="truncate">{cat}</span>
                    {catSelectedCount > 0 && (
                      <span className="ml-2 bg-accent/10 text-accent text-[10px] px-2 py-0.5 rounded-full font-bold">
                        {catSelectedCount}
                      </span>
                    )}
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-1 px-4 pb-4">
                  <div className="space-y-3 pt-2">
                    {catQuestions.map((q) => (
                      <div key={q.id} className="flex items-start gap-3 group">
                        <Checkbox 
                          id={q.id} 
                          checked={selected.includes(q.id)}
                          onCheckedChange={() => toggleQuestion(q.id)}
                          className="mt-0.5 border-muted-foreground data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                        />
                        <label 
                          htmlFor={q.id} 
                          className="text-xs leading-relaxed text-muted-foreground group-hover:text-foreground cursor-pointer transition-colors"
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

      <div className="p-6 border-t bg-muted/5">
        <Button 
          className="w-full bg-[#10b981] hover:bg-[#059669] text-white shadow-lg h-12 text-sm font-bold rounded-xl transition-all duration-200"
          disabled={selected.length === 0}
          onClick={() => onRunCheck(selected.length)}
        >
          <CheckCircle2 className="w-5 h-5 mr-2" />
          Run Compliance Check ({selected.length})
        </Button>
      </div>
    </div>
  );
}
