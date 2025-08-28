"use client";

import { useState, useEffect, useMemo } from 'react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import { Card, CardContent } from './ui/card';

type Phase = 'idle' | 'inhale' | 'hold' | 'exhale';

const phaseConfig = {
  inhale: { duration: 4000, instruction: 'Breathe in...' },
  hold: { duration: 4000, instruction: 'Hold' },
  exhale: { duration: 6000, instruction: 'Breathe out...' },
};

export function BreathingExercise() {
  const [phase, setPhase] = useState<Phase>('idle');
  
  const instruction = useMemo(() => {
    if (phase === 'idle') return 'Press Start to Begin';
    return phaseConfig[phase].instruction;
  }, [phase]);

  const currentDuration = useMemo(() => {
    if (phase === 'idle') return 0;
    return phaseConfig[phase].duration;
  }, [phase]);

  useEffect(() => {
    if (phase === 'idle') return;

    const transitionToNextPhase = () => {
      setPhase(currentPhase => {
        if (currentPhase === 'inhale') return 'hold';
        if (currentPhase === 'hold') return 'exhale';
        if (currentPhase === 'exhale') return 'inhale';
        return 'idle';
      });
    };

    const timer = setTimeout(transitionToNextPhase, currentDuration);
    return () => clearTimeout(timer);
  }, [phase, currentDuration]);

  const startExercise = () => {
    setPhase('inhale');
  };

  const stopExercise = () => {
    setPhase('idle');
  };

  const circleAnimationClass = useMemo(() => {
    switch (phase) {
      case 'inhale':
        return 'scale-100';
      case 'exhale':
        return 'scale-75';
      default:
        return 'scale-100';
    }
  }, [phase]);

  const getTransitionDuration = () => {
    if (phase === 'inhale' || phase === 'exhale') {
        return `${currentDuration}ms`
    }
    return '1500ms';
  }

  return (
    <Card className="w-full max-w-2xl mx-auto border-none shadow-xl bg-card">
      <CardContent className="flex flex-col items-center justify-center p-8 sm:p-12 aspect-square sm:aspect-video">
        <div className="relative w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center mb-8">
          <div
            className={cn(
              "absolute w-full h-full rounded-full bg-primary/20 transition-transform ease-in-out",
              circleAnimationClass
            )}
            style={{ transitionDuration: getTransitionDuration() }}
          />
          <div
            className={cn(
              "absolute w-3/4 h-3/4 rounded-full bg-primary/40 transition-transform ease-in-out",
              circleAnimationClass
            )}
            style={{ transitionDuration: getTransitionDuration(), transitionDelay: '150ms' }}
          />
          <div
            className={cn(
              "absolute w-1/2 h-1/2 rounded-full bg-primary/70 flex items-center justify-center transition-transform ease-in-out",
              circleAnimationClass
            )}
            style={{ transitionDuration: getTransitionDuration(), transitionDelay: '300ms' }}
          >
            <p className="text-xl font-headline text-primary-foreground font-bold text-center transition-opacity duration-1000">
              {instruction}
            </p>
          </div>
        </div>

        {phase === 'idle' ? (
          <Button onClick={startExercise} size="lg" className="rounded-full px-8 py-6 text-lg font-bold transition-transform hover:scale-105">
            Start
          </Button>
        ) : (
          <Button onClick={stopExercise} variant="outline" size="lg" className="rounded-full px-8 py-6 text-lg font-bold transition-transform hover:scale-105">
            Stop
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
