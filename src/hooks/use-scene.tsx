"use client";

import { createContext, useContext, useState, useEffect, useMemo } from 'react';

// As we can't create actual video files, we'll use high-res stills as placeholders.
// The `video` property would point to a video file in a real scenario.
const scenes = [
  {
    title: 'Jasper Lake Dawn',
    still: 'https://picsum.photos/1920/1080?random=1',
    video: 'https://picsum.photos/1920/1080?random=1',
    // motion: 'Gentle parallax, slow camera drift right (+2deg)',
    // audio: 'Light wind, distant birds'
  },
  {
    title: 'Forest Rain',
    still: 'https://picsum.photos/1920/1080?random=2',
    video: 'https://picsum.photos/1920/1080?random=2',
    // motion: 'Raindrop ripples on leaves, subtle sway',
    // audio: 'Steady rain, occasional thunder rumble'
  },
  {
    title: 'Moonlit Coast',
    still: 'https://picsum.photos/1920/1080?random=3',
    video: 'https://picsum.photos/1920/1080?random=3',
    // motion: 'Slow waves rolling in, moon glimmer shifts',
    // audio: 'Gentle ocean waves, crickets'
  },
  {
    title: 'Golden Desert',
    still: 'https://picsum.photos/1920/1080?random=4',
    video: 'https://picsum.photos/1920/1080?random=4',
    // motion: 'Heat haze effect, slow pan across dunes',
    // audio: 'Soft desert wind'
  },
  {
    title: 'Alpine Dusk',
    still: 'https://picsum.photos/1920/1080?random=5',
    video: 'https://picsum.photos/1920/1080?random=5',
    // motion: 'Clouds moving slowly over peaks, alpenglow fades',
    // audio: 'Faint wind chimes, distant stream'
  },
  {
    title: 'City Overlook',
    still: 'https://picsum.photos/1920/1080?random=6',
    video: 'https://picsum.photos/1920/1080?random=6',
    // motion: 'Car light trails (timelapse), subtle building light flicker',
    // audio: 'Distant city hum, soft traffic sounds'
  },
];

type Scene = typeof scenes[0];

interface SceneContextType {
  scenes: Scene[];
  selectedScene: Scene | null;
  setSelectedScene: (scene: Scene) => void;
}

const SceneContext = createContext<SceneContextType | undefined>(undefined);

export function SceneProvider({ children }: { children: React.ReactNode }) {
  const [selectedScene, setSelectedSceneState] = useState<Scene | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const storedSceneTitle = localStorage.getItem('selectedScene');
      if (storedSceneTitle) {
        const matchingScene = scenes.find(s => s.title === storedSceneTitle);
        setSelectedSceneState(matchingScene || scenes[0]);
      } else {
        setSelectedSceneState(scenes[0]);
      }
    } catch (error) {
      // If localStorage is not available or fails, default to the first scene
      setSelectedSceneState(scenes[0]);
    }
  }, []);

  const setSelectedScene = (scene: Scene) => {
    setSelectedSceneState(scene);
    try {
      localStorage.setItem('selectedScene', scene.title);
    } catch (error) {
      // Handle potential localStorage errors
      console.warn("Could not save scene preference.");
    }
  };
  
  const value = useMemo(() => ({
    scenes,
    selectedScene: isMounted ? selectedScene : null,
    setSelectedScene,
  }), [isMounted, selectedScene]);


  return (
    <SceneContext.Provider value={value}>
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const context = useContext(SceneContext);
  if (context === undefined) {
    throw new Error('useScene must be used within a SceneProvider');
  }
  return context;
}
