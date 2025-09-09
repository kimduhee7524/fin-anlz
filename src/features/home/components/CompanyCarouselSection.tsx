import { CompanyLogoCarousel } from './CompanyLogoCarousel';

export function CompanyCarouselSection() {
  return (
    <section className="py-16 border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
            복잡한 재무재표를 쉽게
          </h2>
          <p className="text-lg text-muted-foreground">
            초보자도 이해하기 쉬운 직관적인 분석으로
            <br />
            어떤 기업이든 한눈에 파악해보세요
          </p>
        </div>

        <CompanyLogoCarousel />
      </div>
    </section>
  );
}
