interface SectionHeadingProps {
  children: React.ReactNode;
}

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-foreground text-center">{children}</h2>
      <div className="section-rule mt-3" aria-hidden>
        <span className="section-rule__arrow section-rule__arrow--left" />
        <span className="section-rule__stretch" />
        <span className="section-rule__dot" />
        <span className="section-rule__stretch" />
        <span className="section-rule__arrow section-rule__arrow--right" />
      </div>
    </div>
  );
}
