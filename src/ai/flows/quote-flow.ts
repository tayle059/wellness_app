'use server';
/**
 * @fileOverview A flow for generating a daily quote.
 *
 * - generateQuote - A function that handles the quote generation process.
 * - GenerateQuoteOutput - The return type for the generateQuote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateQuoteOutputSchema = z.object({
  quote: z
    .string()
    .describe('The witty and relaxing quote.'),
  author: z.string().describe("The author of the quote, which should be 'The Slothscape Sloth'."),
});
export type GenerateQuoteOutput = z.infer<typeof GenerateQuoteOutputSchema>;

export async function generateQuote(): Promise<GenerateQuoteOutput> {
  return generateQuoteFlow();
}

const prompt = ai.definePrompt({
  name: 'generateQuotePrompt',
  output: {schema: GenerateQuoteOutputSchema},
  prompt: `You are the witty and wise mascot for an app called Slothscape.

  Your task is to generate a short, one-sentence "Daily Sloth-Thought". It should be a quote that is both relaxing and gently humorous, in the spirit of taking things slow.

  The author of the quote should always be "The Slothscape Sloth".
  `,
});

const generateQuoteFlow = ai.defineFlow(
  {
    name: 'generateQuoteFlow',
    outputSchema: GenerateQuoteOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
