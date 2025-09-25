import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { companies, findImage } from '@/lib/data';
import { SectionHeader } from './section-header';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CompanyDirectory() {
  return (
    <section className="py-16 sm:py-24 bg-background/50">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Company Directory"
          description="Discover innovative companies and groundbreaking technologies."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {companies.map((company) => {
            const image = findImage(company.logoId);
            return (
              <Card
                key={company.id}
                className="glassmorphism hover:border-primary/50 transition-colors duration-300 group"
              >
                <CardContent className="p-6 text-center flex flex-col items-center">
                  {image && (
                    <div className="w-24 h-24 rounded-full bg-background/50 flex items-center justify-center mb-4 border-2 border-transparent group-hover:border-primary transition-colors duration-300">
                      <Image
                        src={image.imageUrl}
                        alt={`${company.name} Logo`}
                        width={80}
                        height={80}
                        className="rounded-full"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-bold font-headline text-primary-foreground">{company.name}</h3>
                  <p className="text-muted-foreground mt-2 text-sm flex-grow">{company.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="text-primary border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_2px_hsl(var(--primary))]">
            View Full Directory <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
