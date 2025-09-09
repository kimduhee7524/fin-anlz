import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface CompanySearchProps {
  placeholder?: string;
  onSearch?: (query: string) => void;
  className?: string;
}

export function CompanySearch({
  placeholder = '기업명 또는 종목 코드를 입력하세요',
  onSearch,
  className,
}: CompanySearchProps) {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim() && onSearch) {
      onSearch(query.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn('relative group', className)}>
      <div className="relative flex items-center">
        <Input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pr-12 h-12 text-base border-2 border-border/50 focus-visible:border-primary transition-all duration-300 group-hover:border-border"
        />
        <Button
          type="submit"
          size="icon"
          className="absolute right-1 h-10 w-10 rounded-md"
          disabled={!query.trim()}
        >
          <Search className="h-4 w-4" />
          <span className="sr-only">검색</span>
        </Button>
      </div>
    </form>
  );
}
