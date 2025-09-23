




import { Header } from '@/app/page-components/header';
import { Footer } from '@/app/page-components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { findImage } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Quote, ChevronRight, ArrowLeft, ArrowRight, Star, CheckCircle, Shield, Users, Zap, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { testimonials, productTours, moreCustomerLogos, footerLinks } from '@/lib/shared-data';


const trustedLogos = [
  { id: 'g2-momentum-leader', name: 'Momentum Leader', imageId: 'g2-momentum-leader' },
  { id: 'g2-leader', name: 'Leader', imageId: 'g2-leader' },
  { id: 'g2-high-performer', name: 'High Performer', imageId: 'g2-high-performer' },
  { id: 'g2-best-relationship', name: 'Best Relationship', imageId: 'g2-best-relationship' },
  { id: 'g2-best-support', name: 'Best Support', imageId: 'g2-best-support' },
  { id: 'gartner-peer-insights', name: 'Gartner Peer Insights', imageId: 'gartner-peer-insights' },
];

const trustedCompanyLogos = [
  { id: 'logo-sap', name: 'SAP', imageId: 'logo-sap' },
  { id: 'logo-nestle', name: 'Nestle', imageId: 'logo-nestle' },
  { id: 'logo-cornell', name: 'Cornell University', imageId: 'logo-cornell' },
  { id: 'logo-abbott', name: 'Abbott', imageId: 'logo-abbott' },
  { id: 'logo-t-mobile', name: 'T-Mobile', imageId: 'logo-t-mobile' },
  { id: 'logo-salesforce', name: 'Salesforce', imageId: 'logo-salesforce' },
  { id: 'logo-unilever', name: 'Unilever', imageId: 'logo-unilever' },
  { id: 'logo-amazon', name: 'Amazon', imageId: 'logo-amazon' },
  { id: 'logo-harbor-wholesale', name: 'Harbor Wholesale', imageId: 'logo-harbor-wholesale' },
  { id: 'logo-microsoft', name: 'Microsoft', imageId: 'logo-microsoft' },
];


const standOutFeatures = [
    { icon: CheckCircle, title: 'All-in-one' },
    { icon: Zap, title: 'Self-service' },
    { icon: Shield, title: 'Enterprise-ready' },
    { icon: Users, title: 'Exceptional Support' },
    { icon: Star, title: 'Ease of use' },
    { icon: Target, title: 'Highly customizable' },
];

const finalAwards = [
  { id: 'final-award-1', name: 'GetApp', imageId: 'final-award-1' },
  { id: 'final-award-2', name: 'Review Madness', imageId: 'final-award-2' },
  { id: 'final-award-3', name: 'Capterra', imageId: 'final-award-3' },
  { id: 'final-award-4', name: 'Software Advice', imageId: 'final-award-4' },
  { id: 'final-award-5', name: 'Gartner', imageId: 'final-award-5' },
  { id: 'final-award-6', name: 'Partner', imageId: 'final-award-6' },
  { id: 'final-award-7', name: 'SourceForge', imageId: 'final-award-7' },
  { id: 'final-award-8', name: 'G2 High Performer', imageId: 'final-award-8' },
  { id: 'final-award-9', name: 'G2 Best Support', imageId: 'final-award-9' },
];


const FatFooter = () => {
  return (
    <section className="bg-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1 */}
          <div>
            <h3 className="font-bold text-lg mb-4">Core Products</h3>
            <ul className="space-y-2">
              {footerLinks['Core Products'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
            <h3 className="font-bold text-lg mt-8 mb-4">Features</h3>
            <ul className="space-y-2">
              {footerLinks['Features'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
          </div>
          {/* Column 2 */}
          <div>
            <h3 className="font-bold text-lg mb-4">Solutions</h3>
            <h4 className="font-semibold mb-2">In-Person Solutions</h4>
            <ul className="space-y-2">
              {footerLinks['In-Person Solutions'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
            <h4 className="font-semibold mt-6 mb-2">Virtual Solutions</h4>
            <ul className="space-y-2">
              {footerLinks['Virtual Solutions'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
          </div>
          {/* Column 3 */}
          <div>
            <h3 className="font-bold text-lg mb-4">Industries</h3>
            <ul className="space-y-2">
              {footerLinks['Industries'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
            <h3 className="font-bold text-lg mt-8 mb-4">Resources</h3>
            <ul className="space-y-2">
              {footerLinks['Resources'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
          </div>
          {/* Column 4 */}
          <div>
            <h3 className="font-bold text-lg mb-4">Company</h3>
            <ul className="space-y-2">
              {footerLinks['Company'].map(link => (
                <li key={link}><Link href="#" className="text-muted-foreground hover:text-primary">{link}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};


export default function WhyExpoVersePage() {
    const heroImage = findImage('why-expoverse-hero-2');
    const planningImage1 = findImage('planning-1');
    const planningImage2 = findImage('planning-2');
    const planningImage3 = findImage('planning-3');
    const whyHostVideoThumb = findImage('promo-4');
    const customerSupport = findImage('customer-support');
    const security = findImage('security');
    const epicExperiences = findImage('live-3');
    const customersWorldwide = findImage('customers-worldwide');

  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 bg-background/50">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
                Why ExpoVerse?
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                We empower organizations of all sizes to host engaging virtual, hybrid and in-person events to achieve their goals. All from a single platform.
              </p>
              <div className="flex items-center gap-6 mt-8">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Request a Demo
                </Button>
                <Button variant="link" className="text-accent hover:text-accent/90 text-lg font-semibold">
                    Contact Sales <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
            <div>
                {heroImage && (
                    <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        width={600}
                        height={450}
                        className="rounded-lg shadow-lg"
                        data-ai-hint={heroImage.imageHint}
                    />
                )}
            </div>
          </div>
        </section>

        {/* Trusted by top organizations Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-2xl font-bold mb-8">Trusted by top organizations &amp; recognized on G2</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="flex flex-wrap justify-center items-center gap-4">
                    {trustedLogos.map(award => {
                        const image = findImage(award.imageId);
                        return image ? (
                        <div key={award.id} className="flex justify-center items-center h-28">
                            <Image
                            src={image.imageUrl}
                            alt={award.name}
                            width={120}
                            height={120}
                            className="object-contain"
                            data-ai-hint={image.imageHint}
                            />
                        </div>
                        ) : null;
                    })}
                </div>
                 <div className="grid grid-cols-3 sm:grid-cols-5 gap-8 items-center">
                    {trustedCompanyLogos.map(logo => {
                        const image = findImage(logo.imageId);
                        return image ? (
                        <div key={logo.id} className="flex justify-center items-center">
                            <Image
                            src={image.imageUrl}
                            alt={logo.name}
                            width={120}
                            height={40}
                            className="object-contain"
                            data-ai-hint={image.imageHint}
                            />
                        </div>
                        ) : null;
                    })}
                </div>
            </div>
          </div>
        </section>

        {/* Planning Section */}
        <section className="py-24 bg-background/50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">
                        ExpoVerse Helps Planning Virtual, Hybrid and In-Person Events Become
                    </h2>
                    <p className="mt-3 text-lg text-muted-foreground">
                        Showcase your brand and generate qualified leads. Host an event for your global audience and deliver an exceptional experience.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="space-y-4">
                        <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-4">
                            <AccordionItem value="item-1" className="bg-card p-4 rounded-lg border-b-0">
                                <AccordionTrigger className="font-bold text-lg hover:no-underline">One-Stop Event Management Solution</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground pt-2">
                                ExpoVerse connects your virtual, hybrid, and in-person tools for a cohesive event and offers support throughout - from registrations to badge printing to virtual experiences to post-event analytics. We can fully integrate with your tech stack and provide unmatched value for all your event management needs.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        <Accordion type="single" collapsible className="w-full space-y-2">
                            <AccordionItem value="item-2" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Complete Event &amp; Solution Customization</AccordionTrigger>
                                <AccordionContent>
                                    Create fully branded event experiences with customizable registration pages, event websites, and virtual environments. Tailor every detail to match your brand's identity.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Unmatched Experiences for Virtual Attendees</AccordionTrigger>
                                <AccordionContent>
                                    Engage your remote audience with immersive 3D virtual venues, interactive booths, live-streamed sessions with Q&A, and advanced networking tools like smart matchmaking.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Integrated Onsite Attendee Experience</AccordionTrigger>
                                <AccordionContent>
                                    For hybrid and in-person events, our mobile app provides seamless navigation, scheduling, and networking. Features like QR code check-in and lead capture simplify onsite logistics.
                                </AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-5" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Event-Driven Audience Intelligence</AccordionTrigger>
                                <AccordionContent>
                                    Gain valuable insights with comprehensive analytics. Track attendee engagement, booth traffic, session popularity, and lead generation to measure your event's ROI.
                                </AccordionContent>
                            </AccordionItem>
                             <AccordionItem value="item-6" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Low Learning Curve</AccordionTrigger>
                                <AccordionContent>Our platform is designed to be intuitive and user-friendly for both organizers and attendees, ensuring a smooth and hassle-free event experience for everyone involved.</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-7" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">World-Class Customer Support</AccordionTrigger>
                                <AccordionContent>From initial planning to post-event analysis, our dedicated support team is available 24/7 to assist you, ensuring your event is a resounding success.</AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        <Button variant="link" className="text-accent hover:text-accent/90 px-0 font-semibold">
                            See All Features <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                    </div>
                    <div className="grid grid-cols-2 grid-rows-2 gap-4 h-[500px]">
                        {planningImage1 && <div className="col-span-1 row-span-2 relative"><Image src={planningImage1.imageUrl} alt={planningImage1.description} fill objectFit="cover" className="rounded-lg" data-ai-hint={planningImage1.imageHint}/></div>}
                        {planningImage2 && <div className="col-span-1 row-span-1 relative"><Image src={planningImage2.imageUrl} alt={planningImage2.description} fill objectFit="cover" className="rounded-lg" data-ai-hint={planningImage2.imageHint}/></div>}
                        {planningImage3 && <div className="col-span-1 row-span-1 relative"><Image src={planningImage3.imageUrl} alt={planningImage3.description} fill objectFit="cover" className="rounded-lg" data-ai-hint={planningImage3.imageHint}/></div>}
                    </div>
                </div>
            </div>
        </section>

        {/* Why vFairs Stands Out Section */}
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Why ExpoVerse Stands Out For Its Customers</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
                See what makes us the leading virtual, in-person and hybrid events platform.
                </p>
                {whyHostVideoThumb && (
                    <div className="relative max-w-4xl mx-auto">
                        <Image 
                            src={whyHostVideoThumb.imageUrl}
                            alt="Why host events with ExpoVerse"
                            width={1000}
                            height={562}
                            className="rounded-lg shadow-lg"
                            data-ai-hint={whyHostVideoThumb.imageHint}
                        />
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-lg">
                            <Button variant="ghost" size="icon" className="w-20 h-20 bg-white/30 hover:bg-white/50 backdrop-blur-sm rounded-full">
                                <ChevronRight className="w-12 h-12 text-white" />
                            </Button>
                        </div>
                    </div>
                )}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
                    {standOutFeatures.map(feature => (
                        <div key={feature.title} className="flex flex-col items-center gap-2">
                            <feature.icon className="w-10 h-10 text-primary"/>
                            <p className="font-semibold">{feature.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Out Of This World Customer Support */}
        <section className="py-24 bg-background/50">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Out Of This World Customer Support</h2>
                    <p className="text-lg text-muted-foreground mb-6">Our dedicated event success team is with you every step of the way to ensure your event runs smoothly.</p>
                    <Button variant="link" className="text-accent hover:text-accent/90 text-lg font-semibold px-0">
                        See All Customer Stories <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
                <div className="relative flex justify-center items-center">
                    {customerSupport && (
                        <Image
                            src={customerSupport.imageUrl}
                            alt={customerSupport.description}
                            width={400}
                            height={400}
                            className="rounded-full shadow-lg"
                            data-ai-hint={customerSupport.imageHint}
                        />
                    )}
                </div>
            </div>
        </section>
        
        {/* Where Security Meets Section */}
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                 <div className="relative flex justify-center items-center">
                    {security && (
                        <Image
                            src={security.imageUrl}
                            alt={security.description}
                            width={500}
                            height={400}
                            className="rounded-lg shadow-lg"
                            data-ai-hint={security.imageHint}
                        />
                    )}
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Where Security Meets Seamless Event Experiences</h2>
                    <p className="text-lg text-muted-foreground mb-6">Data privacy, accessibility, and security are at the core of our business. We ensure that your data is safe and your events are accessible to everyone.</p>
                    <Button variant="link" className="text-accent hover:text-accent/90 text-lg font-semibold px-0">
                        Learn More <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </div>
        </section>

        {/* Epic Event Experiences */}
        <section className="py-24 bg-background/50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">
                        Epic Event Experiences for Audiences of All Sizes
                    </h2>
                    <p className="mt-3 text-lg text-muted-foreground">
                        Host Conferences, Job Fairs, Product Launches, Sales &amp; More
                    </p>
                </div>
                 <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div className="space-y-4">
                        <Accordion type="single" collapsible defaultValue="item-1" className="w-full space-y-4">
                            <AccordionItem value="item-1" className="bg-card p-4 rounded-lg border-b-0">
                                <AccordionTrigger className="font-bold text-lg hover:no-underline">Easy Event Registrations, Smooth Check-ins</AccordionTrigger>
                                <AccordionContent className="text-muted-foreground pt-2">
                                Gather attendee registrations with bespoke landing pages, then print and scan custom badges in real-time to seamlessly check in registered attendees.
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        <Accordion type="single" collapsible className="w-full space-y-2">
                            <AccordionItem value="item-2" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Immersive Virtual Event Platform</AccordionTrigger>
                                <AccordionContent>Engage your virtual audience with stunning 3D environments, animated avatars, and interactive virtual booths that mimic a real-world experience.</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-3" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Onsite Services & Innovative Mobile App</AccordionTrigger>
                                <AccordionContent>Bridge the gap between physical and virtual with our powerful mobile app. Features include live maps, schedules, networking, and real-time notifications for all attendees.</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-4" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Unique Networking Features</AccordionTrigger>
                                <AccordionContent>Foster meaningful connections with AI-powered matchmaking, breakout rooms, spatial audio chat, and integrated video conferencing tools for both virtual and in-person attendees.</AccordionContent>
                            </AccordionItem>
                            <AccordionItem value="item-5" className="bg-card/50 p-3 rounded-lg border-b-0">
                                <AccordionTrigger className="font-semibold text-md hover:no-underline">Event Marketing Tools</AccordionTrigger>
                                <AccordionContent>Promote your event effectively with our built-in email marketing tools, social media integration, and customizable landing pages to drive registrations and attendance.</AccordionContent>
                            </AccordionItem>
                        </Accordion>
                        <Button variant="link" className="text-accent hover:text-accent/90 px-0 font-semibold">
                            See All Features <ChevronRight className="ml-1 h-4 w-4" />
                        </Button>
                    </div>
                     <div className="relative min-h-[400px]">
                        {epicExperiences && <Image src={epicExperiences.imageUrl} alt={epicExperiences.description} fill objectFit="cover" className="rounded-lg" data-ai-hint={epicExperiences.imageHint}/>}
                    </div>
                </div>
            </div>
        </section>

        {/* Customers Worldwide */}
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
                 <div className="relative flex justify-center items-center">
                    {customersWorldwide && (
                        <Image
                            src={customersWorldwide.imageUrl}
                            alt={customersWorldwide.description}
                            width={500}
                            height={500}
                            className="rounded-lg shadow-lg"
                            data-ai-hint={customersWorldwide.imageHint}
                        />
                    )}
                </div>
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Customers Worldwide Trust Us With Their Events</h2>
                    <p className="text-lg text-muted-foreground mb-6">From Fortune 500 companies to startups, organizations of all sizes trust ExpoVerse to power their most important events.</p>
                    <Button variant="link" className="text-accent hover:text-accent/90 text-lg font-semibold px-0">
                        View Customer Stories <ChevronRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </div>
        </section>

        {/* Want to Learn More? */}
        <section className="py-24 bg-background/50">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">Want To Learn More?</h2>
                        <p className="text-muted-foreground text-lg mb-8">
                            Our team of experts is here to help you see all the possibilities of a vFairs event. Request a demo, or browse our thought leadership to see more!
                        </p>
                        <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold hover:from-orange-600 hover:to-pink-600">
                            Request A Demo
                        </Button>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-8">
                        <Card className="p-6 bg-card">
                            <h3 className="font-bold text-lg mb-2">See What's Possible</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Discover how to plan your best virtual, in-person, or hybrid event yet, be inspired by our customer stories, and read industry insights from our blog!
                            </p>
                            <Button variant="link" className="p-0 text-accent font-semibold">
                                Read Our Blogs <ChevronRight className="ml-1 h-4 w-4" />
                            </Button>
                        </Card>
                        <Card className="p-6 bg-card">
                             <h3 className="font-bold text-lg mb-2">Want More Information?</h3>
                            <p className="text-muted-foreground text-sm mb-4">
                                Contact our sales team today to learn more about how vFairs can help you drive results with a custom event.
                            </p>
                            <Button variant="link" className="p-0 text-accent font-semibold">
                                Contact Us <ChevronRight className="ml-1 h-4 w-4" />
                            </Button>
                        </Card>
                    </div>
                </div>
            </div>
        </section>


        {/* Customer Success Stories */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-center mb-4">
              Customer <span className="text-primary">Success Stories</span>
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
                More Customer Stories
              </Button>
            </div>
          </div>
        </section>

        {/* Live Product Demo Section */}
        <section className="py-24 bg-background/5">
          <div className="container mx-auto px-4 text-center">
            <p className="text-primary font-semibold">ExpoVerse Product Tour</p>
            <h2 className="text-3xl md:text-4xl font-bold font-headline mt-2">Experience Live Product Demo</h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
              A Seamless Demo of All ExpoVerse products - Transforming Event Industry Through Intuitive Solutions
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
              {productTours.map((tour, index) => {
                const image = findImage(tour.imageId);
                return (
                  <Card key={index} className="bg-card overflow-hidden group">
                     {image && (
                      <div className="overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={tour.title}
                          width={600}
                          height={400}
                          className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                     )}
                     <div className="p-6">
                        <p className="text-sm text-muted-foreground">Product Tour</p>
                        <h3 className="text-xl font-bold mt-2">{tour.title}</h3>
                        <Button variant="link" className="text-accent hover:text-accent/90 mt-4 px-0">
                          Start Product Tour <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                     </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Another Customer Success Logos Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">
              How Customers Trust ExpoVerse For All Their Event Needs
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
              {moreCustomerLogos.map(logo => {
                const image = findImage(logo.imageId);
                return image ? (
                  <div key={logo.id} className="flex justify-center items-center h-16">
                    <Image
                      src={image.imageUrl}
                      alt={logo.name}
                      width={120}
                      height={40}
                      className="mx-auto object-contain"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                ) : <div key={logo.id} className="h-16 flex justify-center items-center font-semibold text-muted-foreground">{logo.name}</div>;
              })}
            </div>
          </div>
        </section>

        {/* Final Awards Section */}
        <section className="py-24 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold font-headline mb-12">
              Revolutionize Your Events with the Top-Rated Hybrid, In-Person and Virtual Events Platform
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-8">
              {finalAwards.map(award => {
                const image = findImage(award.imageId);
                return image ? (
                  <div key={award.id} className="flex justify-center items-center h-24">
                    <Image
                      src={image.imageUrl}
                      alt={award.name}
                      width={120}
                      height={120}
                      className="object-contain"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                ) : null;
              })}
            </div>
            <div className="mt-16">
              <Button size="lg" className="bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold text-lg hover:from-orange-600 hover:to-pink-600">
                Get a Personalized Demo
              </Button>
            </div>
          </div>
        </section>

        <FatFooter />
      </main>
      <Footer />
    </div>
  );
}
