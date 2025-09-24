
'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { findImage } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const tabs = [
    { value: 'registration', label: 'Registration' },
    { value: 'landing-page', label: 'Landing Page' },
    { value: 'email-marketing', label: 'Email Marketing' },
    { value: 'mobile-app', label: 'Mobile App' },
    { value: 'virtual-platform', label: 'Virtual Platform' },
    { value: 'lead-capture', label: 'Lead Capture' },
    { value: 'badge-printing', label: 'Badge Printing' },
    { value: 'check-in', label: 'Check-in' },
];

export function FlexiblePlatform() {
    const registrationUi = findImage('registration-ui');
    const ticketUi = findImage('ticket-ui');
    
    return (
        <section className="py-20 bg-background text-center">
            <div className="container mx-auto px-4">
                <h2 className="text-4xl md:text-5xl font-bold font-headline mb-4">
                    A Flexible Platform Built For Any Type Of Event
                </h2>
                <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
                    Host any event you can dream of with flexible event apps, virtual events, badge printing, event registration, and experience dedicated support that goes above and beyond every time.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4 max-w-2xl mx-auto">
                    <Input type="email" placeholder="Your Work Email*" className="text-base" />
                    <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 w-full sm:w-auto">Request Demo</Button>
                     <Button variant="link" className="text-accent hover:text-accent/90 text-base font-semibold w-full sm:w-auto justify-center">
                        Watch vFairs in Action <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>

                <Tabs defaultValue="registration" className="mt-12 w-full">
                    <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 h-auto">
                        {tabs.map(tab => (
                            <TabsTrigger key={tab.value} value={tab.value} className="text-xs sm:text-sm py-2">
                                {tab.label}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    
                    <TabsContent value="registration">
                        <Card className="mt-6 p-8 bg-card/50">
                            {registrationUi && ticketUi && (
                                <>
                                <div className="relative">
                                    <Image
                                        src={registrationUi.imageUrl}
                                        alt="Registration Platform UI"
                                        width={1000}
                                        height={600}
                                        className="rounded-lg shadow-lg"
                                        data-ai-hint={registrationUi.imageHint}
                                    />
                                    <div className="absolute right-[-5%] top-[10%] w-[40%]">
                                         <Image
                                            src={ticketUi.imageUrl}
                                            alt="Ticket Selection UI"
                                            width={400}
                                            height={500}
                                            className="rounded-lg shadow-2xl border-4 border-background"
                                            data-ai-hint={ticketUi.imageHint}
                                        />
                                    </div>
                                </div>
                                <div className="mt-12 grid md:grid-cols-2 gap-8 text-left">
                                    <div>
                                        <h3 className="font-bold text-lg text-primary">Drag and Drop Registration Form Builder</h3>
                                        <p className="text-muted-foreground mt-2">Drag-and-drop custom form fields to create your event registration.</p>
                                    </div>
                                    <div>
                                         <h3 className="font-bold text-lg text-primary">Attendee Registration & Ticketing</h3>
                                        <p className="text-muted-foreground mt-2">Registrants can fill in their information and purchase tickets from your event landing page.</p>
                                    </div>
                                </div>
                                </>
                            )}
                        </Card>
                    </TabsContent>
                     {tabs.filter(t => t.value !== 'registration').map(tab => (
                        <TabsContent key={tab.value} value={tab.value}>
                            <Card className="mt-6 p-8 bg-card/50 min-h-[400px] flex items-center justify-center">
                                <p className="text-muted-foreground text-2xl font-bold">Content for {tab.label}</p>
                            </Card>
                        </TabsContent>
                    ))}
                </Tabs>
            </div>
        </section>
    );
}
