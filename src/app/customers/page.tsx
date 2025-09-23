
import { Header } from '@/app/page-components/header';
import { Footer } from '@/app/page-components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { findImage } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Quote, ChevronRight } from 'lucide-react';

const awards = [
  { id: 'award-1', name: 'G2 Leader', imageId: 'customer-award-1' },
  { id: 'award-2', name: 'Users Love Us', imageId: 'customer-award-2' },
  { id: 'award-3', name: 'Momentum Leader', imageId: 'customer-award-3' },
  { id: 'award-4', name: 'High Performer', imageId: 'customer-award-4' },
];

const customerLogos = [
  { id: 'logo-1', name: 'Company A', imageId: 'customer-logo-1' },
  { id: 'logo-2', name: 'Company B', imageId: 'customer-logo-2' },
  { id: 'logo-3', name: 'Company C', imageId: 'customer-logo-3' },
  { id: 'logo-4', name: 'Company D', imageId: 'customer-logo-4' },
  { id: 'logo-5', name: 'Company E', imageId: 'customer-logo-5' },
  { id: 'logo-6', name: 'Company F', imageId: 'customer-logo-6' },
  { id: 'logo-7', name: 'Company G', imageId: 'customer-logo-2' },
  { id: 'logo-8', name: 'Company H', imageId: 'customer-logo-3' },
  { id: 'logo-9', name: 'Company I', imageId: 'customer-logo-4' },
  { id: 'logo-10', name: 'Company J', imageId: 'customer-logo-5' },
  { id: 'logo-11', name: 'Company K', imageId: 'customer-logo-6' },
  { id: 'logo-12', name: 'Company L', imageId: 'customer-logo-1' },
];

const testimonials = [
  {
    quote: "ExpoVerse transformed our virtual events. The engagement was incredible!",
    name: "John Smith",
    title: "CEO, Tech Innovators",
    avatarId: "live-2"
  },
  {
    quote: "A seamless and intuitive platform. Our attendees loved it.",
    name: "Maria Garcia",
    title: "Events Director, Global Connect",
    avatarId: "live-3"
  },
  {
    quote: "The best virtual event platform we've ever used. Highly recommended!",
    name: "David Chen",
    title: "Marketing Head, Future Forward",
    avatarId: "live-4"
  },
];


const stats = [
  { value: '20M+', label: 'Attendees' },
  { value: '150+', label: 'Countries' },
  { value: '50+', label: 'Languages' },
  { value: '300K+', label: 'Hours of Video Streamed' },
]

const regions = ['All Regions', 'USA', 'Canada', 'EU', 'Pacific', 'South East Asia', 'Middle East', 'Africa', 'Saudi Arabia'];
const industries = ['All Industries', 'Non-Profit Organization Management', 'Information Technology & Services', 'Health, Wellness & Fitness', 'Education', 'Food & Beverages', 'Human Resources', 'Research', 'Publishing'];


export default function CustomersPage() {
  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Learn Why Customers Love ExpoVerse
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                We are the highest-rated virtual and hybrid event platform. Find out how we empower organizations to run unforgettable events.
              </p>
              <div className="flex items-center gap-6 mt-6">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Request a Demo
                </Button>
                <Button variant="link" className="text-accent hover:text-accent/90 text-lg font-semibold">
                  Begin Interactive Tour <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {awards.map(award => {
                const image = findImage(award.imageId);
                return (
                  <Card key={award.id} className="p-4 bg-card flex flex-col items-center justify-center text-center">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={award.name}
                        width={80}
                        height={80}
                        data-ai-hint={image.imageHint}
                      />
                    )}
                    <p className="mt-2 text-sm font-semibold">{award.name}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Logos Section */}
        <section className="py-12 bg-background/80">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-muted-foreground font-semibold">POWERED BY THE ORGANIZATIONS WE SERVE</h3>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
              {customerLogos.slice(0, 6).map(logo => {
                const image = findImage(logo.imageId);
                return image ? (
                  <Image
                    key={logo.id}
                    src={image.imageUrl}
                    alt={logo.name}
                    width={120}
                    height={40}
                    className="mx-auto"
                    data-ai-hint={image.imageHint}
                  />
                ) : null;
              })}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-4">
              Customer <span className="text-primary">Testimonials</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">Hear why our customers love us! </p>
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => {
                const avatar = findImage(testimonial.avatarId);
                return (
                  <Card key={index} className="p-8 bg-gradient-to-br from-primary/10 to-background glassmorphism">
                     <Quote className="w-10 h-10 text-primary mb-4" />
                    <p className="text-muted-foreground mb-6 flex-grow">"{testimonial.quote}"</p>
                    <div className="flex items-center">
                      {avatar && <Image src={avatar.imageUrl} alt={testimonial.name} width={40} height={40} className="rounded-full mr-4" data-ai-hint={avatar.imageHint} />}
                      <div>
                        <p className="font-bold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
            <div className="text-center mt-12">
              <Button size="lg" variant="outline" className="text-primary border-primary hover:bg-primary/10 hover:text-primary">
                More Customer videos
              </Button>
            </div>
          </div>
        </section>

        {/* Customer Success Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-4">
              Our Customers <span className="text-primary">Success</span>
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12">
              See how our customers have achieved success through ExpoVerse.
            </p>
            <div className="grid md:grid-cols-4 gap-8">
               <div className="md:col-span-1 space-y-8">
                  <div>
                    <h3 className="font-bold text-lg mb-4">Region</h3>
                    <div className="space-y-2">
                      {regions.map((region, index) => (
                        <Button key={index} variant={index === 0 ? "secondary" : "ghost"} className="w-full justify-start">
                          {region}
                        </Button>
                      ))}
                    </div>
                  </div>
                   <div>
                    <h3 className="font-bold text-lg mb-4">Industry</h3>
                    <div className="space-y-2">
                      {industries.map((industry, index) => (
                         <Button key={index} variant={index === 0 ? "secondary" : "ghost"} className="w-full justify-start text-left h-auto">
                          {industry}
                        </Button>
                      ))}
                    </div>
                  </div>
               </div>
               <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                 {customerLogos.map((logo) => {
                  const image = findImage(logo.imageId);
                  return (
                    <Card key={logo.id} className="flex flex-col items-center justify-center p-6 text-center h-48 space-y-4">
                      {image ? (
                        <Image
                          src={image.imageUrl}
                          alt={logo.name}
                          width={130}
                          height={50}
                          className="mx-auto"
                          data-ai-hint={image.imageHint}
                        />
                      ) : (
                        <div className="h-[50px] flex items-center justify-center font-bold">{logo.name}</div>
                      )}
                      <Button variant="outline" size="sm">See Case Study</Button>
                    </Card>
                  );
                })}
               </div>
            </div>
          </div>
        </section>


        {/* Stats Section */}
        <section className="py-20 bg-primary/5">
           <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
                  All-in-One Events Management Platform With An Unmatched Customer Experience
                </h2>
                <p className="text-muted-foreground">
                  Your all-in-one virtual & hybrid event platform for exceptional event experiences.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 text-center">
                  {stats.map((stat, index) => (
                    <div key={index}>
                      <p className="text-4xl font-bold text-primary">{stat.value}</p>
                      <p className="text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                  ))}
              </div>
           </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
