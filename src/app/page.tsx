

import { Header } from './page-components/header';
import { Hero } from './page-components/hero';
import { EventSolutions } from './page-components/event-solutions';
import { TrendingPromotions } from './page-components/trending-promotions';
import { CompanyDirectory } from './page-components/company-directory';
import { StatsBar } from './page-components/stats-bar';
import { Footer } from './page-components/footer';
import { FlexiblePlatform } from './page-components/flexible-platform';
import { EventManagement } from './page-components/event-management';
import { LiveNowCarousel } from './page-components/live-now-carousel';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background overflow-x-hidden">
      <Header />
      <main className="flex-grow pt-20">
        <Hero />
        <FlexiblePlatform />
        <StatsBar />
        <EventManagement />
        <EventSolutions />
        <LiveNowCarousel />
        <TrendingPromotions />
        <CompanyDirectory />
      </main>
      <Footer />
    </div>
  );
}
