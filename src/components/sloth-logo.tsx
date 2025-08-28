import type { SVGProps } from 'react';
import { cn } from "@/lib/utils";

export function SlothLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      aria-label="Slothful Slumber Logo"
      {...props}
      className={cn("fill-current text-primary", props.className)}
    >
      <g transform="translate(0, -2)">
        <path
          d="M50 10 C 25 10, 10 25, 10 50 C 10 75, 25 90, 50 90 C 75 90, 90 75, 90 50 C 90 25, 75 10, 50 10 Z"
          className="fill-current text-accent/20"
        />
        <path
          d="M50,15 C75,15 85,30 85,50 C85,70 70,85 50,85 C30,85 15,70 15,50 C15,30 25,15 50,15z"
          className="fill-current text-background"
        />
        <path
          d="M35 45 C 30 55, 30 65, 38 70 C 45 75, 55 75, 62 70 C 70 65, 70 55, 65 45 C 60 35, 40 35, 35 45z"
          className="fill-current text-accent/40"
        />
        <path
          d="M68 50 A 15 15 0 0 1 32 50 A 10 12 0 0 0 68 50"
          className="fill-current text-background"
        />
        <circle cx="42" cy="52" r="3.5" className="fill-current text-card-foreground" />
        <circle cx="58" cy="52" r="3.5" className="fill-current text-card-foreground" />
        <path
          d="M50 58 A 5 5 0 0 1 50 62 A 5 5 0 0 1 50 58"
          className="fill-none stroke-current text-card-foreground"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
