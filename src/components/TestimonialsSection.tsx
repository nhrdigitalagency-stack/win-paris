import { motion } from 'motion/react';
import { useState } from 'react';
import { TESTIMONIALS } from '../data/winwinData';

export function TestimonialsSection() {
  const [filter, setFilter] = useState<'all' | 'switch' | 'trust'>('all');

  const visibleTestimonials =
    filter === 'all'
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.category === filter);

  return (
    <section id="temoignages" className="border-b border-[#E2E6EC] bg-[#FFFFFF] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#447E06]">
              Retours rassurants
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#111315] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Pourquoi ils ont choisi WinWin comme bookmaker
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5A6472]">
              Contenus provisoires présentés à titre d’exemple structurel : remplacez ces citations par vos avis clients vérifiés avant mise en production finale.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer les témoignages"
            className="inline-flex items-center gap-1 self-start rounded-lg bg-[#F4F6F8] p-1 md:self-end"
          >
            {[
              { id: 'all', label: 'Tous' },
              { id: 'switch', label: 'Changement de bookmaker' },
              { id: 'trust', label: 'Confiance & simplicité' },
            ].map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id as 'all' | 'switch' | 'trust')}
                  className={`min-h-[38px] rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#447E06] ${
                    isActive
                      ? 'bg-[#FFFFFF] text-[#111315] shadow-xs'
                      : 'text-[#5A6472] hover:text-[#111315]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Liste éditoriale séparée par filets horizontaux plutôt que des cartes arrondies répétitives */}
        <div className="mt-12 divide-y divide-[#E2E6EC] border-y border-[#E2E6EC]">
          {visibleTestimonials.map((item) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-4">
                <p className="text-xs font-semibold text-[#447E06]">
                  {item.categoryLabel}
                </p>
                <figcaption className="mt-2 font-display text-base font-bold text-[#111315]">
                  {item.author}
                </figcaption>
                <p className="mt-0.5 text-xs text-[#5A6472]">{item.context}</p>
              </div>

              <blockquote className="text-base leading-relaxed text-[#111315] sm:text-lg md:col-span-8">
                « {item.quote} »
              </blockquote>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
