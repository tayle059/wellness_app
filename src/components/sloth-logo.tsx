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
        {/* Face Mask */}
        <g className="text-secondary" stroke="hsl(var(--foreground) / 0.5)">
          <path d="M 32,48 C 29,43 31,34 38,32 c 7,-2 13,0 16,3 3,3 5,8 1,13 -4,5 -12,5 -17,0 Z" />
          <path d="M 68,48 C 71,43 69,34 62,32 c -7,-2 -13,0 -16,3 -3,3 -5,8 -1,13 4,5 12,5 17,0 Z" />
        </g>
        {/* Belly */}
        <g className="text-background" stroke="hsl(var(--foreground) / 0.5)">
          <path d="M 50,65 a 11,11 0 1,0 0,16 a 11,11 0 1,0 0,-16 Z" />
        </g>
        {/* Eyes & Mouth */}
        <g className="text-card-foreground" stroke="none">
          <circle cx="41" cy="40" r="3" />
          <circle cx="59" cy="40" r="3" />
          <path d="M 48,50 a 4,4 0 0,1 4,0" fill="none" strokeWidth="2" strokeLinecap="round" stroke="hsl(var(--card-foreground))"/>
        </g>
        {/* Wave */}
        <path d="M22 61 C 12 58 10 52 12 45 s 10 -10 13 -6 C 28 43 26 51 22 55" />
      </g>
    </svg>
  );
}
