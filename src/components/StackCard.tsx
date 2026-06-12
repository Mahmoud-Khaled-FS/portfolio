import type { ReactNode } from 'react';
import { TechTag } from './TechTag';

const ICONS: Record<string, ReactNode> = {
  circle: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="6" fill="#FD9200" />
    </svg>
  ),
  triangle: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 6L18 18H6L12 6Z" fill="#FD9200" />
    </svg>
  ),
  diamond: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 4L20 12L12 20L4 12L12 4Z" fill="#FD9200" />
    </svg>
  ),
  square: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <rect x="6" y="6" width="12" height="12" fill="#FD9200" />
    </svg>
  ),
};

export type StackCardIcon = keyof typeof ICONS;

interface StackCardProps {
  icon: StackCardIcon;
  category: string;
  tools: string[];
}

export function StackCard({ icon, category, tools }: StackCardProps) {
  return (
    <div className="border border-amber/15 p-7 transition-all duration-300 ease-in-out hover:bg-amber/[0.06] hover:border-amber/30">
      {ICONS[icon]}
      <h3 className="font-mono text-base uppercase tracking-[0.1em] text-amber mt-4">
        {category}
      </h3>
      <div className="flex flex-wrap gap-2 mt-2">
        {tools.map((tool) => (
          <TechTag key={tool} name={tool} />
        ))}
      </div>
    </div>
  );
}
