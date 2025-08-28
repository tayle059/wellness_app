
'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Share2 } from 'lucide-react';
import { GenerateStoryOutput } from '@/ai/flows/story-flow';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function StoryPage() {
  const [story, setStory] = useState<GenerateStoryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const params = useParams();
  const { toast } = useToast();
  const id = params.id as string;

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const storedStories = JSON.parse(localStorage.getItem('generatedStories') || '[]');
      const currentStory = storedStories.find((s: GenerateStoryOutput) => s.id === id);
      
      if (currentStory) {
        setStory(currentStory);
      }
      setIsLoading(false);
    }
  }, [id]);

  const handleShare = async () => {
    if (story) {
      const shareText = `I just created a sleep story called "${story.title}" with the Serene app! Check it out.`;
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'My Custom Sleep Story',
            text: shareText,
            url: window.location.href,
          });
        } else {
          await navigator.clipboard.writeText(window.location.href);
          toast({
            title: 'Link Copied!',
            description: 'The story link has been copied to your clipboard.',
          });
        }
      } catch (error) {
        console.error('Error sharing or copying:', error);
        toast({
          title: 'Could not share',
          description: 'There was an error trying to share this story.',
          variant: 'destructive',
        });
      }
    }
  };

  if (isLoading) {
    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="mb-4">
                <Skeleton className="h-8 w-48" />
            </div>
             <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-8">
                <Skeleton className="w-full h-full" />
            </div>
            <Skeleton className="h-10 w-3/4 mx-auto mb-4" />
            <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-5/6" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-1/2" />
            </div>
        </div>
    );
  }

  if (!story) {
    notFound();
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <header className="mb-8 flex justify-between items-center">
        <Button asChild variant="ghost">
          <Link href="/app/sleep">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Sleep Stories
          </Link>
        </Button>
        <Button variant="ghost" size="icon" onClick={handleShare} className="rounded-full">
            <Share2 className="h-5 w-5" />
            <span className="sr-only">Share Story</span>
        </Button>
      </header>

      {story.imageDataUri && (
         <div className="relative aspect-video w-full rounded-xl overflow-hidden mb-8 shadow-lg">
            <Image src={story.imageDataUri} alt={story.title} width={1280} height={720} className="object-cover w-full h-full" />
         </div>
      )}
      
      <h1 className="text-4xl font-headline font-bold text-center mb-8">{story.title}</h1>
      
      <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90 leading-relaxed text-justify">
        <p className="first-letter:text-5xl first-letter:font-bold first-letter:mr-3 first-letter:float-left">
          {story.narrative.split('\n\n')[0]}
        </p>
        {story.narrative.split('\n\n').slice(1).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

       <footer className="mt-12 text-center">
         <Button asChild variant="outline">
          <Link href="/app/sleep/generate">
            <BookOpen className="mr-2 h-4 w-4" />
            Create Another Story
          </Link>
        </Button>
       </footer>

    </div>
  );
}
