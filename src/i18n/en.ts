export const UI = {
  siteTitle: 'Rodopi Festivals',
  siteSubtitle: 'Festivals & Celebrations in the Rodopi Mountains',
  nav: {
    home: 'Home',
    festivals: 'Festivals',
    about: 'About Rodopi',
    year: 'Year',
  },
  home: {
    heroTitle: 'Festivals of the Rodopi Mountains',
    heroSubtitle: 'Discover the richness of Rodopi tradition — festivals, gatherings and celebrations throughout 2026.',
    timelineTitle: 'Festival Calendar',
    noEvents: 'No festivals for the selected year.',
    viewAll: 'View All Festivals',
    upcoming: 'Upcoming',
    past: 'Past',
  },
  festivals: {
    title: 'All Festivals',
    subtitle: 'Browse all festivals and gatherings in the Rodopi Mountains',
    filterAll: 'All',
    dateLabel: 'Date',
    locationLabel: 'Location',
    regionLabel: 'Region',
    websiteLabel: 'Website',
    noFestivals: 'No festivals found.',
    backToList: '← Back to list',
    share: 'Share',
  },
  about: {
    title: 'About the Rodopi Mountains',
    description: 'The Rodopi Mountains — cradle of Bulgarian culture and tradition. For centuries, the mountains have brought people together for celebrations, gatherings and festivals that keep the spirit of Bulgaria alive.',
    contribution: 'Want to add a festival? The project is open for contributions — visit the GitHub repository for instructions.',
    github: 'GitHub',
  },
  months: [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December',
  ],
  footer: {
    builtWith: 'Built with ❤️ and Astro',
    contribute: 'Contribute on GitHub',
  },
} as const;

export type UILang = typeof UI;
