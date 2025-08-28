'use server';
/**
 * @fileOverview A flow for converting text to speech.
 *
 * - generateSpeech - A function that handles the text-to-speech conversion.
 * - GenerateSpeechInput - The input type for the generateSpeech function.
 * - GenerateSpeechOutput - The return type for the generateSpeech function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const GenerateSpeechInputSchema = z.string();
export type GenerateSpeechInput = z.infer<typeof GenerateSpeechInputSchema>;

const GenerateSpeechOutputSchema = z.object({
  audio: z.string().describe('The base64 encoded audio data URI.'),
});
export type GenerateSpeechOutput = z.infer<typeof GenerateSpeechOutputSchema>;

export async function generateSpeech(
  input: GenerateSpeechInput
): Promise<GenerateSpeechOutput> {
  return generateSpeechFlow(input);
}

const generateSpeechFlow = ai.defineFlow(
  {
    name: 'generateSpeechFlow',
    inputSchema: GenerateSpeechInputSchema,
    outputSchema: GenerateSpeechOutputSchema,
  },
  async query => {
    try {
      const {media} = await ai.generate({
        model: 'googleai/gemini-2.5-flash-preview-tts',
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {voiceName: 'Rasalgethi'},
            },
          },
        },
        prompt: query,
      });
      if (!media?.url) {
        throw new Error('No media returned from TTS model.');
      }
      
      // The model returns audio/x-pcm;rate=24000, which might not be playable directly.
      // We will try to send it as wav as browsers have better support.
      const audioDataUri = media.url.replace('audio/x-pcm', 'audio/wav');

      return {
        audio: audioDataUri,
      };
    } catch (err) {
        console.error('Error in generateSpeechFlow: ', err)
        if (err instanceof Error) {
            throw new Error(`Failed to generate speech: ${err.message}`);
        }
        throw new Error('An unknown error occurred during speech generation.');
    }
  }
);
