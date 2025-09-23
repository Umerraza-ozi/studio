'use client';

import { useState } from 'react';
import { Bot, Loader, Sparkles, Building, CornerDownRight } from 'lucide-react';
import { aiGuidedBoothDiscovery } from '@/ai/flows/ai-guided-booth-discovery';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { companies, findImage } from '@/lib/data';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

type Suggestion = (typeof companies)[0];

export function AiAssistantDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const { toast } = useToast();

  const getSuggestions = async () => {
    setLoading(true);
    setSuggestions([]);
    try {
      // In a real app, this data would come from the logged-in user's context
      const userProfile = 'Interests: AI, Quantum Computing, Web3, Gaming. Role: Software Engineer.';
      const calendarData = '10 AM: Meeting with FutureTech team. 2 PM: AI Solutions product demo.';
      const companyDirectory = JSON.stringify(companies);

      const result = await aiGuidedBoothDiscovery({
        userProfile,
        calendarData,
        companyDirectory,
      });

      const suggestedCompanies = companies.filter((c) => result.suggestedBooths.includes(c.id));
      setSuggestions(suggestedCompanies);
    } catch (error) {
      console.error('AI Assistant Error:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not get AI suggestions. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="border-accent text-accent hover:bg-accent/10 hover:text-accent transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_2px_hsl(var(--accent))]"
        >
          <Bot className="mr-2" />
          AI Assist
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[625px] glassmorphism">
        <DialogHeader>
          <DialogTitle className="flex items-center font-headline text-2xl">
            <Sparkles className="mr-2 h-6 w-6 text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]" />
            Expo AI Assistant
          </DialogTitle>
          <DialogDescription>
            Let our AI guide you to the most relevant booths based on your profile and interests.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          {loading ? (
            <div className="flex flex-col items-center justify-center space-y-4 h-64">
              <Loader className="h-12 w-12 animate-spin text-primary" />
              <p className="text-muted-foreground">Analyzing your profile and finding matches...</p>
            </div>
          ) : suggestions.length > 0 ? (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-primary">Here are your personalized suggestions:</h3>
              <ScrollArea className="h-72 pr-4">
                <div className="space-y-4">
                  {suggestions.map((company) => {
                    const image = findImage(company.logoId);
                    return (
                      <div key={company.id} className="flex items-start space-x-4 p-3 bg-background/30 rounded-lg">
                        {image && (
                          <Image
                            src={image.imageUrl}
                            alt={`${company.name} logo`}
                            width={50}
                            height={50}
                            className="rounded-md border border-border"
                            data-ai-hint={image.imageHint}
                          />
                        )}
                        <div>
                          <p className="font-bold text-lg">{company.name}</p>
                          <p className="text-sm text-muted-foreground">{company.description}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center space-y-4 h-64 text-center">
              <div className="p-4 bg-primary/10 rounded-full">
                <Bot className="h-12 w-12 text-primary" />
              </div>
              <p className="text-muted-foreground">Ready to discover your next connection? <br/> Click the button below to get started.</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button
            onClick={getSuggestions}
            disabled={loading}
            className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 ease-in-out hover:shadow-[0_0_15px_2px_hsl(var(--primary))]"
          >
            {loading ? (
              <>
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Find Booths For Me
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
