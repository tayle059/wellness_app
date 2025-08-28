import Image from 'next/image';
import { notFound } from 'next/navigation';
import { AudioPlayer } from '@/components/audio-player';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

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

function getTrackBySlug(slug: string) {
    return music.find(item => item.slug === slug);
}

export default function MusicPlayerPage({ params }: { params: { slug: string } }) {
    const track = getTrackBySlug(params.slug);

    if (!track) {
        notFound();
    }

    return (
        <div className="relative min-h-[calc(100vh-theme(spacing.16))] flex items-center justify-center p-4">
            <div className="absolute top-4 left-4">
                <Button asChild variant="ghost">
                    <Link href="/app/music">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Music
                    </Link>
                </Button>
            </div>
            <div className="w-full max-w-md">
                <div className="relative aspect-square mb-8 rounded-xl overflow-hidden shadow-2xl">
                    <Image src={track.image} alt={track.title} width={600} height={600} className="object-cover w-full h-full" data-ai-hint={track.aiHint} />
                    <div className="absolute inset-0 bg-black/20" />
                </div>
                <h1 className="text-3xl font-headline font-bold text-center">{track.title}</h1>
                <p className="text-center text-muted-foreground mb-8">{track.category}</p>
                <AudioPlayer src={track.src} />
            </div>
        </div>
    );
}
