import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_PROFILE, SERVICES } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  selectedService: string;
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState(SERVICES[0].title);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (selectedService) {
      setTopic(selectedService);
    }
  }, [selectedService]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${CONTACT_PROFILE.email}`;
    }
  };

  const composedSubject = `[AbbasTechWorks] ${topic}${senderName.trim() ? ` – ${senderName.trim()}` : ''}`;
  const composedBody = [
    senderName.trim() ? `Hi Abbas, my name is ${senderName.trim()}.` : 'Hi Abbas,',
    '',
    message.trim() || `I would like to discuss ${topic.toLowerCase()}.`,
  ].join('\n');

  const mailtoHref = `mailto:${CONTACT_PROFILE.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;

  const whatsappHref =
    senderName.trim() || message.trim()
      ? `${CONTACT_PROFILE.whatsappUrl}?text=${encodeURIComponent(
          `${composedSubject}\n\n${composedBody}`
        )}`
      : CONTACT_PROFILE.whatsappQueryUrl;

  const channels = [
    {
      label: 'Email',
      value: CONTACT_PROFILE.email,
      href: `mailto:${CONTACT_PROFILE.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: 'Phone',
      value: CONTACT_PROFILE.phone,
      href: CONTACT_PROFILE.phoneHref,
      icon: Phone,
      external: false,
    },
    {
      label: 'WhatsApp',
      value: CONTACT_PROFILE.whatsappLabel,
      href: CONTACT_PROFILE.whatsappQueryUrl,
      icon: MessageCircle,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: CONTACT_PROFILE.linkedinLabel,
      href: CONTACT_PROFILE.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub',
      value: CONTACT_PROFILE.githubLabel,
      href: CONTACT_PROFILE.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: 'Instagram',
      value: CONTACT_PROFILE.instagramLabel,
      href: CONTACT_PROFILE.instagramUrl,
      icon: Instagram,
      external: true,
    },
    {
      label: 'Facebook',
      value: CONTACT_PROFILE.facebookLabel,
      href: CONTACT_PROFILE.facebookUrl,
      icon: Facebook,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      ref={ref}
      className={`py-20 sm:py-24 lg:py-28 reveal-base ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct contact channels */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              Let&apos;s Work Together
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Reach out directly to discuss a website, portfolio build, custom PCB layout, or technical collaboration with AbbasTechWorks.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {channels.map((channel) => {
                const Icon = channel.icon;
                return (
                  <div
                    key={channel.label}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group flex min-w-0 items-center gap-3.5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.04] text-blue-300 transition-colors group-hover:bg-blue-500/15">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-medium text-zinc-500">
                          {channel.label}
                        </span>
                        <span className="block truncate text-sm font-medium text-zinc-100 transition-colors group-hover:text-blue-200">
                          {channel.value}
                        </span>
                      </span>
                    </a>

                    {channel.label === 'Email' ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.06] hover:text-white"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-blue-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </button>
                    ) : channel.label === 'Phone' ? (
                      <a
                        href={channel.href}
                        aria-label={`Call ${CONTACT_PROFILE.phone}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 px-3 text-xs font-medium text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:bg-white/[0.06] hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call
                      </a>
                    ) : (
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        aria-label={`Open ${channel.label}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-white shrink-0"
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right column: Direct Draft Composer (opens real Email or WhatsApp app) */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#0a0a0f] p-6 sm:p-8">
              <h3 className="text-xl font-semibold tracking-tight text-white">
                Start a Message
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Prepare your inquiry details and launch directly in Email or WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#07070b] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Service Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 h-11 w-full rounded-lg border border-white/12 bg-[#07070b] px-3.5 text-sm text-white focus:border-blue-400 focus:outline-none"
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {service.title}
                        </option>
                      ))}
                      <option value="General Engineering Inquiry">
                        General Engineering Inquiry
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, target timeline, or technical requirements..."
                    className="mt-1.5 w-full resize-none rounded-lg border border-white/12 bg-[#07070b] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoHref}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Send via Email
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-5 text-sm font-medium text-zinc-100 whitespace-nowrap shrink-0 transition-colors hover:border-white/30 hover:bg-white/[0.06]"
                  >
                    <MessageCircle className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                    Send via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
