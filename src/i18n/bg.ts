export const UI = {
  siteTitle: 'Родопски Празници',
  siteSubtitle: 'Фестивали и събори в Родопите',
  nav: {
    home: 'Начало',
    festivals: 'Празници',
    about: 'За Родопите',
    year: 'Година',
  },
  home: {
    heroTitle: 'Празниците на Родопите',
    heroSubtitle: 'Открийте богатството на родопската традиция — фестивали, събори и празници през 2026 година.',
    timelineTitle: 'Календар на празниците',
    noEvents: 'Няма празници за избраната година.',
    viewAll: 'Виж всички празници',
    upcoming: 'Предстоящи',
    past: 'Минали',
  },
  festivals: {
    title: 'Всички празници',
    subtitle: 'Преглед на всички фестивали и събори в Родопите',
    filterAll: 'Всички',
    dateLabel: 'Дата',
    locationLabel: 'Местоположение',
    regionLabel: 'Регион',
    websiteLabel: 'Уебсайт',
    noFestivals: 'Няма намерени празници.',
    backToList: '← Обратно към списъка',
    share: 'Сподели',
  },
  about: {
    title: 'За Родопите',
    description: 'Родопите — люлка на българската култура и традиции. От векове планината събира хората на празници, събори и фестивали, които пазят жив духа на България.',
    contribution: 'Искате да добавите празник? Проектът е отворен за приноси — посетете GitHub хранилището за инструкции.',
    github: 'GitHub',
  },
  months: [
    'Януари', 'Февруари', 'Март', 'Април',
    'Май', 'Юни', 'Юли', 'Август',
    'Септември', 'Октомври', 'Ноември', 'Декември',
  ],
  footer: {
    builtWith: 'Създадено с ❤️ и Astro',
    contribute: 'Допринесете в GitHub',
  },
} as const;

export type Lang = 'bg' | 'en';

export interface UILang {
  siteTitle: string;
  siteSubtitle: string;
  nav: {
    home: string;
    festivals: string;
    about: string;
    year: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    timelineTitle: string;
    noEvents: string;
    viewAll: string;
    upcoming: string;
    past: string;
  };
  festivals: {
    title: string;
    subtitle: string;
    filterAll: string;
    dateLabel: string;
    locationLabel: string;
    regionLabel: string;
    websiteLabel: string;
    noFestivals: string;
    backToList: string;
    share: string;
  };
  about: {
    title: string;
    description: string;
    contribution: string;
    github: string;
  };
  months: readonly string[];
  footer: {
    builtWith: string;
    contribute: string;
  };
}
