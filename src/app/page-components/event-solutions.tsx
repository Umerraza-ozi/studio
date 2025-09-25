

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { eventSolutions, findImage } from '@/lib/data';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export function EventSolutions() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Event Solutions for the Entire Organization
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            With ExpoVerse, event organizers, planners & marketers have all the tools & solutions to
            successfully achieve any business or org objective.
          </p>
        </div>
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full mt-12"
        >
          <CarouselContent>
            {eventSolutions.map((solution) => {
              const image = findImage(solution.imageId);
              return (
                <CarouselItem key={solution.id} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="bg-card overflow-hidden group flex flex-col h-full">
                      {image && (
                        <div className="overflow-hidden relative h-64">
                          <Image
                            src={image.imageUrl}
                            alt={solution.title}
                            fill
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={image.imageHint}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                        </div>
                      )}
                      <CardContent className="p-6 flex-grow flex flex-col bg-card relative -mt-16 z-10 rounded-t-2xl">
                        <h3 className="text-2xl font-bold text-foreground">{solution.title}</h3>
                        <p className="text-muted-foreground mt-2 flex-grow">{solution.description}</p>
                        <div className="mt-4 space-y-3 border-t border-border/20 pt-4">
                            {solution.links.map(link => (
                                <Link href="#" key={link} className="flex items-center justify-between text-foreground hover:text-primary transition-colors">
                                    <span>{link}</span>
                                    <ChevronRight className="w-5 h-5" />
                                </Link>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <div className='hidden lg:block'>
            <CarouselPrevious className=" -left-4" />
            <CarouselNext className=" -right-4" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
