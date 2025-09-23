
import { Header } from '@/app/page-components/header';
import { Footer } from '@/app/page-components/footer';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { findImage } from '@/lib/data';
import { Card } from '@/components/ui/card';
import { Quote, ChevronRight, ArrowLeft, ArrowRight, Star, Triangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const awards = [
  { id: 'award-1', name: 'G2 Leader', imageId: 'customer-award-1' },
  { id: 'award-2', name: 'Users Love Us', imageId: 'customer-award-2' },
  { id: 'award-3', name: 'Momentum Leader', imageId: 'customer-award-3' },
  { id: 'award-4', name: 'High Performer', imageId: 'customer-award-4' },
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

export const moreCustomerLogos = [
  { id: 'more-logo-1', name: 'IE Business School', imageId: 'customer-logo-1' },
  { id: 'more-logo-2', name: 'Unilever', imageId: 'customer-logo-2' },
  { id: 'more-logo-3', name: 'Hilti', imageId: 'customer-logo-3' },
  { id: 'more-logo-4', name: 'Six Flags', imageId: 'customer-logo-4' },
  { id: 'more-logo-5', name: 'Teradata', imageId: 'customer-logo-5' },
  { id: 'more-logo-6', name: 'Faith Technologies', imageId: 'customer-logo-6' },
  { id: 'more-logo-7', name: 'WiCyS', imageId: 'customer-logo-1' },
  { id: 'more-logo-8', name: 'In-TAC', imageId: 'customer-logo-2' },
  { id: 'more-logo-9', name: 'American Public University', imageId: 'customer-logo-3' },
  { id: 'more-logo-10', name: 'New York University', imageId: 'customer-logo-4' },
  { id: 'more-logo-11', name: 'University of Southern Queensland', imageId: 'customer-logo-5' },
  { id: 'more-logo-12', name: 'Rasmussen College', imageId: 'customer-logo-6' },
  { id: 'more-logo-13', name: 'Miami Dade College', imageId: 'customer-logo-1' },
  { id: 'more-logo-14', name: 'Amity University', imageId: 'customer-logo-2' },
  { id: 'more-logo-15', name: 'Cambridge Education Group', imageId: 'customer-logo-3' },
  { id: 'more-logo-16', name: 'Gobe', imageId: 'customer-logo-4' },
  { id: 'more-logo-17', name: 'University of Washington', imageId: 'customer-logo-5' },
  { id: 'more-logo-18', name: 'American College of Cardiology', imageId: 'customer-logo-6' },
  { id: 'more-logo-19', name: 'Aero Crew Solutions', imageId: 'customer-logo-1' },
  { id: 'more-logo-20', name: 'Nonprofit Risk Management Center', imageId: 'customer-logo-2' },
  { id: 'more-logo-21', name: 'ReSound GN', imageId: 'customer-logo-3' },
  { id: 'more-logo-22', name: 'CRDN', imageId: 'customer-logo-4' },
  { id: 'more-logo-23', name: 'Technology Networks', imageId: 'customer-logo-5' },
  { id: 'more-logo-24', name: 'CPA.com', imageId: 'customer-logo-6' },
  { id: 'more-logo-25', name: 'Onlinepethealth', imageId: 'customer-logo-1' },
  { id: 'more-logo-26', name: 'D\'Design', imageId: 'customer-logo-2' },
  { id: 'more-logo-27', name: 'GateHouse Media', imageId: 'customer-logo-3' },
  { id: 'more-logo-28', name: 'Wolters Kluwer', imageId: 'customer-logo-4' },
  { id: 'more-logo-29', name: 'T-Mobile', imageId: 'customer-logo-5' },
  { id: 'more-logo-30', name: 'IEEE', imageId: 'customer-logo-6' },
  { id: 'more-logo-31', name: 'Ford', imageId: 'customer-logo-1' },
  { id: 'more-logo-32', name: 'Pearson', imageId: 'customer-logo-2' },
];

export const testimonials = [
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

const g2Awards = [
    { title: 'Best Relationship', category: 'Small Business', color: 'teal' },
    { title: 'Leader', category: 'Small Business', color: 'orange' },
    { title: 'Momentum Leader', category: 'Enterprise', color: 'yellow' },
    { title: 'Easiest Setup', category: 'Enterprise', color: 'blue' },
    { title: 'Highest User Adoption', category: 'Enterprise', color: 'indigo' },
    { title: 'Regional Leader', category: 'Southeast Asia', color: 'rose' },
    { title: 'Regional Leader', category: 'Canada', color: 'pink' },
    { title: 'Users Most Likely To Recommend', category: 'Enterprise', color: 'purple' },
    { title: 'Regional Leader', category: 'Europe', color: 'rose' },
    { title: 'Regional Leader', category: 'United Kingdom', color: 'pink' },
    { title: 'Leader', category: 'Enterprise', color: 'orange' },
    { title: 'High Performer', category: 'EMEA', color: 'fuchsia' },
    { title: 'Best Support', category: 'Enterprise', color: 'cyan' },
    { title: 'Leader', category: 'Mid-Market', color: 'yellow' },
    { title: 'Best Relationship', category: '', color: 'teal' },
    { title: 'Best Usability', category: 'Small Business', color: 'yellow' },
    { title: 'Easiest Setup', category: 'Small Business', color: 'blue' },
];

export const productTours = [
  {
    title: 'Virtual Event Platform',
    imageId: 'product-tour-1',
  },
  {
    title: 'Platform Backend',
    imageId: 'product-tour-2',
  },
  {
    title: 'Registration & Ticketing',
    imageId: 'product-tour-3',
  }
];

export const footerLinks = {
  'Core Products': [
    'Event Registration Software',
    'Event Ticketing Software',
    'Mobile Event App',
    'Badge Printing & Check-in',
    'Virtual Events Platform',
    'Webinar Management Platform',
    'Lead Capture App',
    'Abstract Management Software',
  ],
  'Features': [
    'Event Planning Tools',
    'Event Marketing Tools',
    'Attendee Experience',
    'Exhibitor & Sponsor Management',
    'Speaker & Abstract Management',
    'Floor Plan Builder & Seat Planner',
    'Facial Recognition Check-Ins',
    'Event Content Management',
    'Event Reporting & Analytics',
    'AI Tools',
    'Integrations',
  ],
  'In-Person Solutions': [
    'Conference',
    'Trade Shows',
    'Job Fairs (Multi-employer)',
    'Career Fairs (Single-employer)',
    'Field Marketing',
    'Sales Kickoffs',
    'Corporate Events',
    'Internal Events',
    'Fundraisers',
    'Festivals',
  ],
  'Virtual Solutions': [
    'Virtual Conference Platform',
    'Virtual Trade Show Platform',
    'Virtual Job Fairs (Multi-employer)',
    'Virtual Career Fairs (Single-employer)',
    'Virtual Education Fairs',
    'Virtual Benefits Fairs',
    'Virtual Onboarding Fairs',
  ],
  'Industries': [
    'Nonprofit Associations',
    'Event Agencies & PCOs',
    'Higher Education',
    'Information Technology',
    'Healthcare',
    'Pharmaceuticals',
    'Financial Services',
    'Retail',
  ],
  'Resources': [
    'Video Demo Library',
    'Customer Stories',
    'Product Tour',
    'Product Updates',
    'Blog',
    'Guides',
    'EpicEvents Podcast',
    'AI-powered Tools',
  ],
  'Company': [
    'Why ExpoVerse',
    'ExpoVerse Pricing',
    'Request a Demo',
    'Contact Us',
    'Our Customer Support',
    'Meet ExpoVerse at events',
    'Submit an RFP',
    'Customer Referral Program',
    'ExpoVerse Affiliate Program',
    'A/V Production Partners',
    'Careers',
  ],
};


const G2AwardCard = ({ title, category, color }: { title: string, category: string, color: string }) => {
    const colorClasses: { [key: string]: string } = {
        teal: 'border-t-teal-500',
        orange: 'border-t-orange-500',
        yellow: 'border-t-yellow-500',
        blue: 'border-t-blue-500',
        indigo: 'border-t-indigo-500',
        rose: 'border-t-rose-500',
        pink: 'border-t-pink-500',
        purple: 'border-t-purple-500',
        fuchsia: 'border-t-fuchsia-500',
        cyan: 'border-t-cyan-500',
    };

    return (
        <div className="bg-card p-3 shadow-md rounded-lg text-center border-t-4" style={{ borderColor: color }}>
            <Badge variant="outline" className="text-xs mb-2">FALL 2025</Badge>
            <p className="font-bold text-sm">{title}</p>
            <p className="text-xs text-muted-foreground uppercase">{category}</p>
        </div>
    );
};

const StarRating = ({ rating, className }: { rating: number, className?: string }) => (
  <div className={`flex gap-1 ${className}`}>
    {Array.from({ length: 5 }).map((_, i) => (
      <Star key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'}`} />
    ))}
  </div>
);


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


export default function CustomersPage() {
  const jvsLogo = findImage('customer-logo-3');
  const womanAtLaptop = findImage('live-1');
  const manInInterview = findImage('live-2');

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

        {/* JVS Toronto Testimonial Section */}
        <section className="py-24 bg-background/80">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-lg font-bold text-primary">JVS Toronto</h3>
            <h2 className="text-3xl md:text-4xl font-bold font-headline mt-2">
              Hired Top Talent On-Site And Online Through A Hybrid Job Fair
            </h2>
          </div>
          <div className="container mx-auto px-4 mt-12 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <Quote className="w-12 h-12 text-muted-foreground/50" />
              <p className="text-lg text-muted-foreground my-4">
                "Having the ability to print QR codes made the event run smoothly. We had people lining up who hadn't registered prior to the event. They would just scan the QR code and have a smooth entrance to the job fair, reducing a lot of stress on their side"
              </p>
              <Quote className="w-12 h-12 text-muted-foreground/50 ml-auto" />
              <div className="mt-8">
                <p className="font-bold text-lg">Ana Bernstein</p>
                <p className="text-muted-foreground">Director, JVS</p>
                {jvsLogo && <Image src={jvsLogo.imageUrl} alt="JVS Toronto Logo" width={100} height={40} className="mt-4" data-ai-hint={jvsLogo.imageHint}/>}
              </div>
            </div>
            <div className="relative h-96">
              {womanAtLaptop && (
                 <Image
                  src={womanAtLaptop.imageUrl}
                  alt="Woman at laptop"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg absolute top-0 left-0"
                  data-ai-hint={womanAtLaptop.imageHint}
                />
              )}
               {manInInterview && (
                 <Image
                  src={manInInterview.imageUrl}
                  alt="Man in an interview"
                  width={300}
                  height={200}
                  className="rounded-lg shadow-lg absolute bottom-0 right-0 border-4 border-background"
                   data-ai-hint={manInInterview.imageHint}
                />
              )}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 rounded-full -z-10"></div>
               <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-accent/10 rounded-lg -z-10 transform rotate-45"></div>
            </div>
          </div>
        </section>

        {/* What Our Customers Are Saying Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
              {g2Awards.map((award, index) => (
                <G2AwardCard key={index} {...award} />
              ))}
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
                What Our Customers Are Saying
              </h2>
              <p className="text-muted-foreground mb-8">
                Customer reviews from Capterra and G2
              </p>
              <div className="relative">
                <p className="text-lg text-muted-foreground italic border-l-4 border-primary pl-6">
                  "The vFairs platform made it possible for sponsors to get exposure and attendees to network with one another."
                </p>
                <div className="mt-6">
                  <p className="font-bold text-lg">Shannon T.</p>
                  <p className="text-muted-foreground">Catering and Events Sales Manager</p>
                </div>
                <div className="flex gap-4 mt-8">
                   <Button variant="outline" size="icon" className="rounded-full h-12 w-12">
                    <ArrowLeft />
                  </Button>
                  <Button variant="outline" size="icon" className="rounded-full h-12 w-12">
                    <ArrowRight />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* You Are In Good Company Section */}
        <section className="py-24 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline mb-4">
                  You Are In Good <span className="text-primary">Company!</span>
                </h2>
                <p className="text-muted-foreground mb-8">
                  Don't just take it from us. See how our customers around the globe use ExpoVerse to build stronger relationships with their audience and change the way they do business.
                </p>
                <h3 className="font-bold text-xl mb-4">Ratings And Reviews</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Ease of Use</p>
                    <StarRating rating={5} />
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">Customer Service</p>
                    <StarRating rating={5} />
                  </div>
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative w-72 h-80">
                  <div className="absolute -top-10 -left-10 w-full h-full bg-pink-200/50 rounded-full transform rotate-45 -z-1"></div>
                  <div className="absolute w-full flex justify-center -top-8">
                     <div className="bg-primary text-primary-foreground text-center py-2 px-8 font-bold text-lg rounded-t-lg shadow-lg" style={{ clipPath: 'polygon(10% 0, 90% 0, 100% 100%, 0% 100%)' }}>
                        Review Madness
                     </div>
                  </div>
                  <div className="bg-rose-500 text-white rounded-2xl shadow-2xl p-6 pt-12 text-center h-64 relative overflow-hidden flex flex-col justify-center items-center">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-rose-400 to-rose-600 opacity-50"></div>
                     <p className="text-6xl font-bold relative">4.8</p>
                     <div className="flex justify-center my-2 relative">
                        <StarRating rating={5} className="text-white fill-white" />
                     </div>
                     <div className="flex items-center justify-center gap-2 relative">
                       <Triangle className="w-4 h-4 text-blue-300 fill-current" />
                       <span className="font-bold text-lg text-white">Capterra</span>
                     </div>
                  </div>
                  <div className="absolute bottom-[-4rem] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[4rem] border-l-transparent border-r-[4rem] border-r-transparent border-t-[4rem] border-t-orange-500"></div>
                   <div className="absolute bottom-[-4rem] left-1/2 -translate-x-1/2 w-32 h-16 bg-orange-400" style={{ clipPath: 'polygon(0 0, 100% 0, 80% 100%, 20% 100%)' }}></div>
                </div>
              </div>
            </div>
            <div className="mt-20 grid md:grid-cols-2 gap-8">
              <Card className="p-6 bg-card">
                 <p className="font-bold mb-2">"Morgan F."</p>
                 <p className="text-muted-foreground mb-4">"I really like their adaptability. They have grown with us in hybrid events and strive to meet every need we have in a platform as we grow."</p>
                 <StarRating rating={5} />
                 <p className="text-center mt-6 text-sm font-semibold text-muted-foreground">Director of communications and events</p>
              </Card>
               <Card className="p-6 bg-card">
                 <p className="font-bold mb-2">"MaChelle B."</p>
                 <p className="text-muted-foreground mb-4">"From set up to execution, ExpoVerse provides excellence service. The team is amazing, professional, knowledgeable and not to mention FUN to collaborate with! ISA recently held a hybrid conference in Scotland in which we utilized a mobile app to create the best experience for our in person and virtual attendees."</p>
                 <StarRating rating={5} />
                 <p className="text-center mt-6 text-sm font-semibold text-muted-foreground">Events Planner</p>
              </Card>
            </div>
          </div>
        </section>

        {/* Live Product Demo Section */}
        <section className="py-24 bg-background">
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
        <section className="py-24 bg-background/80">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-headline mb-12">
              Our Customers <span className="text-primary">Success</span>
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
                ) : <div className="h-16 flex justify-center items-center font-semibold text-muted-foreground">{logo.name}</div>;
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

    