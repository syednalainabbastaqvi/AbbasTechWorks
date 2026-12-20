import { useEffect, useState } from 'react';
import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { CONTACT_PROFILE } from '../data/portfolioData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#services', label: 'Services' },
  { href: '#journey', label: 'Journey' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#050507]/90 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#050507]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#home"
          aria-label="AbbasTechWorks Home"
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-gradient-to-r after:from-blue-400 after:to-purple-400 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (plus mobile menu trigger below md) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity duration-150 hover:opacity-90"
          >
            Contact Me
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-200 transition-colors hover:bg-white/[0.06]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-white/[0.08] bg-[#07070b]/98 px-5 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex h-11 items-center rounded-lg px-3 text-base font-medium text-zinc-300 transition-colors hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex h-11 items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              Contact Me
            </a>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-4">
              <div className="flex items-center gap-1">
                <a
                  href={`mailto:${CONTACT_PROFILE.email}`}
                  onClick={() => setMenuOpen(false)}
                  aria-label={`Email ${CONTACT_PROFILE.email}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Mail className="h-4.5 w-4.5" />
                </a>
                <a
                  href={CONTACT_PROFILE.phoneHref}
                  onClick={() => setMenuOpen(false)}
                  aria-label={`Call ${CONTACT_PROFILE.phone}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Phone className="h-4.5 w-4.5" />
                </a>
                <a
                  href={CONTACT_PROFILE.whatsappQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <MessageCircle className="h-4.5 w-4.5" />
                </a>
              </div>
              <div className="flex items-center gap-1">
                <a
                  href={CONTACT_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
                <a
                  href={CONTACT_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a
                  href={CONTACT_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Instagram className="h-4.5 w-4.5" />
                </a>
                <a
                  href={CONTACT_PROFILE.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  <Facebook className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
