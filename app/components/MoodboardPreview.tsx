'use client';

import Image from 'next/image';
import { Download, Share2, Sparkles } from 'lucide-react';

interface Post {
  id: string;
  text: string;
  author: string;
  timestamp: string;
  imageUrl?: string;
  engagement: number;
}

interface Moodboard {
  id: string;
  niche: string;
  themeKeywords: string[];
  imageUrl: string;
  posts: Post[];
  createdAt: string;
}

interface MoodboardPreviewProps {
  moodboard: Moodboard;
}

export function MoodboardPreview({ moodboard }: MoodboardPreviewProps) {
  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <span>Your {moodboard.niche} Moodboard</span>
        </h2>
        
        <div className="flex space-x-2">
          <button className="btn-ghost p-2">
            <Share2 className="w-4 h-4" />
          </button>
          <button className="btn-ghost p-2">
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Theme Keywords */}
      <div className="flex flex-wrap gap-2">
        {moodboard.themeKeywords.map((keyword) => (
          <span
            key={keyword}
            className="px-3 py-1 bg-accent/20 text-accent rounded-full text-sm font-medium"
          >
            {keyword}
          </span>
        ))}
      </div>
      
      {/* Main Moodboard Image */}
      <div className="card p-6 bg-gradient-to-br from-surface to-surface/50">
        <div className="rounded-lg overflow-hidden shadow-glow">
          <Image
            src={moodboard.imageUrl}
            alt={`${moodboard.niche} moodboard`}
            width={600}
            height={400}
            className="w-full h-64 object-cover"
          />
        </div>
        
        {/* Post Gallery */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          {moodboard.posts.slice(0, 4).map((post) => (
            <div key={post.id} className="relative group">
              {post.imageUrl ? (
                <Image
                  src={post.imageUrl}
                  alt="Post preview"
                  width={200}
                  height={150}
                  className="w-full h-24 object-cover rounded-md opacity-80 group-hover:opacity-100 transition-opacity"
                />
              ) : (
                <div className="w-full h-24 bg-background rounded-md flex items-center justify-center">
                  <span className="text-xs text-text-secondary text-center p-2">
                    {post.text.slice(0, 50)}...
                  </span>
                </div>
              )}
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-2 left-2 right-2">
                  <p className="text-white text-xs">@{post.author}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="text-center">
        <button className="btn-accent">
          Generate Another Moodboard
        </button>
      </div>
    </div>
  );
}
