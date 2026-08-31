import { FadeIn } from "@/components/ui/FadeIn";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  narrow?: boolean;
}

export function PageHero({ eyebrow, title, description, narrow = false }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy pt-32 pb-20 text-white">
      <div className="page-hero-ambience absolute inset-0" />
      <div className="page-hero-grid absolute inset-0 bg-[size:44px_44px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute right-[10%] top-24 h-28 w-28 rounded-full border border-emerald/30" />
      <div className="page-hero-spark absolute right-[14%] top-40 h-3 w-3 rounded-full bg-emerald" />
      <div className="page-hero-rule absolute bottom-0 left-0 h-1.5 w-full" />

      <div className={`relative mx-auto px-6 lg:px-8 ${narrow ? "max-w-3xl" : "max-w-7xl"}`}>
        <FadeIn>
          {eyebrow && (
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-light">
              <span className="h-2 w-2 rounded-full bg-emerald" />
              {eyebrow}
            </p>
          )}
          <h1 className="page-hero-title max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-light">
              {description}
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
