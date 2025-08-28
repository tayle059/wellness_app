'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { SlothLogo } from '@/components/sloth-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

const steps = ['welcome', 'name', 'goals'];

const goals = [
  'Reduce Stress',
  'Improve Sleep',
  'Increase Focus',
  'Manage Anxiety',
  'Build Self-Esteem',
  'Practice Gratitude',
];

const pageVariants = {
  initial: { opacity: 0, x: 300 },
  in: { opacity: 1, x: 0 },
  out: { opacity: 0, x: -300 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const router = useRouter();

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(s => s + 1);
    } else {
      localStorage.setItem('onboardingComplete', 'true');
      localStorage.setItem('userName', name);
      localStorage.setItem('userGoals', JSON.stringify(selectedGoals));
      router.push('/app');
    }
  };

  const toggleGoal = (goal: string) => {
    setSelectedGoals(prev =>
      prev.includes(goal) ? prev.filter(g => g !== goal) : [...prev, goal]
    );
  };

  const renderStep = () => {
    switch (steps[step]) {
      case 'welcome':
        return (
          <motion.div
            key="welcome"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="flex flex-col items-center text-center"
          >
            <SlothLogo className="w-48 h-48 mb-6" />
            <h1 className="text-4xl font-headline font-bold text-primary-foreground mb-4">Welcome to Slothscape</h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-md">Ready to chill? Let's get you set up. No rush.</p>
            <Button onClick={handleNext} size="lg">Let's Go (Slowly)</Button>
          </motion.div>
        );
      case 'name':
        return (
          <motion.div
            key="name"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="flex flex-col items-center text-center w-full max-w-sm"
          >
            <h2 className="text-3xl font-headline font-bold text-primary-foreground mb-4">What do your friends call you?</h2>
            <p className="text-md text-primary-foreground/80 mb-8">We'll use this to make your chill zone feel more like... yours.</p>
            <Input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name or nickname"
              className="w-full text-center text-lg h-12"
            />
            <Button onClick={handleNext} size="lg" disabled={!name} className="mt-8">Continue</Button>
          </motion.div>
        );
      case 'goals':
        return (
          <motion.div
            key="goals"
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="flex flex-col items-center text-center w-full max-w-lg"
          >
            <h2 className="text-3xl font-headline font-bold text-primary-foreground mb-4">What's the vibe, {name}?</h2>
            <p className="text-md text-primary-foreground/80 mb-8">Pick what you're aiming for. Or don't. It's your escape.</p>
            <div className="grid grid-cols-2 gap-4 w-full">
              {goals.map(goal => (
                <Card
                  key={goal}
                  onClick={() => toggleGoal(goal)}
                  className={cn(
                    'p-4 flex items-center justify-center text-center cursor-pointer transition-all duration-200',
                    selectedGoals.includes(goal) ? 'bg-secondary text-secondary-foreground ring-2 ring-primary' : 'bg-card'
                  )}
                >
                  {selectedGoals.includes(goal) && <Check className="w-5 h-5 mr-2" />}
                  <span className="font-medium">{goal}</span>
                </Card>
              ))}
            </div>
            <Button onClick={handleNext} size="lg" disabled={selectedGoals.length === 0} className="mt-8">Enter the Slothscape</Button>
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-primary via-primary/80 to-accent p-4">
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </div>
  );
}
