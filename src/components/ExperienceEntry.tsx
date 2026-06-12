import { TechTag } from './TechTag';

interface ExperienceEntryProps {
  role: string;
  company: string;
  period: string;
  description: string;
  tags: string[];
}

export function ExperienceEntry({ role, company, period, description, tags }: ExperienceEntryProps) {
  return (
    <div className="border-b border-amber/15 py-8 flex flex-col md:flex-row md:justify-between gap-4">
      <div className="flex-1">
        <h3 className="font-mono text-lg uppercase tracking-[0.08em] text-parchment">
          {role}
        </h3>
        <p className="font-body text-base text-amber-grey mt-1">{company}</p>
        <p className="font-body text-base text-amber-grey leading-relaxed mt-3 max-w-[500px]">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mt-4">
          {tags.map((tag) => (
            <TechTag key={tag} name={tag} />
          ))}
        </div>
      </div>
      <span className="font-mono text-sm text-amber-grey uppercase tracking-wider md:text-right shrink-0">
        {period}
      </span>
    </div>
  );
}
