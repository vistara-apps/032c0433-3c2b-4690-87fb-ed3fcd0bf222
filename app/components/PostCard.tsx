'use client';

import Image from 'next/image';
import { Heart, MessageCircle, Repeat2 } from 'lucide-react';

interface Post {
  id: string;
  text: string;
  author: string;
  timestamp: string;
  imageUrl?: string;
  engagement: number;
}

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="card p-4 hover:bg-surface/80 transition-all duration-150 animate-fade-in">
      <div className="flex items-start space-x-3">
        <div className="w-10 h-10 bg-hero-gradient rounded-full flex items-center justify-center flex-shrink-0">
          <span className="text-white font-medium text-sm">
            {post.author[0].toUpperCase()}
          </span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <span className="font-medium">{post.author}</span>
            <span className="text-text-secondary text-sm">·</span>
            <span className="text-text-secondary text-sm">{post.timestamp}</span>
          </div>
          
          <p className="text-text-primary mb-3">{post.text}</p>
          
          {post.imageUrl && (
            <div className="mb-3 rounded-md overflow-hidden">
              <Image
                src={post.imageUrl}
                alt="Post image"
                width={400}
                height={200}
                className="w-full h-32 object-cover"
              />
            </div>
          )}
          
          <div className="flex items-center space-x-4 text-text-secondary">
            <button className="flex items-center space-x-1 hover:text-accent transition-colors">
              <Heart className="w-4 h-4" />
              <span className="text-sm">{post.engagement}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-accent transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span className="text-sm">{Math.floor(post.engagement * 0.3)}</span>
            </button>
            <button className="flex items-center space-x-1 hover:text-accent transition-colors">
              <Repeat2 className="w-4 h-4" />
              <span className="text-sm">{Math.floor(post.engagement * 0.2)}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
