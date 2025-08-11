import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers/session-provider';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'DesignCraft AI - AI-Powered Design Assistant',
  description: 'Create amazing designs with the help of AI. Generate color palettes, layouts, and get design feedback through natural conversation.',
  keywords: ['design', 'AI', 'artificial intelligence', 'color palette', 'layout', 'designer tool'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <main>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
