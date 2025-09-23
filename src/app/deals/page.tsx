
import { Header } from '@/app/page-components/header';
import { Footer } from '@/app/page-components/footer';
import { Countdown } from '@/app/page-components/countdown';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { findImage, promotions } from '@/lib/data';
import { Tag } from 'lucide-react';

export default function DealsPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <section className="py-20 bg-background/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Exclusive Deals
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Check out these limited-time offers from our exhibitors.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {promotions.map((promo) => {
                const image = findImage(promo.imageId);
                return (
                  <Card key={promo.id} className="glassmorphism flex flex-col group overflow-hidden">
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
                );
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
