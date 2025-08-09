'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting compatible car parts based on a user's search query.
 *
 * - suggestCompatibleParts - An async function that takes a user's search query and returns a list of suggested compatible car parts.
 * - SuggestCompatiblePartsInput - The input type for the suggestCompatibleParts function.
 * - SuggestCompatiblePartsOutput - The output type for the suggestCompatibleParts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestCompatiblePartsInputSchema = z.object({
  searchQuery: z.string().describe('The user\'s search query for a car part.'),
  carMake: z.string().optional().describe('The make of the car (e.g., Renault).'),
  carModel: z.string().optional().describe('The model of the car (e.g., Clio).'),
  carYear: z.string().optional().describe('The year of the car (e.g., 2010).'),
});
export type SuggestCompatiblePartsInput = z.infer<typeof SuggestCompatiblePartsInputSchema>;

const SuggestCompatiblePartsOutputSchema = z.object({
  suggestedParts: z.array(
    z.object({
      partName: z.string().describe('The name of the suggested part.'),
      compatibilityNotes: z.string().describe('Notes on the part\'s compatibility with the user\'s car.'),
    })
  ).describe('A list of suggested compatible car parts.'),
});
export type SuggestCompatiblePartsOutput = z.infer<typeof SuggestCompatiblePartsOutputSchema>;

export async function suggestCompatibleParts(input: SuggestCompatiblePartsInput): Promise<SuggestCompatiblePartsOutput> {
  return suggestCompatiblePartsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestCompatiblePartsPrompt',
  input: {schema: SuggestCompatiblePartsInputSchema},
  output: {schema: SuggestCompatiblePartsOutputSchema},
  prompt: `You are an expert in car parts and their compatibility.

  Based on the user's search query and car information, suggest alternative or compatible parts.
  Consider different brands, models, and years that might be compatible.
  Provide compatibility notes for each suggested part.

  Search Query: {{{searchQuery}}}
  Car Make: {{{carMake}}}
  Car Model: {{{carModel}}}
  Car Year: {{{carYear}}}

  Format your response as a list of suggested parts with their compatibility notes.
`,
});

const suggestCompatiblePartsFlow = ai.defineFlow(
  {
    name: 'suggestCompatiblePartsFlow',
    inputSchema: SuggestCompatiblePartsInputSchema,
    outputSchema: SuggestCompatiblePartsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
