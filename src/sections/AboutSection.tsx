import { SectionLabel } from '@/components/SectionLabel';
import portfolio from '@/content/portfolio.json';
import { useScrollEntrance } from '@/hooks/useScrollEntrance';

export function AboutSection() {
  const ref = useScrollEntrance({
    children: '.about-animate',
    direction: 'up',
    distance: 20,
    stagger: 0.1,
    duration: 0.7,
  });
  const { stage, label, heading, paragraphs, focusAreas, infoRows } = portfolio.about;

  return (
    <section id="about" className="bg-charcoal-dark relative z-20">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-24 md:py-[100px]">
        <SectionLabel stage={stage} label={label} />

        <div ref={ref} className="flex flex-col md:flex-row gap-12">
          {/* Left column */}
          <div className="about-animate md:w-[55%]">
            <h2 className="font-pixel text-2xl md:text-[40px] uppercase text-parchment leading-tight">
              {heading}
            </h2>
            <p className="font-body text-base md:text-lg text-parchment leading-relaxed mt-6">
              {paragraphs[0]}
            </p>
            <p className="font-body text-base md:text-lg text-parchment leading-relaxed mt-4">
              {paragraphs[1]}
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="border border-amber/30 px-4 py-2 font-mono text-sm uppercase text-amber-grey"
                >
                  {area}
                </span>
              ))}
            </div>
          </div>

          {/* Right column */}
          <div className="about-animate md:w-[45%]">
            <div className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-3 font-mono text-sm md:text-base uppercase">
              {infoRows.map(({ label, value, highlight }) => (
                <div key={label} className="contents">
                  <span className="text-amber-grey tracking-wider">{label}</span>
                  <span className={highlight ? 'text-amber' : 'text-parchment'}>
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
