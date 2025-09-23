import { Icons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import {
  Facebook,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
  Slack,
  Globe,
  ShieldCheck,
  Mail,
  FileText,
  Users,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { findImage } from '@/lib/data';

const complianceBadges = [
  { id: 'badge-1', name: 'ISO 27001', imageId: 'final-award-1' },
  { id: 'badge-2', name: 'AIPCA SOC', imageId: 'final-award-2' },
  { id: 'badge-3', name: 'CCPA', imageId: 'final-award-3' },
  { id: 'badge-4', name: 'GDPR', imageId: 'final-award-4' },
  { id: 'badge-5', name: 'SOC 2 Type 2', imageId: 'final-award-5' },
  { id: 'badge-6', name: 'VIVO Certified', imageId: 'final-award-6' },
  { id: 'badge-7', name: 'BIMI', imageId: 'final-award-7' },
  { id: 'badge-8', name: 'TX-RAMP', imageId: 'final-award-8' },
];

const reviewSites = [
  { id: 'review-1', name: 'G2', imageId: 'final-award-8' },
  { id: 'review-2', name: 'Capterra', imageId: 'final-award-3' },
  { id: 'review-3', name: 'Gartner', imageId: 'final-award-5' },
];

const socialLinks = [
  { id: 'social-1', name: 'Facebook', icon: Facebook, href: '#' },
  { id: 'social-2', name: 'LinkedIn', icon: Linkedin, href: '#' },
  { id: 'social-3', name: 'Twitter', icon: Twitter, href: '#' },
  { id: 'social-4', name: 'Instagram', icon: Instagram, href: '#' },
  { id: 'social-5', name: 'YouTube', icon: Youtube, href: '#' },
  { id: 'social-6', name: 'Slack', icon: Slack, href: '#' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/50 border-t border-border/50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm">
            <a href="mailto:sales@expoverse.com" className="text-primary hover:underline">
              <span className="font-semibold">Sales:</span> sales@expoverse.com
            </a>
            <a href="mailto:marketing@expoverse.com" className="text-primary hover:underline">
              <span className="font-semibold">Marketing:</span> marketing@expoverse.com
            </a>
            <a href="mailto:rfp@expoverse.com" className="text-primary hover:underline">
              <span className="font-semibold">RFPs:</span> rfp@expoverse.com
            </a>
            <a href="mailto:partners@expoverse.com" className="text-primary hover:underline">
              <span className="font-semibold">Partners:</span> partners@expoverse.com
            </a>
          </div>
        </div>

        <div className="bg-card p-8 rounded-lg shadow-sm border border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h4 className="font-semibold mb-4">Compliance</h4>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                {complianceBadges.map((badge) => {
                  const image = findImage(badge.imageId);
                  return (
                    image && (
                      <Image
                        key={badge.id}
                        src={image.imageUrl}
                        alt={badge.name}
                        width={40}
                        height={40}
                        className="object-contain"
                        data-ai-hint="badge"
                      />
                    )
                  );
                })}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Read Reviews</h4>
              <div className="flex justify-center md:justify-start items-center gap-4">
                {reviewSites.map((site) => {
                  const image = findImage(site.imageId);
                  return (
                    image && (
                      <Image
                        key={site.id}
                        src={image.imageUrl}
                        alt={site.name}
                        width={80}
                        height={30}
                        className="object-contain"
                        data-ai-hint={`${site.name} logo`}
                      />
                    )
                  );
                })}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Connect with ExpoVerse</h4>
              <div className="flex justify-center md:justify-start items-center gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={social.name}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <social.icon className="w-6 h-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground gap-4">
          <p>Copyright © {currentYear} ExpoVerse</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <Link href="#" className="hover:text-primary">Status</Link>
            <Link href="#" className="hover:text-primary">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary">Trust Centre</Link>
            <Link href="#" className="hover:text-primary">SLA</Link>
            <Link href="#" className="hover:text-primary">Global DPA</Link>
            <Link href="#" className="hover:text-primary">Terms Of Service</Link>
            <Link href="#" className="hover:text-primary">Terms Of Agreement</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
