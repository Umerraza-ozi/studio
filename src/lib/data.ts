import { PlaceHolderImages } from '@/lib/placeholder-images';

export const liveExhibitors = [
  { id: 1, name: 'Sarah Lee', company: 'QuantumLeap', avatarId: 'live-1', role: 'CEO' },
  { id: 2, name: 'David Chen', company: 'FutureTech', avatarId: 'live-2', role: 'Lead Developer' },
  { id: 3, name: 'Maria Garcia', company: 'AI Solutions', avatarId: 'live-3', role: 'Data Scientist' },
  { id: 4, name: 'John Doe', company: 'NextGen Gaming', avatarId: 'live-4', role: 'Game Designer' },
];

export const promotions = [
  { id: 1, title: '50% Off on All QuantumLeap Products', company: 'QuantumLeap', endDate: new Date(Date.now() + 2 * 60 * 60 * 1000), imageId: 'promo-1' }, // 2 hours from now
  { id: 2, title: 'Early Access to FutureTech\'s New Platform', company: 'FutureTech', endDate: new Date(Date.now() + 24 * 60 * 60 * 1000), imageId: 'promo-2' }, // 1 day from now
  { id: 3, title: 'Free Consultation with AI Solutions', company: 'AI Solutions', endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), imageId: 'promo-3' }, // 3 days from now
  { id: 4, title: 'Join NextGen Gaming\'s Beta Program', company: 'NextGen Gaming', endDate: new Date(Date.now() + 5 * 60 * 60 * 1000), imageId: 'promo-4' }, // 5 hours from now
];

export const companies = [
  { id: 'C001', name: 'QuantumLeap', description: 'Pioneering quantum computing for everyday applications.', logoId: 'company-1' },
  { id: 'C002', name: 'FutureTech', description: 'Building the next generation of web infrastructure.', logoId: 'company-2' },
  { id: 'C003', name: 'AI Solutions', description: 'Harnessing AI to solve complex business problems.', logoId: 'company-3' },
  { id: 'C004', name: 'NextGen Gaming', description: 'Creating immersive and interactive gaming experiences.', logoId: 'company-4' },
  { id: 'C005', name: 'InnovateIO', description: 'Your partner in digital transformation and innovation.', logoId: 'company-5' },
  { id: 'C006', name: 'SynthWeaver', description: 'Weaving synthetic data for robust AI models.', logoId: 'company-6' },
];

export const stats = {
  companies: 150,
  booths: 300,
  visitors: 15000,
  liveSessions: 45,
};

export const eventSolutions = [
  {
    id: 'solution-1',
    title: 'Conferences & Summits',
    description: 'Host online & face-to-face conferences, fundraisers & galas to meet organization goals.',
    links: ['In-Person Conferences', 'Virtual Conference'],
    imageId: 'event-solution-1'
  },
  {
    id: 'solution-2',
    title: 'Trade Shows & Exhibitions',
    description: 'Capture leads & generate revenue through trade shows, exhibitions & sponsored summits.',
    links: ['In-Person Exhibitions', 'Virtual Trade Shows'],
    imageId: 'event-solution-2'
  },
  {
    id: 'solution-3',
    title: 'Job & Career Fairs',
    description: 'Run virtual & in-person job fairs to hire top talent or induct new joiners with an onboarding fair.',
    links: ['In-Person Career Fair', 'Virtual Job Fair'],
    imageId: 'event-solution-3'
  },
  {
    id: 'solution-4',
    title: 'Corporate & Internal Events',
    description: 'Encourage learning, communication & collaboration b/w teams via virtual or onsite corporate events & benefits fairs.',
    links: ['Corporate Events', 'Internal Events'],
    imageId: 'event-solution-4'
  },
  {
    id: 'solution-5',
    title: 'Onboarding & Trainings',
    description: 'Deliver effective workshops, seminars and onboarding & training sessions, onsite or virtual, with ease.',
    links: ['Virtual Onboarding Fair', 'Virtual Benefits Fair'],
    imageId: 'event-solution-5'
  },
  {
    id: 'solution-6',
    title: 'Open Days & College Fairs',
    description: 'Connect students with employers with a college fair or promote your institution with an online/in-person open day.',
    links: ['In-Person College Fair', 'Virtual Open Day'],
    imageId: 'event-solution-6'
  }
];

export function findImage(id: string) {
  return PlaceHolderImages.find((img) => img.id === id);
}
