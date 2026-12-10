import type { CaseBlock } from '../../../shared/settings.types';
import { workCopy } from './featured-projects';

type Localized = Parameters<typeof workCopy>[0];

const brelocMap = '/assets/cases/breloc-map.jpg';
const brelocMobile = '/assets/cases/breloc-mobile.jpg';
const relapAdroom = '/assets/cases/relap-adroom.png';
const relapWebsite = '/assets/cases/relap-website.png';
const likeWebsite = '/media/df81b06963-eFlgMQp.png';

export function editorialIntro(slug: string, iso: string) {
  const introductions: Record<string, Localized> = {
    breloc: [
      'Брелок помогает найти квартиру в новом городе. Он собирает объявления с местных сайтов, переводит описания и показывает цены на карте. Я спроектировал сервис, лендинг и айдентику и довёл первую версию до продакшна за 20 дней.',
      'Breloc helps people find a home in a new city. It gathers local listings, translates descriptions and maps rental prices. I designed the service, landing page and identity, and took the first version to production in 20 days.',
    ],
    relap: [
      'Relap — платформа рекомендаций и нативной рекламы. Я проектировал кабинеты рекламодателей и издателей, развивал библиотеку компонентов Relap UI и руководил командой из трёх дизайнеров. Четыре новых рекламных формата дошли до продакшна и стали значимой частью выручки.',
      'Relap is a recommendation and native advertising platform. I designed tools for advertisers and publishers, developed the Relap UI component library and led a team of three designers. Four new ad formats shipped and became a significant source of revenue.',
    ],
    like: [
      'У образовательной платформы «Лайк Центр» изменились название, айдентика и сайт. За три месяца я собрал команду и руководил ребрендингом: от перехода к короткому «Лайк» до применения новой айдентики в цифровых материалах.',
      'Like Centre changed its name, visual identity and website. Over three months I built and led the design team, from the shorter Like name to applying the identity across its digital materials.',
    ],
  };
  return introductions[slug] ? workCopy(introductions[slug], iso) : undefined;
}

export function editorialBlocks(slug: string, iso: string, existing: CaseBlock[]): CaseBlock[] {
  const t = (copy: Localized) => workCopy(copy, iso);
  const text = (id: string, title: Localized, copy: Localized): CaseBlock => ({
    id: 'editorial-' + id, type: 'text', title: t(title), text: t(copy),
  });
  const image = (id: string, title: Localized, copy: Localized, src: string, alt: Localized): CaseBlock => ({
    ...text(id, title, copy), type: 'text-image', images: [src], alt: t(alt),
  });

  if (slug === 'breloc') return [
    image('breloc-map', ['Поиск начинается с карты', 'Start with the map'], [
      'На карте видно, как меняются цены от района к району. Можно выбрать район, сузить поиск фильтрами и открыть объявление, не теряя место на карте.',
      'The map makes it possible to compare rents across neighbourhoods, narrow the search and open a listing without losing your place.',
    ], brelocMap, ['Поиск квартир на карте Брелока', 'Apartment search on the Breloc map']),
    image('breloc-mobile', ['От фильтров к объявлению', 'From filters to listing'], [
      'На телефоне поиск, фильтры и объявление открываются поверх карты. В карточке рядом с ценой видны условия аренды и объяснение оценки.',
      'On mobile, search, filters and listings open over the map. In each listing, the price sits alongside the rental terms and an explanation of the rating.',
    ], brelocMobile, ['Фильтры и карточка квартиры на телефоне', 'Rental filters and a listing on mobile']),
    text('breloc-landing', ['Попробовать до регистрации', 'Try it before signing up'], [
      'На лендинге можно пройти по основным сценариям поиска и разобрать оценку на примере квартиры в Белграде. Карта и карточка встроены в страницу.',
      'The landing page walks through the core search tasks and explains the rating with a real example in Belgrade. The map and listing are embedded on the page.',
        ]),
    ...existing.filter(block => !block.images?.some(src => /1791382428910|1791382453290/.test(src))),
  ];

  if (slug === 'otvety-mail') {
    const numbers = existing.filter(block => block.type === 'numbers');
    return [
      ...numbers,
      text('otvety-feed', ['Лента и публикации', 'Feed and publishing'], [
        'Вместе с командой Mail мы переработали два основных сценария: как найти обсуждение по интересам и как начать своё. В ленте появились пространства по интересам, а редактор стал поддерживать разные форматы публикаций.',
        'With the Mail team, I worked on two core journeys: finding a discussion and starting one. Interest spaces made the feed easier to explore, and the editor gained support for multiple post formats.',
      ]),
      ...existing.filter(block => block.type !== 'numbers'),
    ];
  }

  if (slug === 'relap') {
    const heading = (block: CaseBlock) => (block.title || '').trim().toLowerCase();
    const site = existing.find(block => block.type === 'carousel' && /^(сайт|website)$/.test(heading(block)));
    const brand = existing.find(block => block.type === 'carousel' && /^(брендбук|brandbook|brand book)$/.test(heading(block)));
    const adroom = existing.find(block => block.type === 'carousel' && /^(адрум|adroom)$/.test(heading(block)));
    const repeat = (block: CaseBlock | undefined) => brand && block
      && JSON.stringify(brand.images) === JSON.stringify(block.images);
    return [
      ...existing.filter(block => block.type === 'numbers'),
      text('relap-adroom', ['AdRoom', 'AdRoom'], [
        'В кабинете рекламодатель работает с кампаниями и их статистикой. Я проектировал интерфейсы кабинета и развивал общую библиотеку Relap UI для продуктов компании.',
        'Advertisers use AdRoom to manage campaigns and review their performance. I designed interfaces for the account and developed the shared Relap UI library.',
      ]),
      { id: 'editorial-relap-adroom-screen', type: 'image', images: [relapAdroom], alt: t(['Создание рекламной кампании в AdRoom', 'Creating an ad campaign in AdRoom']) },
      ...(adroom && !repeat(adroom) ? [adroom] : []),
      text('relap-site', ['Сайт платформы', 'Platform website'], [
        'У сайта была своя задача: объяснить, что даёт платформа рекламодателю и что получает издатель. Я обновил сайт вместе с айдентикой и брендбуком.',
        'The site explained what the platform offered advertisers and publishers. I redesigned it alongside the identity and brand book.',
      ]),
      { id: 'editorial-relap-website-screen', type: 'image', images: [relapWebsite], alt: t(['Главная страница Relap', 'Relap homepage']) },
      ...(site && !repeat(site) ? [site] : []),
      ...existing.filter(block => block.type !== 'numbers' && block !== site && block !== adroom),
    ];
  }

  if (slug === 'like') return [
    text('like-identity', ['От «Лайк Центра» к «Лайку»', 'From Like Centre to Like'], [
      'Вместе с командой сократили название и заменили герб знаком в форме сердца. Знак можно использовать отдельно от названия, на сайте, в наружных материалах и на мерче.',
      'We shortened the name and replaced the crest with a heart-shaped mark that could stand on its own across the website, signage and merchandise.',
    ]),
    image('like-site', ['Сайт образовательной платформы', 'The education platform website'], [
      'На первом экране новая айдентика работает вместе с предложением курсов. Ниже можно перейти к программам по уровню опыта и узнать, кто их ведёт.',
      'The opening screen pairs the new identity with the course offer. Further down, visitors can explore programmes by experience level and meet the instructors.',
    ], likeWebsite, ['Первый экран сайта «Лайка» в мокапе ноутбука', 'The Like website on a laptop mockup']),
    ...existing.map(block => block.type === 'carousel' && block.images?.includes(likeWebsite)
      ? { ...block, title: block.title || t(['Айдентика', 'Visual identity']), images: block.images.filter(src => src !== likeWebsite) }
      : block),
  ];

  return existing;
}
