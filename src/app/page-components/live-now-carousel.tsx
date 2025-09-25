
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { liveExhibitors, findImage } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Mic } from 'lucide-react';

export function LiveNowCarousel() {
  return (
    <section className="py-8 sm:py-12 bg-background/50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            <span className="text-foreground">Who’s</span> <span className="text-primary">Live Now</span>
          </h2>
          <p className="mt-3 text-lg text-muted-foreground">
            Engage with industry leaders, participate in live Q&amp;A sessions, and gain valuable insights.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {liveExhibitors.map((exhibitor) => {
              const avatar = findImage(exhibitor.avatarId);
              return (
                <CarouselItem key={exhibitor.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                  <div className="p-1 h-full">
                    <Card className="glassmorphism h-full flex flex-col group overflow-hidden text-center">
                      <CardContent className="p-6 flex flex-col items-center justify-center flex-grow">
                        {avatar && (
                          <div className="relative mb-4">
                            <Image
                              src={avatar.imageUrl}
                              alt={exhibitor.name}
                              width={96}
                              height={96}
                              className="rounded-full border-4 border-primary/50"
                              data-ai-hint={avatar.imageHint}
                            />
                            <Badge
                              variant="default"
                              className="absolute bottom-0 right-0 -translate-x-1 translate-y-1 bg-red-500 text-white border-2 border-background"
                            >
                              LIVE
                            </Badge>
                          </div>
                        )}
                        <h3 className="font-bold text-lg text-foreground">{exhibitor.name}</h3>
                        <p className="text-sm text-muted-foreground">{exhibitor.company}</p>
                        <p className="text-xs text-muted-foreground mt-1">{exhibitor.role}</p>
                        <Badge variant="secondary" className="mt-4">
                          <Mic className="w-3 h-3 mr-1" />
                          Speaking Now
                        </Badge>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex -left-4" />
          <CarouselNext className="hidden sm:flex -right-4" />
        </Carousel>
      </div>
    </section>
  );
}
