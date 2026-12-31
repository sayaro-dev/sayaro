export function PageHero({
  label,
  title,
  subtitle,
}: {
  label?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-background pb-6 pt-14 lg:pb-16 lg:pt-28">
      <div className="mx-auto max-w-[1400px] px-6">
        <h1 className="max-w-3xl font-heading text-balance text-[36px] font-medium leading-[1.1] tracking-[-0.04em] lg:text-[64px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-xl text-lg text-neutral-500">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
