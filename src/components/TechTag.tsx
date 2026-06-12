interface TechTagProps {
  name: string;
}

export function TechTag({ name }: TechTagProps) {
  return (
    <span className="inline-block border border-amber/20 px-3 py-1.5 font-mono text-sm uppercase tracking-wider text-amber-grey">
      {name}
    </span>
  );
}
