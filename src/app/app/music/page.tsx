'use client';

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Image from "next/image";

const music = [
    {
      title: 'Peaceful Piano',
      duration: '62 min',
      category: 'Focus',
      image: 'https://picsum.photos/600/420',
      aiHint: 'piano keys'
    },
    {
      title: 'Lo-Fi Beats',
      duration: '124 min',
      category: 'Chill',
      image: 'https://picsum.photos/600/421',
      aiHint: 'cozy room'
    },
    {
      title: 'Ambient Soundscapes',
      duration: '88 min',
      category: 'Relax',
      image: 'https://picsum.photos/600/422',
      aiHint: 'abstract waves'
    },
    {
      title: 'Nature Sounds',
      duration: '95 min',
      category: 'Sleep',
      image: 'https://picsum.photos/600/423',
      aiHint: 'rainforest'
    },
  ];

export default function MusicPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold">Music</h1>
            <p className="text-lg text-muted-foreground mt-2">Tune in to tranquility. Soundtracks for focus, calm, and sleep.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {music.map((item) => (
            <Card key={item.title} className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card">
                <CardHeader className="p-0 relative h-40">
                <Image src={item.image} alt={item.title} fill style={{ objectFit: 'cover' }} data-ai-hint={item.aiHint} />
                </CardHeader>
                <CardContent className="p-4">
                <CardTitle className="font-headline text-xl leading-tight">{item.title}</CardTitle>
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
  );
}
