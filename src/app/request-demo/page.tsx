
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
import { Check } from 'lucide-react';
import { findImage } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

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
      </main>
      <Footer />
    </div>
  );
}
