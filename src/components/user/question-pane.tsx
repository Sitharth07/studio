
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
import { Search, BookOpen, ArrowRight, X } from 'lucide-react';
import { COMPLIANCE_QUESTIONS } from '@/lib/mock-data';
import { useApp, AnalysisResult } from '@/lib/store';
import { cn } from '@/lib/utils';

export function QuestionPane() {
  const { setHasResults, setAnalysisResults } = useApp();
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
    // Simulate running extraction for all selected questions
    const results: AnalysisResult[] = selected.map(id => {
      const q = COMPLIANCE_QUESTIONS.find(item => item.id === id);
      if (!q) return null;

      // Mock data generation based on the question type
      let answer = "N/A";
      let explanation = "No explicit information found in the primary trust deed.";
      let confidence = Math.floor(Math.random() * 20) + 75;

      if (q.question.includes('Age')) {
        answer = "65";
        explanation = `The Normal Retirement Age is specified in the definitions section of the Scheme Rules (2023), specifically cited as age 65 for both male and female members.`;
      } else if (q.question.includes('Date')) {
        answer = "31/03/2012";
        explanation = "Benefit accrual for the Final Salary section officially ceased on 31st March 2012 following the trustee resolution documented in the 2023 Deed of Amendment.";
      } else if (q.question.includes('Does') || q.question.includes('Has')) {
        answer = "Yes";
        explanation = "The rules explicitly permit this action under the administrative powers granted to the Trustees in Clause 14.2 of the Trust Deed.";
      } else if (q.predefinedOptions && q.predefinedOptions.length > 0) {
        answer = q.predefinedOptions[0];
        explanation = `Analysis of the 'Early Retirement' schedule indicates that the '${answer}' basis is used for these calculations.`;
      }

      return {
        id: `res-${id}-${Date.now()}`,
        fieldId: id,
        title: q.question.toUpperCase(),
        shortAnswer: answer,
        explanation: explanation,
        confidence: confidence,
        sources: [
          { name: 'Trust Deed 2023', page: 12, text: explanation },
          { name: 'Scheme Rules', page: 45, text: "Supplemental rules regarding member benefits and administrative defaults." }
        ]
      };
    }).filter(Boolean) as AnalysisResult[];

    setAnalysisResults(results);
    setHasResults(true);
  };

  return (
    <div className="w-[340px] border-r bg-[#f8fafc] h-full flex flex-col shadow-none z-10 shrink-0 overflow-hidden font-body">
      <div className="px-6 pt-8 pb-4 space-y-5 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-primary" />
            <h2 className="text-[20px] font-bold text-[#0f172a] tracking-tight">CCW Fields</h2>
          </div>
          <button className="text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search checks..." 
            className="pl-11 bg-white border-slate-200 h-10 text-[14px] rounded-xl focus-visible:ring-1 focus-visible:ring-primary/20 placeholder:text-slate-400 font-normal" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex items-center gap-3 px-1 group cursor-pointer" onClick={toggleSelectAll}>
          <Checkbox 
            checked={selected.length === COMPLIANCE_QUESTIONS.length && selected.length > 0}
            onCheckedChange={toggleSelectAll}
            className="rounded border-slate-300 h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <span className="text-[14px] font-medium text-[#334155]">Select All Checks</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-2 custom-scrollbar">
        <Accordion type="multiple" defaultValue={['SCHEME INFORMATION', 'DEFINITIONS']} className="space-y-3">
          {categories.map((cat) => {
            const catQuestions = COMPLIANCE_QUESTIONS.filter(q => 
              q.category === cat && 
              q.question.toLowerCase().includes(search.toLowerCase())
            );
            if (catQuestions.length === 0) return null;
            
            const isCatSelected = catQuestions.every(q => selected.includes(q.id)) && catQuestions.length > 0;
            
            return (
              <AccordionItem key={cat} value={cat} className="border-none">
                <div className="bg-[#f1f5f9]/40 rounded-xl overflow-hidden">
                  <div className="flex items-center px-4 hover:bg-[#f1f5f9]/80 transition-colors">
                    <Checkbox 
                      checked={isCatSelected}
                      onCheckedChange={() => toggleCategory(cat)}
                      className="rounded border-slate-300 h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                    />
                    <AccordionTrigger className="flex-1 hover:no-underline py-3 text-[14px] font-semibold text-[#0f172a] justify-between gap-2 ml-3 text-left">
                      <span className="capitalize">{cat.toLowerCase()}</span>
                    </AccordionTrigger>
                  </div>
                  <AccordionContent className="pb-3 pt-1 px-4 bg-transparent">
                    <div className="space-y-3 pl-8">
                      {catQuestions.map((q) => (
                        <div key={q.id} className="flex items-start gap-3 group">
                          <Checkbox 
                            id={q.id} 
                            checked={selected.includes(q.id)}
                            onCheckedChange={() => toggleQuestion(q.id)}
                            className="mt-0.5 rounded border-slate-300 h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                          />
                          <label 
                            htmlFor={q.id} 
                            className="text-[13px] leading-snug text-[#64748b] font-medium cursor-pointer group-hover:text-[#334155] transition-colors"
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

      <div className="p-6 bg-white border-t shrink-0">
        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg h-14 text-[16px] font-bold rounded-2xl transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
          disabled={selected.length === 0}
          onClick={handleRunExtraction}
        >
          <span>Run CCW Check ({selected.length})</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}
