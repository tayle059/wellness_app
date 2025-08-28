'use server';
/**
 * @fileOverview A flow for generating sleep stories.
 *
 * - generateStory - A function that handles the story generation process.
 * - GenerateStoryInput - The input type for the generateStory function.
 * - GenerateStoryOutput - The return type for the generateStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

export const GenerateStoryInputSchema = z.object({
  prompt: z.string().describe('The user-provided prompt for the sleep story.'),
});
export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

export const GenerateStoryOutputSchema = z.object({
  story: z.string().describe('The generated sleep story.'),
  title: z.string().describe('A title for the generated story.'),
});
export type GenerateStoryOutput = z.infer<typeof GenerateStoryOutputSchema>;

export async function generateStory(
  input: GenerateStoryInput
): Promise<GenerateStoryOutput> {
  return generateStoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStoryPrompt',
  input: {schema: GenerateStoryInputSchema},
  output: {schema: GenerateStoryOutputSchema},
  prompt: `You are a witty and creative storyteller for an app called Slothscape. Your audience wants to unwind and drift off to sleep.

  Your task is to write a short, calming sleep story based on the user's prompt. The story should be imaginative, peaceful, and have a slightly witty, gentle tone. It should be about 3-5 paragraphs long.

  Generate a suitable title for the story as well.

  User Prompt: {{{prompt}}}
  `,
});

const generateStoryFlow = ai.defineFlow(
  {
    name: 'generateStoryFlow',
    inputSchema: GenerateStoryInputSchema,
    outputSchema: GenerateStoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
