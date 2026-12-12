// Every public number on the home page lives here. Update it in one place.
export const email = 'sagar1teotia@gmail.com';
export const links = {
  broll: 'https://trybroll.com',
  brollFilm: 'https://trybroll.com/film/broll-film.mp4',
  dosh: 'https://doshmukti.com',
  github: 'https://github.com/SagarTeotia1',
  linkedin: 'https://www.linkedin.com/in/sagar1teotia/',
};

export const brollStats = [
  ['2,000+', 'creators'],
  ['20+', 'production houses'],
  ['6 months', 'all organic and inbound'],
];

export const doshCountries = [
  ['India', '57,000'],
  ['United States', '511'],
  ['Sweden', '116'],
  ['Ireland', '98'],
  ['Hong Kong', '34'],
  ['Singapore', '23'],
  ['Germany', '18'],
];

// Months are counted from January 2023.
export const axis = { start: 0, end: 48, years: [2023, 2024, 2025, 2026] };
export const month = (year, m) => (year - 2023) * 12 + (m - 1);

export const tracks = [
  {
    name: 'Founder',
    color: 'var(--red)',
    clips: [
      { id: 'broll', label: 'Broll AI', from: month(2026, 6), to: 48, when: '2026 to now',
        text: 'Founder. An AI video editor used by 2,000+ creators and 20+ production houses.', href: '#broll' },
    ],
  },
  {
    name: 'Built 0 to 1',
    color: 'var(--amber)',
    clips: [
      { id: 'dosh', label: 'Doshhmukti', from: month(2026, 8), to: 48, when: '2026 to now',
        text: 'Online store built from zero. 57,000 active users in India in its first 3 months.', href: '#doshhmukti' },
    ],
  },
  {
    name: 'Engineering',
    color: 'var(--blue)',
    clips: [
      { id: 'ndrf', label: 'NDRF', from: month(2023, 12), to: month(2025, 12), when: 'Dec 2023 to Dec 2025',
        text: 'Project lead on an AI and VR disaster-response training platform for the Ministry of Home Affairs.', href: '#proof' },
      { id: 'kahani', label: 'MicroKahani', from: month(2025, 12), to: 48, when: 'Dec 2025 to now',
        text: 'Founding engineer. Shipped a micro-drama streaming app to Play Store and App Store, with 200K+ content views.', href: '#more' },
    ],
  },
  {
    name: 'Awards',
    color: 'var(--teal)',
    clips: [
      { id: 'sih', label: 'SIH', from: month(2023, 9), to: month(2023, 11), when: '2023',
        text: 'National winner, Smart India Hackathon. ₹24L government grant.', href: '#proof' },
      { id: 'wgs', label: 'Dubai', from: month(2025, 2), to: month(2025, 5), when: '2025',
        text: 'Global Best M-Gov Award, Bronze, at the World Government Summit.', href: '#proof' },
    ],
  },
];
