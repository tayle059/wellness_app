
'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Progress } from './ui/progress';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Dumbbell, Leaf, BookOpen, Users, Heart, Zap, Sun, Moon, CheckCircle as CheckCircleIcon } from 'lucide-react';

const allHabits = [
    { id: 'hydrate', title: 'Drink Water', icon: Droplets },
    { id: 'move', title: 'Move Your Body', icon: Dumbbell },
    { id: 'mindful', title: 'Mindful Moment', icon: Leaf },
    { id: 'read', title: 'Read a Book', icon: BookOpen },
    { id: 'connect', title: 'Connect with Others', icon: Users },
    { id: 'gratitude', title: 'Practice Gratitude', icon: Heart },
    { id: 'screen-free', title: 'Screen-Free Time', icon: Zap },
    { id: 'morning-sun', title: 'Get Morning Sun', icon: Sun },
    { id: 'no-caffeine', title: 'Limit Caffeine', icon: Moon },
    { id: 'tidy-space', title: 'Tidy Your Space', icon: CheckCircleIcon },
];

const getTodayDateString = () => new Date().toISOString().split('T')[0];

export function DailyProgress() {
    const [selectedHabits, setSelectedHabits] = useState<string[]>([]);
    const [completedHabits, setCompletedHabits] = useState<string[]>([]);
    const [isMounted, setIsMounted] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setIsMounted(true);
        const storedHabits = localStorage.getItem('userHabits');
        if (storedHabits) {
            setSelectedHabits(JSON.parse(storedHabits));
        }

        const today = getTodayDateString();
        const dailyProgress = localStorage.getItem('dailyProgress');
        if (dailyProgress) {
            const { date, completed } = JSON.parse(dailyProgress);
            if (date === today) {
                setCompletedHabits(completed);
            } else {
                // Reset for a new day
                localStorage.setItem('dailyProgress', JSON.stringify({ date: today, completed: [] }));
                 setCompletedHabits([]);
            }
        } else {
             localStorage.setItem('dailyProgress', JSON.stringify({ date: today, completed: [] }));
        }
    }, []);

    const handleHabitToggle = useCallback((habitId: string) => {
        setCompletedHabits(prevCompleted => {
            const newCompleted = prevCompleted.includes(habitId)
                ? prevCompleted.filter(id => id !== habitId)
                : [...prevCompleted, habitId];

            const today = getTodayDateString();
            localStorage.setItem('dailyProgress', JSON.stringify({ date: today, completed: newCompleted }));
            
            // Also update historical data
            const history = JSON.parse(localStorage.getItem('habitHistory') || '{}');
            history[today] = newCompleted;
            localStorage.setItem('habitHistory', JSON.stringify(history));
            
            return newCompleted;
        });
    }, []);

    const progressPercentage = useMemo(() => {
        if (selectedHabits.length === 0) return 0;
        return (completedHabits.length / selectedHabits.length) * 100;
    }, [completedHabits, selectedHabits]);

    const motivationalMessage = useMemo(() => {
        if (progressPercentage === 0) return "A new day, a fresh start!";
        if (progressPercentage > 0 && progressPercentage < 50) return "You're on your way!";
        if (progressPercentage >= 50 && progressPercentage < 100) return "Great progress, keep it up!";
        if (progressPercentage === 100) return "Amazing work! All habits completed!";
        return "";
    }, [progressPercentage]);

    const habitsToShow = useMemo(() => allHabits.filter(h => selectedHabits.includes(h.id)), [selectedHabits]);

    if (!isMounted) {
        return (
            <Card>
                <CardHeader>
                    <CardTitle>Your Daily Progress</CardTitle>
                    <CardDescription>Loading your habits...</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div className="h-4 bg-muted rounded-full w-full"></div>
                        <div className="h-10 bg-muted rounded-lg w-full"></div>
                        <div className="h-10 bg-muted rounded-lg w-full"></div>
                        <div className="h-10 bg-muted rounded-lg w-full"></div>
                    </div>
                </CardContent>
            </Card>
        )
    }

    if (habitsToShow.length === 0) {
        return (
            <Card className="text-center p-8">
                <CardHeader>
                    <CardTitle>Start Building Healthy Habits</CardTitle>
                    <CardDescription>You haven't selected any habits to track yet.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button onClick={() => router.push('/app/habits')}>Choose Your Habits</Button>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Your Daily Progress</CardTitle>
                <CardDescription>{motivationalMessage}</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="mb-6">
                    <Progress value={progressPercentage} className="h-4" />
                    <p className="text-right text-sm text-muted-foreground mt-2">{completedHabits.length} / {selectedHabits.length} completed</p>
                </div>
                
                <div className="space-y-4">
                    <AnimatePresence>
                    {habitsToShow.map(habit => {
                        const isCompleted = completedHabits.includes(habit.id);
                        return (
                            <motion.div
                                key={habit.id}
                                layout
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="flex items-center p-4 rounded-lg transition-colors bg-background hover:bg-muted/50"
                            >
                                <Checkbox 
                                    id={habit.id}
                                    checked={isCompleted}
                                    onCheckedChange={() => handleHabitToggle(habit.id)}
                                    className="h-6 w-6"
                                />
                                <Label htmlFor={habit.id} className="flex-1 ml-4 text-lg cursor-pointer">
                                    <span className={isCompleted ? 'line-through text-muted-foreground' : ''}>
                                        {habit.title}
                                    </span>
                                </Label>
                                <habit.icon className={`w-6 h-6 transition-colors ${isCompleted ? 'text-primary' : 'text-muted-foreground'}`} />
                            </motion.div>
                        );
                    })}
                    </AnimatePresence>
                </div>
            </CardContent>
        </Card>
    );
}
