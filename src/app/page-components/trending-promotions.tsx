import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { findImage, promotions } from '@/lib/data';
import { Countdown } from './countdown';
import { SectionHeader } from './section-header';
import { Tag } from 'lucide-react';

export function TrendingPromotions() {
  return (
    <section className="py-16 sm:py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Trending Promotions"
          description="Don't miss out on exclusive deals and offers from our exhibitors."
        />
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full mt-12"
        >
          <CarouselContent className="-ml-4">
            {promotions.map((promo) => {
              const image = findImage(promo.imageId);
              return (
                <CarouselItem key={promo.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="glassmorphism h-full flex flex-col group overflow-hidden">
                      <CardHeader className="p-0 relative">
                        {image && (
                           <Image
                            src={image.imageUrl}
                            alt={promo.title}
                            width={600}
                            height={400}
                            className="aspect-video object-cover rounded-t-lg transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/80 to-transparent"></div>
                         <div className="absolute bottom-4 left-4">
                          <h3 className="text-lg font-bold text-white drop-shadow-md">{promo.title}</h3>
                          <p className="text-sm text-white/80 drop-shadow-md">{promo.company}</p>
                        </div>
                      </CardHeader>
                      <CardContent className="flex-grow p-6 flex flex-col justify-center items-center space-y-4">
                         <p className="text-sm text-muted-foreground">Offer ends in:</p>
                        <Countdown endDate={promo.endDate} />
                      </CardContent>
                      <CardFooter className="p-6 pt-0">
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_2px_hsl(var(--accent))]">
                          <Tag className="mr-2 h-4 w-4" />
                          Claim Deal
                        </Button>
                      </CardFooter>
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
