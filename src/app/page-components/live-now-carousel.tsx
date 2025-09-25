import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export function LiveNowCarousel() {
  return (
    <section className="py-8 sm:py-12 bg-primary/5">
      <div className="container mx-auto px-4">
        <Carousel
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full mt-12"
        ></Carousel>
      </div>
    </section>
  );
}
