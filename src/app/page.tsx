'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HomeRedirect() {
  const router = useRouter();

  useEffect(() => {
    const isOnboardingComplete = localStorage.getItem('onboardingComplete') === 'true';
    if (!isOnboardingComplete) {
      router.replace('/onboarding');
    } else {
      router.replace('/app');
    }
  }, [router]);

  return null;
}
