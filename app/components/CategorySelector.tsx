'use client';

import { cn } from '../lib/utils';

interface CategorySelectorProps {
  selectedNiche: string;
  onNicheSelect: (niche: string) => void;
  niches: string[];
}

export function CategorySelector({ selectedNiche, onNicheSelect, niches }: CategorySelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-medium">Select a niche</h3>
      <div className="grid grid-cols-2 gap-3">
        {niches.map((niche) => (
          <button
            key={niche}
            onClick={() => onNicheSelect(niche)}
            className={cn(
              'card p-4 text-left transition-all duration-150 hover:scale-[1.02]',
              selectedNiche === niche
                ? 'ring-2 ring-primary bg-primary/5'
                : 'hover:bg-surface/80'
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium">{niche}</span>
              {selectedNiche === niche && (
                <div className="w-2 h-2 bg-primary rounded-full"></div>
              )}
            </div>
            <p className="text-sm text-text-secondary mt-1">
              Trending {niche.toLowerCase()} content
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
