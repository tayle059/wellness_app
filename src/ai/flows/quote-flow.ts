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
    .describe('A short, insightful quote about mindfulness or inner peace.'),
  author: z.string().describe("The author of the quote, which should be 'Serene'. Alternatively, attribute it to a known philosopher or thinker if appropriate."),
});
export type GenerateQuoteOutput = z.infer<typeof GenerateQuoteOutputSchema>;

export async function generateQuote(): Promise<GenerateQuoteOutput> {
  return generateQuoteFlow();
}

const prompt = ai.definePrompt({
  name: 'generateQuotePrompt',
  output: {schema: GenerateQuoteOutputSchema},
  prompt: `You are a calm and insightful guide for an app called Serene.

  Your task is to generate a short, one-sentence quote for the user's daily reflection. The quote should be about mindfulness, inner peace, or finding calm in everyday life.

  The author can be "Serene" or a well-known philosopher or thinker (e.g., "Lao Tzu", "Rumi"). Keep the tone gentle and inspiring.
  `,
});

const generateQuoteFlow = ai.defineFlow(
  {
    name: 'generateQuoteFlow',
    outputSchema: GenerateQuoteOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    if (!output) {
      return {
        quote: "The best time to relax is when you don't have time for it.",
        author: "Serene"
      }
    }
    return output;
  }
);
