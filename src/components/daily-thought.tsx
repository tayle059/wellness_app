'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Share2 } from 'lucide-react';
import { generateQuote, type GenerateQuoteOutput } from '@/ai/flows/quote-flow';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Skeleton } from './ui/skeleton';

export function DailyThought() {
  const [dailyQuote, setDailyQuote] = useState<GenerateQuoteOutput | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchQuote = async () => {
    setIsLoading(true);
    try {
      const quoteOutput = await generateQuote();
      setDailyQuote(quoteOutput);
    } catch (error) {
      console.error(error);
      toast({
        title: 'Could not fetch a fresh thought.',
        description: 'There was a problem. Please try again.',
        variant: 'destructive',
      });
      // Set a fallback quote on error
      setDailyQuote({
        quote: "The quieter you become, the more you are able to hear.",
        author: "Rumi"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  const handleShare = async () => {
    if (dailyQuote) {
      const shareText = `“${dailyQuote.quote}” - ${dailyQuote.author}`;
      try {
        if (navigator.share) {
          await navigator.share({
            title: 'A thought from Serene',
            text: shareText,
            url: window.location.href,
          });
        } else {
          await navigator.clipboard.writeText(shareText);
          toast({
            title: 'Quote Copied!',
            description: 'The reflection has been copied to your clipboard.',
          });
        }
      } catch (error) {
        console.error('Error sharing or copying:', error);
        toast({
          title: 'Could not share',
          description: 'There was an error trying to share this thought.',
          variant: 'destructive',
        });
      }
    }
  };

  return (
    <div className="relative rounded-xl border border-accent/50 bg-primary/5 p-6 text-center shadow-sm transition-all-slow hover:border-accent hover:bg-primary/10">
      <h2 className="mb-4 text-2xl font-headline font-bold text-primary">
        Daily Reflection
      </h2>
      {isLoading ? (
        <div className="space-y-2">
            <Skeleton className="h-6 w-3/4 mx-auto" />
            <Skeleton className="h-4 w-1/4 mx-auto" />
        </div>
      ) : (
        <motion.blockquote
          key={dailyQuote?.quote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center"
        >
          <p className="mb-2 text-lg italic text-foreground">
            “{dailyQuote?.quote}”
          </p>
          <cite className="font-medium text-muted-foreground">
            - {dailyQuote?.author}
          </cite>
        </motion.blockquote>
      )}
       <div className="absolute top-2 right-2 flex gap-1">
        <Button variant="ghost" size="icon" onClick={handleShare} disabled={isLoading} className="rounded-full text-muted-foreground hover:text-primary">
            <Share2 className="h-4 w-4" />
            <span className="sr-only">Share thought</span>
        </Button>
        <Button variant="ghost" size="icon" onClick={fetchQuote} disabled={isLoading} className="rounded-full text-muted-foreground hover:text-primary">
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span className="sr-only">Get new thought</span>
        </Button>
       </div>
    </div>
  );
}
