'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BedDouble, BrainCircuit, Wind, Clock, Leaf, Sparkles, User } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BreathingExercise } from '@/components/breathing-exercise';
import { Badge } from '@/components/ui/badge';
import { StoryGenerator } from '@/components/story-generator';
import { DailyThought } from '@/components/daily-thought';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';

const meditations = [
  {
    title: 'Morning Gratitude',
    duration: '10 min',
    category: 'Mindfulness',
    image: 'https://picsum.photos/600/400',
    aiHint: 'calm morning'
  },
  {
    title: 'Stress Relief',
    duration: '15 min',
    category: 'Anxiety',
    image: 'https://picsum.photos/600/401',
    aiHint: 'peaceful nature'
  },
  {
    title: 'Focus and Concentration',
    duration: '5 min',
    category: 'Productivity',
    image: 'https://picsum.photos/600/402',
    aiHint: 'zen desk'
  },
  {
    title: 'Walking Meditation',
    duration: '20 min',
    category: 'Body Scan',
    image: 'https://picsum.photos/600/403',
    aiHint: 'forest path'
  },
  {
    title: 'Mindful Eating',
    duration: '7 min',
    category: 'Mindfulness',
    image: 'https://picsum.photos/600/408',
    aiHint: 'healthy food'
  },
  {
    title: 'Confidence Boost',
    duration: '12 min',
    category: 'Self-Esteem',
    image: 'https://picsum.photos/600/409',
    aiHint: 'confident person'
  }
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
  {
    title: 'A Night in the Castle',
    duration: '40 min',
    author: 'Alex Green',
    category: 'Sleep',
    image: 'https://picsum.photos/600/407',
    aiHint: 'moonlit castle'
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


export default function AppPage() {
  const [userName, setUserName] = useState('');
  const [userGoals, setUserGoals] = useState<string[]>([]);

  useEffect(() => {
    const name = localStorage.getItem('userName');
    const goals = localStorage.getItem('userGoals');
    if (name) {
      setUserName(name);
    }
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
    <main className="bg-background min-h-screen text-foreground transition-all-slow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="flex flex-col sm:flex-row items-center justify-between mb-8 text-center sm:text-left">
          <div className="flex items-center">
            <Leaf className="w-16 h-16 mb-4 sm:mb-0 sm:mr-4 text-primary transition-transform duration-500 hover:rotate-6" />
            <div>
              <h1 className="font-headline text-5xl md:text-6xl font-bold text-gray-800 dark:text-gray-100">Slothscape</h1>
              <p className="text-lg text-muted-foreground mt-2">Your cozy corner for chilling out.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-4 sm:mt-0">
            {userName && <p className="font-headline text-2xl text-muted-foreground">Hey, {userName}!</p>}
            <ThemeToggle />
            <Link href="/app/profile">
              <Button variant="ghost" size="icon" className="rounded-full">
                <User />
                <span className="sr-only">Profile</span>
              </Button>
            </Link>
          </div>
        </header>

        <div className="mb-12">
          <DailyThought />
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
                   <Image src={item.image} alt={item.title} fill style={{ objectFit: 'cover' }} data-ai-hint={item.aiHint} />
                 </CardHeader>
                 <CardContent className="p-4">
                    <Badge variant="secondary" className="mb-2">{item.category}</Badge>
                    <CardTitle className="font-headline text-xl leading-tight">{item.title}</CardTitle>
                    {'author' in item && <p className="text-sm text-muted-foreground">by {(item as any).author}</p>}
                 </CardContent>
                 <CardFooter className="p-4 pt-0">
                   <div className="flex items-center text-muted-foreground text-sm">
                     <Clock className="w-4 h-4 mr-1.5" />
                     <span>{item.duration}</span>
                   </div>
                 </CardFooter>
               </Card>
              ))}
            </div>
          </div>
        )}

        <Tabs defaultValue="meditate" className="w-full max-w-5xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 bg-primary/10 rounded-xl p-1 h-auto">
            <TabsTrigger value="meditate" className="py-3 text-sm sm:text-base rounded-lg flex items-center justify-center gap-2">
              <BrainCircuit className="w-5 h-5" /> Meditate
            </TabsTrigger>
            <TabsTrigger value="sleep" className="py-3 text-sm sm:text-base rounded-lg flex items-center justify-center gap-2">
              <BedDouble className="w-5 h-5" /> Sleep
            </TabsTrigger>
            <TabsTrigger value="breathe" className="py-3 text-sm sm:text-base rounded-lg flex items-center justify-center gap-2">
              <Wind className="w-5 h-5" /> Breathe
            </Tabs-Trigger>
          </TabsList>

          <TabsContent value="meditate" className="mt-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {meditations.map((meditation) => (
                <Card key={meditation.title} className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card">
                  <CardHeader className="p-0 relative h-40">
                    <Image src={meditation.image} alt={meditation.title} fill style={{ objectFit: 'cover' }} data-ai-hint={meditation.aiHint} />
                  </CardHeader>
                  <CardContent className="p-4">
                    <Badge variant="secondary" className="mb-2">{meditation.category}</Badge>
                    <CardTitle className="font-headline text-xl leading-tight">{meditation.title}</CardTitle>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Clock className="w-4 h-4 mr-1.5" />
                      <span>{meditation.duration}</span>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="sleep" className="mt-8">
            <StoryGenerator />
            <h2 className="text-3xl font-headline font-bold mb-6 mt-12">Or pick a classic...</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sleepStories.map((story) => (
                <Card key={story.title} className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card">
                  <CardHeader className="p-0 relative h-40">
                    <Image src={story.image} alt={story.title} fill style={{ objectFit: 'cover' }} data-ai-hint={story.aiHint}/>
                  </CardHeader>
                  <CardContent className="p-4">
                    <CardTitle className="font-headline text-xl leading-tight mb-1">{story.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">by {story.author}</p>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <div className="flex items-center text-muted-foreground text-sm">
                      <Clock className="w-4 h-4 mr-1.5" />
                      <span>{story.duration}</span>
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="breathe" className="mt-8">
            <BreathingExercise />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
