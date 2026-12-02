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
                Paris sportifs · Esports · Casino · WinGames
              </p>

              <h1
                className="mt-4 text-[clamp(2.25rem,4vw,3.65rem)] font-extrabold leading-[1.08] tracking-tight text-[#111315]"
                style={{ textWrap: 'balance' }}
              >
                Pariez avec clarté, du pré-match au direct.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5A6472] sm:text-lg">
                WinWin réunit paris sportifs, compétitions esports, casino et WinGames dans une interface mobile conçue pour lire les cotes au premier regard et valider votre ticket sans détour.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#7ED321] px-6 py-3 text-sm font-semibold text-[#111315] transition-colors duration-150 hover:bg-[#6EC114] active:translate-y-px whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#111315]"
                >
                  <span>Prendre contact</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#avantages"
                  className="inline-flex min-h-[44px] items-center justify-center px-2 py-2 text-sm font-semibold text-[#111315] underline decoration-[#E2E6EC] decoration-2 underline-offset-8 transition-colors hover:decoration-[#7ED321] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] rounded"
                >
                  Explorer les avantages
                </a>
              </div>
            </div>

            {/* Sélecteur interactif des 4 univers WinWin */}
            <div className="mt-10 rounded-xl border border-[#E2E6EC] bg-[#FFFFFF] p-5 sm:p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-[#E2E6EC] pb-4">
                <span className="text-sm font-semibold text-[#111315]">
                  Aperçu par univers WinWin
                </span>
                <div
                  role="tablist"
                  aria-label="Univers WinWin"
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

          {/* Colonne produit : capture authentique de l'application WinWin */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E6EC] bg-[#FFFFFF] p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#E2E6EC] pb-4">
                <div>
                  <p className="text-xs font-medium text-[#5A6472]">
                    Interface mobile WinWin
                  </p>
                  <p className="text-sm font-bold text-[#111315]">
                    {activeUniverse.sampleFixture.competition}
                  </p>
                </div>
                <span className="text-xs font-semibold tabular-nums text-[#447E06]">
                  1X2 · Direct
                </span>
              </div>

              <div className="my-6 flex justify-center">
                <div className="w-full max-w-[270px] overflow-hidden rounded-[26px] border border-[#E2E6EC] bg-[#F4F6F8] p-2 shadow-sm">
                  {!appImageError ? (
                    <img
                      src="/assets/aistudio/images__1__eed3e71c.jpg"
                      alt="Capture d'écran de l'application mobile WinWin affichant les cotes en direct, les disciplines sportives et le bouton Bet slip"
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
                        Top LIVE · Top pré-match · Bet slip
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="rounded-xl bg-[#F4F6F8] p-4">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5A6472]">
                  <span className="font-medium text-[#111315]">{activeUniverse.sampleFixture.match}</span>
                  <span className="tabular-nums shrink-0">{activeUniverse.sampleFixture.context}</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {activeUniverse.sampleFixture.odds.map((odd) => (
                    <div
                      key={odd.label}
                      className="flex items-center justify-between rounded-lg border border-[#E2E6EC] bg-[#FFFFFF] px-2.5 py-2 text-xs"
                    >
                      <span className="text-[#5A6472]">{odd.label}</span>
                      <span className="font-bold tabular-nums text-[#111315]">{odd.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bandeau factuel sous le hero (4 piliers sans chiffres inventés) */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E2E6EC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Couverture sportive</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Football, Tennis, Basket, Hockey, Volley
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Rythme de jeu</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Top LIVE &amp; Top pré-match réunis
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Ergonomie tactile</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Bouton Bet slip central permanent
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#5A6472]">Suivi simplifié</p>
            <p className="mt-1 text-base font-bold text-[#111315]">
              Favoris, alertes et historique direct
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
