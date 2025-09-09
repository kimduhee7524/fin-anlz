import { TrendingUp, BarChart3, PieChart, Target } from 'lucide-react';
import { CompanySearch } from './CompanySearch';
import { FeatureCard } from './FeatureCard';

export function HeroSection() {
  const handleSearch = (query: string) => {
    console.log('검색어:', query);
    // TODO: 실제 검색 로직 구현
  };
  return (
    <section className="relative px-6 pt-20 pb-16">
      <div className="max-w-6xl mx-auto text-center">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div
            className="absolute top-40 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: '2s' }}
          />
          <div
            className="absolute bottom-20 left-1/2 transform -translate-x-1/2 w-80 h-80 bg-chart-1/10 rounded-full blur-3xl animate-float"
            style={{ animationDelay: '4s' }}
          />
        </div>

        {/* Main Title */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            복잡한 재무제표를
            <br />
            <span className="text-primary">한눈에 이해하다</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            AI 기반 재무분석으로 초보자도 전문가처럼
            <br />
            복잡한 숫자를 한눈에 이해할 수 있는 인사이트로 변환
          </p>
        </div>

        {/* Search Bar */}
        <div
          className="mb-12 animate-fade-in-up"
          style={{ animationDelay: '0.2s' }}
        >
          <CompanySearch
            onSearch={handleSearch}
            className="max-w-2xl mx-auto"
            placeholder="기업명이나 종목코드로 재무재표를 분석해보세요"
          />
        </div>

        {/* Features Grid */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16 animate-fade-in-up"
          style={{ animationDelay: '0.4s' }}
        >
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="성장성 분석"
            description="매출 및 이익 성장률"
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="수익성 분석"
            description="ROE, ROA 등 수익 지표"
          />
          <FeatureCard
            icon={<PieChart className="w-8 h-8" />}
            title="안정성 분석"
            description="부채비율, 유동비율"
          />
          <FeatureCard
            icon={<Target className="w-8 h-8" />}
            title="활동성 분석"
            description="자산회전율, 재고회전율"
          />
        </div>
      </div>
    </section>
  );
}
