export interface Hall {
  id: string;
  title: string;
  description?: string;
  image?: string;
  era?: string;
}

export const halls: Hall[] = [
  {
    id: '1',
    title: 'Зал древнего Египта',
    description: 'Пирамиды, фараоны и тайны Нила',
    era: 'Древний мир',
  },
  {
    id: '2',
    title: 'Зал древней Греции',
    description: 'Философы, олимпийцы и первые храмы',
    era: 'Античность',
  },
  {
    id: '3',
    title: 'Зал Римской империи',
    description: 'Легионеры, форумы и величие Рима',
    era: 'Античность',
  },
  {
    id: '4',
    title: 'Зал Средневековья',
    description: 'Замки, рыцари и готические соборы',
    era: 'Средние века',
  },
  {
    id: '5',
    title: 'Зал эпохи Возрождения',
    description: 'Гений Леонардо, искусство и гуманизм',
    era: 'Новая история',
  },
  {
    id: '6',
    title: 'Зал науки и открытий',
    description: 'Изобретения, эксперименты и прогресс',
    era: 'Просвещение',
  },
];