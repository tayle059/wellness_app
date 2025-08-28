'use client';

import { useState, useEffect } from 'react';
import { notFound, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

import { generateMeditation, GenerateMeditationOutput } from '@/ai/flows/meditation-flow';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { AudioPlayer } from '@/components/audio-player';
import { Card, CardContent, CardDescription } from '@/components/ui/card';

const meditationThemes: Record<string, string> = {
    'morning-gratitude': 'Morning Gratitude',
    'stress-relief': 'Stress Relief',
    'focus-and-concentration': 'Focus and Concentration',
    'walking-meditation': 'Walking Meditation',
    'mindful-eating': 'Mindful Eating',
    'confidence-boost': 'Confidence Boost',
    'deep-relaxation': 'Deep Relaxation',
    'letting-go': 'Letting Go',
};

function LoadingSkeleton() {
    return (
        <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <Skeleton className="h-8 w-48" />
            </div>
             <div className="mb-8">
                <Skeleton className="h-10 w-3/4" />
                <Skeleton className="h-48 w-full mt-4" />
             </div>
             <Skeleton className="h-10 w-3/4 mx-auto mb-4" />
            <div className="space-y-4">
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-5/6" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-1/2" />
            </div>
        </div>
    );
}

export default function MeditationSessionPage() {
    const [session, setSession] = useState<GenerateMeditationOutput | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const params = useParams();
    const { toast } = useToast();
    const slug = params.slug as string;

    useEffect(() => {
        const title = meditationThemes[slug];
        if (!title) {
            notFound();
        }

        setIsLoading(true);
        generateMeditation({ title })
            .then(result => {
                setSession(result);
            })
            .catch(error => {
                console.error("Failed to generate meditation session:", error);
                toast({
                    title: "Could not create session",
                    description: "There was an error generating your meditation. Please try again.",
                    variant: "destructive",
                });
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [slug, toast]);


    if (isLoading) {
        return <LoadingSkeleton />;
    }

    if (!session) {
        // This case can be handled by a more specific error component
        // For now, we'll show a simple message
        return (
             <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto text-center">
                <p>Could not load meditation session. Please go back and try again.</p>
                <Button asChild variant="outline" className="mt-4">
                    <Link href="/app/meditate">Go Back</Link>
                </Button>
            </div>
        )
    }

    return (
         <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
            <header className="mb-8 flex justify-between items-center">
                <Button asChild variant="ghost">
                    <Link href="/app/meditate">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Meditations
                    </Link>
                </Button>
            </header>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="text-4xl font-headline font-bold text-center mb-4">{session.title}</h1>
                <p className="text-center text-muted-foreground mb-8">A unique session, generated just for you.</p>

                <Card className="mb-8">
                    <CardContent className="p-4">
                        {session.audioDataUri ? (
                            <AudioPlayer src={session.audioDataUri} />
                        ) : (
                            <div className="flex flex-col items-center justify-center text-center p-4">
                                <VolumeX className="w-10 h-10 text-muted-foreground mb-2" />
                                <CardDescription>Audio is unavailable right now, but you can read the script below.</CardDescription>
                            </div>
                        )}
                    </CardContent>
                </Card>

                <div className="prose prose-lg dark:prose-invert max-w-none mx-auto text-foreground/90 leading-relaxed text-justify">
                    <h2 className="flex items-center gap-2 font-headline"><BookOpen/> Script</h2>
                    {session.script.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
