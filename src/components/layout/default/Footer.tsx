export function Footer() {
  return (
    <footer className="border-t border-border bg-card/30 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-2">
          <p className="text-sm text-muted-foreground">
            금융감독원 DART API × OpenAI로 만든 재무제표 분석 서비스
          </p>
          <p className="text-xs text-muted-foreground">
            본 서비스는 참고용입니다.
          </p>
        </div>
      </div>
    </footer>
  );
}
