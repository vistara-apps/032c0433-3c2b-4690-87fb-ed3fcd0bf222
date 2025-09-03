'use client';

import { useState, useEffect } from 'react';
import { AppShell } from './components/AppShell';
import { CategorySelector } from './components/CategorySelector';
import { MoodboardPreview } from './components/MoodboardPreview';
import { GenerateButton } from './components/GenerateButton';
import { CreditCounter } from './components/CreditCounter';
import { PostCard } from './components/PostCard';
import { useAccount } from 'wagmi';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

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

export default function Home() {
  const { address, isConnected } = useAccount();
  const [selectedNiche, setSelectedNiche] = useState<string>('');
  const [trendingPosts, setTrendingPosts] = useState<Post[]>([]);
  const [generatedMoodboard, setGeneratedMoodboard] = useState<Moodboard | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [credits, setCredits] = useState(5);
  const [isLoadingPosts, setIsLoadingPosts] = useState(false);

  // Mock trending posts data
  const mockTrendingPosts: Record<string, Post[]> = {
    AI: [
      {
        id: '1',
        text: 'The future of AI is here with GPT-4 transforming how we work',
        author: 'techvision',
        timestamp: '2h',
        imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=300&fit=crop',
        engagement: 124
      },
      {
        id: '2',
        text: 'Machine learning algorithms are revolutionizing creative processes',
        author: 'aiartist',
        timestamp: '4h',
        imageUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&h=300&fit=crop',
        engagement: 89
      },
      {
        id: '3',
        text: 'Neural networks creating stunning visual art pieces',
        author: 'digitaldreamer',
        timestamp: '6h',
        imageUrl: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop',
        engagement: 156
      }
    ],
    Crypto: [
      {
        id: '4',
        text: 'DeFi protocols are reshaping the financial landscape',
        author: 'cryptobuilder',
        timestamp: '1h',
        imageUrl: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=400&h=300&fit=crop',
        engagement: 203
      },
      {
        id: '5',
        text: 'NFT marketplaces showing innovative use cases',
        author: 'nftcollector',
        timestamp: '3h',
        imageUrl: 'https://images.unsplash.com/photo-1642104704074-907c0698cbd9?w=400&h=300&fit=crop',
        engagement: 98
      }
    ],
    Design: [
      {
        id: '6',
        text: 'Minimalist design trends taking over 2024',
        author: 'designstudio',
        timestamp: '2h',
        imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=300&fit=crop',
        engagement: 167
      },
      {
        id: '7',
        text: 'Color palettes inspired by nature are trending',
        author: 'colortheory',
        timestamp: '5h',
        imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop',
        engagement: 134
      }
    ]
  };

  const fetchTrendingPosts = async (niche: string) => {
    setIsLoadingPosts(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setTrendingPosts(mockTrendingPosts[niche] || []);
    setIsLoadingPosts(false);
  };

  const generateMoodboard = async () => {
    if (!selectedNiche || credits <= 0) return;
    
    setIsGenerating(true);
    
    // Simulate moodboard generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockMoodboard: Moodboard = {
      id: Date.now().toString(),
      niche: selectedNiche,
      themeKeywords: ['Innovation', 'Future', 'Technology', 'Creative'],
      imageUrl: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop',
      posts: trendingPosts,
      createdAt: new Date().toISOString()
    };
    
    setGeneratedMoodboard(mockMoodboard);
    setCredits(prev => Math.max(0, prev - 1));
    setIsGenerating(false);
  };

  useEffect(() => {
    if (selectedNiche) {
      fetchTrendingPosts(selectedNiche);
    }
  }, [selectedNiche]);

  if (!isConnected) {
    return (
      <AppShell>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center space-y-6">
            <div className="relative">
              <div className="absolute inset-0 hero-glow rounded-full"></div>
              <h1 className="text-4xl font-bold gradient-text relative z-10">
                VibeCaster
              </h1>
            </div>
            <p className="text-text-secondary text-lg max-w-md">
              Curate the pulse of your niche, instantly. Generate visual moodboards from trending content.
            </p>
            <ConnectWallet />
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="absolute inset-0 hero-glow rounded-full"></div>
            <h1 className="text-3xl font-bold gradient-text relative z-10">
              VibeCaster
            </h1>
          </div>
          <p className="text-text-secondary">
            Select a niche to generate your moodboard
          </p>
          <CreditCounter credits={credits} />
        </div>

        {/* Category Selection */}
        <CategorySelector
          selectedNiche={selectedNiche}
          onNicheSelect={setSelectedNiche}
          niches={['AI', 'Crypto', 'Design', 'Tech', 'Art']}
        />

        {/* Trending Posts */}
        {selectedNiche && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Trending in {selectedNiche}</h2>
            {isLoadingPosts ? (
              <div className="grid grid-cols-1 gap-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="card p-4">
                    <div className="animate-pulse space-y-3">
                      <div className="h-4 bg-surface rounded"></div>
                      <div className="h-20 bg-surface rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {trendingPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Generate Button */}
        {selectedNiche && trendingPosts.length > 0 && (
          <GenerateButton
            onClick={generateMoodboard}
            isGenerating={isGenerating}
            disabled={credits <= 0}
            creditsRemaining={credits}
          />
        )}

        {/* Generated Moodboard */}
        {generatedMoodboard && (
          <MoodboardPreview moodboard={generatedMoodboard} />
        )}
      </div>
    </AppShell>
  );
}
