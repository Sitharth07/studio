'use server';
/**
 * @fileOverview A Genkit flow for users to ask custom compliance questions about a pension document.
 *
 * - askCustomComplianceQuery - A function that handles the custom compliance query process.
 * - AskCustomComplianceQueryInput - The input type for the askCustomComplianceQuery function.
 * - AskCustomComplianceQueryOutput - The return type for the askCustomComplianceQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskCustomComplianceQueryInputSchema = z.object({
  documentContent: z.string().describe('The full text content of the pension scheme document.'),
  customQuery: z.string().describe('The custom compliance question to be answered based on the document.'),
});
export type AskCustomComplianceQueryInput = z.infer<typeof AskCustomComplianceQueryInputSchema>;

const AskCustomComplianceQueryOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the custom compliance question.'),
});
export type AskCustomComplianceQueryOutput = z.infer<typeof AskCustomComplianceQueryOutputSchema>;

export async function askCustomComplianceQuery(input: AskCustomComplianceQueryInput): Promise<AskCustomComplianceQueryOutput> {
  return askCustomComplianceQueryFlow(input);
}

const askCustomComplianceQueryPrompt = ai.definePrompt({
  name: 'askCustomComplianceQueryPrompt',
  input: {schema: AskCustomComplianceQueryInputSchema},
  output: {schema: AskCustomComplianceQueryOutputSchema},
  prompt: `You are an expert in pension scheme compliance. Your task is to analyze the provided pension scheme document and answer a specific custom compliance question.

DOCUMENT CONTENT:
"""{{{documentContent}}}"""

CUSTOM COMPLIANCE QUESTION:
{{{customQuery}}}

Carefully read the document and provide a clear, concise, and accurate answer to the custom compliance question based ONLY on the information available in the document. If the document does not contain enough information to answer the question, state that explicitly.

ANSWER:`,
});

const askCustomComplianceQueryFlow = ai.defineFlow(
  {
    name: 'askCustomComplianceQueryFlow',
    inputSchema: AskCustomComplianceQueryInputSchema,
    outputSchema: AskCustomComplianceQueryOutputSchema,
  },
  async input => {
    const {output} = await askCustomComplianceQueryPrompt(input);
    return output!;
  }
);
