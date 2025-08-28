
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { BreathingExercise } from '@/components/breathing-exercise';
import { Badge } from '@/components/ui/badge';
import { SceneProvider } from '@/hooks/use-scene';
import { DailyProgress } from '@/components/daily-progress';


const meditations = [
  {
    title: 'Morning Gratitude',
    slug: 'morning-gratitude',
    duration: '10 min',
    category: 'Mindfulness',
    image: 'https://picsum.photos/600/400',
    aiHint: 'calm morning'
  },
  {
    title: 'Stress Relief',
    slug: 'stress-relief',
    duration: '15 min',
    category: 'Anxiety',
    image: 'https://picsum.photos/600/401',
    aiHint: 'peaceful nature'
  },
  {
    title: 'Focus and Concentration',
    slug: 'focus-and-concentration',
    duration: '5 min',
    category: 'Productivity',
    image: 'https://picsum.photos/600/402',
    aiHint: 'zen desk'
  },
];

const sleepStories = [
  {
    title: 'Enchanted Forest',
    duration: '30 min',
    author: 'Jane Doe',
    category: 'Sleep',
    image: 'https://picsum.photos/600/404',
    aiHint: 'fantasy forest'
  },
  {
    title: 'Cosmic Voyage',
    duration: '45 min',
    author: 'John Smith',
    category: 'Sleep',
    image: 'https://picsum.photos/600/405',
    aiHint: 'starry galaxy'
  },
  {
    title: 'The Whispering River',
    duration: '25 min',
    author: 'Emily White',
    category: 'Sleep',
    image: 'https://picsum.photos/600/406',
    aiHint: 'calm river'
  },
];

const goalCategoryMapping: { [key: string]: string[] } = {
  'Reduce Stress': ['Anxiety', 'Mindfulness'],
  'Improve Sleep': ['Sleep'],
  'Increase Focus': ['Productivity'],
  'Manage Anxiety': ['Anxiety', 'Mindfulness'],
  'Build Self-Esteem': ['Self-Esteem'],
  'Practice Gratitude': ['Mindfulness'],
};

function WelcomeMessage() {
    const [userName, setUserName] = useState('');
    useEffect(() => {
        const name = localStorage.getItem('userName') || 'there';
        setUserName(name);
    }, []);
    return (
        <div className="relative rounded-xl border border-accent/50 bg-primary/5 p-6 text-center shadow-sm transition-all-slow hover:border-accent hover:bg-primary/10">
            <h2 className="mb-2 text-2xl font-headline font-bold text-primary">
                Welcome back, {userName}!
            </h2>
            <p className="text-muted-foreground">Ready to find your moment of calm?</p>
        </div>
    )
}

function AppContent() {
  const [userGoals, setUserGoals] = useState<string[]>([]);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName') || 'there';
    setUserName(name);
    const goals = localStorage.getItem('userGoals');
    if (goals) {
      setUserGoals(JSON.parse(goals));
    }
  }, []);

  const recommendedContent = [...meditations, ...sleepStories].filter(item => {
    if (!userGoals.length) return true; // Show all if no goals are set
    const relevantCategories = userGoals.flatMap(goal => goalCategoryMapping[goal] || []);
    return relevantCategories.includes(item.category);
  }).slice(0, 4);


  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-12">
        <DailyProgress />
      </div>

      <div className="mb-12">
        <WelcomeMessage />
      </div>

      {recommendedContent.length > 0 && (
        <div className="mb-12">
          <h2 className="text-3xl font-headline font-bold flex items-center gap-2 mb-6">
            <Sparkles className="w-7 h-7 text-accent" />
            Just for You
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {recommendedContent.map((item) => (
               <Card key={item.title} className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card">
               <CardHeader className="p-0 relative h-40">
                 <Image src={item.image} alt={item.title} width={600} height={400} className="object-cover w-full h-full" data-ai-hint={item.aiHint} />
               </CardHeader>
               <CardContent className="p-4">
                  <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                  <CardTitle className="font-headline text-xl leading-tight">{item.title}</CardTitle>
                  {'author' in item && <p className="text-sm text-muted-foreground">by {(item as any).author}</p>}
               </CardContent>
               <CardFooter className="p-4 pt-0">
                 <div className="flex items-center text-muted-foreground text-sm">
                   <p>{item.duration}</p>
                 </div>
               </CardFooter>
             </Card>
            ))}
          </div>
        </div>
      )}
      
      <div className="mb-12">
        <h2 className="text-3xl font-headline font-bold mb-6">Take a Breath</h2>
        <BreathingExercise />
      </div>

    </div>
  );
}

export default function AppPage() {
  return (
    <SceneProvider>
      <AppContent />
    </SceneProvider>
  )
}
