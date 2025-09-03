import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'VibeCaster - Curate the pulse of your niche',
  description: 'Automatically generates visual moodboards from trending content in user-defined niches for creators and designers.',
  metadataBase: new URL('https://vibecaster.app'),
  openGraph: {
    title: 'VibeCaster',
    description: 'Curate the pulse of your niche, instantly.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
