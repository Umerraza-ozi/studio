
'use client';

import { useState } from 'react';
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
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#platform', label: 'Platform', icon: LayoutGrid },
  { href: '#solutions', label: 'Solutions', icon: Briefcase },
  { href: '#customers', label: 'Customers', icon: Users },
  { href: '#why-vfairs', label: 'Why vFairs', icon: Sparkles },
  { href: '#resources', label: 'Resources', icon: Library },
  { href: '#booths', label: 'Booths', icon: Building },
  { href: '#deals', label: 'Deals', icon: Tag },
  { href: '#pricing', label: 'Pricing', icon: DollarSign },
  { href: '#live', label: 'Live', icon: Clapperboard },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <a href="#" className="flex items-center space-x-2">
          <span className="text-2xl font-bold font-headline text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]">
            ExpoVerse
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center space-x-4">
          <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 hover:text-accent">
            Login
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Register
          </Button>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs bg-background p-6">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                   <a href="#" className="flex items-center space-x-2" onClick={() => setIsMenuOpen(false)}>
                    <span className="text-2xl font-bold font-headline text-primary">ExpoVerse</span>
                  </a>
                  <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>

                <nav className="flex flex-col space-y-4">
                  {navLinks.map((link) => (
                     <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent transition-colors text-lg"
                    >
                      <link.icon className="h-5 w-5 text-primary" />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </nav>
                <div className="mt-auto space-y-4">
                   <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent/10 hover:text-accent">Login</Button>
                   <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Register</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
