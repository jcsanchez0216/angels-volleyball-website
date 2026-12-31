export const SEASON_LABEL = '2026-2027';

export const SCHEDULE_NOTE = '*Dates and schedule subject to change.';

export const NO_PRACTICE_DATES = [
  'Tuesday, March 23, 2027',
  'Thursday, March 25, 2027',
  'Tuesday, March 30, 2027',
];

export const LATE_FEE_FOOTNOTE =
  'Payments are due within 5 days of the posted date. If payment is not received within 5 days, a $20 late fee will be added. If payment (including late fee) is not received after the late fee is added, the athlete will be removed from the roster and will not be allowed to practice or participate in tournaments.';

export const CATCH_UP_FOOTNOTE =
  'Players accepted at later dates will still be responsible for full payment; coordinate with directors for catch-up payment plans.';

const mariahAlyssaSchedule = [
  {
    month: 'December',
    year: 2026,
    events: [
      { name: 'Albuquerque Christmas Extravaganza', dates: 'Dec 20', location: 'Alb. NM' },
    ],
  },
  {
    month: 'January',
    year: 2027,
    events: [
      { name: 'Albuquerque Winter Mini Tournament', dates: 'Jan 9', location: 'Alb NM' },
    ],
  },
  {
    month: 'February',
    year: 2027,
    events: [
      { name: 'Rio Rancho Spring Series Tournament', dates: 'Feb 7', location: 'Alb NM' },
      { name: 'Albuquerque Sweetheart Mini Tournament', dates: 'Feb 21', location: 'Alb NM' },
    ],
  },
  {
    month: 'March',
    year: 2027,
    events: [
      { name: 'Albuquerque Shamrock Mini Tournament', dates: 'Mar 6', location: 'Alb NM' },
      { name: 'DCVA March Madness', dates: 'Mar 27–28', location: 'Alb NM' },
    ],
  },
  {
    month: 'April',
    year: 2027,
    events: [
      { name: 'Albuquerque Cactus Spring Tournament', dates: 'Apr 3–4', location: 'Alb NM' },
    ],
  },
];

const localFourteenCost = {
  total: '$2,100',
  items: [
    { label: 'Uniform deposit due at team acceptance (Aug 1)', amount: '$300' },
  ],
  planNote: 'Payment plan — payment due 1st week of the month',
  plan: [
    { date: 'Sep 1', amount: '$300' },
    { date: 'Oct 1', amount: '$300' },
    { date: 'Nov 1', amount: '$300' },
    { date: 'Dec 1', amount: '$300' },
    { date: 'Jan 1', amount: '$300' },
    { date: 'Feb 1', amount: '$300' },
  ],
};

export const teams = [
  {
    slug: 'little-angels',
    name: 'Little Angels',
    coaches: [{ firstName: 'Dylan', onStaffPage: true }],
    practice: {
      days: 'Tuesdays & Thursdays',
      time: '5:30–7:00 pm',
      location: 'Tony Hillerman Middle School',
    },
    tournaments: [
      {
        month: 'December',
        year: 2026,
        events: [
          { name: 'Albuquerque Christmas Extravaganza', dates: 'Dec 20', location: 'Alb. NM' },
        ],
      },
      {
        month: 'January',
        year: 2027,
        events: [
          { name: 'Albuquerque Winter Mini Tournament', dates: 'Jan 9', location: 'Alb NM' },
        ],
      },
      {
        month: 'February',
        year: 2027,
        events: [
          { name: 'Albuquerque Sweetheart Mini Tournament', dates: 'Feb 21', location: 'Alb NM' },
        ],
      },
      {
        month: 'March',
        year: 2027,
        events: [
          { name: 'Albuquerque Shamrock Mini Tournament', dates: 'Mar 6', location: 'Alb NM' },
        ],
      },
      {
        month: 'April',
        year: 2027,
        events: [
          { name: 'Albuquerque Cactus Spring Tournament', dates: 'Apr 3–4', location: 'Alb NM' },
        ],
      },
    ],
    cost: {
      total: '$1,500',
      items: [
        { label: 'Uniform deposit due at team acceptance (Aug 1)', amount: '$300' },
      ],
      planNote: 'Payment plan — payment due 1st week of the month',
      plan: [
        { date: 'Sep 1', amount: '$300' },
        { date: 'Oct 1', amount: '$300' },
        { date: 'Nov 1', amount: '$300' },
        { date: 'Dec 1', amount: '$300' },
      ],
    },
    includeCatchUpFootnote: true,
  },
  {
    slug: '12s',
    name: '12s',
    coaches: [{ firstName: 'Marge', onStaffPage: false }],
    practice: {
      days: 'Tuesdays & Thursdays',
      time: '5:30–7:00 pm',
      location: 'LBJ Middle School',
    },
    tournaments: [
      {
        month: 'December',
        year: 2026,
        events: [
          { name: 'ARVC Holiday Havoc', dates: 'Dec 12–13', location: 'Alb. NM' },
        ],
      },
      {
        month: 'February',
        year: 2027,
        events: [
          { name: 'El Paso Region Preliminary', dates: 'Feb 6–7', location: 'El Paso, TX', travel: true },
          { name: 'Cactus Sweetheart Mini Tournament', dates: 'Feb 21', location: 'Alb NM' },
        ],
      },
      {
        month: 'March',
        year: 2027,
        events: [
          { name: 'Alb. Preliminary', dates: 'Mar 13–14', location: 'Alb. NM' },
          { name: 'ARVC March Madness', dates: 'Mar 27–28', location: 'Alb. NM' },
        ],
      },
      {
        month: 'April',
        year: 2027,
        events: [
          { name: "Diggin' it in Durango", dates: 'Apr 10–11', location: 'Durango, CO', travel: true },
          { name: 'ARVC Spring Slam', dates: 'Apr 17–18', location: 'Alb. NM' },
          { name: 'SURVA Championship', dates: 'Apr 24–25', location: 'Alb. NM' },
        ],
      },
    ],
    cost: {
      total: '$2,700',
      items: [
        { label: 'Uniform deposit due at team acceptance (Aug 1)', amount: '$600' },
        { label: 'Tournament package due Sep 1', amount: '$600' },
      ],
      planNote: 'Payment plan — payment due 1st week of the month',
      plan: [
        { date: 'Oct 1', amount: '$375' },
        { date: 'Nov 1', amount: '$375' },
        { date: 'Dec 1', amount: '$375' },
        { date: 'Jan 1', amount: '$375' },
      ],
    },
    includeCatchUpFootnote: false,
  },
  {
    slug: '13s-14s',
    name: '13s/14s',
    coaches: [
      { firstName: 'Melanie', onStaffPage: false },
      { firstName: 'Alex', onStaffPage: false },
    ],
    practice: {
      days: 'Tuesdays & Thursdays',
      time: '7:00–8:30 pm',
      location: 'Tony Hillerman Middle School',
    },
    tournaments: mariahAlyssaSchedule,
    cost: localFourteenCost,
    includeCatchUpFootnote: true,
  },
  {
    slug: '14s',
    name: '14s',
    coaches: [
      { firstName: 'Mariah', onStaffPage: true },
      { firstName: 'Alyssa', onStaffPage: false },
    ],
    practice: {
      days: 'Tuesdays & Thursdays',
      time: '5:30–7:00 pm',
      location: 'LBJ Middle School',
    },
    tournaments: mariahAlyssaSchedule,
    cost: localFourteenCost,
    includeCatchUpFootnote: true,
  },
  {
    slug: '15s',
    name: '15s',
    coaches: [{ firstName: 'Trinity', onStaffPage: true }],
    practice: {
      days: 'Tuesdays & Thursdays',
      time: '7:00–8:30 pm',
      location: 'LBJ Middle School',
    },
    tournaments: [
      {
        month: 'December',
        year: 2026,
        events: [
          { name: 'Albuquerque Christmas Extravaganza', dates: 'Dec 19', location: 'Alb. NM' },
        ],
      },
      {
        month: 'January',
        year: 2027,
        events: [
          { name: 'Albuquerque Winter Mini Tournament', dates: 'Jan 10', location: 'Alb NM' },
        ],
      },
      {
        month: 'February',
        year: 2027,
        events: [
          { name: 'Rio Rancho Spring Series Tournament', dates: 'Feb 7', location: 'Alb NM' },
          { name: 'Albuquerque Sweetheart Mini Tournament', dates: 'Feb 20', location: 'Alb NM' },
        ],
      },
      {
        month: 'March',
        year: 2027,
        events: [
          { name: 'Albuquerque Shamrock Mini Tournament', dates: 'Mar 7', location: 'Alb NM' },
          { name: 'DCVA March Madness', dates: 'Mar 27–28', location: 'Alb NM' },
        ],
      },
      {
        month: 'April',
        year: 2027,
        events: [
          { name: 'Albuquerque Cactus Spring Tournament', dates: 'Apr 3–4', location: 'Alb NM' },
        ],
      },
    ],
    cost: localFourteenCost,
    includeCatchUpFootnote: true,
  },
  {
    slug: '16s-17s',
    name: '16s/17s',
    coaches: [{ firstName: 'Vanessa', onStaffPage: true }],
    practice: {
      days: 'Tuesdays & Thursdays',
      time: '7:00–8:30 pm',
      location: 'LBJ Middle School',
    },
    tournaments: [
      {
        month: 'January',
        year: 2027,
        events: [
          { name: 'Chili Spike', dates: 'Jan 2–3', location: 'Alb. NM' },
          { name: 'Cactus Winter Mini Tournament', dates: 'Jan 10', location: 'Alb NM' },
          { name: 'El Paso Region Preliminary', dates: 'Jan 30–31', location: 'El Paso, TX', travel: true },
        ],
      },
      {
        month: 'February',
        year: 2027,
        events: [
          { name: 'Cactus Sweetheart Mini Tournament', dates: 'Feb 20', location: 'Alb NM' },
        ],
      },
      {
        month: 'March',
        year: 2027,
        events: [
          { name: 'Cactus Shamrock Mini Tournament', dates: 'Mar 7', location: 'Alb NM' },
          { name: 'Alb. Preliminary', dates: 'Mar 13–14', location: 'Alb. NM' },
        ],
      },
      {
        month: 'April',
        year: 2027,
        events: [
          { name: "Diggin' it in Durango", dates: 'Apr 10–11', location: 'Durango, CO', travel: true },
          { name: 'SURVA Championship', dates: 'Apr 24–25', location: 'Alb. NM' },
        ],
      },
    ],
    cost: {
      total: '$2,500',
      items: [
        { label: 'Due at team acceptance (Oct 1)', amount: '$500' },
      ],
      planNote: 'Payment plan — payment due 1st week of the month',
      plan: [
        { date: 'Nov 1', amount: '$400' },
        { date: 'Dec 1', amount: '$400' },
        { date: 'Jan 1', amount: '$400' },
        { date: 'Feb 1', amount: '$400' },
        { date: 'Mar 1', amount: '$400' },
      ],
    },
    includeCatchUpFootnote: false,
  },
];

export function getTeamBySlug(slug) {
  return teams.find((team) => team.slug === slug);
}

export function coachLabel(coaches) {
  const names = coaches.map((coach) => coach.firstName);
  if (names.length === 1) return `Coach ${names[0]}`;
  return `Coaches ${names.join(' & ')}`;
}

export function teamListLabel(team) {
  return `${team.name} (${coachLabel(team.coaches)})`;
}
