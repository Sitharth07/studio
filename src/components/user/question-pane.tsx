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
import { Search, BookOpen, ArrowRight, X } from 'lucide-react';
import { COMPLIANCE_QUESTIONS } from '@/lib/mock-data';
import { useApp } from '@/lib/store';
import { cn } from '@/lib/utils';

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
    <div className="w-[340px] border-r bg-[#f8fafc] h-full flex flex-col shadow-none z-10 shrink-0 overflow-hidden font-body">
      {/* Sidebar Header */}
      <div className="px-6 pt-8 pb-4 space-y-6 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-6 h-6 text-[#34d399]" />
            <h2 className="text-[20px] font-bold text-[#0f172a]">Compliance Questions</h2>
          </div>
          <button className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <Input 
            placeholder="Search questions..." 
            className="pl-12 bg-white border-slate-200 h-12 text-[15px] rounded-xl focus-visible:ring-1 focus-visible:ring-[#34d399]/20 placeholder:text-slate-400" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Select All */}
        <div className="flex items-center gap-3 px-1 group cursor-pointer" onClick={toggleSelectAll}>
          <Checkbox 
            checked={selected.length === COMPLIANCE_QUESTIONS.length && selected.length > 0}
            onCheckedChange={toggleSelectAll}
            className="rounded-md border-slate-300 h-6 w-6 data-[state=checked]:bg-[#34d399] data-[state=checked]:border-[#34d399]"
          />
          <span className="text-[15px] font-medium text-[#334155]">Select All Questions</span>
        </div>
      </div>

      {/* Scrollable Questions List */}
      <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
        <Accordion type="multiple" defaultValue={['SCHEME INFORMATION', 'DEFINITIONS']} className="space-y-4">
          {categories.map((cat) => {
            const catQuestions = COMPLIANCE_QUESTIONS.filter(q => 
              q.category === cat && 
              q.question.toLowerCase().includes(search.toLowerCase())
            );
            if (catQuestions.length === 0) return null;
            
            const isCatSelected = catQuestions.every(q => selected.includes(q.id)) && catQuestions.length > 0;
            
            return (
              <AccordionItem key={cat} value={cat} className="border-none">
                <div className="bg-[#f1f5f9]/50 rounded-2xl overflow-hidden">
                  <div className="flex items-center px-4 hover:bg-[#f1f5f9] transition-colors">
                    <Checkbox 
                      checked={isCatSelected}
                      onCheckedChange={() => toggleCategory(cat)}
                      className="rounded-md border-slate-300 h-6 w-6 data-[state=checked]:bg-[#34d399] data-[state=checked]:border-[#34d399]"
                    />
                    <AccordionTrigger className="flex-1 hover:no-underline py-4 text-[16px] font-bold text-[#0f172a] justify-between gap-3 ml-3 text-left">
                      <span className="capitalize">{cat.toLowerCase()}</span>
                    </AccordionTrigger>
                  </div>
                  <AccordionContent className="pb-4 pt-1 px-4 bg-transparent">
                    <div className="space-y-5 pl-10">
                      {catQuestions.map((q) => (
                        <div key={q.id} className="flex items-start gap-4 group">
                          <Checkbox 
                            id={q.id} 
                            checked={selected.includes(q.id)}
                            onCheckedChange={() => toggleQuestion(q.id)}
                            className="mt-0.5 rounded-md border-slate-300 h-6 w-6 data-[state=checked]:bg-[#34d399] data-[state=checked]:border-[#34d399]"
                          />
                          <label 
                            htmlFor={q.id} 
                            className="text-[15px] leading-snug text-[#64748b] font-normal cursor-pointer group-hover:text-[#334155] transition-colors"
                          >
                            {q.question}
                          </label>
                        </div>
                      ))}
                    </div>
                  </AccordionContent>
                </div>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>

      {/* Fixed Footer Action */}
      <div className="p-6 bg-white border-t shrink-0">
        <Button 
          className="w-full bg-gradient-to-r from-[#6ee7b7] to-[#34d399] hover:opacity-90 text-white shadow-lg h-16 text-[18px] font-bold rounded-[20px] transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
          disabled={selected.length === 0}
          onClick={handleRunExtraction}
        >
          <span>Run Compliance Check ({selected.length})</span>
          <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}
