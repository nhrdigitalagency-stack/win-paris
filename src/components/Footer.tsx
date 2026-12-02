import { useState } from 'react';

export function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="border-t border-[#E2E6EC] bg-[#FFFFFF] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-[#000000] p-1">
              {!logoError ? (
                <img
                  src="/assets/aistudio/images_89b2b078.jpg"
                  alt="Monogramme WW WinWin"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-xs font-extrabold">
                  <span className="text-[#7ED321]">W</span>
                  <span className="text-[#FFFFFF]">W</span>
                </div>
              )}
            </div>
            <div>
              <p className="font-display text-base font-extrabold tracking-tight text-[#111315]">
                <span className="text-[#447E06]">Win</span>Win
              </p>
              <p className="text-xs text-[#5A6472]">
                Paris sportifs, Esports, Casino &amp; WinGames
              </p>
            </div>
          </div>

          <nav aria-label="Navigation de pied de page" className="flex flex-wrap gap-6 text-sm text-[#5A6472]">
            <a href="#avantages" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Avantages
            </a>
            <a href="#experience" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Expérience
            </a>
            <a href="#temoignages" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Témoignages
            </a>
            <a href="#contact" className="hover:text-[#111315] transition-colors whitespace-nowrap">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-[#E2E6EC] pt-6 text-xs leading-relaxed text-[#5A6472] space-y-2">
          <p className="font-medium text-[#111315]">
            18+ · Jeu responsable : les jeux d’argent et de hasard sont interdits aux mineurs et comportent des risques (endettement, isolement, dépendance).
          </p>
          <p>
            © {new Date().getFullYear()} WinWin — [Mentions légales, numéro d’agrément et dispositif d’aide aux joueurs à compléter selon votre juridiction].
          </p>
        </div>
      </div>
    </footer>
  );
}
