interface SectionLabelProps {
  stage: string;
  label: string;
}

export function SectionLabel({ stage, label }: SectionLabelProps) {
  return (
    <p className="font-mono text-sm tracking-[0.12em] uppercase text-amber-grey mb-10">
      {stage} — {label}
    </p>
  );
}
