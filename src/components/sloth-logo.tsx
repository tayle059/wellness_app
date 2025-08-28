import type { SVGProps } from 'react';
import { cn } from "@/lib/utils";

export function SlothLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      aria-label="Slothscape Logo"
      {...props}
      className={cn("fill-current", props.className)}
    >
      <g className="text-primary" strokeWidth="3" stroke="hsl(var(--foreground) / 0.5)">
        {/* Body */}
        <path d="M 23,82 C 14,73 15,56 16,42 18,20 30,12 50,12 c 20,0 32,8 34,30 1,14 2,31 -7,39 C 67,90 33,90 23,82 Z" />
        {/* Face */}
        <g className="text-background" stroke="hsl(var(--foreground) / 0.5)">
          <path d="M 33,53 C 26,47 26,35 34,26 c 8,-9 24,-9 32,0 8,9 8,21 1,27 -7,6 -29,6 -34,0 Z" />
        </g>
        {/* Eye Patches */}
        <g className="text-secondary" stroke="hsl(var(--foreground) / 0.5)">
            <path d="M 35,50 C 30,42 32,32 40,30 C 50,28 55,35 52,45 Z" />
            <path d="M 65,50 C 70,42 68,32 60,30 C 50,28 45,35 48,45 Z" />
        </g>
        {/* Eyes & Mouth */}
        <g className="text-card-foreground" stroke="none">
          <circle cx="43" cy="40" r="2" />
          <circle cx="57" cy="40" r="2" />
          <path d="M 48,51 a 4,4 0 0,1 4,0" fill="none" strokeWidth="2" strokeLinecap="round" stroke="hsl(var(--card-foreground))"/>
        </g>
      </g>
    </svg>
  );
}
