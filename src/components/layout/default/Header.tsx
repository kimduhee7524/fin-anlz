export function Header() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                💰
              </span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">FinanceGPT</h1>
              <p className="text-sm text-muted-foreground">AI 분석</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">🔥</span>
          </div>
        </div>
      </div>
    </header>
  );
}

