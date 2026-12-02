import { ArrowRight, Check, Smartphone } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { UNIVERSE_PREVIEWS } from '../data/winwinData';

export function HeroSection() {
  const [activeUniverseId, setActiveUniverseId] = useState<'sports' | 'esports' | 'casino' | 'wingames'>('sports');
  const [appImageError, setAppImageError] = useState(false);

  const activeUniverse =
    UNIVERSE_PREVIEWS.find((item) => item.id === activeUniverseId) ?? UNIVERSE_PREVIEWS[0];

  return (
    <section id="top" className="border-b border-[#E2E6EC] bg-[#F4F6F8] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Colonne éditoriale */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#447E06]">
                Bookmaker mobile · Sports · Esports · Casino · WinGames
              </p>

              <h1
                className="mt-4 text-[clamp(2.25rem,4vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-[#111315]"
                style={{ textWrap: 'balance' }}
              >
                Pourquoi choisir WinWin comme bookmaker au quotidien.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A6472] sm:text-lg">
                WinWin se démarque des plateformes encombrées par une interface claire, rapide sur mobile et pensée pour accéder sans effort au sport, à l’esport, au casino et aux WinGames.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#7ED321] px-6 py-3 text-sm font-semibold text-[#111315] transition-colors duration-150 hover:bg-[#6EC114] active:translate-y-px whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#111315]"
                >
                  <span>Choisir WinWin &amp; nous contacter</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#avantages"
                  className="inline-flex min-h-[44px] items-center justify-center px-2 py-2 text-sm font-semibold text-[#111315] underline decoration-[#E2E6EC] decoration-2 underline-offset-8 transition-colors hover:decoration-[#7ED321] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] rounded"
                >
                  Voir les avantages compétitifs
                </a>
              </div>
            </div>

            {/* Découverte des 4 univers WinWin */}
            <div className="mt-10 rounded-xl border border-[#E2E6EC] bg-[#FFFFFF] p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E6EC] pb-4">
                <span className="text-sm font-semibold text-[#111315]">
                  Ce que vous offre WinWin
                </span>
                <div
                  role="tablist"
                  aria-label="Univers proposés par WinWin"
                  className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F4F6F8] p-1"
                >
                  {UNIVERSE_PREVIEWS.map((universe) => {
                    const isActive = universe.id === activeUniverseId;
                    return (
                      <button
                        key={universe.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveUniverseId(universe.id)}
                        className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] ${
                          isActive
                            ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                            : 'text-[#5A6472] hover:text-[#111315]'
                        }`}
                      >
                        {universe.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div
                key={activeUniverse.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="mt-4"
              >
                <h2 className="text-base font-bold text-[#111315]">
                  {activeUniverse.headline}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5A6472]">
                  {activeUniverse.summary}
                </p>
                <ul className="mt-4 space-y-2">
                  {activeUniverse.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-sm text-[#111315]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#447E06]" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Colonne produit : présentation de l'interface WinWin */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#5A6472]">
                    Aperçu réel de l’application
                  </p>
                  <p className="text-sm font-bold text-[#111315]">
                    Une interface pensée pour la lisibilité
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#447E06]">
                  Mobile-first
                </span>
              </div>

              <div className="my-6 flex justify-center">
                <div className="w-full max-w-[270px] overflow-hidden rounded-[26px] border border-[#E2E6EC] bg-[#F4F6F8] p-2 shadow-sm">
                  {!appImageError ? (
                    <img
                      src="/assets/aistudio/images__1__eed3e71c.jpg"
                      alt="Interface officielle de l'application mobile WinWin : boutons Log in et Registration verts, onglets Sports, Esports, Casino, WinGames et matchs en direct"
                      referrerPolicy="no-referrer"
                      onError={() => setAppImageError(true)}
                      className="h-auto w-full rounded-[20px] object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[9/16] flex-col items-center justify-center rounded-[20px] bg-[#FFFFFF] p-6 text-center">
                      <Smartphone className="h-10 w-10 text-[#447E06]" aria-hidden="true" />
                      <p className="mt-3 font-display text-lg font-bold text-[#111315]">
                        Application WinWin
                      </p>
                      <p className="mt-1 text-xs text-[#5A6472]">
                        Interface claire · Accès direct
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F6F8] p-4 space-y-2 text-xs text-[#5A6472]">
                <p className="font-semibold text-[#111315]">
                  Trois repères visibles dès l’écran d’accueil :
                </p>
                <p>
                  1. Accès immédiat <strong className="text-[#111315]">Log in / Registration</strong> en vert WinWin.
                </p>
                <p>
                  2. Filtres par sport et distinction nette entre <strong className="text-[#111315]">Top LIVE</strong> et <strong className="text-[#111315]">Top pré-match</strong>.
                </p>
                <p>
                  3. Barre inférieure dédiée : Populaire, Favoris, Ticket, Historique et Menu.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bandeau factuel sous le hero */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E2E6EC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Offre complète</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Sports, Esports, Casino &amp; WinGames
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Clarté d’usage</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Zéro surcharge sur l’écran d’accueil
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Confort mobile</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Navigation rapide à une main
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Accompagnement</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Prise de contact directe ci-dessous
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
