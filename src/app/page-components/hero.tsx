import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot } from 'lucide-react';
import { findImage } from '@/lib/data';
import { AiAssistantDialog } from './ai-assistant-dialog';

export function Hero() {
  const heroBg = findImage('hero-background');

  return (
    <section className="relative h-[60dvh] min-h-[500px] flex items-center justify-center text-center text-white overflow-hidden">
      {heroBg && (
        <Image
          src={heroBg.imageUrl}
          alt={heroBg.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroBg.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>

      <div className="relative z-10 container mx-auto px-4">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline tracking-tighter leading-tight drop-shadow-lg">
          Join the <span className="text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]">Virtual Expo</span>
        </h1>
        <p className="mt-4 text-lg md:text-2xl max-w-3xl mx-auto text-foreground/80 font-light">
          Live, Deals & AI Assist
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 ease-in-out hover:shadow-[0_0_20px_5px_hsl(var(--primary))] w-full sm:w-auto"
          >
            Explore Booths <ArrowRight className="ml-2" />
          </Button>
          <AiAssistantDialog />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
