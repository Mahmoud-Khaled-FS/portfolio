import { SectionLabel } from '@/components/SectionLabel';
import portfolio from '@/content/portfolio.json';
import { useScrollEntrance } from '@/hooks/useScrollEntrance';

export function ContactSection() {
  const ref = useScrollEntrance({
    children: '.contact-animate',
    direction: 'up',
    distance: 20,
    stagger: 0.15,
    duration: 0.8,
    threshold: 'top 70%',
  });
  const { stage, label, heading, description, email, socialLinks } = portfolio.contact;

  return (
    <section id="contact" className="bg-charcoal-dark relative z-20">
      <div className="max-w-[600px] mx-auto px-6 md:px-12 py-24 md:py-[120px] text-center">
        <div ref={ref}>
          <div className="contact-animate">
            <SectionLabel stage={stage} label={label} />
          </div>

          <h2 className="contact-animate font-pixel text-3xl md:text-[48px] uppercase text-parchment leading-tight">
            {heading}
          </h2>

          <p className="contact-animate font-body text-base text-amber-grey max-w-[440px] mx-auto mt-6 leading-relaxed">
            {description}
          </p>

          <a
            href={`mailto:${email}`}
            className="contact-animate inline-block font-mono text-2xl text-amber mt-8 hover:opacity-70 transition-opacity duration-300"
          >
            {email}
          </a>

          <div className="contact-animate flex justify-center gap-8 mt-10">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-sm uppercase tracking-[0.1em] text-amber-grey hover:text-amber transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
