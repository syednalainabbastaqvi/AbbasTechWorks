import { SKILL_GROUPS } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export function SkillsSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`border-b border-white/[0.07] py-20 sm:py-24 lg:py-28 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Technical Skills
            </h2>
            <p className="mt-3 max-w-xl text-base text-zinc-400">
              Focused capabilities across web development, systems programming, bare-metal firmware, and circuit board layout.
            </p>
          </div>
          <p className="text-xs text-zinc-500 whitespace-nowrap shrink-0 tabular-nums">
            7 core disciplines
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className="flex flex-col rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-6 sm:p-7"
            >
              <div className="border-b border-white/[0.08] pb-5">
                <span className="font-[var(--font-mono)] text-xs tabular-nums text-blue-400/90">
                  {group.index}.
                </span>
                <h3 className="mt-2 text-xl font-semibold tracking-tight text-white">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {group.summary}
                </p>
              </div>

              <ul className="mt-6 flex flex-col divide-y divide-white/[0.06]">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-[var(--font-display)] text-base font-semibold text-zinc-100">
                        {skill.name}
                      </span>
                      <span className="text-xs font-medium text-purple-300/80 whitespace-nowrap shrink-0">
                        {skill.focus}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {skill.scope}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
