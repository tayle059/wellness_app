'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader, Volume2, Waves } from 'lucide-react';
import {
  generateStory,
  type GenerateStoryOutput,
} from '@/ai/flows/story-flow';
import {
  generateSpeech,
  type GenerateSpeechOutput,
} from '@/ai/flows/tts-flow';

export function StoryGenerator() {
  const [prompt, setPrompt] = useState('');
  const [generatedStory, setGeneratedStory] =
    useState<GenerateStoryOutput | null>(null);
  const [storyAudio, setStoryAudio] = useState<GenerateSpeechOutput | null>(
    null
  );
  const [isGeneratingStory, setIsGeneratingStory] = useState(false);
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const { toast } = useToast();

  const handleGenerateStory = async () => {
    if (!prompt) {
      toast({
        title: 'Hold your sloths!',
        description: 'Please enter a prompt for your story.',
        variant: 'destructive',
      });
      return;
    }
    setIsGeneratingStory(true);
    setGeneratedStory(null);
    setStoryAudio(null);
    try {
      const storyOutput = await generateStory({ prompt });
      setGeneratedStory(storyOutput);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Uh oh! Something went wrong.',
        description:
          'There was a problem generating your story. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingStory(false);
    }
  };

  const handleGenerateAudio = async () => {
    if (!generatedStory) return;

    setIsGeneratingAudio(true);
    try {
      const audioOutput = await generateSpeech(
        `${generatedStory.title}. ${generatedStory.story}`
      );
      setStoryAudio(audioOutput);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Could not generate audio.',
        description:
          'There was a problem creating the audio for this story. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto border-none shadow-xl bg-card">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">
          Dream Up a Sleep Story
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground mb-4">
          What adventure should we go on tonight? Give me a starting point.
        </p>
        <div className="flex gap-2 mb-6">
          <Input
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder="e.g., a sloth who opens a teashop in the clouds"
            disabled={isGeneratingStory}
          />
          <Button onClick={handleGenerateStory} disabled={isGeneratingStory}>
            {isGeneratingStory ? (
              <>
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                Dreaming...
              </>
            ) : (
              'Generate'
            )}
          </Button>
        </div>

        {generatedStory && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="prose prose-sm sm:prose-base max-w-none rounded-lg border bg-background/50 p-4"
          >
            <div className="flex justify-between items-start">
              <h3 className="font-headline text-2xl">{generatedStory.title}</h3>
              {!storyAudio && (
                <Button
                  onClick={handleGenerateAudio}
                  disabled={isGeneratingAudio}
                  size="sm"
                  variant="outline"
                  className="mt-0"
                >
                  {isGeneratingAudio ? (
                    <Waves className="mr-2 h-4 w-4 animate-pulse" />
                  ) : (
                    <Volume2 className="mr-2 h-4 w-4" />
                  )}
                  Listen
                </Button>
              )}
            </div>

            {storyAudio && (
              <audio controls className="w-full mt-2 mb-4">
                <source src={storyAudio.audio} type="audio/wav" />
                Your browser does not support the audio element.
              </audio>
            )}

            {generatedStory.story.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4">
                {paragraph}
              </p>
            ))}
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}
