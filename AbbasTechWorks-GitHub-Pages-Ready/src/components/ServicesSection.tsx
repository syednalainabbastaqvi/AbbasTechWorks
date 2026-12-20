import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={`border-b border-white/[0.07] py-20 sm:py-24 lg:py-28 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Engineering support tailored for startups, independent makers, students, and small teams needing reliable web or hardware delivery.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:gap-6"
              >
                <div className="sm:col-span-1">
                  <span className="font-[var(--font-mono)] text-xs tabular-nums text-blue-400/90">
                    {service.index}.
                  </span>
                </div>

                <div className="sm:col-span-8">
                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 max-w-[58ch]">
                    {service.description}
                  </p>
                  <p className="mt-4 text-xs text-zinc-500">
                    {service.deliverables.join(' · ')}
                  </p>
                </div>

                <div className="sm:col-span-3 flex sm:justify-end sm:items-start pt-1">
                  <a
                    href="#contact"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:text-blue-300"
                  >
                    Inquire
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
