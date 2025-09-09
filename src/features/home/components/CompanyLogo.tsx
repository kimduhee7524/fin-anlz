import { cn } from '@/lib/utils';
import { type Company } from '@/constants/companies';

interface CompanyLogoProps {
  company: Company;
}

export function CompanyLogo({ company }: CompanyLogoProps) {
  return (
    <div className="flex-shrink-0 mx-6 group cursor-pointer">
      <div
        className={cn(
          'w-32 h-20 rounded-xl border border-border/20 shadow-lg backdrop-blur-sm',
          'bg-gradient-to-br',
          company.gradient,
          'flex items-center justify-center',
          'transform transition-all duration-300',
          'hover:scale-105 hover:shadow-xl hover:border-primary/50',
          'group-hover:rotate-1'
        )}
      >
        <div className="text-center">
          <div className="text-white font-bold text-sm mb-1 drop-shadow-sm">
            {company.name}
          </div>
          <div className="text-white/80 text-xs font-mono">{company.code}</div>
        </div>
      </div>
    </div>
  );
}
