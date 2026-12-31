import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import useScrollReveal from '../hooks/useScrollReveal';
import {
  CATCH_UP_FOOTNOTE,
  LATE_FEE_FOOTNOTE,
  NO_PRACTICE_DATES,
  SCHEDULE_NOTE,
  SEASON_LABEL,
  coachLabel,
  getTeamBySlug,
} from '../data/teams';

function CoachNames({ coaches }) {
  return coaches.map((coach, index) => {
    const prefix = index === 0 ? '' : index === coaches.length - 1 ? ' & ' : ', ';
    const name = coach.onStaffPage ? (
      <Link to="/coaches" className="text-maroon-light hover:text-white underline-offset-2 hover:underline">
        {coach.firstName}
      </Link>
    ) : (
      coach.firstName
    );
    return (
      <React.Fragment key={coach.firstName}>
        {prefix}
        {name}
      </React.Fragment>
    );
  });
}

export default function TeamDetail() {
  const { slug } = useParams();
  const team = getTeamBySlug(slug);
  const [headRef, headVisible] = useScrollReveal();

  if (!team) {
    return <Navigate to="/teams" replace />;
  }

  return (
    <div className="pt-20 bg-paper">
      <section className="relative pt-24 pb-20 px-6 bg-ink text-center">
        <div ref={headRef} className={`max-w-7xl mx-auto reveal ${headVisible ? 'is-visible' : ''}`}>
          <p className="text-maroon-light font-bold uppercase tracking-widest text-sm mb-3">
            <Link to="/teams" className="hover:text-white">{SEASON_LABEL} Angels Teams</Link>
          </p>
          <h1 className="font-display text-5xl font-bold text-white mb-4 uppercase tracking-tight">{team.name}</h1>
          <p className="text-xl text-white/80">
            {team.coaches.length === 1 ? 'Coach ' : 'Coaches '}
            <CoachNames coaches={team.coaches} />
          </p>
          <p className="text-white/60 text-sm mt-4 italic">{SCHEDULE_NOTE}</p>
        </div>
        <div className="divider-cut bg-paper" aria-hidden="true" />
      </section>

      <section className="py-16 px-6 bg-paper">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="card-cut bg-taupe-light p-8">
            <p className="text-xs font-bold text-maroon uppercase tracking-wider mb-2">Practice</p>
            <p className="text-ink font-medium text-lg">
              {team.practice.days} {team.practice.time}
            </p>
            <p className="text-ink/80 mt-2">
              {team.practice.location} (unless otherwise noted)
            </p>
          </div>

          <div className="card-cut bg-white p-8">
            <p className="text-xs font-bold text-maroon uppercase tracking-wider mb-2">No practice</p>
            <p className="text-ink/80 mb-4">Schools closed and spring break. All teams.</p>
            <ul className="space-y-2 text-ink">
              {NO_PRACTICE_DATES.map((date) => (
                <li key={date}>{date}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-taupe-light">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-ink mb-4 text-center uppercase tracking-tight">Tournaments</h2>
          <div className="h-1 w-20 bg-maroon mx-auto mb-10 rule-cut" />
          <div className="card-cut bg-white p-8 md:p-10">
            {team.tournaments.map((month, index) => (
              <div key={`${month.month}-${month.year}`} className={index > 0 ? 'mt-8 pt-8 border-t border-taupe' : ''}>
                <h3 className="font-display text-2xl font-bold text-ink uppercase mb-4">
                  {month.month} {month.year}
                </h3>
                <div className="space-y-4">
                  {month.events.map((event) => (
                    <div
                      key={`${event.name}-${event.dates}`}
                      className={event.travel ? 'bg-amber-100 border border-amber-300 px-4 py-3' : ''}
                    >
                      <p className="text-ink font-medium">
                        {event.name} ({event.dates}), {event.location}
                      </p>
                      {event.travel && (
                        <p className="text-xs font-bold uppercase tracking-wider text-maroon mt-1">Travel</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-ink/50 text-xs text-center mt-6 italic">{SCHEDULE_NOTE}</p>
        </div>
      </section>

      <section className="py-16 px-6 bg-paper">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-ink mb-4 text-center uppercase tracking-tight">Cost &amp; payment</h2>
          <div className="h-1 w-20 bg-maroon mx-auto mb-10 rule-cut" />

          <div className="card-cut bg-ink text-white p-8 text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-maroon-light mb-2">Total cost</p>
            <p className="font-display text-5xl font-bold">{team.cost.total}</p>
          </div>

          <div className="space-y-4 mt-6">
            {team.cost.items.map((item) => (
              <div key={item.label} className="card-cut bg-taupe-light p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="text-ink font-medium">{item.label}</p>
                <p className="text-xl font-bold text-ink">{item.amount}</p>
              </div>
            ))}
            <div className="card-cut bg-taupe-light p-6">
              <p className="text-xs font-bold text-maroon uppercase tracking-wider mb-1">Payment plan</p>
              <p className="text-ink font-medium mb-3">{team.cost.planNote}</p>
              <ul className="text-ink space-y-1">
                {team.cost.plan.map((row) => (
                  <li key={row.date} className="flex justify-between gap-4 border-t border-taupe/70 pt-2">
                    <span>{row.date}</span>
                    <span className="font-bold">{row.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 space-y-3 text-ink/70 text-sm leading-relaxed">
            <p>** {LATE_FEE_FOOTNOTE}</p>
            {team.includeCatchUpFootnote && <p>** {CATCH_UP_FOOTNOTE}</p>}
          </div>
        </div>
      </section>

      <section className="py-10 px-6 bg-taupe-light">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <Link to="/teams" className="font-bold text-maroon uppercase tracking-wider text-sm hover:text-maroon-dark">
            ← All teams
          </Link>
          <p className="text-ink/60 text-sm">{coachLabel(team.coaches)}</p>
        </div>
      </section>
    </div>
  );
}
