'use client';

import { Coins } from 'lucide-react';

interface CreditCounterProps {
  credits: number;
}

export function CreditCounter({ credits }: CreditCounterProps) {
  return (
    <div className="inline-flex items-center space-x-2 bg-surface/80 px-4 py-2 rounded-full border border-white/10">
      <Coins className="w-4 h-4 text-accent" />
      <span className="text-sm font-medium">
        {credits} {credits === 1 ? 'credit' : 'credits'} remaining
      </span>
      {credits <= 2 && (
        <button className="text-xs text-accent hover:underline ml-2">
          Get more
        </button>
      )}
    </div>
  );
}
