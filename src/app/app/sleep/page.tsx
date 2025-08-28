import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Sparkles } from "lucide-react";

const sleepStories = [
    {
      title: 'Enchanted Forest',
      duration: '30 min',
      author: 'Jane Doe',
      category: 'Sleep',
      image: 'https://picsum.photos/600/404',
      aiHint: 'fantasy forest'
    },
    {
      title: 'Cosmic Voyage',
      duration: '45 min',
      author: 'John Smith',
      category: 'Sleep',
      image: 'https://picsum.photos/600/405',
      aiHint: 'starry galaxy'
    },
    {
      title: 'The Whispering River',
      duration: '25 min',
      author: 'Emily White',
      category: 'Sleep',
      image: 'https://picsum.photos/600/406',
      aiHint: 'calm river'
    },
    {
      title: 'A Night in the Castle',
      duration: '40 min',
      author: 'Alex Green',
      category: 'Sleep',
      image: 'https://picsum.photos/600/407',
      aiHint: 'moonlit castle'
    },
    {
        title: 'The Starlight Library',
        duration: '35 min',
        author: 'Clara Blue',
        category: 'Sleep',
        image: 'https://picsum.photos/600/412',
        aiHint: 'glowing library'
    },
    {
        title: 'Voyage of the Cloudship',
        duration: '50 min',
        author: 'Leo North',
        category: 'Sleep',
        image: 'https://picsum.photos/600/413',
        aiHint: 'ship clouds'
    }
  ];

export default function SleepPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
        <header className="mb-8">
            <h1 className="text-4xl font-headline font-bold">Sleep</h1>
            <p className="text-lg text-muted-foreground mt-2">Drift off to our collection of soothing sleep stories.</p>
        </header>

        <div className="mb-12">
            <Card className="bg-primary/10 border-primary/20">
                <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Sparkles className="w-8 h-8 text-primary" />
                        <div>
                            <h3 className="text-xl font-bold font-headline">Create Your Own Story</h3>
                            <p className="text-muted-foreground">Let our AI craft a personalized sleep story just for you.</p>
                        </div>
                    </div>
                    <Button asChild>
                        <Link href="/app/sleep/generate">Get Started</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {sleepStories.map((story) => (
            <Card key={story.title} className="overflow-hidden transition-all-slow hover:shadow-xl hover:-translate-y-1 border-none bg-card">
                <CardHeader className="p-0 relative h-40">
                <Image src={story.image} alt={story.title} width={600} height={400} className="object-cover w-full h-full" data-ai-hint={story.aiHint}/>
                </CardHeader>
                <CardContent className="p-4">
                <CardTitle className="font-headline text-xl leading-tight mb-1">{story.title}</CardTitle>
                <p className="text-sm text-muted-foreground">by {story.author}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                <div className="flex items-center text-muted-foreground text-sm">
                    <p>{story.duration}</p>
                </div>
                </CardFooter>
            </Card>
        ))}
        </div>
    </div>
  );
}
