
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { CheckCircle, Zap, Droplets, BookOpen, Sun, Moon, Dumbbell, Leaf, Users, Heart } from 'lucide-react';

const habitList = [
    { id: 'hydrate', title: 'Drink Water', icon: Droplets, description: 'Stay hydrated throughout the day.' },
    { id: 'move', title: 'Move Your Body', icon: Dumbbell, description: 'Exercise or stretch for at least 15 minutes.' },
    { id: 'mindful', title: 'Mindful Moment', icon: Leaf, description: 'Take a few minutes to meditate or breathe.' },
    { id: 'read', title: 'Read a Book', icon: BookOpen, description: 'Read for pleasure or learning for 10 minutes.' },
    { id: 'connect', title: 'Connect with Others', icon: Users, description: 'Reach out to a friend or family member.' },
    { id: 'gratitude', title: 'Practice Gratitude', icon: Heart, description: 'Write down three things you\'re grateful for.' },
    { id: 'screen-free', title: 'Screen-Free Time', icon: Zap, description: 'Spend 30 minutes away from screens before bed.' },
    { id: 'morning-sun', title: 'Get Morning Sun', icon: Sun, description: 'Get 10 minutes of sunlight within an hour of waking.' },
    { id: 'no-caffeine', title: 'Limit Caffeine', icon: Moon, description: 'No caffeine after 2 PM.' },
    { id: 'tidy-space', title: 'Tidy Your Space', icon: CheckCircle, description: 'Spend 5 minutes tidying up your environment.' },
];

export default function HabitsPage() {
    const [selectedHabits, setSelectedHabits] = useState<string[]>([]);

    useEffect(() => {
        const storedHabits = localStorage.getItem('userHabits');
        if (storedHabits) {
            setSelectedHabits(JSON.parse(storedHabits));
        }
    }, []);

    const toggleHabit = (habitId: string) => {
        const newSelection = selectedHabits.includes(habitId)
            ? selectedHabits.filter(id => id !== habitId)
            : [...selectedHabits, habitId];
        
        setSelectedHabits(newSelection);
        localStorage.setItem('userHabits', JSON.stringify(newSelection));
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8">
            <header className="mb-8">
                <h1 className="text-4xl font-headline font-bold">Health Habits</h1>
                <p className="text-lg text-muted-foreground mt-2">Choose the habits you want to cultivate. We'll help you track them.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {habitList.map((habit) => (
                    <Card
                        key={habit.id}
                        onClick={() => toggleHabit(habit.id)}
                        className={cn(
                            'cursor-pointer transition-all duration-200 border-2',
                            selectedHabits.includes(habit.id)
                                ? 'border-primary bg-primary/10'
                                : 'bg-card hover:border-primary/50'
                        )}
                    >
                        <CardContent className="p-6 text-center flex flex-col items-center gap-4">
                            <div className="relative">
                                <habit.icon className="w-12 h-12 text-primary" />
                                {selectedHabits.includes(habit.id) && (
                                    <CheckCircle className="w-6 h-6 absolute -top-2 -right-2 text-green-500 bg-background rounded-full" />
                                )}
                            </div>
                            <CardTitle className="font-headline text-xl">{habit.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{habit.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="mt-12 text-center">
                <Button size="lg" disabled={selectedHabits.length === 0}>
                    Start Tracking
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                    {selectedHabits.length > 0 ? `${selectedHabits.length} habits selected.` : 'Select at least one habit to begin.'}
                </p>
            </div>
        </div>
    );
}
