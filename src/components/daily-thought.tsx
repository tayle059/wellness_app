'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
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
        quote: "Even the fastest sloth is still a sloth. It's all about perspective.",
        author: "The Slothscape Sloth"
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="relative rounded-xl border-2 border-dashed border-accent/50 bg-primary/5 p-6 text-center shadow-sm transition-all-slow hover:border-accent hover:bg-primary/10">
      <h2 className="mb-4 text-2xl font-headline font-bold text-primary">
        A Daily Sloth-Thought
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
       <Button variant="ghost" size="icon" onClick={fetchQuote} disabled={isLoading} className="absolute top-2 right-2 rounded-full text-muted-foreground hover:text-primary">
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span className="sr-only">Get new thought</span>
        </Button>
    </div>
  );
}
