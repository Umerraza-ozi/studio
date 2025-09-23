
'use client';

import { Header } from '@/app/page-components/header';
import { Footer } from '@/app/page-components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Check, Star, ArrowLeft, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { findImage } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Link from 'next/link';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  companyName: z.string().min(1, 'Company name is required'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  productInterest: z.string().min(1, 'Please select a product'),
  eventPlanning: z.string().min(1, 'Please select an event type'),
  agree: z.boolean().refine((val) => val === true, {
    message: 'You must agree to receive communications',
  }),
});

type FormData = z.infer<typeof formSchema>;

const awardBadges = [
    { name: 'Leader', imageId: 'final-award-8' },
    { name: 'High Performer', imageId: 'final-award-9' },
    { name: 'Best Relationship', imageId: 'final-award-6' },
    { name: 'Best Support', imageId: 'final-award-7' },
    { name: 'Momentum Leader', imageId: 'customer-award-3' },
];

const companyLogos = [
    { name: 'Unilever', imageId: 'logo-unilever' },
    { name: 'Teradata', imageId: 'customer-logo-5' },
    { name: 'Salesforce', imageId: 'logo-salesforce' },
    { name: 'SAP', imageId: 'logo-sap' },
    { name: 'P&G', imageId: 'customer-logo-2' },
    { name: 'Nestle', imageId: 'logo-nestle' },
    { name: 'Yale University', imageId: 'logo-cornell' },
    { name: 'Abbott', imageId: 'logo-abbott' },
    { name: 'T-Mobile', imageId: 'logo-t-mobile' },
    { name: 'Microsoft', imageId: 'logo-microsoft' },
    { name: 'Amazon', imageId: 'logo-amazon' },
];

const testimonials = [
  {
    logoId: 'customer-logo-1',
    quote: "Our account manager was fantastic. He was quick to respond, helpful, and knowledgeable both during the implementation phase and during our initial event. The platform was user-friendly and visually appealing. It is a great platform to bring all of our employees together in one place.",
    avatarId: 'live-1',
    name: 'Mary Groover',
    title: 'Wellness and Communications Manager',
    company: 'Randstad USA',
  },
  {
    logoId: 'customer-logo-2',
    quote: "I highly recommend ExpoVerse. From the moment of engagement, I was supported through a well-developed and communicated process using a high-quality product. One of our attendees reported, “the virtual events platform was particularly well done - the next best thing to being there”.",
    avatarId: 'live-3',
    name: 'Jane Powles',
    title: 'Executive Officer',
    company: 'NSW Science Teachers Association',
  },
  {
    logoId: 'customer-logo-3',
    quote: "With ExpoVerse virtual ecosystem, we achieved much stronger customer engagement - providing more of an “in-person” feel, enabling attendees to self-select which sessions they'd like to attend and providing them the opportunity to interact in real-time with presenters, staff, and other attendees.",
    avatarId: 'live-2',
    name: 'Ben Huyard',
    title: 'Associate Marketing Manager',
    company: 'Sage',
  },
];


export default function RequestDemoPage() {
  const demoImage = findImage('why-expoverse-hero-2');
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      companyName: '',
      phoneNumber: '',
      productInterest: '',
      eventPlanning: '',
      agree: false,
    },
  });

  const onSubmit = (data: FormData) => {
    console.log(data);
    toast({
        title: "Demo Request Submitted!",
        description: "Thank you! We'll be in touch with you shortly.",
      });
    form.reset();
  };

  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        <div className="bg-gradient-to-r from-background to-pink-500/10">
          <section className="container mx-auto px-4 py-16 md:py-24">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-foreground">
                <h1 className="text-4xl md:text-5xl font-bold font-headline mb-6">
                  Get a Personalized Demo & Pricing.
                </h1>
                <ul className="space-y-4 text-lg">
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>Receive a customized quote for your event(s).</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      Get a free personalized demo of all ExpoVerse features.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-500 mr-3 mt-1 flex-shrink-0" />
                    <span>
                      Get answers for queries related to your unique event
                      requirements.
                    </span>
                  </li>
                </ul>
                <div className="mt-8">
                  {demoImage && (
                    <Image
                      src={demoImage.imageUrl}
                      alt="ExpoVerse Platform Collage"
                      width={600}
                      height={400}
                      className="rounded-lg shadow-xl"
                      data-ai-hint={demoImage.imageHint}
                    />
                  )}
                </div>
              </div>
              <div className="bg-card p-8 rounded-2xl shadow-2xl">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First name*</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last name*</FormLabel>
                            <FormControl>
                              <Input {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email*</FormLabel>
                          <FormControl>
                            <Input type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company name*</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phoneNumber"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone number*</FormLabel>
                          <FormControl>
                            <Input type="tel" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="productInterest"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>What product are you interested in?*</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Please Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="virtual">Virtual Events</SelectItem>
                              <SelectItem value="hybrid">Hybrid Events</SelectItem>
                              <SelectItem value="in-person">In-Person Events</SelectItem>
                              <SelectItem value="all">All Products</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="eventPlanning"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>What kind of event are you planning?*</FormLabel>
                          <Select
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Please Select" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="conference">Conference</SelectItem>
                              <SelectItem value="trade-show">Trade Show</SelectItem>
                              <SelectItem value="job-fair">Job Fair</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                        control={form.control}
                        name="agree"
                        render={({ field }) => (
                            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                                <FormLabel>
                                I agree to receive communications from ExpoVerse LLC.
                                </FormLabel>
                                <FormMessage />
                            </div>
                            </FormItem>
                        )}
                    />
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-lg hover:from-orange-600 hover:to-pink-600"
                    >
                      Request a Demo
                    </Button>
                  </form>
                </Form>
              </div>
            </div>
          </section>
        </div>

        <section className="py-20 bg-background">
          <div className="container mx-auto px-4 text-center">
            <div className="flex flex-wrap justify-center items-center gap-4 mb-8">
              <Card className="p-3 flex items-center gap-2">
                  <Image src="https://picsum.photos/seed/sf/32/32" alt="SourceForge" width={24} height={24} />
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">4.8/5</span>
              </Card>
               <Card className="p-3 flex items-center gap-2">
                  <Image src="https://picsum.photos/seed/g2/32/32" alt="G2" width={24} height={24} />
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">4.7/5</span>
              </Card>
              {awardBadges.map((badge, index) => {
                const image = findImage(badge.imageId);
                return (
                  <Card key={index} className="p-3">
                    {image && <Image src={image.imageUrl} alt={badge.name} width={100} height={40} data-ai-hint="award badge" />}
                  </Card>
                )
              })}
            </div>

            <p className="text-lg text-muted-foreground mb-12">ExpoVerse Has Connected Over 58,000 Exhibitors With 48 Million+ Visitors.</p>

            <div className="flex flex-wrap justify-center items-center gap-8 mb-20">
                {companyLogos.map(logo => {
                    const image = findImage(logo.imageId);
                    return image ? (
                        <Image key={logo.name} src={image.imageUrl} alt={logo.name} width={120} height={40} className="object-contain" data-ai-hint={image.imageHint} />
                    ) : null;
                })}
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">
              Join the Ranks of Our Satisfied G2 Customers!
            </h2>
            
            <Carousel opts={{ loop: true }} className="relative">
              <CarouselContent>
                {testimonials.map((testimonial, index) => {
                   const logo = findImage(testimonial.logoId);
                   const avatar = findImage(testimonial.avatarId);
                  return(
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-4">
                      <Card className="h-full text-left p-8 space-y-6">
                        {logo && <Image src={logo.imageUrl} alt={testimonial.company} width={100} height={40} className="mb-4" data-ai-hint={logo.imageHint} />}
                        <p className="text-muted-foreground flex-grow">"{testimonial.quote}"</p>
                        <div className="flex items-center gap-4">
                          {avatar && <Avatar>
                            <AvatarImage src={avatar.imageUrl} alt={testimonial.name} data-ai-hint={avatar.imageHint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                          </Avatar>}
                          <div>
                            <p className="font-bold">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </CarouselItem>
                )})}
              </CarouselContent>
              <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2" />
              <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2" />
            </Carousel>

            <div className="mt-12">
               <Button size="lg" asChild className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-lg hover:from-orange-600 hover:to-pink-600">
                <Link href="/request-demo">Request a Quote</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
