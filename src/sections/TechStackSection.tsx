import { SectionLabel } from '@/components/SectionLabel';
import { StackCard, type StackCardIcon } from '@/components/StackCard';
import portfolio from '@/content/portfolio.json';
import { useScrollEntrance } from '@/hooks/useScrollEntrance';

export function TechStackSection() {
  const headingRef = useScrollEntrance({
    children: '.stack-heading',
    direction: 'up',
    distance: 20,
    duration: 0.6,
  });

  const cardsRef = useScrollEntrance({
    children: '.stack-card',
    direction: 'up',
    distance: 20,
    stagger: 0.08,
    duration: 0.6,
  });
  const { stage, label, heading, stacks } = portfolio.techStack;

  return (
    <section id="stack" className="bg-charcoal-dark relative z-20">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-24 md:py-[100px]">
        <SectionLabel stage={stage} label={label} />

        <div ref={headingRef}>
          <h2 className="stack-heading font-pixel text-2xl md:text-[32px] uppercase text-parchment mb-12">
            {heading}
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stacks.map((stack) => (
            <div key={stack.category} className="stack-card">
              <StackCard icon={stack.icon as StackCardIcon} category={stack.category} tools={stack.tools} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
