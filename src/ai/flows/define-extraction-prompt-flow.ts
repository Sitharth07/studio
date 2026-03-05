'use server';
/**
 * @fileOverview A Genkit flow for admins to define and refine AI extraction prompts for compliance fields.
 *
 * - defineExtractionPrompt - A function that constructs a comprehensive AI prompt template
 *                            based on admin-defined extraction field details.
 * - DefineExtractionPromptInput - The input type for the defineExtractionPrompt function.
 * - DefineExtractionPromptOutput - The return type for the defineExtractionPrompt function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DefineExtractionPromptInputSchema = z.object({
  category: z.string().describe('The category of the compliance field (e.g., "Definitions", "Revaluation").'),
  fieldName: z.string().describe('The name of the compliance field to extract (e.g., "Minimum Retirement Age").'),
  description: z.string().describe('A description of what the field represents.'),
  validValues: z.string().describe('Constraints or examples of valid values for the field (e.g., "Yes / No" or "Any value").'),
  handlingLogic: z.string().describe('The core instruction for the AI on how to identify and extract the field from a document.'),
});
export type DefineExtractionPromptInput = z.infer<typeof DefineExtractionPromptInputSchema>;

const DefineExtractionPromptOutputSchema = z.object({
  generatedPromptTemplate: z.string().describe('The complete AI prompt template constructed from the input details, ready for document analysis.'),
});
export type DefineExtractionPromptOutput = z.infer<typeof DefineExtractionPromptOutputSchema>;

export async function defineExtractionPrompt(
  input: DefineExtractionPromptInput
): Promise<DefineExtractionPromptOutput> {
  return defineExtractionPromptFlow(input);
}

const generateExtractionPrompt = ai.definePrompt({
  name: 'generateExtractionPrompt',
  input: { schema: DefineExtractionPromptInputSchema },
  output: { schema: DefineExtractionPromptOutputSchema },
  prompt: `You are an expert prompt engineer. Your task is to construct a precise and robust AI prompt template for extracting specific information from pension scheme documents.
The template should be ready to be used by an AI model that will receive a document's content and needs to extract this specific field.

Here are the details for the compliance field:
Field Name: "{{{fieldName}}}"
Description: "{{{description}}}"
Valid Values Constraint: "{{{validValues}}}"
Core Extraction Instruction: "{{{handlingLogic}}}"

Based on these details, generate a complete and concise prompt template string. This template should explicitly mention the field name, its description, any value constraints, and the core instruction provided.
The template should instruct the receiving AI to extract only the relevant value from a provided document. If the information is not found or cannot be determined, the AI should explicitly state "N/A".
Return the complete prompt template string within a JSON object, under the key 'generatedPromptTemplate'. Do not include any extra text, conversational filler, or markdown outside the JSON object.

Example JSON Output:
{
  "generatedPromptTemplate": "You are an expert at extracting specific information from pension scheme documents.\nYour task is to extract the value for the field named 'Minimum Retirement Age'.\nDescription: The earliest age a member can retire.\nConstraints for valid values: Any value.\nInstruction: Search for 'Minimum Pension Age' in definitions and extract the age value.\nIf the information is found in the document, return only the extracted value. If the information is not found or cannot be determined, return 'N/A'."
}
`,
});

const defineExtractionPromptFlow = ai.defineFlow(
  {
    name: 'defineExtractionPromptFlow',
    inputSchema: DefineExtractionPromptInputSchema,
    outputSchema: DefineExtractionPromptOutputSchema,
  },
  async (input) => {
    const { output } = await generateExtractionPrompt(input);
    return output!;
  }
);
