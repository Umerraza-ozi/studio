
'use client';

import { useState, useEffect, useRef } from 'react';
import React from 'react';
import {
  Menu,
  X,
  Building,
  Tag,
  Clapperboard,
  LayoutGrid,
  Briefcase,
  Users,
  Sparkles,
  Library,
  DollarSign,
  ChevronDown,
  ChevronRight,
  MonitorSmartphone,
  Ticket,
  ClipboardCheck,
  Zap,
  Printer,
  ScanLine,
  CalendarDays,
  Megaphone,
  Book,
  Users2,
  Handshake,
  Map,
  Smile,
  DraftingCompass,
  FileText,
  BarChart2,
  BrainCircuit,
  UserCheck,
  Network,
  Gamepad2,
  Store,
  View,
  Bot,
  Laptop,
  Presentation,
  ScreenShare,
  Tv,
  Puzzle,
  Headset,
  Accessibility,
  Lock,
  FileCode,
  Mic,
  ShoppingBag,
  BriefcaseBusiness,
  Star,
  Award,
  CircleDollarSign,
  Gift,
  Flame,
  PartyPopper,
  GraduationCap,
  HeartHandshake,
  School,
  Server,
  HeartPulse,
  Syringe,
  Landmark,
  PiggyBank,
  Home,
  Laptop2,
  RefreshCcw,
  Youtube,
  Tractor,
  Globe,
  Search,
  BookOpen,
  Video,
  Newspaper,
  Mail,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { findImage } from '@/lib/data';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const navLinks = [
  // { href: '#platform', label: 'Platform', icon: LayoutGrid },
  // { href: '#solutions', label: 'Solutions', icon: Briefcase },
  { href: '/customers', label: 'Customers', icon: Users },
  { href: '/why-expoverse', label: 'Why ExpoVerse', icon: Sparkles },
  // { href: '#resources', label: 'Resources', icon: Library },
  { href: '#booths', label: 'Booths', icon: Building },
  { href: '/deals', label: 'Deals', icon: Tag },
  { href: '#pricing', label: 'Pricing', icon: DollarSign },
  { href: '#live', label: 'Live', icon: Clapperboard },
];

const platformSections = {
  'Core Products': [
    {
      icon: MonitorSmartphone,
      title: 'Event Registration Software',
      description: 'Setup a custom event website and registration.',
    },
    {
      icon: Ticket,
      title: 'Event Ticketing Software',
      description: 'Offer tickets tiers, capture payments, and coupons.',
    },
    {
      icon: Zap,
      title: 'Mobile Event App',
      description: 'Upgrade event experience with a powerful app.',
    },
    { icon: Tv, title: 'Virtual Events', description: 'Run multi-track webinars, exhibit halls, networking.' },
    {
      icon: Printer,
      title: 'Badge Printing & Check-in',
      description: 'Simplify onsite attendee check-in and badging.',
    },
    {
      icon: ScanLine,
      title: 'Lead Capture App',
      description: 'Capture leads at conferences & exhibitions with ease.',
    },
  ],
  'Event Management': [
    { icon: CalendarDays, title: 'Event Planning' },
    { icon: Megaphone, title: 'Event Marketing Tools' },
    { icon: Book, title: 'Abstract Management' },
    { icon: Users2, title: 'Sponsor & Exhibitor Management' },
    { icon: Handshake, title: 'Event Sponsorships' },
    { icon: Map, title: 'Floor Plan Builder' },
    { icon: Smile, title: 'Facial Recognition' },
    { icon: DraftingCompass, title: 'Event Builder' },
    { icon: FileText, title: 'Event Content Management' },
    { icon: BarChart2, title: 'Event Reporting & Analytics' },
    { icon: BrainCircuit, title: 'AI-driven Event Content' },
  ],
  'Engagement & Experience': [
    { icon: UserCheck, title: 'Attendee Experience' },
    { icon: Network, title: 'Event Networking Tools' },
    { icon: Gamepad2, title: 'Event Gamification' },
    { icon: Store, title: 'Virtual Exhibit Hall' },
    { icon: View, title: 'Virtual Environment' },
    { icon: Bot, title: 'Smart Matchmaking' },
  ],
  'Event Platform & Essentials': [
    { icon: Laptop, title: 'In Person Event Platform' },
    { icon: Presentation, title: 'Virtual events' },
    { icon: ScreenShare, title: 'Hybrid events' },
    { icon: Clapperboard, title: 'Webinar' },
    { isSeparator: true },
    { icon: Puzzle, title: 'Integrations' },
    { icon: Headset, title: 'Customer Support' },
    { icon: Accessibility, title: 'Accessibility' },
    { icon: Lock, title: 'Security & Compliance' },
    { icon: FileCode, title: 'API Documentation' },
  ],
};

const solutionsSections = {
  'In-Person Events': [
    { icon: Mic, title: 'Conference' },
    { icon: ShoppingBag, title: 'Trade Show' },
    { icon: BriefcaseBusiness, title: 'Job Fair' },
    { icon: Award, title: 'Career Fair' },
    { icon: Gift, title: 'Benefits Fair' },
    { icon: Building, title: 'Corporate Events' },
    { icon: Users, title: 'Internal events' },
    { icon: Flame, title: 'Sales Kickoffs' },
    { icon: CircleDollarSign, title: 'Fundraisers' },
    { icon: PartyPopper, title: 'Festivals' },
  ],
  'Virtual/Hybrid Events': [
    { icon: Presentation, title: 'Virtual Conference' },
    { icon: ScreenShare, title: 'Virtual Trade Show' },
    { icon: Laptop, title: 'Virtual Job Fair' },
    { icon: GraduationCap, title: 'Virtual Career Fair' },
    { icon: Handshake, title: 'Virtual Benefits Fair' },
    { icon: Store, title: 'Virtual Exhibition Fair' },
    { icon: Users2, title: 'Diversity Hiring Fair' },
    { icon: UserCheck, title: 'Virtual Onboarding Fair' },
    { icon: School, title: 'Virtual Education Fair' },
    { icon: Briefcase, title: 'Virtual University Job Fair' },
  ],
  Industry: [
    { icon: HeartHandshake, title: 'Non-Profit Associations' },
    { icon: Briefcase, title: 'Event Agencies & PCOs' },
    { icon: GraduationCap, title: 'Education' },
    { icon: Server, title: 'Information Technologies' },
    { icon: HeartPulse, title: 'Healthcare' },
    { icon: Syringe, title: 'Pharma' },
    { icon: Landmark, title: 'Financial Services' },
    { icon: Store, title: 'Retail' },
  ],
  'Event Format': [
    { icon: Laptop2, title: 'In Person Event Platform' },
    { icon: Tv, title: 'Virtual Events' },
    { icon: RefreshCcw, title: 'Hybrid Events' },
    { icon: Youtube, title: 'Webinars & Sessions' },
    { icon: Tractor, title: 'Field Marketing' },
  ],
};

const resourcesSections = {
  'Resources': [
    { icon: FileText, title: 'Blog', description: 'Best tips, how-tos and insights' },
    { icon: BookOpen, title: 'Guides', description: 'Our ultimate guides and playbooks' },
    { icon: RefreshCcw, title: 'Product Updates', description: 'New feature announcements' },
    { icon: Video, title: 'Video Demo Library', description: 'vFairs Platform and Feature Demos' },
    { icon: Tv, title: 'Webinar Series', description: 'Witness vFairs event technology in action' },
    { icon: Gift, title: 'Free Resources for Event Success', description: '' },
  ],
  'More Resources': [
    { icon: Star, title: 'Case Studies', description: 'vFairs customer success stories' },
    { icon: Mic, title: 'EpicEvents Podcast', description: 'EpicEvents Podcast by vFairs' },
    { icon: BrainCircuit, title: 'AI Tools', description: 'Smart tools to speed up marketing', new: true },
    { icon: Mail, title: 'Join the Newsletter', description: 'Subscribe to the vFairs Newsletter' },
    { icon: Book, title: 'Event Glossary', description: 'Go to guide for event terminologies' },
    { icon: Newspaper, title: 'News & Press', description: '' },
  ]
};

const featuredResources = [
  {
    category: 'Case Study',
    title: 'How Cadence Boosted Event Engagement & Simplified Setup with vFairs Consolidated Tech Stack',
    linkText: 'Read Case Study',
    imageId: 'featured-resource-1'
  },
  {
    category: 'Video Demo',
    title: 'Facial Recognition',
    linkText: 'Watch Video',
    imageId: 'featured-resource-2'
  },
  {
    category: 'Blog',
    title: 'vFairs Named a Leader in the 2025 Gartner® Magic Quadrant™ for Event Marketing and Management Platforms',
    linkText: 'Read Article',
    imageId: 'featured-resource-3'
  },
];


const mostSearchedTerms = [
  'Badge Printing',
  'In-person Trade Show',
  'Event Lead Capture',
  'Virtual Job Fair',
  'Mobile Event App',
  'Event Registration',
  'Virtual Events',
];

const SearchBar = ({ isOpen, onClose, triggerRef }: { isOpen: boolean, onClose: () => void, triggerRef: React.RefObject<HTMLButtonElement> }) => {
  const [animationClass, setAnimationClass] = useState('');
  const searchBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setAnimationClass('animate-slide-down');
    } else if (animationClass) { 
      setAnimationClass('animate-slide-up');
    }
  }, [isOpen, animationClass]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchBarRef.current &&
        !searchBarRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose, triggerRef]);

  if (!animationClass) return null;

  return (
    <div
      ref={searchBarRef}
      onAnimationEnd={() => !isOpen && setAnimationClass('')}
      className={cn(
        'absolute top-full left-0 w-full bg-background shadow-md border-b',
        animationClass
      )}
    >
      <div className="container mx-auto px-4 py-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search for any event solution..."
            className="w-full text-base h-14 pl-12 pr-12"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 -translate-y-1/2"
            onClick={onClose}
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
        <div className="mt-6">
          <h3 className="text-sm font-semibold text-muted-foreground mb-4">Most Searched:</h3>
          <div className="flex flex-wrap gap-2">
            {mostSearchedTerms.map(term => (
              <Button key={term} variant="outline" size="sm" className="font-normal">
                {term}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};


const PlatformDropdown = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <a href="#platform" className="flex items-center transition-colors hover:text-primary">
        Platform <ChevronDown className="ml-1 h-4 w-4" />
      </a>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-screen max-w-6xl p-6 bg-background/90 backdrop-blur-sm" align="start" sideOffset={15}>
      <div className="grid grid-cols-4 gap-x-8">
        {Object.entries(platformSections).map(([sectionTitle, items]) => (
          <div key={sectionTitle}>
            <h3 className="font-bold text-sm uppercase text-muted-foreground mb-4">
              {sectionTitle === 'Event Platform & Essentials'
                ? 'Event Platform'
                : sectionTitle}
            </h3>
            <ul className="space-y-2">
              {items.map((item, index) => {
                if (item.isSeparator) {
                  return (
                    <div key={`sep-${index}`} className="pt-2">
                      <h3 className="font-bold text-sm uppercase text-muted-foreground mb-4">Platform Essentials</h3>
                    </div>
                  );
                }
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <a href="#" className="flex items-start p-2 -mx-2 rounded-md hover:bg-accent group">
                      <Icon className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-accent-foreground">{item.title}</p>
                        {item.description && <p className="text-xs text-muted-foreground group-hover:text-accent-foreground">{item.description}</p>}
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <DropdownMenuSeparator className="my-6" />
      <div className="text-center">
        <a href="#" className="font-semibold text-primary hover:underline">
          See All Platform Features <ChevronRight className="inline-block h-4 w-4" />
        </a>
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
);

const SolutionsDropdown = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <a href="#solutions" className="flex items-center transition-colors hover:text-primary">
        Solutions <ChevronDown className="ml-1 h-4 w-4" />
      </a>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-screen max-w-6xl p-6 bg-background/90 backdrop-blur-sm" align="start" sideOffset={15}>
      <div className="grid grid-cols-4 gap-x-8">
        {Object.entries(solutionsSections).map(([sectionTitle, items]) => (
          <div key={sectionTitle}>
            <h3 className="font-bold text-sm uppercase text-muted-foreground mb-4">
              {sectionTitle}
            </h3>
            <ul className="space-y-2">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title}>
                    <a href="#" className="flex items-start p-2 -mx-2 rounded-md hover:bg-accent group">
                      <Icon className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground group-hover:text-accent-foreground">{item.title}</p>
                      </div>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      <DropdownMenuSeparator className="my-6" />
      <div className="text-center">
        <a href="#" className="font-semibold text-primary hover:underline">
          See All Solutions <ChevronRight className="inline-block h-4 w-4" />
        </a>
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
);

const ResourcesDropdown = () => (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <a href="#resources" className="flex items-center transition-colors hover:text-primary">
        Resources <ChevronDown className="ml-1 h-4 w-4" />
      </a>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="w-screen max-w-5xl p-6 bg-background/90 backdrop-blur-sm" align="start" sideOffset={15}>
      <div className="grid grid-cols-12 gap-x-8">
        <div className="col-span-8">
          <h3 className="font-bold text-sm uppercase text-muted-foreground mb-4">Resources</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-2">
            {Object.values(resourcesSections).flat().map((item, index) => {
              const Icon = item.icon;
              return (
                <a href="#" key={index} className="flex items-start p-2 -mx-2 rounded-md hover:bg-accent group">
                  <Icon className="h-5 w-5 mr-3 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-foreground group-hover:text-accent-foreground">
                      {item.title}
                      {item.new && <Badge variant="default" className="ml-2 bg-yellow-400 text-yellow-900 hover:bg-yellow-500">New</Badge>}
                    </p>
                    {item.description && <p className="text-xs text-muted-foreground group-hover:text-accent-foreground">{item.description}</p>}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
        <div className="col-span-4 bg-background/50 rounded-lg p-4">
           <h3 className="font-bold text-sm uppercase text-muted-foreground mb-4">Featured Resources</h3>
           <ScrollArea className="h-[320px] pr-3">
            <div className="space-y-4">
                {featuredResources.map((resource, index) => {
                  const image = findImage(resource.imageId);
                  return (
                  <a href="#" key={index} className="block hover:bg-accent/50 p-2 rounded-md group">
                    <div className="flex items-center gap-4">
                      {image && (
                         <Image
                          src={image.imageUrl}
                          alt={resource.title}
                          width={100}
                          height={75}
                          className="rounded-md object-cover aspect-[4/3]"
                          data-ai-hint={image.imageHint}
                        />
                      )}
                      <div>
                        <p className="text-xs text-muted-foreground">{resource.category}</p>
                        <p className="font-semibold text-sm leading-tight text-foreground mb-1">{resource.title}</p>
                        <p className="text-sm font-semibold text-accent group-hover:underline">
                          {resource.linkText} <ChevronRight className="inline-block h-4 w-4" />
                        </p>
                      </div>
                    </div>
                  </a>
                  );
                })}
            </div>
           </ScrollArea>
        </div>
      </div>
    </DropdownMenuContent>
  </DropdownMenu>
);

const LanguageDropdown = () => {
  const [currentLanguage, setCurrentLanguage] = useState('English');

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center">
          <Globe className="h-4 w-4 mr-2" />
          {currentLanguage}
          <ChevronDown className="ml-2 h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setCurrentLanguage('English')}>English</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setCurrentLanguage('Français')}>Français</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setCurrentLanguage('العربية')}>العربية</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setCurrentLanguage('Deutsch')}>Deutsch</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setCurrentLanguage('Español')}>Español</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchTriggerRef = useRef<HTMLButtonElement>(null);
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY && window.scrollY > 100) { // if scroll down hide the navbar
        setShow(false);
      } else { // if scroll up show the navbar
        setShow(true);
      }

      // remember current page location to use in the next move
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', controlNavbar);

      // cleanup function
      return () => {
        window.removeEventListener('scroll', controlNavbar);
      };
    }
  }, [lastScrollY]);

  return (
    <header className={cn(
        "sticky w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-transform duration-300 z-50",
        show ? "top-0" : "-top-20"
      )}>
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-2xl font-bold font-headline text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]">
            ExpoVerse
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
          <PlatformDropdown />
          <SolutionsDropdown />
          <ResourcesDropdown />
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center space-x-4">
           <Button ref={searchTriggerRef} variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
            </Button>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
            Login
          </Button>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link href="/request-demo">Request a Demo</Link>
          </Button>
          <LanguageDropdown />
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center gap-2">
          <Button ref={searchTriggerRef} variant="ghost" size="icon" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search className="h-5 w-5" />
              <span className="sr-only">Search</span>
          </Button>
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs bg-background p-0">
              <ScrollArea className="h-full">
                <div className="flex flex-col h-full p-6">
                  <div className="flex items-center justify-between mb-8">
                     <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
                      <span className="text-2xl font-bold font-headline text-primary">ExpoVerse</span>
                    </Link>
                  </div>

                  <nav className="flex flex-col space-y-2">
                    <Accordion type="multiple" className="w-full">
                      <AccordionItem value="platform">
                        <AccordionTrigger className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent transition-colors text-lg font-medium hover:no-underline">
                          <LayoutGrid className="h-5 w-5 text-primary" />
                          <span>Platform</span>
                        </AccordionTrigger>
                        <AccordionContent className="pl-8 text-sm">
                          {Object.entries(platformSections).map(([sectionTitle, items]) => (
                            <div key={sectionTitle} className="mt-2">
                              <h4 className="font-semibold text-muted-foreground mb-1">{sectionTitle}</h4>
                              <ul className="space-y-1">
                              {items.map((item, index) => {
                                if (item.isSeparator) return <DropdownMenuSeparator key={`sep-mob-${index}`} className="my-2" />;
                                return (
                                  <li key={item.title}>
                                    <a href="#" className="flex items-center gap-2 p-1 rounded-md hover:bg-accent">
                                      <item.icon className="h-4 w-4 text-primary flex-shrink-0" />
                                      <span>{item.title}</span>
                                    </a>
                                  </li>
                                );
                              })}
                              </ul>
                            </div>
                          ))}
                        </AccordionContent>
                      </AccordionItem>

                      <AccordionItem value="solutions">
                        <AccordionTrigger className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent transition-colors text-lg font-medium hover:no-underline">
                           <Briefcase className="h-5 w-5 text-primary" />
                           <span>Solutions</span>
                        </AccordionTrigger>
                        <AccordionContent className="pl-8 text-sm">
                          {Object.entries(solutionsSections).map(([sectionTitle, items]) => (
                            <div key={sectionTitle} className="mt-2">
                              <h4 className="font-semibold text-muted-foreground mb-1">{sectionTitle}</h4>
                              <ul className="space-y-1">
                              {items.map((item) => (
                                <li key={item.title}>
                                  <a href="#" className="flex items-center gap-2 p-1 rounded-md hover:bg-accent">
                                    <item.icon className="h-4 w-4 text-primary flex-shrink-0" />
                                    <span>{item.title}</span>
                                  </a>
                                </li>
                              ))}
                              </ul>
                            </div>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                      
                      <AccordionItem value="resources">
                        <AccordionTrigger className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent transition-colors text-lg font-medium hover:no-underline">
                          <Library className="h-5 w-5 text-primary" />
                          <span>Resources</span>
                        </AccordionTrigger>
                        <AccordionContent className="pl-8 text-sm">
                           {Object.entries(resourcesSections).map(([sectionTitle, items]) => (
                            <div key={sectionTitle} className="mt-2">
                              <h4 className="font-semibold text-muted-foreground mb-1">{sectionTitle}</h4>
                              <ul className="space-y-1">
                              {items.map((item, index) => {
                                if (item.isSeparator) return null;
                                const Icon = item.icon;
                                return (
                                  <li key={index}>
                                    <a href="#" className="flex items-center gap-2 p-1 rounded-md hover:bg-accent">
                                      <Icon className="h-4 w-4 text-primary flex-shrink-0" />
                                      <span>{item.title}</span>
                                    </a>
                                  </li>
                                );
                              })}
                              </ul>
                            </div>
                          ))}
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                    
                    {navLinks.map((link) => (
                       <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent transition-colors text-lg"
                      >
                        <link.icon className="h-5 w-5 text-primary" />
                        <span>{link.label}</span>
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto space-y-4 pt-6">
                     <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 hover:text-primary">Login</Button>
                     <Button asChild className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                       <Link href="/request-demo">Request a Demo</Link>
                     </Button>
                     <LanguageDropdown />
                  </div>
                </div>
              </ScrollArea>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <SearchBar isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} triggerRef={searchTriggerRef} />
    </header>
  );
}
