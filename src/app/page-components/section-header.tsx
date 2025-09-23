type SectionHeaderProps = {
  title: string;
  description: string;
};

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="text-center max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold font-headline">
        <span className="text-primary drop-shadow-[0_0_8px_hsl(var(--primary))]">{title.split(' ')[0]}</span>
        {' '}
        {title.split(' ').slice(1).join(' ')}
      </h2>
      <p className="mt-3 text-lg text-muted-foreground">{description}</p>
    </div>
  );
}
