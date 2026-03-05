'use server';
/**
 * @fileOverview A Genkit flow for running compliance checks against pension scheme documents.
 *
 * - runComplianceCheck - A function that handles the compliance check process.
 * - RunComplianceCheckInput - The input type for the runComplianceCheck function.
 * - RunComplianceCheckOutput - The return type for the runComplianceCheck function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const ComplianceQuestionSchema = z.object({
  question: z.string().describe('The compliance question to answer.'),
  handlingLogic: z.string().optional().describe('Specific instructions for the AI on how to find and interpret the answer from the document.'),
  expectedValues: z.array(z.string()).optional().describe('Optional list of expected valid values for the answer, if applicable.'),
});

const RunComplianceCheckInputSchema = z.object({
  documentContent: z.string().describe('The full text content of the pension scheme document to be analyzed.'),
  complianceQuestions: z.array(ComplianceQuestionSchema).describe('A list of compliance questions selected by the user, including handling logic from admin tuning.'),
});
export type RunComplianceCheckInput = z.infer<typeof RunComplianceCheckInputSchema>;

// Output Schema
const ComplianceResultSchema = z.object({
  question: z.string().describe('The original compliance question.'),
  answer: z.string().describe('The answer extracted or inferred from the document for the question.'),
  complianceStatus: z.enum(['Compliant', 'Non-compliant', 'Needs Review', 'Not Applicable']).describe('The compliance status based on the answer and expected values/handling logic.'),
  rationale: z.string().optional().describe('Explanation for the compliance status and how the answer was derived.'),
});

const RunComplianceCheckOutputSchema = z.object({
  results: z.array(ComplianceResultSchema).describe('An array of compliance check results, one for each question.'),
});
export type RunComplianceCheckOutput = z.infer<typeof RunComplianceCheckOutputSchema>;

// Wrapper function for the flow
export async function runComplianceCheck(input: RunComplianceCheckInput): Promise<RunComplianceCheckOutput> {
  return runComplianceCheckFlow(input);
}

// Prompt definition
const complianceCheckPrompt = ai.definePrompt({
  name: 'complianceCheckPrompt',
  input: {schema: RunComplianceCheckInputSchema},
  output: {schema: RunComplianceCheckOutputSchema},
  prompt: `You are an expert pension scheme compliance analyst. Your task is to analyze a provided pension scheme document and answer specific compliance questions based *only* on the information in the document. For each question, you must also determine a compliance status.

Here is the pension scheme document for analysis:
---
{{{documentContent}}}
---

Here are the compliance questions you need to answer. For each question, follow any specific 'handlingLogic' instructions provided and consider 'expectedValues' if present to determine the compliance status.

{{#each complianceQuestions}}
  Question: {{{this.question}}}
  {{#if this.handlingLogic}}Instructions: {{{this.handlingLogic}}}{{/if}}
  {{#if this.expectedValues}}Expected Values: {{#each this.expectedValues}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}
  ---
{{/each}}

Please provide your analysis in JSON format, as an array of objects, where each object corresponds to a question and has the following structure:
{
  "question": "The original question text",
  "answer": "The answer found in the document, or 'Not found' if applicable",
  "complianceStatus": "Choose one: 'Compliant', 'Non-compliant', 'Needs Review', 'Not Applicable'. The 'rationale' field should explain why this status was chosen.",
  "rationale": "Brief explanation of how the answer was derived and why the compliance status was chosen, citing specific parts of the document if possible."
}
`,
});

// Flow definition
const runComplianceCheckFlow = ai.defineFlow(
  {
    name: 'runComplianceCheckFlow',
    inputSchema: RunComplianceCheckInputSchema,
    outputSchema: RunComplianceCheckOutputSchema,
  },
  async (input) => {
    const {output} = await complianceCheckPrompt(input);
    return output!;
  }
);
