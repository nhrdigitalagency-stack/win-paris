import { useState } from 'react';
import { COMPARISON_ROWS } from '../data/winwinData';

interface DemoSelection {
  match: string;
  pick: string;
  odd: number;
}

const DEMO_MATCHES = [
  {
    id: 'm1',
    league: 'Brazil · Copa do Brasil (aperçu maquette)',
    teams: 'America Natal vs Corinthians Paulista',
    options: [
      { pick: 'W1', odd: 7.02 },
      { pick: 'X', odd: 3.21 },
      { pick: 'W2', odd: 1.67 },
    ],
  },
  {
    id: 'm2',
    league: 'ATP · Madrid Doubles (aperçu maquette)',
    teams: 'Venus/Murray vs Doumbia/Reboul',
    options: [
      { pick: 'W1', odd: 1.85 },
      { pick: 'W2', odd: 1.92 },
    ],
  },
];

export function ExperienceSection() {
  const [selected, setSelected] = useState<DemoSelection>({
    match: 'America Natal vs Corinthians Paulista',
    pick: 'W2',
    odd: 1.67,
  });
  const [stake, setStake] = useState<number>(10);

  const potentialReturn = (stake * selected.odd).toFixed(2);

  return (
    <section id="experience" className="border-b border-[#E2E6EC] bg-[#F4F6F8] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Tableau comparatif éditorial */}
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#447E06]">
              Ergonomie comparée
            </p>
            <h2
              className="mt-2 text-2xl font-extrabold tracking-tight text-[#111315] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Ce que vous gagnez dès la première session
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5A6472]">
              L’architecture WinWin supprime les étapes superflues entre le choix d’une rencontre et la lecture de votre ticket.
            </p>

            <div className="mt-8 overflow-x-auto rounded-xl border border-[#E2E6EC] bg-[#FFFFFF]">
              <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#E2E6EC] bg-[#F4F6F8]/70">
                    <th scope="col" className="px-5 py-3.5 font-semibold text-[#111315]">
                      Critère
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold text-[#447E06]">
                      Approche WinWin
                    </th>
                    <th scope="col" className="px-5 py-3.5 font-semibold text-[#5A6472]">
                      Parcours classiques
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

          {/* Démonstrateur interactif du Bet slip */}
          <div className="rounded-2xl border border-[#E2E6EC] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5">
            <div className="border-b border-[#E2E6EC] pb-4">
              <p className="text-xs font-medium text-[#5A6472]">
                Démonstration interactive · Données issues de votre capture
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#111315]">
                Simuler un ticket Bet slip
              </h3>
            </div>

            <div className="mt-5 space-y-5">
              {DEMO_MATCHES.map((match) => (
                <div key={match.id} className="border-b border-[#E2E6EC] pb-4 last:border-b-0 last:pb-0">
                  <p className="text-xs text-[#5A6472]">{match.league}</p>
                  <p className="mt-0.5 text-sm font-semibold text-[#111315]">{match.teams}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {match.options.map((opt) => {
                      const isPicked =
                        selected.match === match.teams && selected.pick === opt.pick;
                      return (
                        <button
                          key={opt.pick}
                          type="button"
                          onClick={() =>
                            setSelected({
                              match: match.teams,
                              pick: opt.pick,
                              odd: opt.odd,
                            })
                          }
                          aria-pressed={isPicked}
                          className={`flex min-h-[40px] flex-1 items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#447E06] ${
                            isPicked
                              ? 'border-[#447E06] bg-[#7ED321] text-[#111315]'
                              : 'border-[#E2E6EC] bg-[#F4F6F8] text-[#111315] hover:bg-[#E2E6EC]/60'
                          }`}
                        >
                          <span>{opt.pick}</span>
                          <span className="tabular-nums font-bold">{opt.odd.toFixed(2)}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#F4F6F8] p-4">
              <div className="flex items-center justify-between gap-2 text-xs text-[#5A6472]">
                <span>Sélection active</span>
                <span className="font-semibold text-[#111315]">
                  {selected.pick} · {selected.odd.toFixed(2)}
                </span>
              </div>
              <p className="mt-1 truncate text-xs font-medium text-[#111315]">
                {selected.match}
              </p>

              <div className="mt-4 flex items-center justify-between gap-4">
                <label htmlFor="demo-stake" className="text-xs font-medium text-[#5A6472]">
                  Mise simulée (€)
                </label>
                <div className="flex items-center gap-1.5">
                  {[5, 10, 25, 50].map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      onClick={() => setStake(amount)}
                      className={`min-h-[34px] rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                        stake === amount
                          ? 'bg-[#111315] text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#111315] border border-[#E2E6EC] hover:bg-[#E2E6EC]/50'
                      }`}
                    >
                      {amount}
                    </button>
                  ))}
                </div>
              </div>

              <input
                id="demo-stake"
                type="range"
                min={1}
                max={100}
                value={stake}
                onChange={(e) => setStake(Number(e.target.value))}
                className="mt-3 w-full accent-[#447E06]"
              />

              <div className="mt-4 flex items-baseline justify-between border-t border-[#E2E6EC] pt-3">
                <span className="text-xs font-medium text-[#5A6472]">
                  Gain brut calculé (exemple)
                </span>
                <span className="font-display text-xl font-extrabold tabular-nums text-[#111315]">
                  {potentialReturn} €
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
