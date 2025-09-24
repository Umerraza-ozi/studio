import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import './globals.css';
import { AiAssistantDialog } from './page-components/ai-assistant-dialog';

export const metadata: Metadata = {
  title: 'ExpoVerse',
  description: 'Join the Virtual Expo – Live, Deals & AI Assist',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        {children}
        <div className="fixed bottom-8 right-8 z-50">
          <AiAssistantDialog />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
