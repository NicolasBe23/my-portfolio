import type { ReactNode } from "react";

type ProjectDetailLayoutProps = {
  title: string;
  category: string;
  description: string;
  technologies: string[];
  technologiesLabel: string;
  children: ReactNode;
};

export default function ProjectDetailLayout({
  title,
  category,
  description,
  technologies,
  technologiesLabel,
  children,
}: ProjectDetailLayoutProps) {
  return (
    <section className="w-full rounded-[2rem] border border-emerald-950/10 bg-[#f7faf7] px-5 py-8 text-slate-950 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
      <div className="mx-auto w-full max-w-[90rem]">
        <header className="grid gap-4 border-b border-emerald-950/10 pb-6 md:grid-cols-[minmax(0,1.05fr)_minmax(16rem,0.95fr)] md:items-end md:gap-8">
          <div>
            <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
              {category}
            </span>
            <h1 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              {title}
            </h1>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            {description}
          </p>
        </header>

        {technologies.length > 0 && (
          <ul
            aria-label={technologiesLabel}
            className="mt-5 flex flex-wrap gap-2"
          >
            {technologies.map((technology) => (
              <li
                key={technology}
                className="rounded-lg border border-slate-200 bg-white/80 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                {technology}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-7 space-y-6">{children}</div>
      </div>
    </section>
  );
}
