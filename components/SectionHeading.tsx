interface SectionHeadingProps {
  children: React.ReactNode;
}

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-foreground text-center">{children}</h2>
      <div className="section-rule mt-3" aria-hidden>
        <svg
          className="section-rule__arm"
          viewBox="0 0 400 6"
          preserveAspectRatio="none"
        >
          <path d="M0 3 L368 2.45 L386 1.4 L400 3 L386 4.6 L368 3.55 Z" />
        </svg>
        <span className="section-rule__dot" />
        <svg
          className="section-rule__arm"
          viewBox="0 0 400 6"
          preserveAspectRatio="none"
        >
          <path d="M400 3 L32 2.45 L14 1.4 L0 3 L14 4.6 L32 3.55 Z" />
        </svg>
      </div>
    </div>
  );
}
