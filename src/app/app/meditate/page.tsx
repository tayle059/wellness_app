import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { PlayCircle } from "lucide-react";

const meditations = [
  {
    title: 'Morning Gratitude',
    slug: 'morning-gratitude',
    duration: '5-15 min',
    category: 'Mindfulness',
    image: 'https://picsum.photos/600/400',
    aiHint: 'calm morning'
  },
  {
    title: 'Stress Relief',
    slug: 'stress-relief',
    duration: '5-15 min',
    category: 'Anxiety',
    image: 'https://picsum.photos/600/401',
    aiHint: 'peaceful nature'
  },
  {
    title: 'Focus and Concentration',
    slug: 'focus-and-concentration',
    duration: '5-15 min',
    category: 'Productivity',
    image: 'https://picsum.photos/600/402',
    aiHint: 'zen desk'
  },
  {
    title: 'Walking Meditation',
    slug: 'walking-meditation',
    duration: '5-15 min',
    category: 'Body Scan',
    image: 'https://picsum.photos/600/403',
    aiHint: 'forest path'
  },
  {
    title: 'Mindful Eating',
    slug: 'mindful-eating',
    duration: '5-15 min',
    category: 'Mindfulness',
    image: 'https://picsum.photos/600/408',
    aiHint: 'healthy food'
  },
  {
    title: 'Confidence Boost',
    slug: 'confidence-boost',
    duration: '5-15 min',
    category: 'Self-Esteem',
    image: 'https://picsum.photos/600/409',
    aiHint: 'confident person'
  },
  {
    title: 'Deep Relaxation',
    slug: 'deep-relaxation',
    duration: '5-15 min',
    category: 'Body Scan',
    image: 'https://picsum.photos/600/410',
    aiHint: 'serene lake'
    },
    {
    title: 'Letting Go',
    slug: 'letting-go',
    duration: '5-15 min',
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
            <p className="text-lg text-muted-foreground mt-2">Find your inner peace, one breath at a time. Every session is unique.</p>
        </header>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {meditations.map((meditation) => (
            <Link key={meditation.slug} href={`/app/meditate/session/${meditation.slug}`} className="group">
              <Card className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card h-full flex flex-col">
                  <CardHeader className="p-0 relative h-40">
                    <Image src={meditation.image} alt={meditation.title} width={600} height={400} className="object-cover w-full h-full" data-ai-hint={meditation.aiHint} />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <PlayCircle className="w-16 h-16 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 flex-grow">
                    <Badge variant="secondary" className="mb-2">{meditation.category}</Badge>
                    <CardTitle className="font-headline text-xl leading-tight">{meditation.title}</CardTitle>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <div className="flex items-center text-muted-foreground text-sm">
                        <p>{meditation.duration}</p>
                    </div>
                  </CardFooter>
              </Card>
            </Link>
            ))}
        </div>
    </div>
  );
}
