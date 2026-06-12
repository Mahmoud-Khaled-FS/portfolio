import { SectionLabel } from '@/components/SectionLabel';
import { ProjectCard } from '@/components/ProjectCard';
import portfolio from '@/content/portfolio.json';
import { useScrollEntrance } from '@/hooks/useScrollEntrance';

export function ProjectsSection() {
  const headingRef = useScrollEntrance({
    children: '.proj-heading',
    direction: 'up',
    distance: 20,
    duration: 0.6,
  });

  const cardsRef = useScrollEntrance({
    children: '.proj-card',
    direction: 'up',
    distance: 20,
    stagger: 0.1,
    duration: 0.6,
    scale: 0.97,
  });
  const { stage, label, heading, items } = portfolio.projects;

  return (
    <section id="projects" className="bg-charcoal-dark relative z-20">
      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-24 md:py-[100px]">
        <SectionLabel stage={stage} label={label} />

        <div ref={headingRef}>
          <h2 className="proj-heading font-pixel text-2xl md:text-[32px] uppercase text-parchment mb-12">
            {heading}
          </h2>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((project) => (
            <div key={project.title} className="proj-card">
              <ProjectCard
                title={project.title}
                description={project.description}
                tags={project.tags}
                links={project.links}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
