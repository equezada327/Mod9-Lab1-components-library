
interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export default function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-8">
      <h2 className="text-2xl mb-3">{title}</h2>
      <div className="grid gap-2">{children}</div>
    </section>
  );
}
