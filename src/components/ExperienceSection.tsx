import { ArrowRight } from 'lucide-react';
import { COMPARISON_ROWS, ONBOARDING_STEPS } from '../data/winwinData';

export function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-[#E2E6EC] bg-[#F4F6F8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Tableau comparatif éditorial */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#447E06]">
              Comparatif concret
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#111315] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Pourquoi préférer WinWin à un bookmaker classique
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5A6472]">
              Avant de choisir votre bookmaker, comparez l’expérience réelle sur mobile : WinWin mise sur la lisibilité immédiate plutôt que sur l’accumulation visuelle.
            </p>

            <div className="mt-8 overflow-x-auto rounded-xl border border-[#E2E6EC] bg-[#FFFFFF]">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E6EC] bg-[#F4F6F8]/70">
                    <th scope="col" className="px-5 py-3.5 font-semibold text-[#111315]">
                      Critère
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold text-[#447E06]">
                      Avec WinWin
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold text-[#5A6472]">
                      Ailleurs souvent
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6EC]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <th scope="row" className="px-5 py-4 align-top font-semibold text-[#111315]">
                        {row.criterion}
                      </th>
                      <td className="px-5 py-4 align-top leading-relaxed text-[#111315]">
                        {row.winwinApproach}
                      </td>
                      <td className="px-5 py-4 align-top leading-relaxed text-[#5A6472]">
                        {row.standardFriction}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Guide en 3 étapes pour adopter WinWin */}
          <div className="rounded-2xl border border-[#E2E6EC] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5">
            <div className="border-b border-[#E2E6EC] pb-4">
              <p className="text-xs font-medium text-[#5A6472]">
                Démarrer sereinement
              </p>
              <h3 className="mt-1 text-xl font-bold text-[#111315]">
                Passer sur WinWin en 3 étapes simples
              </h3>
            </div>

            <ol className="mt-6 space-y-6">
              {ONBOARDING_STEPS.map((item) => (
                <li key={item.step} className="border-b border-[#E2E6EC] pb-5 last:border-b-0 last:pb-0">
                  <p className="text-xs font-bold text-[#447E06]">{item.step}</p>
                  <h4 className="mt-1 text-base font-bold text-[#111315]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5A6472]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-6 rounded-xl bg-[#F4F6F8] p-4">
              <p className="text-xs leading-relaxed text-[#5A6472]">
                Besoin d’être guidé avant de vous inscrire ou de poser une question sur l’offre WinWin ?
              </p>
              <a
                href="#contact"
                className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#7ED321] px-4 py-2.5 text-sm font-semibold text-[#111315] transition-colors hover:bg-[#6EC114] focus-visible:outline-2 focus-visible:outline-[#111315]"
              >
                <span>Poser une question à l’équipe</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
