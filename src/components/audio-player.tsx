"use client";

import { useState, useRef, useEffect, useCallback } from 'react';
import { Play, Pause, Volume2, VolumeX, Rewind, FastForward } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

function formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

export function AudioPlayer({ src }: { src: string }) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [volume, setVolume] = useState(0.75);
    const [isMuted, setIsMuted] = useState(false);

    const togglePlayPause = useCallback(() => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play().catch(error => {
                    console.error("Playback failed:", error)
                });
            }
            setIsPlaying(!isPlaying);
        }
    }, [isPlaying]);

    const handleSeek = (value: number[]) => {
        if (audioRef.current) {
            audioRef.current.currentTime = value[0];
            setCurrentTime(value[0]);
        }
    };

    const handleVolumeChange = (value: number[]) => {
        const newVolume = value[0];
        if (audioRef.current) {
            audioRef.current.volume = newVolume;
            setVolume(newVolume);
            if (newVolume > 0) {
                setIsMuted(false);
            }
        }
    };
    
    const toggleMute = () => {
        if(audioRef.current) {
            const newMutedState = !isMuted;
            audioRef.current.muted = newMutedState;
            setIsMuted(newMutedState);
        }
    }

    const handleSkip = (amount: number) => {
        if(audioRef.current) {
            const newTime = Math.max(0, Math.min(duration, audioRef.current.currentTime + amount));
            audioRef.current.currentTime = newTime;
            setCurrentTime(newTime);
        }
    }


    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const setAudioData = () => {
            setDuration(audio.duration);
            setCurrentTime(audio.currentTime);
        };

        const setAudioTime = () => setCurrentTime(audio.currentTime);

        audio.addEventListener('loadeddata', setAudioData);
        audio.addEventListener('timeupdate', setAudioTime);
        audio.addEventListener('play', () => setIsPlaying(true));
        audio.addEventListener('pause', () => setIsPlaying(false));
        audio.addEventListener('ended', () => setIsPlaying(false));
        
        // Initial setup for loaded audio
        if(audio.readyState > 0) {
            setAudioData();
        }

        return () => {
            audio.removeEventListener('loadeddata', setAudioData);
            audio.removeEventListener('timeupdate', setAudioTime);
            audio.removeEventListener('play', () => setIsPlaying(true));
            audio.removeEventListener('pause', () => setIsPlaying(false));
            audio.removeEventListener('ended', () => setIsPlaying(false));
        };
    }, []);
    
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
            audioRef.current.muted = isMuted;
        }
    }, [volume, isMuted])

    return (
        <div className="w-full rounded-lg bg-card p-4 shadow-lg border">
            <audio ref={audioRef} src={src} preload="metadata" />
            
            <div className="flex items-center gap-4 mb-2">
                <div className="text-xs font-mono text-muted-foreground w-12 text-center">
                    {formatTime(currentTime)}
                </div>
                <Slider
                    value={[currentTime]}
                    max={duration || 100}
                    step={1}
                    onValueChange={handleSeek}
                    className="flex-1"
                />
                <div className="text-xs font-mono text-muted-foreground w-12 text-center">
                    {formatTime(duration)}
                </div>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={toggleMute} className="rounded-full">
                        {isMuted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                    </Button>
                    <Slider
                        value={[isMuted ? 0 : volume]}
                        max={1}
                        step={0.05}
                        onValueChange={handleVolumeChange}
                        className="w-24"
                    />
                </div>
                
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleSkip(-10)} className="rounded-full">
                        <Rewind className="w-6 h-6" />
                    </Button>
                    <Button
                        size="icon"
                        onClick={togglePlayPause}
                        className="w-16 h-16 rounded-full shadow-lg"
                    >
                        {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1" />}
                    </Button>
                     <Button variant="ghost" size="icon" onClick={() => handleSkip(30)} className="rounded-full">
                        <FastForward className="w-6 h-6" />
                    </Button>
                </div>

                <div className="w-36" />
            </div>
        </div>
    );
}
