
'use server';
/**
 * @fileOverview A flow for generating personalized sleep stories.
 *
 * - generateStory - A function that handles the story generation process.
 * - GenerateStoryInput - The input type for the generateStory function.
 * - GenerateStoryOutput - The return type for the generateStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';
import {v4 as uuidv4} from 'uuid';

const GenerateStoryInputSchema = z.object({
  prompt: z.string().describe('A short prompt from the user describing the kind of story they want. For example: "A story about a friendly cat in a magical forest".'),
});
export type GenerateStoryInput = z.infer<typeof GenerateStoryInputSchema>;

const GenerateStoryOutputSchema = z.object({
    id: z.string().describe('A unique ID for the generated story.'),
    title: z.string().describe('A creative and calming title for the sleep story.'),
    narrative: z.string().describe('The full text of the sleep story. It should be soothing, descriptive, and gentle, guiding the user towards sleep. It should be at least 300 words long.'),
    imagePrompt: z.string().describe('A descriptive prompt for an image generation model, based on the story\'s key visual elements. Should be in a style suitable for a sleep app, like "dreamlike, digital painting".'),
    imageDataUri: z.string().optional().describe("The generated image for the story, as a data URI."),
});
export type GenerateStoryOutput = z.infer<typeof GenerateStoryOutputSchema>;

export async function generateStory(input: GenerateStoryInput): Promise<GenerateStoryOutput> {
  return generateStoryFlow(input);
}

const storyPrompt = ai.definePrompt({
  name: 'generateStoryPrompt',
  input: {schema: GenerateStoryInputSchema},
  output: {schema: z.object({
    title: GenerateStoryOutputSchema.shape.title,
    narrative: GenerateStoryOutputSchema.shape.narrative,
    imagePrompt: GenerateStoryOutputSchema.shape.imagePrompt,
  })},
  prompt: `You are a masterful storyteller for a sleep and relaxation app called Serene.

  Your task is to write a calming, imaginative, and soothing sleep story based on the user's prompt. The story should be gentle, descriptive, and create a strong sense of peace and safety. Avoid any jarring events, loud noises, or overly complex plots. The goal is to help the user drift off to sleep.

  The narrative must be at least 300 words long.

  Based on the story you write, also create a descriptive prompt that can be used to generate a cover image for the story. The prompt should capture the most serene and visually appealing moment of the story, and specify an art style like "dreamlike, digital painting" or "soft, watercolor illustration".

  User Prompt: {{{prompt}}}
  `,
});

const generateStoryFlow = ai.defineFlow(
  {
    name: 'generateStoryFlow',
    inputSchema: GenerateStoryInputSchema,
    outputSchema: GenerateStoryOutputSchema,
  },
  async (input) => {
    const storyResponse = await storyPrompt(input);
    const { output: story } = storyResponse;

    if (!story) {
        throw new Error('Failed to generate story content.');
    }
    
    let imageDataUri = '';
    try {
        const { media } = await ai.generate({
            model: 'googleai/imagen-4.0-fast-generate-001',
            prompt: story.imagePrompt,
        });
        imageDataUri = media?.url || '';
    } catch (err) {
        console.warn('Image generation failed. Continuing without an image.', err);
    }

    return {
        id: uuidv4(),
        ...story,
        imageDataUri: imageDataUri,
    };
  }
);
