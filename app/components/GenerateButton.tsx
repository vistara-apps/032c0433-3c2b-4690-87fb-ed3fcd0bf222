'use client';

import { Sparkles, Loader2 } from 'lucide-react';

interface GenerateButtonProps {
  onClick: () => void;
  isGenerating: boolean;
  disabled: boolean;
  creditsRemaining: number;
}

export function GenerateButton({ onClick, isGenerating, disabled, creditsRemaining }: GenerateButtonProps) {
  return (
    <div className="text-center space-y-3">
      <button
        onClick={onClick}
        disabled={disabled || isGenerating}
        className={`
          btn-primary w-full flex items-center justify-center space-x-2 py-3
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${isGenerating ? 'animate-pulse' : ''}
        `}
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating Moodboard...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Generate Moodboard</span>
          </>
        )}
      </button>
      
      {disabled && creditsRemaining === 0 && (
        <p className="text-sm text-text-secondary">
          No credits remaining. Purchase more to continue generating moodboards.
        </p>
      )}
    </div>
  );
}
