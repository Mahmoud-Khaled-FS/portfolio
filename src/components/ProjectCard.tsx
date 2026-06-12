import { TechTag } from './TechTag';

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  links: Array<{
    label: string;
    href: string;
  }>;
}

export function ProjectCard({ title, description, tags, links }: ProjectCardProps) {
  return (
    <div className="border border-amber/15 p-8 transition-all duration-300 ease-in-out hover:bg-amber/[0.06] hover:border-amber/30">
      <h3 className="font-mono text-xl uppercase tracking-[0.08em] text-parchment">
        {title}
      </h3>
      <p className="font-body text-base text-amber-grey leading-relaxed mt-3">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mt-4">
        {tags.map((tag) => (
          <TechTag key={tag} name={tag} />
        ))}
      </div>
      <div className="flex gap-6 mt-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="font-mono text-sm uppercase tracking-wider text-amber hover:underline"
          >
            {link.label} &rarr;
          </a>
        ))}
      </div>
    </div>
  );
}
