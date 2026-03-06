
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
    // Simulate extraction for all selected fields
    const results: AnalysisResult[] = selected.map(id => {
      const q = COMPLIANCE_QUESTIONS.find(item => item.id === id);
      if (!q) return null;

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
    <div className="w-[340px] border-r bg-white h-full flex flex-col shadow-none z-10 shrink-0 overflow-hidden font-body">
      {/* Search Header */}
      <div className="px-6 pt-8 pb-4 space-y-6 shrink-0">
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
            className="pl-11 bg-slate-50 border-slate-200 h-11 text-[14px] rounded-xl focus-visible:ring-1 focus-visible:ring-primary/20 placeholder:text-slate-400 font-normal" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Select All Section */}
      <div className="px-6 py-4 shrink-0 border-b border-slate-100">
        <div className="flex items-center gap-3 group cursor-pointer" onClick={toggleSelectAll}>
          <Checkbox 
            checked={selected.length === COMPLIANCE_QUESTIONS.length && selected.length > 0}
            onCheckedChange={toggleSelectAll}
            className="rounded border-slate-300 h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
          />
          <span className="text-[14px] font-bold text-slate-600 uppercase tracking-tight">Select All Questions</span>
        </div>
      </div>

      {/* Hierarchical Selector */}
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <Accordion type="multiple" defaultValue={['SCHEME INFORMATION', 'DEFINITIONS']} className="space-y-0">
          {categories.map((cat) => {
            const catQuestions = COMPLIANCE_QUESTIONS.filter(q => 
              q.category === cat && 
              q.question.toLowerCase().includes(search.toLowerCase())
            );
            if (catQuestions.length === 0) return null;
            
            const isCatSelected = catQuestions.every(q => selected.includes(q.id)) && catQuestions.length > 0;
            
            return (
              <AccordionItem key={cat} value={cat} className="border-b border-slate-100 last:border-0">
                <div className="flex items-center px-6 h-[48px] hover:bg-slate-50 transition-colors group/row">
                  <div className="flex items-center gap-3 flex-1 h-full">
                    <Checkbox 
                      checked={isCatSelected}
                      onCheckedChange={() => toggleCategory(cat)}
                      className="rounded border-slate-300 h-5 w-5 data-[state=checked]:bg-primary data-[state=checked]:border-primary shrink-0"
                      onClick={(e) => e.stopPropagation()}
                    />
                    <AccordionTrigger className="flex-1 hover:no-underline py-0 h-full text-[14px] font-bold text-slate-900 group">
                      <span className="uppercase tracking-tight text-left flex-1">{cat}</span>
                    </AccordionTrigger>
                  </div>
                </div>
                <AccordionContent className="pb-4 pt-1 px-6 bg-slate-50/30">
                  <div className="space-y-4 pt-2 border-l border-slate-200 ml-[10px]">
                    {catQuestions.map((q) => (
                      <div key={q.id} className="flex items-start gap-3 group ml-6">
                        <Checkbox 
                          id={q.id} 
                          checked={selected.includes(q.id)}
                          onCheckedChange={() => toggleQuestion(q.id)}
                          className="mt-0.5 rounded border-slate-300 h-4 w-4 data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        />
                        <label 
                          htmlFor={q.id} 
                          className="text-[13px] leading-snug text-slate-600 font-normal cursor-pointer group-hover:text-slate-900 transition-colors"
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

      {/* Action Footer */}
      <div className="p-6 bg-white border-t shrink-0">
        <Button 
          className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg h-14 text-[16px] font-bold rounded-2xl transition-all flex items-center justify-center gap-3 group active:scale-[0.98]"
          disabled={selected.length === 0}
          onClick={handleRunExtraction}
        >
          <span>Get CCW Answers ({selected.length})</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  );
}
