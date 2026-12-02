import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_LINKS = [
  { href: '#avantages', label: 'Avantages' },
  { href: '#experience', label: 'Expérience' },
  { href: '#temoignages', label: 'Témoignages' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6EC] bg-[#FFFFFF]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#111315] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] rounded"
          aria-label="WinWin — Retour en haut de page"
        >
          <span className="text-[#447E06]">Win</span>
          <span>Win</span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5A6472] transition-colors duration-150 hover:text-[#111315] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#7ED321] px-4 py-2 text-sm font-semibold text-[#111315] transition-colors duration-150 hover:bg-[#6EC114] active:translate-y-px whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#111315]"
          >
            Prendre contact
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E2E6EC] bg-[#FFFFFF] text-[#111315] transition-colors hover:bg-[#F4F6F8] md:hidden focus-visible:outline-2 focus-visible:outline-[#447E06]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigation mobile"
          className="border-t border-[#E2E6EC] bg-[#FFFFFF] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#111315] hover:bg-[#F4F6F8] focus-visible:outline-2 focus-visible:outline-[#447E06]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-[#7ED321] px-4 py-2.5 text-sm font-semibold text-[#111315] hover:bg-[#6EC114]"
            >
              Prendre contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
