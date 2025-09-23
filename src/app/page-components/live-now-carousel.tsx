import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { findImage, liveExhibitors } from '@/lib/data';
import { SectionHeader } from './section-header';

export function LiveNowCarousel() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Who’s Live Now"
          description="Connect with industry leaders and experts in real-time."
        />
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full mt-12"
        >
          <CarouselContent>
            {liveExhibitors.map((exhibitor) => {
              const image = findImage(exhibitor.avatarId);
              return (
                <CarouselItem key={exhibitor.id} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div className="p-1">
                    <Card className="glassmorphism group overflow-hidden">
                      <CardContent className="flex flex-col items-center justify-center p-6 space-y-3 relative">
                        <div className="absolute top-3 right-3">
                          <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-accent/80"></span>
                          </span>
                        </div>
                         <div className="relative">
                          <Avatar className="h-24 w-24 border-2 border-transparent group-hover:border-primary transition-colors duration-300">
                            {image && <AvatarImage src={image.imageUrl} alt={exhibitor.name} data-ai-hint={image.imageHint} />}
                            <AvatarFallback>{exhibitor.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                           <span className="absolute bottom-1 right-1 block rounded-full bg-accent px-2 py-0.5 text-xs font-bold text-accent-foreground shadow-[0_0_8px_hsl(var(--accent))]">
                            LIVE
                          </span>
                        </div>
                        <div className="text-center">
                          <p className="text-lg font-bold text-primary-foreground">{exhibitor.name}</p>
                          <p className="text-sm text-muted-foreground">{exhibitor.role} at {exhibitor.company}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
}
