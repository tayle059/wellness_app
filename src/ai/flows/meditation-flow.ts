'use server';
/**
 * @fileOverview A flow for generating personalized guided meditations.
 *
 * - generateMeditation - A function that handles the meditation generation process.
 * - GenerateMeditationInput - The input type for the generateMeditation function.
 * - GenerateMeditationOutput - The return type for the generateMeditation function.
 */

import {ai} from '@/ai/genkit';
import {googleAI} from '@genkit-ai/googleai';
import {z} from 'zod';
import wav from 'wav';

const GenerateMeditationInputSchema = z.object({
  title: z.string().describe('The title or theme of the meditation session, e.g., "Morning Gratitude".'),
});
export type GenerateMeditationInput = z.infer<typeof GenerateMeditationInputSchema>;

const GenerateMeditationOutputSchema = z.object({
  title: z.string().describe('The title of the generated meditation session.'),
  script: z.string().describe('The full, narrated script for the guided meditation. It should be structured with an intro, a main body, and a conclusion, and be at least 250 words.'),
  audioDataUri: z.string().optional().describe("The generated audio for the meditation, as a data URI in WAV format."),
});
export type GenerateMeditationOutput = z.infer<typeof GenerateMeditationOutputSchema>;

export async function generateMeditation(input: GenerateMeditationInput): Promise<GenerateMeditationOutput> {
  return generateMeditationFlow(input);
}

const meditationPrompt = ai.definePrompt({
  name: 'generateMeditationPrompt',
  input: {schema: GenerateMeditationInputSchema},
  output: {schema: z.object({
    title: GenerateMeditationOutputSchema.shape.title,
    script: GenerateMeditationOutputSchema.shape.script,
  })},
  prompt: `You are a calm, gentle, and experienced meditation guide for an app called Serene.

  Your task is to create a unique, guided meditation script based on the provided title. The script must be at least 250 words long and should be soothing, descriptive, and easy to follow.

  Structure the meditation with:
  1.  A brief, welcoming introduction that settles the user.
  2.  The main body of the meditation, which explores the theme (e.g., for "Morning Gratitude," guide the user through feeling thankful for the new day, their body, and the simple things around them).
  3.  A gentle conclusion that brings the user back to full awareness, feeling refreshed and calm.

  The tone should be consistently peaceful and encouraging. Use pauses and gentle pacing in your writing style.

  Meditation Theme: {{{title}}}
  `,
});

const generateMeditationFlow = ai.defineFlow(
  {
    name: 'generateMeditationFlow',
    inputSchema: GenerateMeditationInputSchema,
    outputSchema: GenerateMeditationOutputSchema,
  },
  async (input) => {
    // Generate the meditation script
    const scriptResponse = await meditationPrompt(input);
    const { output: meditation } = scriptResponse;

    if (!meditation) {
        throw new Error('Failed to generate meditation script.');
    }
    
    let audioDataUri: string | undefined;

    try {
      // Generate the audio from the script
      const { media } = await ai.generate({
        model: googleAI.model('gemini-2.5-flash-preview-tts'),
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Algenib' },
            },
          },
        },
        prompt: meditation.script,
      });

      if (media) {
        const audioBuffer = Buffer.from(
          media.url.substring(media.url.indexOf(',') + 1),
          'base64'
        );
        audioDataUri = 'data:audio/wav;base64,' + (await toWav(audioBuffer));
      }

    } catch (error) {
      console.warn("Could not generate TTS audio, likely due to rate limits. Returning text-only.", error);
      // Fail gracefully and return text-only meditation
      audioDataUri = undefined;
    }


    return {
        ...meditation,
        audioDataUri,
    };
  }
);

// Helper to convert PCM audio from Gemini to WAV format
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    let bufs = [] as any[];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
