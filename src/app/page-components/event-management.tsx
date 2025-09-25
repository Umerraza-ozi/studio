
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { findImage } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    title: 'Event Registration & Ticketing',
    description: 'Launch custom-branded landing pages optimized to capture attendee registrations & payments.',
    imageId: 'event-management-1',
  },
  {
    title: 'Virtual Events & Webinars',
    description: 'Amaze online attendees with an immersive 3D experience. Engage them with webinars, exhibit halls, networking, gamification & more.',
    imageId: 'virtual-events-webinars',
  },
  {
    title: 'Exhibitor & Sponsor Portal',
    description: 'Give your exhibitors and sponsors their own space to handle their content, track their meetings, and connect with attendees.',
    imageId: 'exhibitor-sponsor-portal',
  },
  {
    title: 'Speaker & Abstract Management',
    description: 'Capture abstract submissions, configure review workflows, build agendas, and let speakers handle their profiles and schedules in one place.',
    imageId: 'speaker-abstract-management',
  },
  {
    title: 'Event Apps & Lead Capture',
    description: "Elevate your attendees' onsite experience with branded mobile apps optimized for lead capture and networking.",
    imageId: 'event-management-2',
  },
  {
    title: 'Badge Printing & Check-In Apps',
    description: 'Simplify your onsite processes with instant badge printing, easy check-in apps/kiosks, and facial recognition.',
    imageId: 'event-management-3',
  },
];

export function EventManagement() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold font-headline">
            Easy <span className="text-primary">Event Management Software</span> That Helps Plan, Manage, And Host Events, Stress-Free.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From event registration to analytics & from a stunning virtual platform to onsite solutions, ExpoVerse has got you covered.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {features.map((feature, index) => {
            const image = findImage(feature.imageId);
            return (
              <Card key={index} className="bg-card overflow-hidden group">
                {image && (
                  <div className="overflow-hidden relative">
                    <Image
                      src={image.imageUrl}
                      alt={feature.title}
                      width={600}
                      height={400}
                      className="w-full object-cover aspect-[4/3] transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold flex items-center justify-between">
                    {feature.title}
                    <Link href="#" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowRight className="w-6 h-6 text-primary" />
                    </Link>
                  </h3>
                  <p className="text-muted-foreground mt-2">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
