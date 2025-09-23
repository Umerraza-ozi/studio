import { stats } from '@/lib/data';
import { Building2, Users, Presentation, Store } from 'lucide-react';

const statItems = [
  {
    icon: Building2,
    value: stats.companies,
    label: 'Companies',
  },
  {
    icon: Store,
    value: stats.booths,
    label: 'Booths',
  },
  {
    icon: Users,
    value: stats.visitors,
    label: 'Visitors',
  },
  {
    icon: Presentation,
    value: stats.liveSessions,
    label: 'Live Sessions',
  },
];

export function StatsBar() {
  return (
    <section className="bg-background/50 border-y border-border/50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {statItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <item.icon className="w-8 h-8 md:w-10 md:h-10 text-primary drop-shadow-[0_0_5px_hsl(var(--primary))]" />
              <p className="text-2xl md:text-4xl font-bold font-headline mt-2 text-primary-foreground">
                {item.value.toLocaleString()}
                {index === 1 || index === 2 ? '+' : ''}
              </p>
              <p className="text-sm md:text-base text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
