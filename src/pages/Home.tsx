import {
  HeroSection,
  CompanyCarouselSection,
  CTASection,
} from '@/features/home/components';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-card">
      <HeroSection />
      <CompanyCarouselSection />
      <CTASection />
    </div>
  );
}
