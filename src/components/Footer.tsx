import portfolio from '@/content/portfolio.json';

export function Footer() {
  const { leftText, rightText } = portfolio.footer;

  return (
    <footer className="bg-charcoal-dark relative z-20 border-t border-amber/15">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-mono text-sm uppercase text-amber-grey tracking-wider">
          {leftText}
        </span>
        <span className="font-mono text-sm uppercase text-amber-grey tracking-wider">
          {rightText}
        </span>
      </div>
    </footer>
  );
}
