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
import wav from 'wav';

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

// Helper function to convert raw PCM data to a WAV file in a Buffer.
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000, // The TTS model returns audio at 24000 Hz
  sampleWidth = 2 // 16-bit audio
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels: channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: Buffer[] = [];
    writer.on('data', chunk => {
      bufs.push(chunk);
    });
    writer.on('end', () => {
      resolve(Buffer.concat(bufs).toString('base64'));
    });
    writer.on('error', err => {
      reject(new Error(`WAV conversion failed: ${err.message}`));
    });

    writer.write(pcmData);
    writer.end();
  });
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
      
      // Extract the base64 encoded PCM data from the data URI
      const pcmBase64 = media.url.substring(media.url.indexOf(',') + 1);
      const pcmBuffer = Buffer.from(pcmBase64, 'base64');
      
      // Convert PCM to WAV
      const wavBase64 = await toWav(pcmBuffer);

      return {
        audio: `data:audio/wav;base64,${wavBase64}`,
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
