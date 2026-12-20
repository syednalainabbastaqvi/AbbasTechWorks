import { useState } from 'react';
import { ArrowRight, Mail, Cpu } from 'lucide-react';
import { BRAND, DISCIPLINE_PILLARS } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative overflow-hidden border-b border-white/[0.07]">
      {/* Subtle architectural background gradient and grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 engineering-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/4 h-[28rem] w-[28rem] rounded-full bg-blue-600/[0.11] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 right-1/6 h-[24rem] w-[24rem] rounded-full bg-purple-600/[0.10] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Typography & CTAs */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium tracking-wide text-blue-300/90">
              {BRAND.name}
            </p>

            <h1 className="mt-4 text-[clamp(2.15rem,4.4vw,3.65rem)] font-semibold leading-[1.08] tracking-tight text-white">
              Syed Nalain Abbas Taqvi
            </h1>

            <p className="mt-3 text-lg sm:text-xl font-medium leading-snug text-zinc-200">
              Computer Engineer{' '}
              <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                |
              </span>{' '}
              <span className="brand-gradient-text">Web Developer</span>{' '}
              <span className="mx-1.5 text-zinc-600" aria-hidden="true">
                |
              </span>{' '}
              PCB Designer
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              {BRAND.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-6 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:opacity-92 active:scale-[0.99]"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-6 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.06]"
              >
                <Mail className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </div>

          {/* Right column: Studio portrait */}
          <div className="lg:col-span-5 flex items-center">
            <div className="relative w-full overflow-hidden rounded-2xl border border-white/[0.12] bg-white aspect-square max-h-[520px]">
              {!imgError ? (
                <>
                  <img
                    src={`${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-05-02_at_5.57.19_PM_d7a53b74.jpeg`}
                    alt="Portrait of Syed Nalain Abbas Taqvi, Computer Engineer, Web Developer, and PCB Designer"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/80 via-[#050507]/15 to-transparent"
                  />
                </>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-blue-950/50 via-[#0a0a10] to-purple-950/50 p-8 text-center">
                  <Cpu className="h-12 w-12 text-blue-400/80" aria-hidden="true" />
                  <p className="mt-4 font-[var(--font-display)] text-lg font-semibold text-white">
                    Syed Nalain Abbas Taqvi
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{BRAND.title}</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="text-xs font-medium tracking-wide text-zinc-300">
                  Hardware &middot; Firmware &middot; Web Software
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width discipline row below hero split */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3 sm:gap-8 lg:mt-16">
          {DISCIPLINE_PILLARS.map((item) => (
            <div key={item.index} className="space-y-1.5">
              <p className="font-[var(--font-mono)] text-xs tabular-nums text-blue-400/90">
                {item.index}.
              </p>
              <h2 className="text-base font-semibold text-white">{item.label}</h2>
              <p className="text-sm leading-relaxed text-zinc-400">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
