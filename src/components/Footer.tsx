export function Footer() {
  return (
    <footer className="border-t border-surface-border px-6 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <span className="font-display text-foreground">Nourish</span>
        <p className="max-w-md text-center text-xs sm:text-right">
          Estimates are based on standard metabolic formulas and are a starting
          point, not medical advice. Consult a professional for personalized
          guidance.
        </p>
      </div>
    </footer>
  );
}
