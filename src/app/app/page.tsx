import Image from 'next/image';
import { BedDouble, BrainCircuit, Wind, Clock } from 'lucide-react';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SlothLogo } from '@/components/sloth-logo';
import { BreathingExercise } from '@/components/breathing-exercise';
import { Badge } from '@/components/ui/badge';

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
];

const sleepStories = [
  {
    title: 'Enchanted Forest',
    duration: '30 min',
    author: 'Jane Doe',
    image: 'https://picsum.photos/600/404',
    aiHint: 'fantasy forest'
  },
  {
    title: 'Cosmic Voyage',
    duration: '45 min',
    author: 'John Smith',
    image: 'https://picsum.photos/600/405',
    aiHint: 'starry galaxy'
  },
  {
    title: 'The Whispering River',
    duration: '25 min',
    author: 'Emily White',
    image: 'https://picsum.photos/600/406',
    aiHint: 'calm river'
  },
  {
    title: 'A Night in the Castle',
    duration: '40 min',
    author: 'Alex Green',
    image: 'https://picsum.photos/600/407',
    aiHint: 'moonlit castle'
  },
];

export default function AppPage() {
  return (
    <main className="bg-background min-h-screen text-foreground transition-all-slow">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="flex flex-col sm:flex-row items-center justify-center mb-8 text-center sm:text-left">
          <SlothLogo className="w-24 h-24 mb-4 sm:mb-0 sm:mr-6 transition-transform duration-500 hover:rotate-6" />
          <div>
            <h1 className="font-headline text-5xl md:text-6xl font-bold text-gray-800 dark:text-gray-100">Slothful Slumber</h1>
            <p className="text-lg text-muted-foreground mt-2">Your oasis of calm and tranquility.</p>
          </div>
        </header>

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
            </TabsTrigger>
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
