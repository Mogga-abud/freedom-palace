export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center'
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
}) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-12`}>
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.3em] text-gold mb-3">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-serif text-navy">{title}</h2>
      {description && <p className="mt-4 text-charcoal/70 leading-relaxed">{description}</p>}
    </div>
  );
}