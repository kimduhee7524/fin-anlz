import { Button } from '@/components/ui/button';
import { ArrowUp, TrendingUp } from 'lucide-react';

export function CTASection() {
  const handleGetStarted = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 rounded-3xl p-12 border border-primary/20">
          <div className="mb-6">
            <TrendingUp className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              투자의 새로운 시작
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              복잡한 재무제표를 직관적인 차트와 분석으로 변환하여
              <br />더 나은 투자 결정을 내릴 수 있도록 도와드립니다.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={handleGetStarted} className="group">
              지금 시작하기
              <ArrowUp className="ml-2 h-4 w-4 group-hover:-translate-y-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
