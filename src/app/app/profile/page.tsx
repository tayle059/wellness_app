'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { ArrowLeft, Award, Clock, TrendingUp } from 'lucide-react';

const chartData = [
  { day: 'Mon', minutes: Math.floor(Math.random() * 60) },
  { day: 'Tue', minutes: Math.floor(Math.random() * 60) },
  { day: 'Wed', minutes: Math.floor(Math.random() * 60) },
  { day: 'Thu', minutes: Math.floor(Math.random() * 60) },
  { day: 'Fri', minutes: Math.floor(Math.random() * 60) },
  { day: 'Sat', minutes: Math.floor(Math.random() * 60) },
  { day: 'Sun', minutes: Math.floor(Math.random() * 60) },
];

export default function ProfilePage() {
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName') || 'Sloth';
    setUserName(name);
  }, []);

  return (
    <main className="bg-background min-h-screen text-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <header className="flex items-center justify-between mb-8">
          <Link href="/app">
            <Button variant="outline" className="gap-2">
              <ArrowLeft />
              Back to Slothscape
            </Button>
          </Link>
          <h1 className="text-4xl font-headline font-bold">
            {userName}'s Progress
          </h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Sessions Completed
              </CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">
                +2 since last week
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Mindful Minutes
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">245</div>
              <p className="text-xs text-muted-foreground">
                Total time spent in calm
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4 Days</div>
              <p className="text-xs text-muted-foreground">
                Keep the chill going!
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>This Week's Activity</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <ChartContainer
              config={{
                minutes: {
                  label: 'Minutes',
                  color: 'hsl(var(--primary))',
                },
              }}
              className="h-[250px] w-full"
            >
              <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 20 }}>
                  <XAxis
                    dataKey="day"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    tickFormatter={(value) => value.slice(0, 3)}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}m`}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar
                    dataKey="minutes"
                    fill="var(--color-minutes)"
                    radius={8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
