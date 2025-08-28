
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { differenceInCalendarDays, subDays } from 'date-fns';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Award, Clock, TrendingUp, BellRing } from 'lucide-react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';


const reminderSchema = z.object({
  enabled: z.boolean().default(false),
  startHour: z.string().optional(),
  endHour: z.string().optional(),
  interval: z.enum(['1', '2']).optional(),
}).refine(data => {
    if (data.enabled) {
        return !!data.startHour && !!data.endHour && !!data.interval;
    }
    return true;
}, {
    message: "Please fill all fields when reminders are enabled.",
    path: ["enabled"],
});

const getPast7Days = () => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        dates.push({
            date: d.toISOString().split('T')[0],
            day: d.toLocaleDateString('en-US', { weekday: 'short' })
        });
    }
    return dates;
};

export default function ProfilePage() {
  const [userName, setUserName] = useState('');
  const [chartData, setChartData] = useState<any[]>([]);
  const [stats, setStats] = useState({ sessions: 0, minutes: 0, streak: 0 });
  const router = useRouter();
  const { toast } = useToast();

  const { control, handleSubmit, watch, setValue } = useForm<z.infer<typeof reminderSchema>>({
    resolver: zodResolver(reminderSchema),
    defaultValues: {
      enabled: false,
      interval: '1',
    }
  });

  const isReminderEnabled = watch('enabled');

  useEffect(() => {
    const name = localStorage.getItem('userName') || 'Serene User';
    setUserName(name);

    const savedSettings = localStorage.getItem('reminderSettings');
    if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        setValue('enabled', parsed.enabled);
        setValue('startHour', parsed.startHour);
        setValue('endHour', parsed.endHour);
        setValue('interval', parsed.interval);
    }
    
    const history = JSON.parse(localStorage.getItem('habitHistory') || '{}');
    
    // Generate chart data from localStorage
    const past7Days = getPast7Days();
    const data = past7Days.map(dayInfo => {
        const completedCount = history[dayInfo.date]?.length || 0;
        return { day: dayInfo.day, habits: completedCount };
    });
    setChartData(data);
    
    // Calculate Stats
    const historyDates = Object.keys(history).filter(date => history[date].length > 0).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

    const sessionsCompleted = historyDates.length;
    const mindfulMinutes = historyDates.reduce((total, date) => total + (history[date].length * 5), 0);

    let currentStreak = 0;
    if (historyDates.length > 0) {
        const today = new Date();
        const latestDate = new Date(historyDates[0]);
        
        if (differenceInCalendarDays(today, latestDate) <= 1) {
            currentStreak = 1;
            for (let i = 1; i < historyDates.length; i++) {
                const currentDate = new Date(historyDates[i - 1]);
                const previousDate = new Date(historyDates[i]);
                if (differenceInCalendarDays(currentDate, previousDate) === 1) {
                    currentStreak++;
                } else {
                    break;
                }
            }
        }
    }
    
    setStats({ sessions: sessionsCompleted, minutes: mindfulMinutes, streak: currentStreak });


  }, [setValue]);

  const handleResetOnboarding = () => {
    localStorage.removeItem('onboardingComplete');
    localStorage.removeItem('userName');
    localStorage.removeItem('userGoals');
    localStorage.removeItem('reminderSettings');
    localStorage.removeItem('userHabits');
    localStorage.removeItem('dailyProgress');
    localStorage.removeItem('habitHistory');
    router.push('/onboarding');
  };
  
  const onSaveReminders = (data: z.infer<typeof reminderSchema>) => {
    localStorage.setItem('reminderSettings', JSON.stringify(data));
    toast({
        title: "Settings Saved!",
        description: "Your movement reminder preferences have been updated.",
    });
  }

  const hours = Array.from({ length: 24 }, (_, i) => `${i}:00`);

  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <header className="mb-8">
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
            <div className="text-2xl font-bold">{stats.sessions}</div>
            <p className="text-xs text-muted-foreground">
              Total days with activity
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
            <div className="text-2xl font-bold">{stats.minutes}</div>
            <p className="text-xs text-muted-foreground">
              Based on completed habits
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.streak} {stats.streak === 1 ? 'Day' : 'Days'}</div>
            <p className="text-xs text-muted-foreground">
              Keep the chill going!
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-12">
        <CardHeader>
          <CardTitle>This Week's Activity</CardTitle>
           <CardDescription>Habits completed per day</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
          {chartData.length > 0 && (
            <ChartContainer
              config={{
                habits: {
                  label: 'Habits',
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
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={12}
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                    tickFormatter={(value) => `${value}`}
                  />
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar
                    dataKey="habits"
                    fill="var(--color-habits)"
                    radius={8}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          )}
        </CardContent>
      </Card>
      
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BellRing />
            Movement Reminder
          </CardTitle>
          <CardDescription>
            Get a gentle nudge to stand up and stretch during your day.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSaveReminders)} className="space-y-6">
            <div className="flex items-center justify-between">
              <Label htmlFor="reminder-enabled" className="text-base">
                Enable Reminders
              </Label>
              <Controller
                name="enabled"
                control={control}
                render={({ field }) => (
                  <Switch
                    id="reminder-enabled"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                )}
              />
            </div>
            
            {isReminderEnabled && (
                <div className="space-y-4 pt-4 border-t">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="start-hour">Start Time</Label>
                             <Controller
                                name="startHour"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger id="start-hour">
                                            <SelectValue placeholder="Select start time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {hours.map(hour => <SelectItem key={`start-${hour}`} value={hour}>{hour}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="end-hour">End Time</Label>
                             <Controller
                                name="endHour"
                                control={control}
                                render={({ field }) => (
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <SelectTrigger id="end-hour">
                                            <SelectValue placeholder="Select end time" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {hours.map(hour => <SelectItem key={`end-${hour}`} value={hour}>{hour}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                )}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label>Frequency</Label>
                        <Controller
                            name="interval"
                            control={control}
                            render={({ field }) => (
                                <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex items-center gap-6"
                                >
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="1" id="hourly" />
                                        <Label htmlFor="hourly">Every hour</Label>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <RadioGroupItem value="2" id="two-hourly" />
                                        <Label htmlFor="two-hourly">Every 2 hours</Label>
                                    </div>
                                </RadioGroup>
                            )}
                        />
                    </div>
                </div>
            )}
             <div className="flex justify-end">
                <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </CardContent>
      </Card>


      <div className="flex justify-center">
        <Button variant="outline" onClick={handleResetOnboarding}>
          Reset Onboarding
        </Button>
      </div>
    </div>
  );
}
