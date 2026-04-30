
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
import { Search, ArrowRight, Calculator, Layers, Target } from 'lucide-react';
import { COMPLIANCE_QUESTIONS } from '@/lib/mock-data';
import { useApp, AnalysisResult } from '@/lib/store';
import { cn } from '@/lib/utils';

export function QuestionPane() {
  const { setHasResults, setAnalysisResults } = useApp();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  // Professional enterprise category order
  const categories = [
    'SCHEME INFORMATION',
    'DEFINITIONS',
    'REVALUATION',
    'GMP',
    'PCLS',
    'DEATH BENEFITS'
  ];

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
    const results: AnalysisResult[] = selected.map(id => {
      const q = COMPLIANCE_QUESTIONS.find(item => item.id === id);
      if (!q) return null;

      // Consistent Phase 1 logic: Always provide sectional answers for a robust matrix demo
      let answer1990 = "65";
      let answerDunlop = "65";
      let answerExec = "65";

      if (q.question.includes('Date')) {
        answer1990 = "31/03/2012";
        answerDunlop = "31/12/2011";
        answerExec = "N/A";
      } else if (q.question.includes('Does') || q.question.includes('Has') || q.question.includes('Apply')) {
        answer1990 = "Yes";
        answerDunlop = "Yes";
        answerExec = "No";
      } else if (q.predefinedOptions && q.predefinedOptions.length > 0) {
        answer1990 = q.predefinedOptions[0];
        answerDunlop = q.predefinedOptions[0];
        answerExec = q.predefinedOptions[0];
      } else if (q.question.includes('Minimum')) {
        answer1990 = "55";
        answerDunlop = "55";
        answerExec = "50";
      }

      return {
        id: `res-${id}-${Date.now()}`,
        fieldId: id,
        title: q.question.toUpperCase(),
        shortAnswer: answer1990,
        sectionalAnswers: [
          { sectionName: "1990 Section", value: answer1990 },
          { sectionName: "Dunlop Section", value: answerDunlop },
          { sectionName: "Executive Section", value: answerExec }
        ],
        explanation: "", // Removed for Phase 1 UI simplification
        confidence: 100,
        sources: [
          { name: 'Trust Deed 2023', page: 12, text: "Extracted sectional rule for " + q.question }
        ]
      };
    }).filter(Boolean) as AnalysisResult[];

    setAnalysisResults(results);
    setHasResults(true);
  };

  return (
    <div className="w-[340px] border-r bg-white h-full flex flex-col shadow-none z-10 shrink-0 overflow-hidden font-body">
      {/* Selection Modules Accordion */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <Accordion type="single" collapsible defaultValue="ccw-fields" className="w-full">
          
          {/* CCW FIELDS MODULE */}
          <AccordionItem value="ccw-fields" className="border-b border-slate-100">
            <AccordionTrigger className="px-5 py-3.5 hover:no-underline hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-2.5">
                <Target className="w-4.5 h-4.5 text-primary" />
                <span className="text-[13px] font-bold text-slate-900 uppercase tracking-tight">CCW FIELDS</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-0">
              {/* Nested CCW Search and Selection */}
              <div className="px-5 pt-2 pb-3 space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                  <Input 
                    placeholder="Search fields..." 
                    className="pl-9 bg-slate-50 border-slate-200 h-9 text-[12px] rounded-lg focus-visible:ring-1 focus-visible:ring-primary/20 placeholder:text-slate-400" 
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                
                <div className="flex items-center gap-2.5 group cursor-pointer py-0.5 border-b border-slate-50 pb-2" onClick={toggleSelectAll}>
                  <Checkbox 
                    checked={selected.length === COMPLIANCE_QUESTIONS.length && selected.length > 0}
                    onCheckedChange={toggleSelectAll}
                    className="rounded border-slate-300 h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">Select All Fields ({COMPLIANCE_QUESTIONS.length})</span>
                </div>
              </div>

              {/* Sub-sections Accordion */}
              <Accordion type="multiple" className="space-y-0">
                {categories.map((cat) => {
                  const catQuestions = COMPLIANCE_QUESTIONS.filter(q => 
                    q.category === cat && 
                    q.question.toLowerCase().includes(search.toLowerCase())
                  );
                  if (catQuestions.length === 0) return null;
                  
                  const isCatSelected = catQuestions.every(q => selected.includes(q.id)) && catQuestions.length > 0;
                  
                  return (
                    <AccordionItem key={cat} value={cat} className="border-t border-slate-50 first:border-t-0">
                      <AccordionTrigger className="hover:no-underline py-2.5 px-5 text-[11px] font-black text-slate-700 group bg-slate-50/10">
                        <div className="flex items-center gap-2.5">
                          <div onClick={(e) => e.stopPropagation()} className="flex items-center">
                            <Checkbox 
                              checked={isCatSelected}
                              onCheckedChange={() => toggleCategory(cat)}
                              className="rounded border-slate-300 h-3.5 w-3.5 data-[state=checked]:bg-primary data-[state=checked]:border-primary shrink-0"
                            />
                          </div>
                          <span className="uppercase tracking-wider text-left">{cat}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pb-2 pt-1 bg-white">
                        <div className="space-y-1 pt-1 border-l border-slate-200 ml-[30px]">
                          {catQuestions.map((q) => (
                            <div key={q.id} className="flex items-start gap-2.5 group ml-3 pr-4 py-1 hover:bg-slate-50/50 rounded-r-md transition-colors">
                              <Checkbox 
                                id={q.id} 
                                checked={selected.includes(q.id)}
                                onCheckedChange={() => toggleQuestion(q.id)}
                                className="mt-0.5 rounded border-slate-300 h-3.5 w-3.5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                              />
                              <label 
                                htmlFor={q.id} 
                                className="text-[11px] leading-tight text-slate-600 font-medium cursor-pointer group-hover:text-slate-900 transition-colors"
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
            </AccordionContent>
          </AccordionItem>

          {/* FACTOR TAB POPULATION MODULE */}
          <AccordionItem value="factor-tab" className="border-b border-slate-100">
            <AccordionTrigger className="px-5 py-3.5 hover:no-underline hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-4.5 h-4.5 text-slate-400 group-data-[state=open]:text-primary" />
                <span className="text-[13px] font-bold text-slate-500 group-data-[state=open]:text-slate-900 uppercase tracking-tight">FACTOR TAB</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-10 py-6 text-center bg-slate-50/10">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Available in Phase 2</p>
            </AccordionContent>
          </AccordionItem>

          {/* TRANCHES MODULE */}
          <AccordionItem value="tranches" className="border-b border-slate-100">
            <AccordionTrigger className="px-5 py-3.5 hover:no-underline hover:bg-slate-50 transition-colors group">
              <div className="flex items-center gap-2.5">
                <Layers className="w-4.5 h-4.5 text-slate-400 group-data-[state=open]:text-primary" />
                <span className="text-[13px] font-bold text-slate-500 group-data-[state=open]:text-slate-900 uppercase tracking-tight">TRANCHES</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-10 py-6 text-center bg-slate-50/10">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Available in Phase 2</p>
            </AccordionContent>
          </AccordionItem>

        </Accordion>
      </div>

      {/* Action Footer */}
      <div className="p-5 bg-white border-t shrink-0">
        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg h-12 text-[14px] font-bold rounded-xl transition-all flex items-center justify-center gap-2 group active:scale-[0.98]"
          disabled={selected.length === 0}
          onClick={handleRunExtraction}
        >
          <span>Run Check ({selected.length})</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}
