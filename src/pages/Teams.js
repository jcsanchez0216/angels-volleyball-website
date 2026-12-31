import React from 'react';
import { Link } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import { SEASON_LABEL, teamListLabel, teams } from '../data/teams';

export default function Teams() {
  const [headRef, headVisible] = useScrollReveal();

  return (
    <div className="pt-20 bg-paper">
      <section className="relative pt-24 pb-20 px-6 bg-ink text-center">
        <div ref={headRef} className={`max-w-7xl mx-auto reveal ${headVisible ? 'is-visible' : ''}`}>
          <h1 className="font-display text-5xl font-bold text-white mb-6 uppercase tracking-tight">
            {SEASON_LABEL} Angels Teams
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Practice times, tournament schedules, and season costs for each team.
          </p>
        </div>
        <div className="divider-cut bg-paper" aria-hidden="true" />
      </section>

      <section className="py-20 px-6 bg-paper">
        <div className="max-w-3xl mx-auto">
          <div className="card-cut bg-white border border-taupe overflow-hidden">
            <div className="bg-taupe-light px-6 py-4 border-b border-taupe">
              <h2 className="font-display text-2xl font-bold text-ink uppercase tracking-tight">
                {SEASON_LABEL} Season
              </h2>
            </div>
            <ul>
              {teams.map((team) => (
                <li key={team.slug} className="border-b border-taupe last:border-0">
                  <Link
                    to={`/teams/${team.slug}`}
                    className="flex items-center justify-between gap-4 px-6 py-4 text-maroon font-semibold hover:bg-taupe-light hover:text-maroon-dark transition-colors"
                  >
                    <span>{teamListLabel(team)}</span>
                    <span aria-hidden="true" className="text-ink/40">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-ink/50 text-xs text-center mt-6 italic">Dates and schedule subject to change.</p>
        </div>
      </section>
    </div>
  );
}
