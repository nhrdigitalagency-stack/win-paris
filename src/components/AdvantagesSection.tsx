import { motion } from 'motion/react';
import { useState } from 'react';
import { COMPETITIVE_ADVANTAGES } from '../data/winwinData';

export function AdvantagesSection() {
  const [profileMode, setProfileMode] = useState<'regular' | 'discovery'>('regular');
  const [logoError, setLogoError] = useState(false);

  return (
    <section id="avantages" className="border-b border-[#E2E6EC] bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#447E06]">
              Avantages compétitifs
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#111315] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Conçue pour décider vite, sans bruit visuel
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5A6472]">
              Chaque choix d’interface répond à un besoin concret sur le terrain : lire une cote sans hésiter, filtrer sa discipline et suivre son ticket à tout moment.
            </p>
          </div>

          <div className="flex flex-col gap-1.5 self-start md:self-end">
            <span className="text-xs font-medium text-[#5A6472]">
              Adapter la lecture par profil
            </span>
            <div
              role="group"
              aria-label="Profil de parieur"
              className="inline-flex items-center gap-1 rounded-lg bg-[#F4F6F8] p-1"
            >
              <button
                type="button"
                onClick={() => setProfileMode('regular')}
                aria-pressed={profileMode === 'regular'}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] ${
                  profileMode === 'regular'
                    ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                    : 'text-[#5A6472] hover:text-[#111315]'
                }`}
              >
                Parieur régulier
              </button>
              <button
                type="button"
                onClick={() => setProfileMode('discovery')}
                aria-pressed={profileMode === 'discovery'}
                className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] ${
                  profileMode === 'discovery'
                    ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                    : 'text-[#5A6472] hover:text-[#111315]'
                }`}
              >
                Première visite
              </button>
            </div>
          </div>
        </div>

        {/* Grille bento asymétrique */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {COMPETITIVE_ADVANTAGES.map((item) => {
            const isWide = item.span === 'wide';
            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between rounded-xl border border-[#E2E6EC] bg-[#F4F6F8]/60 p-6 sm:p-8 ${
                  isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                }`}
              >
                <div>
                  <span className="font-display text-sm font-bold tabular-nums text-[#447E06]">
                    {item.number}
                  </span>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-[#111315]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5A6472] sm:text-base">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#E2E6EC] pt-4">
                  <p className="text-sm leading-relaxed text-[#111315]">
                    {profileMode === 'regular' ? item.detailRegular : item.detailDiscovery}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bloc identité de marque WW */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-[#E2E6EC] bg-[#111315] p-6 text-[#FFFFFF] sm:p-10 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-4">
            <div className="w-full max-w-[210px] overflow-hidden rounded-xl border border-white/10 bg-[#000000] p-4">
              {!logoError ? (
                <img
                  src="/assets/aistudio/images_89b2b078.jpg"
                  alt="Monogramme officiel WinWin vert lime et blanc sur fond noir"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="aspect-square w-full object-contain"
                />
              ) : (
                <div className="flex aspect-square items-center justify-center font-display text-5xl font-extrabold tracking-tighter">
                  <span className="text-[#7ED321]">W</span>
                  <span className="text-[#FFFFFF]">W</span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-[#7ED321]">
              Charte graphique WinWin
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#FFFFFF] sm:text-3xl">
              Une signature visuelle immédiatement reconnaissable
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD2DC] sm:text-base">
              Le contraste entre le vert lime WinWin, le blanc d’interface et le noir du monogramme WW garantit un repérage instantané des boutons d’action — de l’inscription jusqu’à la confirmation du pari.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 border-t border-white/15 pt-5 text-xs text-[#CBD2DC]">
              <span>Vert lime d’action · #7ED321</span>
              <span>Surface claire de lecture · #F4F6F8</span>
              <span>Monogramme haute visibilité · WW</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
