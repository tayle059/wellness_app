'use client';

import { notFound, useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, Construction } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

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


export default function MeditationSessionPage() {
    const params = useParams();
    const slug = params.slug as string;
    const title = meditationThemes[slug];

    if (!title) {
        notFound();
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
                <h1 className="text-4xl font-headline font-bold text-center mb-4">{title}</h1>
                <p className="text-center text-muted-foreground mb-8">A guided session to help you find your calm.</p>

                <Card className="mb-8">
                    <CardContent className="p-10 flex flex-col items-center justify-center text-center">
                       <Construction className="w-16 h-16 text-muted-foreground mb-4" />
                       <h2 className="text-2xl font-bold font-headline mb-2">Coming Soon!</h2>
                       <p className="text-muted-foreground">This meditation session is currently under construction. Check back soon!</p>
                    </CardContent>
                </Card>

            </motion.div>
        </div>
    );
}
