
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';

import { generateStory, GenerateStoryOutput } from '@/ai/flows/story-flow';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Sparkles, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

const formSchema = z.object({
  prompt: z.string().min(10, 'Please enter a prompt of at least 10 characters.').max(200, 'Prompt must be 200 characters or less.'),
});

type FormValues = z.infer<typeof formSchema>;

export default function GenerateStoryPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedStory, setGeneratedStory] = useState<GenerateStoryOutput | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      prompt: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setGeneratedStory(null);
    try {
      const story = await generateStory(data);
      setGeneratedStory(story);

      // Save to local storage
      const existingStories = JSON.parse(localStorage.getItem('generatedStories') || '[]');
      localStorage.setItem('generatedStories', JSON.stringify([...existingStories, story]));
      
      toast({
        title: 'Story Created!',
        description: 'Your new sleep story is ready.',
      });

      router.push(`/app/sleep/story/${story.id}`);

    } catch (error) {
      console.error('Failed to generate story:', error);
      toast({
        title: 'Oh no! Something went wrong.',
        description: 'We couldn\'t create your story. Please try another prompt.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-headline font-bold flex items-center justify-center gap-3">
            <Wand2 className="w-10 h-10 text-primary" />
            Create Your Sleep Story
        </h1>
        <p className="text-lg text-muted-foreground mt-2">Describe a scene, a character, or a feeling, and let AI craft a unique story to help you drift off.</p>
      </header>

      <Card>
        <CardContent className="p-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="prompt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-lg">Your Prompt</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A story about a hidden library in an ancient tree, where books whisper secrets of the forest."
                        rows={4}
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="text-center">
                <Button type="submit" size="lg" disabled={isLoading}>
                  {isLoading ? 'Crafting your story...' : 'Generate Story'}
                  {!isLoading && <Sparkles className="ml-2 h-5 w-5" />}
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {isLoading && (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 text-center"
        >
            <div className="flex justify-center mb-4">
                <div className="w-24 h-24 relative">
                    <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse"></div>
                    <div className="absolute inset-2 bg-primary/40 rounded-full animate-pulse delay-200"></div>
                    <div className="absolute inset-4 bg-primary/60 rounded-full animate-pulse delay-400"></div>
                </div>
            </div>
            <p className="text-muted-foreground">Please wait, your unique story is being written and illustrated...</p>
        </motion.div>
      )}

    </div>
  );
}
