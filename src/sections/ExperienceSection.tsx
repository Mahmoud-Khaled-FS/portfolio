import { SectionLabel } from '@/components/SectionLabel';
import { ExperienceEntry } from '@/components/ExperienceEntry';
import portfolio from '@/content/portfolio.json';
import { useScrollEntrance } from '@/hooks/useScrollEntrance';

export function ExperienceSection() {
  const headingRef = useScrollEntrance({
    children: '.exp-heading',
    direction: 'up',
    distance: 20,
    duration: 0.6,
  });

  const entriesRef = useScrollEntrance({
    children: '.exp-entry',
    direction: 'left',
    distance: 20,
    stagger: 0.1,
    duration: 0.6,
  });
  const { stage, label, heading, items } = portfolio.experience;

  return (
    <section id="experience" className="bg-charcoal-dark relative z-20">
      <div className="max-w-[800px] mx-auto px-6 md:px-12 py-24 md:py-[100px]">
        <SectionLabel stage={stage} label={label} />

        <div ref={headingRef}>
          <h2 className="exp-heading font-pixel text-2xl md:text-[32px] uppercase text-parchment mb-12">
            {heading}
          </h2>
        </div>

        <div ref={entriesRef}>
          {items.map((exp) => (
            <div key={exp.role + exp.company} className="exp-entry">
              <ExperienceEntry
                role={exp.role}
                company={exp.company}
                period={exp.period}
                description={exp.description}
                tags={exp.tags}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
