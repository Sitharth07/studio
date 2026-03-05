"use client";

import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from '@/components/ui/accordion';
import { Search, ListFilter, ArrowRight } from 'lucide-react';
import { COMPLIANCE_QUESTIONS } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/lib/store';

export function QuestionPane() {
  const { setHasResults } = useApp();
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

  const toggleCategory = (category: string) => {
    const catQuestions = COMPLIANCE_QUESTIONS.filter(q => q.category === category);
    const catIds = catQuestions.map(q => q.id);
    const allSelected = catIds.every(id => selected.includes(id));

    if (allSelected) {
      setSelected(prev => prev.filter(id => !catIds.includes(id)));
    } else {
      setSelected(prev => Array.from(new Set([...prev, ...catIds])));
    }
  };

  const toggleQuestion = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleRunExtraction = () => {
    setHasResults(true);
  };

  return (
    <div className="w-[340px] border-r bg-white h-full flex flex-col shadow-none z-10 transition-all duration-300 shrink-0 overflow-hidden">
      {/* Fixed Header Area */}
      <div className="p-6 border-b space-y-5 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-[#1a2b3c] text-sm uppercase tracking-wider">
            <ListFilter className="w-4 h-4 text-primary" />
            <span>Questions Library</span>
          </div>
          <Badge className="bg-muted text-muted-foreground text-[10px] font-bold border-none">
            {COMPLIANCE_QUESTIONS.length}
          </Badge>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search questions..." 
            className="pl-9 bg-muted/30 border-none h-11 text-xs rounded-xl focus-visible:ring-1 focus-visible:ring-primary/20" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3 group cursor-pointer" onClick={toggleSelectAll}>
          <Checkbox 
            checked={selected.length === COMPLIANCE_QUESTIONS.length && selected.length > 0}
            onCheckedChange={toggleSelectAll}
            className="rounded-md border-muted-foreground/30 h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <span className="text-xs font-bold text-[#1a2b3c] uppercase tracking-tight">Select All Questions</span>
        </div>
      </div>

      {/* Scrollable List Area */}
      <ScrollArea className="flex-1 px-4 py-4">
        <Accordion type="multiple" defaultValue={['SCHEME INFORMATION']} className="space-y-1">
          {categories.map((cat) => {
            const catQuestions = COMPLIANCE_QUESTIONS.filter(q => q.category === cat && q.question.toLowerCase().includes(search.toLowerCase()));
            if (catQuestions.length === 0) return null;
            
            const isCatSelected = catQuestions.every(q => selected.includes(q.id)) && catQuestions.length > 0;
            
            return (
              <AccordionItem key={cat} value={cat} className="border-none">
                <div className="flex items-center px-3 hover:bg-muted/30 rounded-lg group transition-colors">
                  <Checkbox 
                    checked={isCatSelected}
                    onCheckedChange={() => toggleCategory(cat)}
                    className="rounded border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <AccordionTrigger className="flex-1 hover:no-underline py-3 text-[11px] font-bold text-[#1a2b3c] uppercase tracking-widest justify-between gap-3 ml-3">
                    <div className="flex items-center gap-2">
                      <span>{cat}</span>
                      <Badge variant="outline" className="text-[9px] font-bold border-muted-foreground/20 text-muted-foreground/60">
                        {catQuestions.length}
                      </Badge>
                    </div>
                  </AccordionTrigger>
                </div>
                <AccordionContent className="pb-4 pl-9">
                  <div className="space-y-4 pt-2">
                    {catQuestions.map((q) => (
                      <div key={q.id} className="flex items-start gap-3 group">
                        <Checkbox 
                          id={q.id} 
                          checked={selected.includes(q.id)}
                          onCheckedChange={() => toggleQuestion(q.id)}
                          className="mt-0.5 rounded border-muted-foreground/30 data-[state=checked]:bg-primary data-[state=checked]:border-primary transition-all"
                        />
                        <label 
                          htmlFor={q.id} 
                          className="text-[11px] leading-relaxed text-[#4a5568] font-medium cursor-pointer group-hover:text-primary transition-colors"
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
      </ScrollArea>

      {/* Fixed Footer Area */}
      <div className="p-6 bg-white border-t shadow-[0_-4px_12px_-4px_rgba(0,0,0,0.05)] z-20">
        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg h-14 text-sm font-bold rounded-full transition-all flex items-center justify-between px-8 group active:scale-95"
          disabled={selected.length === 0}
          onClick={handleRunExtraction}
        >
          <span>Run AI Extraction ({selected.length})</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}
