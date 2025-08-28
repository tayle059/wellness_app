'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader } from 'lucide-react';
import {
  generateStory,
  type GenerateStoryOutput,
} from '@/ai/flows/story-flow';

export function StoryGenerator() {
  const [prompt, setPrompt] = useState('');
  const [generatedStory, setGeneratedStory] =
    useState<GenerateStoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!prompt) {
      toast({
        title: 'Hold your sloths!',
        description: 'Please enter a prompt for your story.',
        variant: 'destructive',
      });
      return;
    }
    setIsLoading(true);
    setGeneratedStory(null);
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
      setIsLoading(false);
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
            disabled={isLoading}
          />
          <Button onClick={handleGenerate} disabled={isLoading}>
            {isLoading ? (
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
            <h3 className="font-headline text-2xl">{generatedStory.title}</h3>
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
