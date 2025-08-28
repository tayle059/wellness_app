'use client';

import {
  Home,
  BedDouble,
  BrainCircuit,
  Music,
  User,
  Settings,
  Leaf,
  ListChecks,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { SceneProvider, useScene } from '@/hooks/use-scene';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';


function SceneSelector() {
  const { scenes, setSelectedScene } = useScene();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="rounded-full">
          <Settings />
          <span className="sr-only">Change Scene</span>
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Choose Your Scene</SheetTitle>
        </SheetHeader>
        <div className="grid grid-cols-2 gap-4 py-4">
          {scenes.map((scene) => (
            <Card key={scene.title} className="overflow-hidden cursor-pointer group" onClick={() => setSelectedScene(scene)}>
              <CardHeader className="p-0 relative h-32">
                <Image src={scene.still} alt={scene.title} fill style={{ objectFit: 'cover' }} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              </CardHeader>
              <CardContent className="p-3">
                <CardTitle className="text-base font-medium">{scene.title}</CardTitle>
              </CardContent>
            </Card>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}

const navItems = [
    { href: '/app', label: 'Home', icon: Home },
    { href: '/app/meditate', label: 'Meditate', icon: BrainCircuit },
    { href: '/app/sleep', label: 'Sleep', icon: BedDouble },
    { href: '/app/music', label: 'Music', icon: Music },
    { href: '/app/habits', label: 'Habits', icon: ListChecks },
    { href: '/app/profile', label: 'Profile', icon: User },
];

function MainNav() {
    const pathname = usePathname();
    const isMobile = useIsMobile();

    if (isMobile) {
        return (
            <div className="fixed bottom-0 left-0 right-0 h-16 bg-background/80 backdrop-blur-sm border-t z-10">
                <div className="flex justify-around items-center h-full">
                    {navItems.map((item) => (
                        <Link key={item.href} href={item.href} className={cn(
                            "flex flex-col items-center justify-center gap-1 w-full h-full",
                            pathname === item.href ? "text-primary" : "text-muted-foreground"
                        )}>
                            <item.icon className="w-6 h-6" />
                            <span className="text-xs">{item.label}</span>
                        </Link>
                    ))}
                </div>
            </div>
        )
    }

    return (
        <aside className="fixed top-0 left-0 h-screen w-64 bg-background border-r z-10 flex-col hidden sm:flex">
            <div className="p-4 flex items-center gap-2 border-b">
                <Leaf className="w-8 h-8 text-primary" />
                <h1 className="text-2xl font-headline font-bold">Serene</h1>
            </div>
            <nav className="flex flex-col p-4 space-y-2">
                {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                        <Button
                            variant={pathname === item.href ? 'secondary' : 'ghost'}
                            className="w-full justify-start gap-3"
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Button>
                    </Link>
                ))}
            </nav>
            <div className="mt-auto p-4 flex flex-col space-y-2 border-t">
                <SceneSelector />
                <ThemeToggle />
            </div>
        </aside>
    )
}

function AppShellContent({ children }: { children: React.ReactNode }) {
    const { selectedScene } = useScene();
    const isMobile = useIsMobile();
    
    return (
      <div className="sm:pl-64 transition-all duration-300 ease-in-out">
        <main className="relative min-h-screen text-foreground transition-all-slow isolate">
            <div className="fixed inset-0 z-[-1] bg-background sm:left-64">
                {selectedScene && (
                    <Image
                        src={selectedScene.video}
                        alt={selectedScene.title}
                        fill
                        style={{ objectFit: 'cover' }}
                        className="opacity-40"
                        unoptimized
                    />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            </div>
            
            {isMobile && (
                 <header className="flex items-center justify-between p-4 border-b">
                    <div className="flex items-center gap-2">
                        <Leaf className="w-8 h-8 text-primary" />
                        <h1 className="text-2xl font-headline font-bold">Serene</h1>
                    </div>
                    <div className="flex items-center gap-2">
                        <SceneSelector />
                        <ThemeToggle />
                    </div>
                </header>
            )}

            <div className={cn(isMobile ? "pb-16" : "")}>
              {children}
            </div>
        </main>
      </div>
    );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <SceneProvider>
      <MainNav />
      <AppShellContent>{children}</AppShellContent>
    </SceneProvider>
  );
}
