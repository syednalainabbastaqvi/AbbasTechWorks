import { BRAND } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

const FOCUS_AREAS = [
  {
    label: 'Primary Brand',
    value: 'AbbasTechWorks',
  },
  {
    label: 'Engineering Focus',
    value: 'Web Applications, Embedded Firmware & PCB Layout',
  },
  {
    label: 'Core Stack',
    value: 'HTML, CSS, JavaScript, C++, Python, AVR Assembly',
  },
  {
    label: 'Working Principles',
    value: 'Readable Code, Verified Hardware & Responsive Design',
  },
];

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`border-b border-white/[0.07] py-20 sm:py-24 lg:py-28 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              About Me
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 max-w-xs">
              Practical computer engineering combining software craft with hands-on electronics.
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xl sm:text-2xl font-medium leading-snug text-zinc-100 max-w-2xl">
              {BRAND.aboutLead}
            </p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-zinc-400 max-w-[68ch]">
              {BRAND.aboutBody.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-10 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 sm:grid-cols-2">
              {FOCUS_AREAS.map((item) => (
                <div key={item.label}>
                  <dt className="text-xs font-medium text-zinc-500">{item.label}</dt>
                  <dd className="mt-1.5 text-sm font-medium text-zinc-200">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
