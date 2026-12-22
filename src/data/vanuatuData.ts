export {
  SITE_MEDIA,
  type Accommodation,
  type AccommodationType,
  type ActivityItem,
  type CalendarCategory,
  type CalendarEvent,
  type IslandData,
  type IslandId,
  type LandscapeItem,
  type PageId,
  type PlaceToVisit,
  type ProvinceId,
  type TraditionItem,
} from './islandTypes';

import {
  SITE_MEDIA,
  type CalendarEvent,
  type IslandData,
  type IslandId,
  type ProvinceId,
} from './islandTypes';
import { MORE_ISLANDS } from './moreIslands';

export const PROVINCES: { id: ProvinceId; name: string; region: string }[] = [
  { id: 'torba', name: 'Torba', region: 'Extrême Nord' },
  { id: 'sanma', name: 'Sanma', region: 'Nord' },
  { id: 'penama', name: 'Pénama', region: 'Nord-Est' },
  { id: 'malampa', name: 'Malampa', region: 'Centre' },
  { id: 'shefa', name: 'Shéfa', region: 'Centre-Sud' },
  { id: 'tafea', name: 'Taféa', region: 'Sud' },
];

export const MONTHS_FR = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

export const MONTHS_SHORT_FR = [
  'Jan',
  'Fév',
  'Mar',
  'Avr',
  'Mai',
  'Juin',
  'Juil',
  'Août',
  'Sep',
  'Oct',
  'Nov',
  'Déc',
];

export const ARCHIPELAGO_FACTS = [
  { label: 'Îles & îlots', value: '83', detail: 'Répartis sur 1 300 km du nord au sud' },
  { label: 'Monnaie locale', value: 'Vatu (VT)', detail: '1 € ≈ 130 VT (taux indicatif)' },
  { label: 'Langues officielles', value: '3 langues', detail: 'Bichlamar, français et anglais' },
  { label: 'Indicatif téléphonique', value: '+678', detail: 'Fuseau horaire GMT+11' },
];

export const CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'jour-de-lan',
    month: 1,
    dateDisplay: '1er janvier',
    title: 'Jour de l’An',
    englishOrBislama: 'New Year’s Day',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Ouverture de l’année marquée par des offices religieux, des repas familiaux autour du laplap traditionnel et des rassemblements conviviaux sur les plages et dans les villages.',
    travelTip:
      'Les banques, administrations et de nombreux commerces de Port-Vila et Luganville restent fermés.',
  },
  {
    id: 'pere-lini',
    month: 2,
    dateDisplay: '21 février',
    title: 'Journée du Père Lini',
    englishOrBislama: 'Father Lini Day',
    category: 'nationale',
    categoryLabel: 'Fête nationale',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Hommage national au père Walter Lini, premier Premier ministre de la République de Vanuatu et figure majeure de l’indépendance de 1980. Cérémonies officielles, discours et chants choraux.',
    travelTip:
      'Jour chômé officiel ; les ferries et vols domestiques circulent mais pensez à confirmer les horaires auprès de votre hébergement.',
  },
  {
    id: 'chefs-coutumiers',
    month: 3,
    dateDisplay: '5 mars',
    title: 'Journée des Chefs coutumiers',
    englishOrBislama: 'Custom Chiefs Day',
    category: 'nationale',
    categoryLabel: 'Fête nationale',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Célébration de l’autorité traditionnelle des chefs (nakamal et conseil Malvatumauri). Cérémonies du kava, danses kastom, échanges de nattes tressées et transmission orale aux jeunes générations.',
    travelTip:
      'Une occasion privilégiée d’observer les tenues traditionnelles et les rituels coutumiers sur la place centrale de Port-Vila ou dans les villages.',
  },
  {
    id: 'paques',
    month: 4,
    dateDisplay: 'Mars / Avril (mobile)',
    title: 'Vendredi Saint & Lundi de Pâques',
    englishOrBislama: 'Good Friday & Easter Monday',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Deux jours fériés encadrant le week-end pascal, très suivi dans l’archipel. Les communautés se réunissent dans les églises de village et partagent des festins préparés au four de pierres chaudes.',
    travelTip:
      'Prévoyez de retirer des espèces en Vatu avant le jeudi après-midi et anticipez la fermeture des boutiques de ville.',
  },
  {
    id: 'nagol-pentecote',
    month: 4,
    dateDisplay: 'Avril à juin',
    title: 'Saison du Nagol (Saut du Gaul)',
    englishOrBislama: 'Land Diving',
    category: 'tradition',
    categoryLabel: 'Tradition culturelle',
    isPublicHoliday: false,
    scope: 'Sud de Pentecôte',
    description:
      'Rituel ancestral lié à la récolte de l’igname : les hommes du sud de Pentecôte érigent des tours de bois et de lianes de 20 à 30 mètres et s’élancent avec deux lianes attachées aux chevilles, au rythme des chants et des frappes de bambous.',
    travelTip:
      'Les sauts ont lieu principalement le samedi, surtout dans les villages de Bunlap, Pangi et Wali. Les photos sans flash et une tenue respectueuse sont de rigueur.',
  },
  {
    id: 'fete-travail',
    month: 5,
    dateDisplay: '1er mai',
    title: 'Fête du Travail',
    englishOrBislama: 'Labour Day',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Journée de repos légale ponctuée de tournois sportifs amicaux (football, volley-ball), de pique-niques côtiers et de concerts organisés par les associations locales.',
    travelTip:
      'Bon moment pour profiter des plages et des trous bleus, même si certains restaurants indépendants ajustent leurs horaires.',
  },
  {
    id: 'ascension',
    month: 5,
    dateDisplay: 'Mai (mobile)',
    title: 'Jeudi de l’Ascension',
    englishOrBislama: 'Ascension Day',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Jour férié national célébré quarante jours après Pâques. Les services publics et les écoles ferment pour la journée dans l’ensemble des provinces.',
    travelTip:
      'Les sites naturels extérieurs (lagon, cascades, sentiers) restent généralement accessibles.',
  },
  {
    id: 'nagol-cloture',
    month: 6,
    dateDisplay: 'Fin juin',
    title: 'Clôture du Nagol & récolte des ignames',
    englishOrBislama: 'Yam Harvest Celebration',
    category: 'tradition',
    categoryLabel: 'Tradition culturelle',
    isPublicHoliday: false,
    scope: 'Pentecôte & Santo',
    description:
      'Dernières cérémonies de saut de liane à Pentecôte et fêtes agraires autour de la récolte de l’igname, tubercule sacré symbole d’abondance et de lien avec les ancêtres.',
    travelTip:
      'Climat idéal de début de saison sèche, moins humide et très agréable pour la randonnée et la baignade.',
  },
  {
    id: 'journee-enfants',
    month: 7,
    dateDisplay: '24 juillet',
    title: 'Journée des Enfants',
    englishOrBislama: 'Children’s Day',
    category: 'nationale',
    categoryLabel: 'Fête nationale',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Fête joyeuse dédiée à la jeunesse ni-vanuatu : défilés d’écoliers, spectacles de danse, jeux traditionnels et ateliers artisanaux dans les parcs publics.',
    travelTip:
      'Très animé à Port-Vila (Seafront Park) et à Luganville ; circulation parfois ralentie autour des cortèges.',
  },
  {
    id: 'independance',
    month: 7,
    dateDisplay: '30 juillet',
    title: 'Fête de l’Indépendance',
    englishOrBislama: 'Independence Day',
    category: 'nationale',
    categoryLabel: 'Fête nationale',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Plus grande célébration de l’année, commémorant l’indépendance du condominium franco-britannique le 30 juillet 1980. Levées de drapeau, danses kastom, parades, foires culinaires et concerts toute la semaine.',
    travelTip:
      'Les festivités durent souvent plusieurs jours à partir du 24 juillet. Appelez les hébergements tôt si vous voyagez à cette période.',
  },
  {
    id: 'assomption',
    month: 8,
    dateDisplay: '15 août',
    title: 'Assomption',
    englishOrBislama: 'Assumption Day',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Jour férié national particulièrement suivi dans les communautés francophones et catholiques d’Espiritu Santo, de Pentecôte et d’Éfaté.',
    travelTip:
      'Période de pleine saison sèche : températures douces et excellente visibilité pour le snorkeling et la plongée.',
  },
  {
    id: 'fest-napuan',
    month: 8,
    dateDisplay: 'Août (variable)',
    title: 'Festivals de musique & danses kastom',
    englishOrBislama: 'Fest’Napuan & String Band',
    category: 'tradition',
    categoryLabel: 'Tradition culturelle',
    isPublicHoliday: false,
    scope: 'Port-Vila & Santo',
    description:
      'Rencontres musicales mêlant groupes de string band à la guitare et ukulélé, chants polyphoniques mélanésiens, sculptures en bois et expositions de vannerie sur le front de mer de Port-Vila et à Luganville.',
    travelTip:
      'Les dates exactes sont publiées chaque année par les comités culturels locaux ; accès souvent gratuit en plein air.',
  },
  {
    id: 'tissage-nattes',
    month: 9,
    dateDisplay: 'Septembre',
    title: 'Foires artisanales & tissage de nattes',
    englishOrBislama: 'Kastom Weaving Season',
    category: 'tradition',
    categoryLabel: 'Tradition culturelle',
    isPublicHoliday: false,
    scope: 'Pentecôte & Port-Vila',
    description:
      'Mise à l’honneur du travail du pandanus, notamment des nattes rouges teintées naturellement à Pentecôte et des paniers tressés utilisés lors des échanges coutumiers et mariages.',
    travelTip:
      'Les marchés couverts de Port-Vila et Luganville exposent de superbes pièces authentiques à rapporter en respectant les règles douanières sur les végétaux.',
  },
  {
    id: 'constitution',
    month: 10,
    dateDisplay: '5 octobre',
    title: 'Journée de la Constitution',
    englishOrBislama: 'Constitution Day',
    category: 'nationale',
    categoryLabel: 'Fête nationale',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Commémoration de la signature de la Constitution de la République de Vanuatu en 1979. Discours civiques, chorales scolaires et rassemblements dans les capitales provinciales.',
    travelTip:
      'Services administratifs fermés, mais les marchés locaux et excursions côtières restent généralement actifs.',
  },
  {
    id: 'festival-kava',
    month: 10,
    dateDisplay: 'Mi-octobre',
    title: 'Rencontres du Kava & gastronomie locale',
    englishOrBislama: 'Kava & Island Food',
    category: 'tradition',
    categoryLabel: 'Tradition culturelle',
    isPublicHoliday: false,
    scope: 'Tout l’archipel',
    description:
      'Moment dédié à la culture du kava, plante cérémonielle de pacification et de partage, accompagné de dégustations de laplap de taro, tuluk et poissons grillés au lait de coco.',
    travelTip:
      'La tradition veut que l’on boive le bol de kava (« shell ») en silence au crépuscule dans les nakamals, en respectant le calme des lieux.',
  },
  {
    id: 'unite-nationale',
    month: 11,
    dateDisplay: '29 novembre',
    title: 'Journée de l’Unité nationale',
    englishOrBislama: 'Unity Day',
    category: 'nationale',
    categoryLabel: 'Fête nationale',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Fête dédiée au rassemblement des 83 îles et des nombreuses communautés linguistiques du pays. Défilés inter-îles, concerts gratuits et compétitions de pirogues à balancier.',
    travelTip:
      'Début de la saison chaude et humide : emportez un vêtement léger contre les averses tropicales de fin de journée.',
  },
  {
    id: 'noel',
    month: 12,
    dateDisplay: '25 décembre',
    title: 'Noël',
    englishOrBislama: 'Christmas Day',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Célébration familiale chaleureuse associant offices chantés, décorations végétales de palmes et grands repas communautaires partagés en plein air.',
    travelTip:
      'De nombreux hôtels et restaurants ferment leur service régulier ou fonctionnent uniquement sur appel préalable à la réception.',
  },
  {
    id: 'journee-famille',
    month: 12,
    dateDisplay: '26 décembre',
    title: 'Journée de la Famille',
    englishOrBislama: 'Family Day',
    category: 'ferie',
    categoryLabel: 'Jour férié',
    isPublicHoliday: true,
    scope: 'Tout l’archipel',
    description:
      'Au lendemain de Noël, cette journée fériée célèbre la famille élargie : retours vers les villages d’origine, bains de mer et partage de plats cuits sous les pierres volcaniques.',
    travelTip:
      'L’ambiance sur les plages est particulièrement joyeuse et accueillante.',
  },
];

const CORE_ISLANDS: Record<'santo' | 'port-vila' | 'pentecote', IslandData> = {
  santo: {
    id: 'santo',
    provinceId: 'sanma',
    name: 'Espiritu Santo',
    shortName: 'Santo',
    province: 'Province de Sanma',
    tagline: 'Plages de corail clair, trous bleus cristallins et épaves légendaires.',
    leadParagraph:
      'Plus grande île de l’archipel de Vanuatu, Espiritu Santo séduit par la pureté de ses eaux, la puissance de ses forêts tropicales et la douceur de vivre de Luganville. Des sources d’eau douce turquoise aux récifs de la côte est, l’île invite à ralentir au rythme des villages coutumiers.',
    coordinates: '15°15′S · 166°50′E',
    mainHub: 'Luganville',
    areaKm2: '3 955 km²',
    bestSeason: 'Mai à octobre',
    recommendedStay: '4 à 7 jours',
    access: 'Vol intérieur depuis Port-Vila (50 min) ou vols directs régionaux',
    heroImage: SITE_MEDIA.santoChampagne,
    heroAlt: 'Plage de Champagne Beach à Espiritu Santo avec sable blanc et lagon turquoise',
    heroCaption: 'Fig. 1 — La courbe corallienne de Champagne Beach sur la côte est d’Espiritu Santo.',
    secondaryImage: SITE_MEDIA.santoBlueHole,
    secondaryAlt: 'Trou bleu d’eau douce entouré de racines de banians à Espiritu Santo',
    secondaryCaption: 'Fig. 2 — Source karstique turquoise abritée sous la canopée de banians.',
    pullQuote: {
      text: 'À Santo, le bleu n’est jamais le même d’une heure à l’autre : cobalt dans les sources cachées, opale sur les bancs de sable et indigo au large de l’épave du Coolidge.',
      attribution: 'Carnet de route · Côte est de Sanma',
    },
    traditions: [
      {
        title: 'La musique de l’eau (Vulu)',
        subtitle: 'Patrimoine féminin des îles du nord',
        period: 'Toute l’année sur demande villageoise',
        description:
          'Pratiquée notamment dans les communautés du nord et lors des festivals culturels, cette percussion aquatique exécutée par les femmes transforme le lagon en instrument. En frappant et creusant la surface de l’eau selon des gestes codifiés, elles produisent des rythmes sourds et cristallins évoquant le ressac et la pluie.',
      },
      {
        title: 'Le kava des nakamals de Luganville',
        subtitle: 'Rituel de parole et de convivialité',
        description:
          'Au coucher du soleil, les petites lampes de couleur s’allument devant les nakamals de quartier. On y boit le kava fraîchement pressé — réputé parmi les plus doux de Vanuatu — en silence ou à voix basse. L’espace reste un lieu de respect, d’écoute et d’échanges entre habitants.',
      },
      {
        title: 'Sculpture en fougère arborescente & récits de guerre',
        subtitle: 'Artisanat kastom et mémoire de 1942',
        description:
          'Les villages de l’intérieur perpétuent la sculpture de visages ancestraux et le tressage de paniers, tandis que les familles de la côte transmettent aussi la mémoire de la Seconde Guerre mondiale, lorsque Luganville accueillit une vaste base alliée dont témoignent encore quai, pistes et épaves sous-marines.',
      },
    ],
    landscapes: [
      {
        title: 'La côte est et ses plages de sable farineux',
        region: 'Champagne Beach · Port Olry · Lonnoc',
        description:
          'Bordées de cocotiers penchés et protégées par le récif, ces baies aux eaux calmes et peu profondes dévoilent à marée basse des nuances turquoise presque irréelles et de petits îlots accessibles à pied ou en pirogue.',
      },
      {
        title: 'Les trous bleus karstiques',
        region: 'Nanda · Riri · Matevulu',
        description:
          'Résurgences souterraines d’eau douce filtrée par la roche calcaire, ces bassins naturels d’un bleu électrique s’ouvrent au milieu d’une jungle dense de banians aux racines aériennes et de fougères géantes.',
      },
      {
        title: 'Massif montagneux du mont Tabwemasana',
        region: 'Côte ouest sauvage',
        description:
          'Plus haut sommet de Vanuatu (1 879 m), la chaîne occidentale s’élève brusquement au-dessus de la mer. Vallées encaissées, cascades isolées et forêts primaires en font un sanctuaire de randonnée réservé aux marcheurs accompagnés d’un guide local.',
      },
    ],
    activities: [
      {
        title: 'Plongée sur le SS President Coolidge',
        duration: 'Demi-journée ou journée',
        level: 'Tous niveaux (encadré)',
        season: 'Toute l’année',
        description:
          'Immersion le long d’un paquebot de 200 mètres reposant à faible distance du rivage, entre coraux durs, poissons de récif et vestiges de 1942.',
      },
      {
        title: 'Canoë sur la rivière vers Riri Blue Hole',
        duration: '2 à 3 heures',
        level: 'Facile',
        season: 'Mai à novembre',
        description:
          'Remontée silencieuse d’une rivière d’eau limpide bordée de mangliers et de pandanus jusqu’à la vasque turquoise idéale pour la baignade.',
      },
      {
        title: 'Expédition à la Millennium Cave',
        duration: 'Journée entière',
        level: 'Sportif',
        season: 'Saison sèche conseillée',
        description:
          'Marche en forêt tropicale, traversée de la grande grotte volcanique équipée de lampes frontales, puis descente en rappel léger et flottaison dans un canyon verdoyant.',
      },
      {
        title: 'Snorkeling à Million Dollar Point',
        duration: '1 h 30 à 2 heures',
        level: 'Facile à modéré',
        season: 'Toute l’année',
        description:
          'Exploration depuis la plage de ce site insolite recouvert de coraux colorés et de bancs de poissons tropicaux abrités par d’anciens équipements immergés.',
      },
      {
        title: 'Excursion à Port Olry & îlot de sable',
        duration: 'Journée',
        level: 'Facile',
        season: 'Toute l’année',
        description:
          'Déjeuner de langouste ou de poisson grillé les pieds dans le sable et traversée à marée basse vers un îlot désert ceinturé de récifs.',
      },
    ],
    places: [
      {
        id: 'santo-marche',
        name: 'Marché de Luganville (Santo Market)',
        category: 'Culture & vie locale',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Centre de Luganville',
        hours: 'Lun – Sam · 6h00 à 17h00',
        description:
          'Fruits tropicaux, ignames, noix de coco, poissons frais et vanneries vendus dans une atmosphère paisible. Le samedi matin est le moment le plus animé.',
      },
      {
        id: 'santo-port-olry',
        name: 'Plage du village de Port Olry',
        category: 'Plage & lagon',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Côte est (55 min de Luganville)',
        hours: 'Accès libre en journée',
        description:
          'Longue plage corallienne ombragée faisant face à deux îlots accessibles en quelques minutes. Des paillotes locales proposent boissons fraîches et repas si souhaité.',
      },
      {
        id: 'santo-lonnoc',
        name: 'Randonnée côtière de Lonnoc & belvédère',
        category: 'Paysage & balade',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Baie de Lonnoc',
        hours: 'Accès libre',
        description:
          'Promenade facile en bord de mer à travers la cocoteraie offrant de superbes points de vue sur la côte est et les récifs turquoise.',
      },
      {
        id: 'santo-champagne',
        name: 'Champagne Beach',
        category: 'Plage emblématique',
        free: false,
        priceVt: 2000,
        priceLabel: '2 000 VT / véhicule (~15 €)',
        location: 'Côte est (45 min de Luganville)',
        hours: 'Tous les jours · 8h00 à 17h00',
        description:
          'L’une des plages les plus célèbres du Pacifique Sud, nommée ainsi pour les fines bulles libérées dans le sable à marée basse. Eau translucide idéale pour nager.',
        note: 'Droit d’entrée coutumier reversé à la communauté locale ; tarif variable si vous venez à pied.',
      },
      {
        id: 'santo-nanda',
        name: 'Nanda Blue Hole (Jackie’s Blue Hole)',
        category: 'Site naturel',
        free: false,
        priceVt: 1000,
        priceLabel: '1 000 VT / pers. (~7,70 €)',
        location: 'Est de Luganville (25 min)',
        hours: 'Tous les jours · 8h30 à 17h00',
        description:
          'Superbe source naturelle bleu saphir équipée de pontons en bois et d’une corde pour plonger au cœur de la forêt tropicale.',
      },
      {
        id: 'santo-riri',
        name: 'Riri Blue Hole',
        category: 'Site naturel',
        free: false,
        priceVt: 500,
        priceLabel: '500 VT / pers. (~3,85 €)',
        location: 'Route de la côte est (20 min)',
        hours: 'Tous les jours · 8h00 à 17h00',
        description:
          'Trou bleu paisible et très photogénique. Possibilité de compléter la visite par la location d’une pirogue traditionnelle avec rameur.',
      },
      {
        id: 'santo-million-dollar',
        name: 'Million Dollar Point',
        category: 'Histoire & snorkeling',
        free: false,
        priceVt: 500,
        priceLabel: '500 VT / pers. (~3,85 €)',
        location: 'Sortie est de Luganville',
        hours: 'Tous les jours · 8h00 à 17h00',
        description:
          'Site historique de la Seconde Guerre mondiale devenu un récif artificiel spectaculaire pour les amateurs de palmes, masque et tuba.',
      },
      {
        id: 'santo-millennium',
        name: 'Millennium Cave (excursion guidée)',
        category: 'Aventure & nature',
        free: false,
        priceVt: 12000,
        priceLabel: '12 000 VT / pers. (~92 €)',
        location: 'Village de Funaspef',
        hours: 'Départ le matin uniquement',
        description:
          'Grande traversée accompagnée par les guides du village incluant la grotte, le déjeuner local et la descente aquatique du canyon.',
        note: 'Chaussures fermées antidérapantes vivement recommandées.',
      },
    ],
    accommodations: [
      {
        id: 'santo-deco-stop',
        name: 'Deco Stop Lodge',
        type: 'Hôtel',
        islandId: 'santo',
        area: 'Collines de Luganville',
        pricePerNightVt: '14 500 – 21 000 VT',
        pricePerNightEur: '112 – 162 €',
        phone: '+678 36175',
        receptionHours: '7h30 – 21h00',
        description:
          'Établissement chaleureux surplombant le canal de Segond, doté d’une piscine à débordement, d’un restaurant convivial et de chambres familiales.',
        highlights: 'Vue mer · Piscine · Idéal plongeurs',
      },
      {
        id: 'santo-beachfront',
        name: 'Santo Beachfront Resort',
        type: 'Hôtel',
        islandId: 'santo',
        area: 'Route de la côte est',
        pricePerNightVt: '18 000 – 29 000 VT',
        pricePerNightEur: '138 – 223 €',
        phone: '+678 36011',
        receptionHours: '7h00 – 21h30',
        description:
          'Chambres et villas ouvertes directement sur un jardin tropical et une plage de sable blanc avec kayaks mis à disposition des clients.',
        highlights: 'Accès plage direct · Restaurant · Calme',
      },
      {
        id: 'santo-turtle-bay',
        name: 'Turtle Bay Beach Bungalows',
        type: 'Bungalow',
        islandId: 'santo',
        area: 'Turtle Bay (20 min de la ville)',
        pricePerNightVt: '9 500 – 15 000 VT',
        pricePerNightEur: '73 – 115 €',
        phone: '+678 548 2210',
        receptionHours: '8h00 – 20h00',
        description:
          'Bungalows en bois et feuilles de natangura posés au bord du lagon, gérés par une famille locale attentive à l’ambiance authentique.',
        highlights: 'Bord de mer · Terrasse privée · Cuisine locale',
      },
      {
        id: 'santo-port-olry-bungalows',
        name: 'Little Paradise Bungalows',
        type: 'Bungalow',
        islandId: 'santo',
        area: 'Port Olry',
        pricePerNightVt: '7 500 – 12 000 VT',
        pricePerNightEur: '58 – 92 €',
        phone: '+678 592 4418',
        receptionHours: '7h30 – 19h30',
        description:
          'Petites cases les pieds dans le sable blanc, parfaites pour se réveiller face aux îlots de Port Olry et goûter les fruits de mer du jour.',
        highlights: 'Sable blanc · Authentique · Petit-déjeuner inclus',
      },
      {
        id: 'santo-hibiscus-hostel',
        name: 'Hibiscus Motel & Backpackers',
        type: 'Hostel',
        islandId: 'santo',
        area: 'Luganville centre',
        pricePerNightVt: '2 800 – 5 500 VT',
        pricePerNightEur: '22 – 42 €',
        phone: '+678 36980',
        receptionHours: '8h00 – 19h00',
        description:
          'Adresse économique en dortoirs ou chambres simples avec cuisine partagée, à quelques minutes à pied du marché de Luganville.',
        highlights: 'Dortoirs propres · Cuisine commune · Central',
      },
      {
        id: 'santo-palm-lodge',
        name: 'Palm Tree Guest House',
        type: 'Hostel',
        islandId: 'santo',
        area: 'Quartier Sarakata',
        pricePerNightVt: '3 200 – 6 000 VT',
        pricePerNightEur: '25 – 46 €',
        phone: '+678 541 0834',
        receptionHours: '8h00 – 20h00',
        description:
          'Auberge paisible près de la rivière Sarakata appréciée des voyageurs au long cours pour son accueil simple et ses conseils d’excursions.',
        highlights: 'Budget doux · Jardin ombragé · Wi-Fi commun',
      },
    ],
    practicalNote:
      'La côte est est reliée par une route goudronnée agréable depuis Luganville. Prévoyez des espèces en petites coupures de Vatu (200, 500, 1 000 VT) pour les droits d’entrée des plages et trous bleus.',
  },

  'port-vila': {
    id: 'port-vila',
    provinceId: 'shefa',
    name: 'Port-Vila (Éfaté)',
    shortName: 'Port-Vila',
    province: 'Province de Shéfa',
    tagline: 'Capitale vivante posée sur une baie turquoise entre cascades, marchés et culture urbaine.',
    leadParagraph:
      'Cœur politique, culturel et gourmand du pays, Port-Vila s’étage autour d’une vaste baie abritée sur l’île d’Éfaté. Entre son marché coloré ouvert presque sans interruption, ses galeries d’art mélanésien, ses cascades en terrasse et son tour de l’île en une journée, la capitale offre une première immersion idéale dans l’archipel.',
    coordinates: '17°44′S · 168°19′E',
    mainHub: 'Port-Vila',
    areaKm2: '899 km² (île d’Éfaté)',
    bestSeason: 'Avril à novembre',
    recommendedStay: '3 à 5 jours',
    access: 'Aéroport international de Bauerfield (10 min du centre-ville)',
    heroImage: SITE_MEDIA.portVilaEfate,
    heroAlt: 'Cascades de Mele près de Port-Vila sur l’île d’Éfaté entourées de forêt tropicale',
    heroCaption: 'Fig. 3 — Les bassins calcaires en terrasse des cascades de Mele, à vingt minutes de Port-Vila.',
    secondaryImage: SITE_MEDIA.kastomWeaving,
    secondaryAlt: 'Nattes tressées traditionnelles en pandanus et tambour tamtam sculpté',
    secondaryCaption: 'Fig. 4 — Artisanat de vannerie en pandanus et tamtam en bois sculpté exposés à Éfaté.',
    pullQuote: {
      text: 'Au marché de Port-Vila, on mesure la générosité de Vanuatu à la couleur des régimes de bananes, au rire des vendeuses et au parfum du basilic sauvage.',
      attribution: 'Chronique du front de mer · Éfaté',
    },
    traditions: [
      {
        title: 'Le Conseil national des Chefs (Malvatumauri)',
        subtitle: 'Dialogue entre coutume et modernité',
        description:
          'Installé dans un grand nakamal traditionnel au cœur de Port-Vila, le conseil représente les chefs coutumiers des six provinces. Il veille au respect de la terre, à la médiation communautaire et à la préservation du droit coutumier au sein de la République.',
      },
      {
        title: 'Le laplap & la cuisine du marché',
        subtitle: 'Partage familial et produits des jardins',
        description:
          'Plat national préparé à base d’igname, de taro ou de manioc râpé, nappé de lait de coco et cuit lentement dans des feuilles de bananier sous des pierres chaudes. Les vendeuses du marché de Port-Vila proposent aussi le tuluk et des bouillons de chou local (« island cabbage »).',
      },
      {
        title: 'Art contemporain & récits des sables',
        subtitle: 'Passerelles entre générations',
        description:
          'Le Centre culturel de Vanuatu et plusieurs ateliers de la capitale valorisent le dessin sur sable inscrit au patrimoine immatériel, la peinture contemporaine, le tissage des nattes et la lutherie des célèbres groupes de string band.',
      },
    ],
    landscapes: [
      {
        title: 'La baie de Port-Vila et ses îlots',
        region: 'Iririki · Ifira · Hideaway Island',
        description:
          'Un amphithéâtre de collines verdoyantes plongeant dans une rade calme parsemée de voiliers et de petits îlots coralliens facilement accessibles en navette maritime.',
      },
      {
        title: 'Les terrasses de Mele et les rivières intérieures',
        region: 'Plaine et baie de Mele',
        description:
          'À l’ouest de la capitale, la forêt s’épaissit autour de cascades étagées et de vasques émeraude où les fougères arborescentes filtrent la lumière du matin.',
      },
      {
        title: 'La boucle côtière d’Éfaté et Blue Lagoon',
        region: 'Eton · Pang Pang · Havannah Harbour',
        description:
          'Une route panoramique d’environ 130 kilomètres fait le tour de l’île entre lagons translucides, villages de pêcheurs, mangroves et anciennes criques abritées du nord-ouest.',
      },
    ],
    activities: [
      {
        title: 'Tour complet de l’île d’Éfaté',
        duration: 'Journée (6 à 7 heures)',
        level: 'Facile',
        season: 'Toute l’année',
        description:
          'Boucle scénique reliant Blue Lagoon, les plages d’Eton, la source chaude de Takara et les baies paisibles d’Havannah Harbour.',
      },
      {
        title: 'Snorkeling au sanctuaire marin de Hideaway Island',
        duration: 'Demi-journée',
        level: 'Facile',
        season: 'Toute l’année',
        description:
          'Baignade au-dessus de récifs protégés abritant une grande diversité de poissons tropicaux et célèbre boîte aux lettres sous-marine.',
      },
      {
        title: 'Randonnée & baignade aux cascades de Mele',
        duration: '2 à 3 heures',
        level: 'Facile à modéré',
        season: 'Toute l’année',
        description:
          'Montée progressive le long des vasques calcaires jusqu’à la chute principale de 35 mètres nichée sous la canopée.',
      },
      {
        title: 'Visite du Centre culturel & Musée national',
        duration: '1 h 30 à 2 heures',
        level: 'Facile',
        season: 'Toute l’année',
        description:
          'Découverte des tamtams monumentaux, poteries anciennes, masques de cérémonie et archives sonores dédiées aux langues de l’archipel.',
      },
      {
        title: 'Croisière au coucher du soleil sur la baie',
        duration: '2 heures',
        level: 'Facile',
        season: 'Mai à octobre',
        description:
          'Navigation douce face aux lumières dorées de Port-Vila et des collines de Fatumaru Bay.',
      },
    ],
    places: [
      {
        id: 'vila-marche',
        name: 'Marché central de Port-Vila (Mama’s Market)',
        category: 'Culture & gastronomie',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Lini Highway, front de mer',
        hours: 'Lun 6h00 – Sam 14h00',
        description:
          'Cœur battant de la ville : fleurs, légumes racines, fruits tropicaux, plats cuisinés maison et sourires chaleureux. À visiter tôt le matin.',
      },
      {
        id: 'vila-seafront',
        name: 'Promenade du Seafront & Fatumaru Bay',
        category: 'Balade urbaine',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Centre de Port-Vila',
        hours: 'Accès libre 24h/24',
        description:
          'Esplanade aménagée en bord de baie idéale pour regarder les pirogues glisser au crépuscule et profiter des animations lors des fêtes nationales.',
      },
      {
        id: 'vila-malvatumauri',
        name: 'Esplanade du Conseil des Chefs (Malvatumauri)',
        category: 'Patrimoine & architecture',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit (extérieur)',
        location: 'Près du Parlement national',
        hours: 'Accès libre en journée',
        description:
          'Architecture traditionnelle monumentale en bois et chaume de natangura incarnant le rôle central de la coutume dans la vie du pays.',
      },
      {
        id: 'vila-mele',
        name: 'Cascades de Mele (Mele Cascades)',
        category: 'Site naturel',
        free: false,
        priceVt: 2000,
        priceLabel: '2 000 VT / pers. (~15 €)',
        location: 'Mele (20 min du centre)',
        hours: 'Tous les jours · 8h00 à 16h30',
        description:
          'Série de bassins turquoise étagés au milieu de la jungle. Prévoir des chaussures d’eau pour marcher confortablement sur la roche calcaire.',
      },
      {
        id: 'vila-blue-lagoon',
        name: 'Blue Lagoon (Eton)',
        category: 'Lagon naturel',
        free: false,
        priceVt: 1000,
        priceLabel: '1 000 VT / pers. (~7,70 €)',
        location: 'Côte est d’Éfaté (40 min)',
        hours: 'Tous les jours · 8h00 à 17h00',
        description:
          'Bassin d’eau de source mêlée à la mer d’un bleu laiteux très lumineux, agrémenté de balançoires en corde suspendues aux arbres.',
      },
      {
        id: 'vila-musee',
        name: 'Musée national de Vanuatu',
        category: 'Musée & culture',
        free: false,
        priceVt: 1000,
        priceLabel: '1 000 VT / pers. (~7,70 €)',
        location: 'Saralana Park, centre-ville',
        hours: 'Lun – Ven · 9h00 à 16h30 · Sam matin',
        description:
          'Collection remarquable sur les arts, les rites d’initiation et l’archéologie du Pacifique sud, complétée par des démonstrations de dessin sur sable.',
      },
      {
        id: 'vila-hideaway',
        name: 'Hideaway Island (navette & réserve marine)',
        category: 'Îlot & snorkeling',
        free: false,
        priceVt: 1500,
        priceLabel: '1 500 VT / pers. (~11,50 €)',
        location: 'Baie de Mele',
        hours: 'Tous les jours · 8h30 à 17h00',
        description:
          'Petit îlot protégé avec récifs accessibles à la nage dès le bord. La navette en bateau depuis le quai est généralement comprise dans le droit d’accès.',
      },
      {
        id: 'vila-ekasup',
        name: 'Village culturel d’Ekasup',
        category: 'Tradition vivante',
        free: false,
        priceVt: 2500,
        priceLabel: '2 500 VT / pers. (~19 €)',
        location: 'Plateau d’Erakor (15 min)',
        hours: 'Lun – Sam · Visites guidées',
        description:
          'Rencontre guidée avec les habitants expliquant la médecine par les plantes, la chasse traditionnelle, la cuisine du laplap et les danses coutumières.',
      },
    ],
    accommodations: [
      {
        id: 'vila-iririki',
        name: 'Iririki Island Resort & Spa',
        type: 'Hôtel',
        islandId: 'port-vila',
        area: 'Îlot Iririki (navette 3 min du centre)',
        pricePerNightVt: '26 000 – 45 000 VT',
        pricePerNightEur: '200 – 346 €',
        phone: '+678 35060',
        receptionHours: '24h/24',
        description:
          'Complexe insulaire paisible face au front de mer de Port-Vila, entouré de jardins tropicaux, avec plusieurs piscines et un accès en ferry continu.',
        highlights: 'Île privée · Piscines · Vue sur la baie',
      },
      {
        id: 'vila-chantillys',
        name: 'Chantillys on the Bay',
        type: 'Hôtel',
        islandId: 'port-vila',
        area: 'Fatumaru Bay',
        pricePerNightVt: '17 500 – 26 500 VT',
        pricePerNightEur: '135 – 204 €',
        phone: '+678 27079',
        receptionHours: '7h00 – 22h00',
        description:
          'Hôtel à taille humaine situé au bord de l’eau, apprécié pour son emplacement calme à deux pas du marché et des cafés du centre.',
        highlights: 'Front de mer · Restaurant · Proche centre',
      },
      {
        id: 'vila-fatumaru',
        name: 'Fatumaru Lodge',
        type: 'Bungalow',
        islandId: 'port-vila',
        area: 'Baie de Fatumaru',
        pricePerNightVt: '15 000 – 23 000 VT',
        pricePerNightEur: '115 – 177 €',
        phone: '+678 23456',
        receptionHours: '7h30 – 20h30',
        description:
          'Suites et bungalows contemporains avec kitchenette ouvrant sur une petite plage privée et un jardin fleuri d’hibiscus.',
        highlights: 'Kitchenette · Plage privée · Kayaks gratuits',
      },
      {
        id: 'vila-erakor-bungalows',
        name: 'Erakor Lagoon Bungalows',
        type: 'Bungalow',
        islandId: 'port-vila',
        area: 'Lagon d’Erakor',
        pricePerNightVt: '11 500 – 17 500 VT',
        pricePerNightEur: '88 – 135 €',
        phone: '+678 552 8190',
        receptionHours: '7h30 – 21h00',
        description:
          'Bungalows ventilés au toit de feuilles tressées posés le long de la lagune calme d’Erakor, parfaits pour un séjour reposant à l’écart de l’agitation.',
        highlights: 'Lagune calme · Ambiance villageoise · Terrasse',
      },
      {
        id: 'vila-hideaway-hostel',
        name: 'Kaiviti Village Motel & Hostel',
        type: 'Hostel',
        islandId: 'port-vila',
        area: 'Lini Highway, Port-Vila',
        pricePerNightVt: '3 500 – 7 500 VT',
        pricePerNightEur: '27 – 58 €',
        phone: '+678 24684',
        receptionHours: '7h00 – 21h00',
        description:
          'Hébergement pratique et abordable offrant dortoirs calmes, studios simples et piscine entourée de palmiers au cœur de la ville.',
        highlights: 'Piscine · Économique · Bus à la porte',
      },
      {
        id: 'vila-harbour-backpackers',
        name: 'Vila Harbour Backpackers',
        type: 'Hostel',
        islandId: 'port-vila',
        area: 'Centre-ville haut',
        pricePerNightVt: '2 600 – 4 800 VT',
        pricePerNightEur: '20 – 37 €',
        phone: '+678 534 1172',
        receptionHours: '8h00 – 20h00',
        description:
          'Auberge conviviale perchée avec terrasse donnant sur la baie, cuisine commune équipée et conseils pratiques pour emprunter les minibus locaux.',
        highlights: 'Vue baie · Ambiance conviviale · Petit budget',
      },
    ],
    practicalNote:
      'Pour circuler à Port-Vila, empruntez les minibus portant un « B » sur leur plaque d’immatriculation : le tarif intra-muros est fixe et très économique (environ 150 VT).',
  },

  pentecote: {
    id: 'pentecote',
    provinceId: 'penama',
    name: 'Pentecôte',
    shortName: 'Pentecôte',
    province: 'Province de Pénama',
    tagline: 'Terre du Nagol, collines de brume, cascades secrètes et nattes rouges tissées.',
    leadParagraph:
      'Île étroite et montagneuse étirée sur soixante kilomètres, Pentecôte incarne le Vanuatu profond et fidèle à ses racines. Célèbre dans le monde entier pour le Nagol — ancêtre rituel du saut à l’élastique — elle séduit aussi les voyageurs curieux par la beauté de ses crêtes boisées, la fraîcheur de ses cascades et la finesse de ses nattes en pandanus.',
    coordinates: '15°45′S · 168°11′E',
    mainHub: 'Pangi & Waterfall (sud) · Melsisi (centre)',
    areaKm2: '490 km²',
    bestSeason: 'Avril à juin (Nagol) · Mai à octobre (climat sec)',
    recommendedStay: '2 à 4 jours',
    access: 'Vols intérieurs Air Vanuatu vers Lonorore (sud) ou Sara (nord)',
    heroImage: SITE_MEDIA.pentecoteNagol,
    heroAlt: 'Tour en bois et lianes traditionnelle du Nagol sur une colline verdoyante de l’île de Pentecôte',
    heroCaption: 'Fig. 5 — Tour de bois assemblée sans clous pour la cérémonie du Nagol dans le sud de Pentecôte.',
    secondaryImage: SITE_MEDIA.kastomWeaving,
    secondaryAlt: 'Nattes en pandanus teintées de rouge naturel typiques de Pentecôte',
    secondaryCaption: 'Fig. 6 — Nattes tressées en pandanus et motifs géométriques transmis de mère en fille.',
    pullQuote: {
      text: 'À Pentecôte, la tour du Nagol ne cherche pas le vertige : elle raconte le lien sacré entre la terre, la récolte des ignames et le courage transmis par les anciens.',
      attribution: 'Parole de chef coutumier · Sud de Pentecôte',
    },
    traditions: [
      {
        title: 'Le Nagol (Saut du Gaul)',
        subtitle: 'Cérémonie rituelle d’avril à juin',
        period: 'Samedis d’avril à juin',
        description:
          'Ancêtre direct du saut à l’élastique moderne, le Nagol célèbre la bonne récolte des ignames et marque le passage à l’âge adulte. Les villageois assemblent une tour de 20 à 30 mètres en bois vert et lianes tressées sans aucun clou. Les sauteurs se jettent la tête la première, retenus par deux lianes ajustées au millimètre pour effleurer la terre meuble du flanc de colline.',
      },
      {
        title: 'Les nattes rouges (Sisi / Tsi)',
        subtitle: 'Monnaie coutumière féminine',
        description:
          'Au centre et au sud de l’île, les femmes cultivent, sèchent, fendent et teintent les feuilles de pandanus avec des écorces et racines locales pour tisser des nattes aux motifs géométriques rouges et ocres. Elles conservent une grande valeur cérémonielle lors des mariages, funérailles et prises de grade.',
      },
      {
        title: 'Le système des grades (Nimangki) & le cochon à défenses',
        subtitle: 'Prestige social et respect communautaire',
        description:
          'Dans plusieurs villages coutumiers tels que Bunlap, la vie sociale s’organise encore selon des échanges d’ignames, de nattes et de cochons aux défenses recourbées. Les chants, le kava préparé à la pierre et l’accueil discret au nakamal rythment la vie quotidienne.',
      },
    ],
    landscapes: [
      {
        title: 'Crêtes boisées et vallées de brume',
        region: 'Intérieur de l’île',
        description:
          'Une dorsale montagneuse culminant à près de 950 mètres traverse Pentecôte de part en part. Au petit matin, les vallées profondes se couvrent de voiles de brume dominant les cocoteraies côtières.',
      },
      {
        title: 'Cascades de la côte sud-ouest',
        region: 'Waterfall Village & baie de Lonorore',
        description:
          'L’île abonde en rivières limpides descendant des hauteurs volcaniques vers la mer, formant de grands bassins frais entourés de rochers lisses et de fougères exubérantes.',
      },
      {
        title: 'Plages sauvages de la côte est et criques calmes',
        region: 'Bunlap · Wali · Panas',
        description:
          'Plus exposée aux alizés du Pacifique, la côte orientale révèle de belles plages isolées bordées de falaises coralliennes, loin de toute infrastructure hôtelière massive.',
      },
    ],
    activities: [
      {
        title: 'Assister à une cérémonie du Nagol',
        duration: 'Demi-journée (samedi)',
        level: 'Facile (marche sur sentier pentu)',
        season: 'Avril à juin',
        description:
          'Présence respectueuse aux chants, danses et sauts depuis les tours villageoises de Pangi, Wali ou Bunlap avec un guide local.',
      },
      {
        title: 'Randonnée vers le village traditionnel de Bunlap',
        duration: 'Demi-journée à journée',
        level: 'Modéré à sportif',
        season: 'Mai à octobre',
        description:
          'Traversée des collines et jardins d’ignames à pied pour découvrir l’un des villages kastom les plus préservés du pays.',
      },
      {
        title: 'Atelier de tissage de pandanus avec les mamas',
        duration: '2 heures',
        level: 'Facile',
        season: 'Toute l’année',
        description:
          'Initiation au séchage des feuilles, aux teintures naturelles végétales et à la lecture des motifs traditionnels.',
      },
      {
        title: 'Baignade aux cascades de Waterfall Village',
        duration: '2 à 3 heures',
        level: 'Facile',
        season: 'Toute l’année',
        description:
          'Moment de fraîcheur sous les chutes d’eau douce après une marche de quelques minutes au milieu de la végétation.',
      },
    ],
    places: [
      {
        id: 'pentecote-lonorore-plage',
        name: 'Plage & baie de Lonorore',
        category: 'Paysage côtier',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Sud-ouest de Pentecôte',
        hours: 'Accès libre',
        description:
          'Long ruban de sable calme bordant la piste d’atterrissage, idéal pour se baigner en fin de journée et admirer le coucher de soleil.',
      },
      {
        id: 'pentecote-melsisi',
        name: 'Village de Melsisi & marché local',
        category: 'Vie locale',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Centre-ouest de l’île',
        hours: 'Accès libre en journée',
        description:
          'Bourg accueillant réputé pour sa communauté francophone, ses jardins potagers et ses étals de fruits frais en bord de route.',
      },
      {
        id: 'pentecote-point-vue',
        name: 'Sentier des crêtes de Pangi',
        category: 'Randonnée & panorama',
        free: true,
        priceVt: 0,
        priceLabel: 'Gratuit',
        location: 'Au-dessus de Pangi',
        hours: 'Accès libre (privilégier le matin)',
        description:
          'Marche accessible offrant des vues plongeantes sur les vallées émeraude et les baies de la côte ouest.',
      },
      {
        id: 'pentecote-nagol-ticket',
        name: 'Cérémonie du Nagol (droit coutumier)',
        category: 'Tradition majeure',
        free: false,
        priceVt: 10000,
        priceLabel: '10 000 – 15 000 VT (~77 – 115 €)',
        location: 'Pangi, Wali ou Bunlap',
        hours: 'Samedis d’avril à juin (9h00 – 13h00)',
        description:
          'Contribution officielle directement reversée aux communautés et constructeurs des tours. Comprend souvent un guide et un rafraîchissement local.',
        note: 'Renseignez-vous auprès de votre bungalow la veille pour confirmer le village actif ce samedi.',
      },
      {
        id: 'pentecote-waterfall',
        name: 'Cascades de Waterfall Village',
        category: 'Site naturel',
        free: false,
        priceVt: 500,
        priceLabel: '500 VT / pers. (~3,85 €)',
        location: 'Sud-ouest (15 min de Lonorore)',
        hours: 'Tous les jours · 8h00 à 17h00',
        description:
          'Jolie série de chutes d’eau douce descendant vers un bassin clair protégé par les arbres. Petit droit d’entrée versé au propriétaire foncier.',
      },
      {
        id: 'pentecote-bunlap',
        name: 'Visite guidée du village kastom de Bunlap',
        category: 'Patrimoine vivant',
        free: false,
        priceVt: 2500,
        priceLabel: '2 500 VT / pers. (~19 €)',
        location: 'Côte sud-est',
        hours: 'Sur rendez-vous via votre hôte',
        description:
          'Découverte accompagnée du mode de vie coutumier, de la construction des cases et de l’histoire du Nagol. Demander toujours l’accord avant de photographier.',
      },
      {
        id: 'pentecote-vannerie',
        name: 'Atelier de tissage de nattes rouges',
        category: 'Artisanat local',
        free: false,
        priceVt: 1500,
        priceLabel: '1 500 VT / pers. (~11,50 €)',
        location: 'Pangi ou Melsisi',
        hours: 'Sur demande en journée',
        description:
          'Séance de démonstration et d’apprentissage du tressage des feuilles de pandanus avec les femmes de l’association artisanale.',
      },
    ],
    accommodations: [
      {
        id: 'pentecote-noda',
        name: 'Noda Guest House',
        type: 'Bungalow',
        islandId: 'pentecote',
        area: 'Pangi (sud-ouest)',
        pricePerNightVt: '5 500 – 8 500 VT',
        pricePerNightEur: '42 – 65 €',
        phone: '+678 549 3310',
        receptionHours: '7h30 – 20h00',
        description:
          'Bungalows simples et propres face à la baie de Pangi, gérés par une famille très accueillante qui aide à organiser les visites vers le Nagol.',
        highlights: 'Proche des tours du Nagol · Repas maison · Vue mer',
      },
      {
        id: 'pentecote-lonorore-lodge',
        name: 'Lonorore Beach Bungalows',
        type: 'Bungalow',
        islandId: 'pentecote',
        area: 'Lonorore (près de l’aérodrome)',
        pricePerNightVt: '6 000 – 9 000 VT',
        pricePerNightEur: '46 – 69 €',
        phone: '+678 567 1204',
        receptionHours: '7h00 – 20h00',
        description:
          'Cases traditionnelles ventilées installées dans une cocoteraie en bord de plage, pratiques dès l’arrivée du vol domestique.',
        highlights: 'À 5 min de la piste · Plage calme · Cuisine du jardin',
      },
      {
        id: 'pentecote-bay-hotel',
        name: 'Pentecost Coastal Hotel',
        type: 'Hôtel',
        islandId: 'pentecote',
        area: 'Baie de Wali',
        pricePerNightVt: '10 500 – 14 500 VT',
        pricePerNightEur: '81 – 112 €',
        phone: '+678 591 4402',
        receptionHours: '7h30 – 20h30',
        description:
          'Petit établissement en dur au confort simple mais soigné, offrant chambres privées avec véranda donnant sur le lagon et salle à manger commune.',
        highlights: 'Chambres privées · Véranda mer · Transfert piste',
      },
      {
        id: 'pentecote-waterfall-hostel',
        name: 'Waterfall Village Guesthouse',
        type: 'Hostel',
        islandId: 'pentecote',
        area: 'Waterfall Village',
        pricePerNightVt: '2 500 – 4 500 VT',
        pricePerNightEur: '19 – 35 €',
        phone: '+678 542 8891',
        receptionHours: '8h00 – 19h00',
        description:
          'Petite maison d’hôtes économique proposant des lits en chambre partagée ou individuelle à quelques pas des chutes d’eau douce.',
        highlights: 'Petit budget · Proche cascades · Ambiance familiale',
      },
      {
        id: 'pentecote-melsisi-hostel',
        name: 'Melsisi Hill Backpackers',
        type: 'Hostel',
        islandId: 'pentecote',
        area: 'Melsisi (centre)',
        pricePerNightVt: '2 200 – 4 000 VT',
        pricePerNightEur: '17 – 31 €',
        phone: '+678 538 7054',
        receptionHours: '8h00 – 19h00',
        description:
          'Accueil chaleureux et francophone sur les hauteurs de Melsisi, idéal pour les randonneurs souhaitant explorer le centre de l’île.',
        highlights: 'Accueil francophone · Calme · Repas sur demande',
      },
    ],
    practicalNote:
      'Pentecôte ne dispose pas de grands distributeurs bancaires en dehors de certains points relais limités : emportez suffisamment d’espèces en Vatu depuis Port-Vila ou Santo, ainsi qu’une lampe frontale et de bonnes chaussures de marche.',
  },
};

export const ISLANDS: Record<IslandId, IslandData> = {
  ...MORE_ISLANDS,
  ...CORE_ISLANDS,
};

export const ISLAND_ORDER: IslandId[] = [
  'banks',
  'santo',
  'ambae',
  'maewo',
  'pentecote',
  'mallicolo',
  'ambrym',
  'epi',
  'port-vila',
  'erromango',
  'tanna',
  'anatom',
];

export const ALL_ACCOMMODATIONS = ISLAND_ORDER.flatMap(
  (id) => ISLANDS[id].accommodations
);
