'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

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
  },
  {
    title: 'Deep Relaxation',
    duration: '25 min',
    category: 'Body Scan',
    image: 'https://picsum.photos/600/410',
    aiHint: 'serene lake'
    },
    {
    title: 'Letting Go',
    duration: '18 min',
    category: 'Anxiety',
    image: 'https://picsum.photos/600/411',
    aiHint: 'autumn leaves'
    }
];

export default function MeditatePage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold">Meditate</h1>
            <p className="text-lg text-muted-foreground mt-2">Find your inner peace, one breath at a time.</p>
        </header>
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
                    <p>{meditation.duration}</p>
                </div>
                </CardFooter>
            </Card>
            ))}
        </div>
    </div>
  );
}
