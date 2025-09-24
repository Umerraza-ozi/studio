
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Bot, Search } from 'lucide-react';
import { findImage } from '@/lib/data';
import { AiAssistantDialog } from './ai-assistant-dialog';

export function Hero() {
  const heroBg = findImage('hero-background');

  return (
    <section className="relative h-[70dvh] min-h-[600px] flex items-center justify-center text-center text-white overflow-hidden">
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
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter leading-tight drop-shadow-lg">
          The All-in-One Events Platform
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-foreground/80 font-light">
          A flexible platform built for any type of event.
        </p>
        <div className="mt-8 mx-auto max-w-2xl">
          <div className="flex flex-col sm:flex-row items-center gap-4">
              <Input type="email" placeholder="Your Work Email*" className="text-base h-12 flex-grow" />
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 h-12 w-full sm:w-auto">Request Demo</Button>
              <Button size="lg" variant="outline" className="text-primary border-primary hover:bg-primary/10 hover:text-primary h-12 w-full sm:w-auto">
                  Contact Sales
              </Button>
          </div>
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Search className="w-4 h-4" />
            <span>Looking for something else?</span>
            <AiAssistantDialog />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent"></div>
    </section>
  );
}
