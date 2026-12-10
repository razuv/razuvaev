import type { ProjectItem } from '../../../shared/settings.types';

export type WorkCategory = 'product' | 'communication';
type Copy = [ru: string, en: string, sr?: string];

export const workCopy = (copy: Copy, iso: string) => copy[iso === 'ru' ? 0 : iso === 'sr' ? 2 : 1] ?? copy[1];

interface Feature {
  slug: string;
  aliases?: string[];
  category: WorkCategory;
  summary: Copy;
  images: string[];
  metric?: { value: Copy; label: Copy };
}

export const featuredProjects: Feature[] = [
  {
    slug: 'otvety-mail', category: 'product',
    summary: ['Перезапуск сервиса вопросов и ответов. Новая лента, сообщества и редактор публикаций.', 'A relaunch of Mail’s Q&A service with a new feed, communities and publishing editor.'],
    images: ['/media/1dcd7b6309-2KL1ePq.png', '/media/dab058d93d-4w8XRUI.png'],
    metric: { value: ['38,6 млн', '38.6m'], label: ['активных пользователей в месяц', 'monthly active users'] },
  },
  {
    slug: 'breloc', aliases: ['brelok'], category: 'product',
    summary: ['Поиск аренды при переезде. Карта районов, объявления и оценка квартир.', 'Rental search for people moving abroad. Neighbourhood maps, listings and ratings.'],
    images: ['/assets/cases/breloc-desktop.jpg', '/assets/cases/breloc-mobile.jpg'],
    metric: { value: ['20 дней', '20 days'], label: ['от идеи до первой версии', 'from idea to production'] },
  },
  {
    slug: 'relap', aliases: ['relap-io'], category: 'product',
    summary: ['Кабинеты рекламодателей и издателей. Нативная реклама и библиотека Relap UI.', 'Tools for advertisers and publishers, native ad formats and the Relap UI library.'],
    images: ['/assets/cases/relap-website.png', '/assets/cases/relap-adroom.png'],
    metric: { value: ['4', '4'], label: ['новых рекламных формата в продакшне', 'new ad formats shipped'] },
  },
  {
    slug: 'cipr-10', category: 'communication',
    summary: ['Визуальная система юбилейной конференции. Площадка, навигация, реклама и экраны.', 'The anniversary conference’s visual system, from wayfinding to ads and screens.'],
    images: ['/media/57d2b3105a-FY19vea.jpg', '/media/5b8ee91f74-FY19gXR.jpg'],
  },
  {
    slug: 'like', category: 'communication',
    summary: ['Новое название, айдентика и сайт платформы бизнес-образования.', 'A new name, identity and website for a business education platform.'],
    images: ['/media/df81b06963-eFlgMQp.png', '/media/af30346f71-2LPHu5i.png'],
  },
  {
    slug: 'igro-dev', category: 'communication',
    summary: ['Оформление конференции для разработчиков игр. Сайт, навигация, стенды и мерч.', 'Design for a game developers’ conference, from its website to exhibits and merch.'],
    images: ['/media/46e81ca7dc-7E6ZjLD.jpeg', '/media/902cb883c5-nfavXgz.jpeg'],
  },
];

const summaries: Record<string, Copy> = {
  playtools: ['Браузерный 3D-редактор, который превращает текст и изображения в модели.', 'A browser-based 3D editor that turns text and images into models.'],
  kion: ['Руководил дизайном маркетинговых коммуникаций онлайн-кинотеатра.', 'Led marketing design for the streaming service.'],
  cipr: ['Оформление выставки и навигация на трёх языках для конференции ЦИПР.', 'Exhibition design and wayfinding in three languages for CIPR.'],
  'sound-workshop': ['Слоган и логотип для сервиса аренды звукового оборудования.', 'A tagline and logo for a sound equipment rental company.'],
  vk: ['Рекомендательная платформа, рекламные форматы и инструменты для авторов.', 'Recommendation products, ad formats and tools for creators.'],
  clickhunter: ['Логотип и лендинг сервиса для рекламных кампаний.', 'A logo and landing page for an ad campaign tool.'],
  schema: ['Сайт проекта «Схема» в портфолио RMS Group.', 'The Schema project site in the RMS Group portfolio.'],
  'future-mobility': ['Визуальные материалы проекта Future Mobility.', 'Visual materials for Future Mobility.'],
  'rms-sans': ['Акцидентный шрифт для айдентики RMS Group, открытый для свободного использования.', 'A display typeface for RMS Group, released for free use.'],
  vyhod: ['Визуальные материалы проекта «Выход».', 'Visual materials for Vyhod.'],
  'serious-soapery': ['Айдентика «Серьёзной мыловарни».', 'Identity for Serious Soapery.'],
};

export function projectSummary(project: ProjectItem, slug: string, iso: string) {
  const featured = featuredProjects.find(item => item.slug === slug || item.aliases?.includes(slug));
  const editorial = featured?.summary ?? summaries[slug];
  return project.info.summary?.trim() || (editorial ? workCopy(editorial, iso) : project.details.content[0]?.text.trim().split(/\n+/)[0]);
}
