import { cn } from '@/lib/utils';
import { companies } from '@/constants/companies';
import { CompanyLogo } from './CompanyLogo';

interface CompanyLogoCarouselProps {
  className?: string;
}

export function CompanyLogoCarousel({ className }: CompanyLogoCarouselProps) {
  return (
    <div className={cn('relative overflow-hidden', className)}>
      <div className="flex animate-scroll-infinite">
        {/* 첫 번째 세트 */}
        {companies.map((company, index) => (
          <CompanyLogo key={`first-${index}`} company={company} />
        ))}
        {/* 두 번째 세트 */}
        {companies.map((company, index) => (
          <CompanyLogo key={`second-${index}`} company={company} />
        ))}
      </div>
    </div>
  );
}
