import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Headphones } from "lucide-react";

const music = [
    {
      title: 'Peaceful Piano',
      slug: 'peaceful-piano',
      duration: '62 min',
      category: 'Focus',
      image: 'https://picsum.photos/600/420',
      aiHint: 'piano keys',
      src: 'https://archive.org/download/PeacefulPianoMusic/Peaceful%20Piano%20Music.mp3'
    },
    {
      title: 'Lo-Fi Beats',
      slug: 'lo-fi-beats',
      duration: '124 min',
      category: 'Chill',
      image: 'https://picsum.photos/600/421',
      aiHint: 'cozy room',
      src: 'https://archive.org/download/LofiBeats/Lofi%20Beats.mp3'
    },
    {
      title: 'Ambient Soundscapes',
      slug: 'ambient-soundscapes',
      duration: '88 min',
      category: 'Relax',
      image: 'https://picsum.photos/600/422',
      aiHint: 'abstract waves',
      src: 'https://archive.org/download/ambient-soundscapes/ambient-soundscapes.mp3'
    },
    {
      title: 'Nature Sounds',
      slug: 'nature-sounds',
      duration: '95 min',
      category: 'Sleep',
      image: 'https://picsum.photos/600/423',
      aiHint: 'rainforest',
      src: 'https://archive.org/download/NatureSounds/Nature%20Sounds.mp3'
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
            <Link key={item.slug} href={`/app/music/${item.slug}`} className="group">
              <Card className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card h-full flex flex-col">
                  <CardHeader className="p-0 relative h-40">
                    <Image src={item.image} alt={item.title} width={600} height={400} className="object-cover w-full h-full" data-ai-hint={item.aiHint} />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Headphones className="w-12 h-12 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 flex-grow">
                    <CardTitle className="font-headline text-xl leading-tight">{item.title}</CardTitle>
                  </CardContent>
                  <CardFooter className="p-4 pt-0">
                    <div className="flex items-center text-muted-foreground text-sm">
                        <p>{item.duration}</p>
                    </div>
                  </CardFooter>
              </Card>
            </Link>
        ))}
        </div>
    </div>
  );
}
