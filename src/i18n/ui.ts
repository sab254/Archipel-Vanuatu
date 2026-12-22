import type { ProvinceId } from '../data/islandTypes';

export type LangCode = 'fr' | 'en' | 'bi';

export interface LanguageOption {
  code: LangCode;
  shortLabel: string;
  label: string;
  nativeNote: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'fr', shortLabel: 'FR', label: 'Français', nativeNote: 'Langue officielle' },
  { code: 'en', shortLabel: 'EN', label: 'English', nativeNote: 'Official language' },
  { code: 'bi', shortLabel: 'BI', label: 'Bichlamar', nativeNote: 'Lanwis blong Vanuatu' },
];

export interface UiStrings {
  pageTitle: string;
  brand: string;
  nav: {
    home: string;
    islands: string;
    calendar: string;
    accommodations: string;
    accommodationsDirectory: string;
    chooseIsland: string;
    allMajorIslands: (count: number) => string;
    viewMapAndList: string;
    active: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  months: string[];
  monthsShort: string[];
  provinces: Record<ProvinceId, { name: string; region: string }>;
  facts: { label: string; value: string; detail: string }[];
  home: {
    heroKicker: string;
    heroTitle: string;
    heroSubtitle: string;
    exploreCta: string;
    viewHolidaysCta: string;
    introKicker: string;
    introTitle: string;
    introP1: string;
    introP2: string;
    drySeasonTitle: string;
    drySeasonBody: string;
    cultureHighlightsTitle: string;
    cultureHighlightsBody: string;
    gridKicker: (count: number) => string;
    gridTitle: string;
    allProvinces: (count: number) => string;
    freeLabel: (count: number) => string;
    paidLabel: (count: number) => string;
    addressesLabel: (count: number) => string;
    discoverCta: (islandShort: string) => string;
    kastomKicker: string;
    kastomTitle: string;
    kastomBody: string;
    kastomCaption: string;
    linkMallicolo: string;
    linkPentecost: string;
    linkTanna: string;
  };
  provincesSection: {
    kicker: string;
    title: string;
    intro: string;
    capitalLabel: string;
    compositionLabel: string;
    guidesLabel: string;
    filterCta: string;
    items: Record<
      ProvinceId,
      {
        acronym: string;
        capital: string;
        islands: string;
      }
    >;
  };
  map: {
    kicker: string;
    title: string;
    ariaLabel: string;
    defaultHint: string;
    exploreAria: (name: string) => string;
  };
  calendar: {
    kicker: (count: number) => string;
    title: string;
    subtitle: string;
    openDedicatedPage: string;
    filterAll: string;
    filterHoliday: string;
    filterNational: string;
    filterTradition: string;
    datesShown: (count: number) => string;
    inMonth: (monthName: string) => string;
    fullYear: string;
    allYearBtn: string;
    noEvents: string;
    resetFilters: string;
    publicHolidayStatus: string;
    customaryStatus: string;
    travelTipLabel: string;
    dateLabel: (count: number) => string;
    pageKicker: string;
    pageTitle: string;
    pageSubtitle: string;
    backHome: string;
    seasonsTitle: string;
    dryPeriod: string;
    dryTitle: string;
    dryBodyBefore: string;
    dryBodyMid: string;
    dryBodyAfter: string;
    wetPeriod: string;
    wetTitle: string;
    wetBodyBefore: string;
    wetBodyAfter: string;
    movableNote: string;
  };
  island: {
    backToArchipelago: string;
    mainHub: string;
    bestSeason: string;
    recommendedStay: string;
    area: string;
    ch1: string;
    ch2: string;
    ch3: string;
    ch4: string;
    ch5: string;
    switchIslandLabel: string;
    provincePrefix: (name: string) => string;
    accessTitle: string;
    traditionsKicker: string;
    traditionsTitle: string;
    landscapesKicker: string;
    landscapesTitle: (name: string) => string;
    activitiesKicker: string;
    activitiesTitle: string;
    duration: string;
    level: string;
    season: string;
    placesKicker: string;
    placesTitle: string;
    placesSubtitle: string;
    filterAll: (n: number) => string;
    filterFree: (n: number) => string;
    filterPaid: (n: number) => string;
    freeEntry: string;
    paidEntry: string;
    notePrefix: string;
    locationLabel: string;
    hoursLabel: string;
    accKicker: string;
    accTitle: (name: string) => string;
    accSubtitle: string;
    accAll: string;
    accHotels: string;
    accBungalows: string;
    accHostels: string;
    perNight: string;
    continueKicker: string;
    otherIslandsTitle: string;
    viewHolidaysLink: string;
    exploreIsland: string;
    types: {
      hotel: string;
      bungalow: string;
      hostel: string;
    };
  };
  phone: {
    receptionLabel: string;
    call: string;
    copy: string;
    copied: string;
    callAria: (name: string, phone: string) => string;
    copyAria: (name: string) => string;
  };
  drawer: {
    kicker: string;
    title: string;
    closeAria: string;
    islandLabel: string;
    allIslands: (count: number) => string;
    allTypes: string;
    addressesCount: (count: number) => string;
    empty: string;
  };
  footer: {
    tagline: string;
    northCentre: string;
    centreSouth: string;
    practical: string;
    currency: string;
    currencyVal: string;
    dialCode: string;
    calendar: string;
    holidaysLink: string;
    bookings: string;
    phoneOnly: string;
    disclaimer: string;
  };
}

export const UI_STRINGS: Record<LangCode, UiStrings> = {
  fr: {
    pageTitle: 'Archipel de Vanuatu — Guide des îles, traditions & calendrier',
    brand: 'Archipel de Vanuatu',
    nav: {
      home: 'Accueil',
      islands: 'Îles',
      calendar: 'Calendrier',
      accommodations: 'Hébergements',
      accommodationsDirectory: 'Annuaire des hébergements',
      chooseIsland: 'Choisir une île',
      allMajorIslands: (c) => `Toutes les grandes îles (${c} destinations · 6 provinces)`,
      viewMapAndList: 'Voir la carte et la liste',
      active: 'Active',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      languageLabel: 'Langue',
    },
    months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
    monthsShort: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'],
    provinces: {
      torba: { name: 'Torba', region: 'Extrême Nord' },
      sanma: { name: 'Sanma', region: 'Nord' },
      penama: { name: 'Pénama', region: 'Nord-Est' },
      malampa: { name: 'Malampa', region: 'Centre' },
      shefa: { name: 'Shéfa', region: 'Centre-Sud' },
      tafea: { name: 'Taféa', region: 'Sud' },
    },
    facts: [
      { label: 'Îles & îlots', value: '83', detail: 'Répartis sur 1 300 km du nord au sud' },
      { label: 'Monnaie locale', value: 'Vatu (VT)', detail: '1 € ≈ 130 VT (taux indicatif)' },
      { label: 'Langues officielles', value: '3 langues', detail: 'Bichlamar, français et anglais' },
      { label: 'Indicatif téléphonique', value: '+678', detail: 'Fuseau horaire GMT+11' },
    ],
    home: {
      heroKicker: 'Pacifique Sud · 83 îles · 6 provinces',
      heroTitle: 'Archipel de Vanuatu, entre lagons clairs, volcans actifs et traditions vivantes',
      heroSubtitle: 'Explorez 12 destinations majeures de Torba à Taféa : Santo, Port-Vila, Pentecôte, Mallicolo, Tanna, Ambrym, Epi, les îles Banks et bien d’autres. Traditions kastom, jours fériés, visites gratuites et payantes, et téléphones directs des réceptions.',
      exploreCta: 'Explorer les 12 îles',
      viewHolidaysCta: 'Consulter les jours fériés',
      introKicker: 'Du nord au sud · Six provinces',
      introTitle: 'Tout l’archipel réuni dans un même guide',
      introP1: 'S’étirant en forme de Y dans la mer de Corail, Vanuatu réunit plus de cent langues et autant de manières de vivre la coutume (« kastom »). Des cascades de Gaua aux trous bleus d’Espiritu Santo, des tours du Nagol à Pentecôte aux tribus Big Nambas de Mallicolo, jusqu’aux lueurs du mont Yasur à Tanna et aux eaux de Mystery Island au grand sud, chaque île compose une identité unique.',
      introP2: 'Utilisez l’onglet Îles du menu ou la carte interactive ci-contre pour accéder directement à la fiche de chaque île : traditions locales, paysages, activités, visites gratuites et payantes en Vatu (VT), et numéros directs des réceptions d’hôtels, bungalows et hostels — sans aucune réservation en ligne.',
      drySeasonTitle: 'Saison sèche conseillée',
      drySeasonBody: 'De mai à octobre, les alizés rafraîchissent l’air (23 °C à 27 °C) et la visibilité sous-marine atteint son apogée.',
      cultureHighlightsTitle: 'Temps forts culturels',
      cultureHighlightsBody: 'Nagol à Pentecôte (avril à juin), Fête de l’Indépendance (30 juillet) et danses coutumières à Mallicolo et Ambrym toute l’année.',
      gridKicker: (c) => `Explorer par province · ${c} ${c > 1 ? 'destinations' : 'destination'}`,
      gridTitle: 'Les grandes îles de Vanuatu',
      allProvinces: (c) => `Toutes (${c})`,
      freeLabel: (c) => `${c} ${c > 1 ? 'gratuites' : 'gratuite'}`,
      paidLabel: (c) => `${c} ${c > 1 ? 'payantes' : 'payante'}`,
      addressesLabel: (c) => `${c} adresses`,
      discoverCta: (s) => `Découvrir ${s}`,
      kastomKicker: 'Respect & hospitalité',
      kastomTitle: 'Voyager au rythme du kastom',
      kastomBody: 'À Vanuatu, la majorité des plages, cascades, volcans et sentiers appartiennent à des familles ou des villages coutumiers. Le droit d’entrée acquitté sur place finance directement l’entretien du site et la vie communautaire. Demandez toujours l’autorisation avant de pénétrer dans un village ou de photographier un habitant.',
      kastomCaption: 'Vannerie en pandanus teinté et tamtam sculpté, symboles d’échange coutumier dans l’archipel.',
      linkMallicolo: 'Les tribus de Mallicolo',
      linkPentecost: 'Le Nagol à Pentecôte',
      linkTanna: 'Le mont Yasur à Tanna',
    },
    provincesSection: {
      kicker: 'Organisation géographique · 6 provinces depuis 1994',
      title: 'Six provinces nommées d’après leurs îles',
      intro: 'La République de Vanuatu est divisée en six provinces du nord au sud. Le nom de chaque province est un acronyme formé à partir des premières lettres des principales îles ou archipels qui la composent — par exemple Pénama regroupe Pentecôte, Ambae et Maewo.',
      capitalLabel: 'Chef-lieu',
      compositionLabel: 'Îles qui la composent',
      guidesLabel: 'Guides disponibles',
      filterCta: 'Filtrer ces îles',
      items: {
        torba: {
          acronym: 'TORres + BAnks',
          capital: 'Sola (Vanua Lava)',
          islands: 'Îles Torres (Hiu, Lo, Tegua, Toga, Linua, Metoma) et îles Banks (Gaua, Vanua Lava, Mota, Mota Lava, Ureparapara, Mere Lava).',
        },
        sanma: {
          acronym: 'SANto + MAlo',
          capital: 'Luganville (Espiritu Santo)',
          islands: 'Espiritu Santo, Malo, Aore, Tutuba, Bokissa, Mavea et Sakao.',
        },
        penama: {
          acronym: 'PENtecôte + Ambae + MAewo',
          capital: 'Saratamata (Ambae)',
          islands: 'Pentecôte (Pentecost), Ambae (Aoba) et Maewo.',
        },
        malampa: {
          acronym: 'MALakula + AMbrym + PAama',
          capital: 'Lakatoro (Mallicolo)',
          islands: 'Mallicolo (Malakula), Ambrym, Paama et les îlots Maskelynes, Uripiv, Vao et Wala.',
        },
        shefa: {
          acronym: 'SHepherd + ÉFAté',
          capital: 'Port-Vila (Éfaté)',
          islands: 'Éfaté (Port-Vila), Epi, îles Shepherd (Tongoa, Emae, Tongariki, Buninga), Nguna, Pele, Moso et Lelepa.',
        },
        tafea: {
          acronym: 'Tanna + Aniwa + Futuna + Erromango + Anatom',
          capital: 'Isangel (Tanna)',
          islands: 'Tanna, Erromango, Anatom (Aneityum), Aniwa, Futuna et l’îlot Mystery Island (Inyeug).',
        },
      },
    },
    map: {
      kicker: 'Carte interactive · 6 provinces',
      title: 'L’arc mélanésien de Torba à Taféa',
      ariaLabel: 'Carte interactive des 12 grandes destinations de l’archipel de Vanuatu',
      defaultHint: 'Cliquez sur n’importe quelle île (Banks, Santo, Ambae, Maewo, Pentecôte, Mallicolo, Ambrym, Epi, Port-Vila, Erromango, Tanna ou Anatom) pour ouvrir son guide complet.',
      exploreAria: (n) => `Explorer ${n}`,
    },
    calendar: {
      kicker: (c) => `Calendrier annuel · ${c} jours fériés officiels & rendez-vous coutumiers`,
      title: 'Jours fériés, fêtes nationales et traditions culturelles',
      subtitle: 'De la saison du Nagol à Pentecôte jusqu’à la fête de l’Indépendance le 30 juillet, repérez les jours chômés nationaux et les grandes célébrations pour organiser vos visites.',
      openDedicatedPage: 'Ouvrir la page dédiée au calendrier',
      filterAll: 'Tous',
      filterHoliday: 'Jours fériés',
      filterNational: 'Fêtes nationales',
      filterTradition: 'Traditions culturelles',
      datesShown: (c) => `${c} ${c > 1 ? 'dates affichées' : 'date affichée'}`,
      inMonth: (m) => `en ${m}`,
      fullYear: 'sur l’année',
      allYearBtn: 'Toute l’année',
      noEvents: 'Aucun événement pour cette sélection.',
      resetFilters: 'Réinitialiser les filtres',
      publicHolidayStatus: 'Chômé',
      customaryStatus: 'Coutumier',
      travelTipLabel: 'Conseil de visite',
      dateLabel: (c) => `${c} ${c > 1 ? 'dates' : 'date'}`,
      pageKicker: 'République de Vanuatu · Repères annuels',
      pageTitle: 'Jours fériés et calendrier des fêtes culturelles',
      pageSubtitle: 'Consultez l’ensemble des jours chômés nationaux, des commémorations de l’archipel et des grands rassemblements coutumiers afin d’anticiper les fermetures administratives et de vivre les temps forts de la culture ni-vanuatu.',
      backHome: 'Retour à l’accueil',
      seasonsTitle: 'Comprendre les deux saisons de l’archipel',
      dryPeriod: 'Mai à octobre',
      dryTitle: 'Saison sèche & alizés',
      dryBodyBefore: 'Températures douces autour de 23 °C à 27 °C, ciel dégagé et mer calme. C’est la période la plus prisée pour combiner ',
      dryBodyMid: ' et ',
      dryBodyAfter: ', et pour assister aux festivités de l’Indépendance fin juillet.',
      wetPeriod: 'Novembre à avril',
      wetTitle: 'Saison chaude & humide',
      wetBodyBefore: 'Ambiance tropicale plus chaude (27 °C à 31 °C) et averses courtes en fin de journée. Les cascades sont à leur plein débit, les paysages sont d’un vert intense et la fin de saison ouvre le cycle du ',
      wetBodyAfter: '.',
      movableNote: 'À noter : les dates de Pâques, du Vendredi Saint et de l’Ascension varient chaque année. Lorsqu’un jour férié tombe en fin de semaine, les administrations peuvent reporter la fermeture au lundi suivant. En cas de doute, confirmez avec la réception de votre hébergement.',
    },
    island: {
      backToArchipelago: 'Retour à l’archipel',
      mainHub: 'Centre principal',
      bestSeason: 'Meilleure saison',
      recommendedStay: 'Durée conseillée',
      area: 'Superficie',
      ch1: '01. Traditions',
      ch2: '02. Paysages',
      ch3: '03. Activités',
      ch4: '04. Gratuits & payants',
      ch5: '05. Hôtels & bungalows',
      switchIslandLabel: 'Changer d’île :',
      provincePrefix: (p) => `Province de ${p}`,
      accessTitle: 'Accès & conseil de terrain',
      traditionsKicker: '01. Patrimoine kastom',
      traditionsTitle: 'Traditions locales',
      landscapesKicker: '02. Géographie & reliefs',
      landscapesTitle: (n) => `Paysages de ${n}`,
      activitiesKicker: '03. Sur terre et sur le lagon',
      activitiesTitle: 'Activités touristiques disponibles',
      duration: 'Durée',
      level: 'Niveau',
      season: 'Période',
      placesKicker: '04. Accès libre ou droit coutumier · Tarifs en Vatu (VT)',
      placesTitle: 'Endroits gratuits et payants à visiter',
      placesSubtitle: 'Les droits d’entrée des sites payants sont généralement versés en espèces sur place aux communautés propriétaires des terres.',
      filterAll: (n) => `Tous (${n})`,
      filterFree: (n) => `Gratuits (${n})`,
      filterPaid: (n) => `Payants (${n})`,
      freeEntry: 'Entrée gratuite',
      paidEntry: 'Entrée payante',
      notePrefix: 'Note',
      locationLabel: 'Lieu',
      hoursLabel: 'Horaires',
      accKicker: '05. Sans réservation en ligne · Contact téléphonique direct',
      accTitle: (n) => `Hôtels, bungalows et hostels à ${n}`,
      accSubtitle: 'Ce site ne propose pas de système de réservation. Pour connaître les disponibilités ou confirmer un séjour, appelez directement la réception de l’établissement choisi.',
      accAll: 'Tous',
      accHotels: 'Hôtels',
      accBungalows: 'Bungalows',
      accHostels: 'Hostels',
      perNight: 'nuit',
      continueKicker: 'Poursuivre le voyage',
      otherIslandsTitle: 'Autres îles de l’archipel',
      viewHolidaysLink: 'Voir le calendrier des jours fériés',
      exploreIsland: 'Explorer l’île',
      types: { hotel: 'Hôtel', bungalow: 'Bungalow', hostel: 'Hostel' },
    },
    phone: {
      receptionLabel: 'Réception téléphonique',
      call: 'Appeler',
      copy: 'Copier',
      copied: 'Copié',
      callAria: (n, p) => `Appeler la réception de ${n} au ${p}`,
      copyAria: (n) => `Copier le numéro de ${n}`,
    },
    drawer: {
      kicker: 'Annuaire téléphonique · Aucune réservation en ligne',
      title: 'Hôtels, bungalows & hostels',
      closeAria: 'Fermer l’annuaire',
      islandLabel: 'Île :',
      allIslands: (c) => `Toutes les îles (${c} destinations)`,
      allTypes: 'Tous types',
      addressesCount: (c) => `${c} ${c > 1 ? 'adresses' : 'adresse'}`,
      empty: 'Aucun hébergement ne correspond à ce filtre.',
    },
    footer: {
      tagline: 'Guide éditorial dédié aux six provinces de Vanuatu : traditions kastom, jours fériés nationaux, visites gratuites et payantes, et coordonnées téléphoniques directes des hébergements.',
      northCentre: 'Nord & Centre',
      centreSouth: 'Centre & Sud',
      practical: 'Repères pratiques',
      currency: 'Monnaie',
      currencyVal: 'Vatu (VT) · 1 € ≈ 130 VT',
      dialCode: 'Indicatif',
      calendar: 'Calendrier',
      holidaysLink: 'Jours fériés & fêtes',
      bookings: 'Réservations',
      phoneOnly: 'Par téléphone uniquement',
      disclaimer: 'Tarifs et horaires donnés à titre indicatif. Aucune réservation en ligne n’est effectuée sur ce site.',
    },
  },

  en: {
    pageTitle: 'Vanuatu Archipelago — Islands Guide, Traditions & Calendar',
    brand: 'Vanuatu Archipelago',
    nav: {
      home: 'Home',
      islands: 'Islands',
      calendar: 'Calendar',
      accommodations: 'Stays',
      accommodationsDirectory: 'Accommodations Directory',
      chooseIsland: 'Choose an island',
      allMajorIslands: (c) => `All major islands (${c} destinations · 6 provinces)`,
      viewMapAndList: 'View map and full list',
      active: 'Active',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    provinces: {
      torba: { name: 'Torba', region: 'Far North' },
      sanma: { name: 'Sanma', region: 'North' },
      penama: { name: 'Penama', region: 'North-East' },
      malampa: { name: 'Malampa', region: 'Central' },
      shefa: { name: 'Shefa', region: 'Central-South' },
      tafea: { name: 'Tafea', region: 'South' },
    },
    facts: [
      { label: 'Islands & islets', value: '83', detail: 'Stretching 1,300 km north to south' },
      { label: 'Local currency', value: 'Vatu (VT)', detail: '€1 ≈ 130 VT (indicative rate)' },
      { label: 'Official languages', value: '3 languages', detail: 'Bislama, French and English' },
      { label: 'Dialing code', value: '+678', detail: 'Time zone GMT+11' },
    ],
    home: {
      heroKicker: 'South Pacific · 83 islands · 6 provinces',
      heroTitle: 'Vanuatu Archipelago, clear lagoons, active volcanoes and living traditions',
      heroSubtitle: 'Explore 12 major destinations from Torba to Tafea: Santo, Port Vila, Pentecost, Malekula, Tanna, Ambrym, Epi, the Banks Islands and more. Kastom traditions, public holidays, free and paid sights, and direct reception phone numbers.',
      exploreCta: 'Explore the 12 islands',
      viewHolidaysCta: 'View public holidays',
      introKicker: 'North to South · Six provinces',
      introTitle: 'The whole archipelago gathered in one guide',
      introP1: 'Shaped like a Y across the Coral Sea, Vanuatu is home to over a hundred languages and just as many expressions of kastom. From Gaua’s waterfalls to Espiritu Santo’s blue holes, Pentecost’s Nagol towers, Malekula’s Big Nambas communities, Mount Yasur’s glow on Tanna, and Mystery Island’s coral shallows in the far south, each island holds a distinct character.',
      introP2: 'Use the Islands menu above or the interactive map alongside to open any island guide: local traditions, landscapes, activities, free and paid sights in Vatu (VT), and direct reception phone numbers for hotels, bungalows and hostels — with no online booking.',
      drySeasonTitle: 'Recommended dry season',
      drySeasonBody: 'From May to October, trade winds cool the air (23°C to 27°C) and underwater visibility reaches its peak.',
      cultureHighlightsTitle: 'Cultural highlights',
      cultureHighlightsBody: 'Nagol land diving on Pentecost (April to June), Independence Day (30 July), and customary dances on Malekula and Ambrym year-round.',
      gridKicker: (c) => `Browse by province · ${c} ${c > 1 ? 'destinations' : 'destination'}`,
      gridTitle: 'Major islands of Vanuatu',
      allProvinces: (c) => `All (${c})`,
      freeLabel: (c) => `${c} free`,
      paidLabel: (c) => `${c} paid`,
      addressesLabel: (c) => `${c} stays`,
      discoverCta: (s) => `Discover ${s}`,
      kastomKicker: 'Respect & hospitality',
      kastomTitle: 'Traveling to the rhythm of kastom',
      kastomBody: 'Across Vanuatu, most beaches, waterfalls, volcanoes and trails belong to customary families or villages. The entry fee paid on site directly funds trail upkeep and community life. Always ask permission before entering a village or photographing local residents.',
      kastomCaption: 'Dyed pandanus weaving and carved slit drum (tamtam), enduring symbols of customary exchange.',
      linkMallicolo: 'Malekula’s tribes',
      linkPentecost: 'Nagol on Pentecost',
      linkTanna: 'Mount Yasur on Tanna',
    },
    provincesSection: {
      kicker: 'Geographic structure · 6 provinces since 1994',
      title: 'Six provinces named after their islands',
      intro: 'The Republic of Vanuatu is divided into six provinces from north to south. Each province’s name is an acronym built from the names of the main islands or island groups inside it — for instance, Penama stands for Pentecost, Ambae and Maewo.',
      capitalLabel: 'Capital',
      compositionLabel: 'Islands in this province',
      guidesLabel: 'Island guides',
      filterCta: 'Filter these islands',
      items: {
        torba: {
          acronym: 'TORres + BAnks',
          capital: 'Sola (Vanua Lava)',
          islands: 'Torres Islands (Hiu, Lo, Tegua, Toga, Linua, Metoma) and Banks Islands (Gaua, Vanua Lava, Mota, Mota Lava, Ureparapara, Mere Lava).',
        },
        sanma: {
          acronym: 'SANto + MAlo',
          capital: 'Luganville (Espiritu Santo)',
          islands: 'Espiritu Santo, Malo, Aore, Tutuba, Bokissa, Mavea and Sakao.',
        },
        penama: {
          acronym: 'PENtecost + Ambae + MAewo',
          capital: 'Saratamata (Ambae)',
          islands: 'Pentecost, Ambae (Aoba) and Maewo.',
        },
        malampa: {
          acronym: 'MALakula + AMbrym + PAama',
          capital: 'Lakatoro (Malekula)',
          islands: 'Malekula (Malakula), Ambrym, Paama and islets including the Maskelynes, Uripiv, Vao and Wala.',
        },
        shefa: {
          acronym: 'SHepherd + EFAté',
          capital: 'Port Vila (Efate)',
          islands: 'Efate (Port Vila), Epi, Shepherd Islands (Tongoa, Emae, Tongariki, Buninga), Nguna, Pele, Moso and Lelepa.',
        },
        tafea: {
          acronym: 'Tanna + Aniwa + Futuna + Erromango + Aneityum',
          capital: 'Isangel (Tanna)',
          islands: 'Tanna, Erromango, Aneityum (Anatom), Aniwa, Futuna and Mystery Island (Inyeug).',
        },
      },
    },
    map: {
      kicker: 'Interactive map · 6 provinces',
      title: 'The Melanesian arc from Torba to Tafea',
      ariaLabel: 'Interactive map of 12 major destinations across the Vanuatu archipelago',
      defaultHint: 'Click any island (Banks, Santo, Ambae, Maewo, Pentecost, Malekula, Ambrym, Epi, Port Vila, Erromango, Tanna or Aneityum) to open its complete guide.',
      exploreAria: (n) => `Explore ${n}`,
    },
    calendar: {
      kicker: (c) => `Annual calendar · ${c} official public holidays & customary events`,
      title: 'Public holidays, national days and cultural traditions',
      subtitle: 'From the Nagol land diving season on Pentecost to Independence Day on 30 July, browse national non-working days and cultural gatherings to plan your trip.',
      openDedicatedPage: 'Open dedicated calendar page',
      filterAll: 'All',
      filterHoliday: 'Public holidays',
      filterNational: 'National days',
      filterTradition: 'Cultural traditions',
      datesShown: (c) => `${c} ${c > 1 ? 'dates shown' : 'date shown'}`,
      inMonth: (m) => `in ${m}`,
      fullYear: 'across the year',
      allYearBtn: 'Full year',
      noEvents: 'No events match this selection.',
      resetFilters: 'Reset filters',
      publicHolidayStatus: 'Public holiday',
      customaryStatus: 'Customary',
      travelTipLabel: 'Visitor tip',
      dateLabel: (c) => `${c} ${c > 1 ? 'dates' : 'date'}`,
      pageKicker: 'Republic of Vanuatu · Annual reference',
      pageTitle: 'Public holidays and cultural festival calendar',
      pageSubtitle: 'Review every national public holiday, civic commemoration and major customary gathering so you can anticipate closures and experience the highlights of ni-Vanuatu culture.',
      backHome: 'Back to home',
      seasonsTitle: 'Understanding the two seasons',
      dryPeriod: 'May to October',
      dryTitle: 'Dry season & trade winds',
      dryBodyBefore: 'Pleasant temperatures around 23°C to 27°C, clear skies and calmer seas. The most popular window to combine ',
      dryBodyMid: ' and ',
      dryBodyAfter: ', and to join the Independence Day festivities in late July.',
      wetPeriod: 'November to April',
      wetTitle: 'Warm & wet season',
      wetBodyBefore: 'Warmer tropical air (27°C to 31°C) with brief late-afternoon showers. Waterfalls flow at full strength, landscapes turn vivid green, and the late season opens the ',
      wetBodyAfter: '.',
      movableNote: 'Note: Easter, Good Friday and Ascension dates change every year. When a public holiday falls on a weekend, offices may observe a substitute closure on the following Monday. Confirm locally with your accommodation reception.',
    },
    island: {
      backToArchipelago: 'Back to archipelago',
      mainHub: 'Main hub',
      bestSeason: 'Best season',
      recommendedStay: 'Suggested stay',
      area: 'Area',
      ch1: '01. Traditions',
      ch2: '02. Landscapes',
      ch3: '03. Activities',
      ch4: '04. Free & paid',
      ch5: '05. Hotels & bungalows',
      switchIslandLabel: 'Switch island:',
      provincePrefix: (p) => `${p} Province`,
      accessTitle: 'Access & local advice',
      traditionsKicker: '01. Kastom heritage',
      traditionsTitle: 'Local traditions',
      landscapesKicker: '02. Geography & relief',
      landscapesTitle: (n) => `Landscapes of ${n}`,
      activitiesKicker: '03. On land & in the lagoon',
      activitiesTitle: 'Available tourist activities',
      duration: 'Duration',
      level: 'Level',
      season: 'Season',
      placesKicker: '04. Open access or customary fee · Prices in Vatu (VT)',
      placesTitle: 'Free and paid places to visit',
      placesSubtitle: 'Entry fees for paid sites are generally paid in cash on arrival to the customary landowners.',
      filterAll: (n) => `All (${n})`,
      filterFree: (n) => `Free (${n})`,
      filterPaid: (n) => `Paid (${n})`,
      freeEntry: 'Free entry',
      paidEntry: 'Paid entry',
      notePrefix: 'Note',
      locationLabel: 'Location',
      hoursLabel: 'Hours',
      accKicker: '05. No online booking · Direct telephone contact',
      accTitle: (n) => `Hotels, bungalows and hostels on ${n}`,
      accSubtitle: 'This guide does not handle online reservations. To check availability or arrange a stay, call the property reception directly.',
      accAll: 'All',
      accHotels: 'Hotels',
      accBungalows: 'Bungalows',
      accHostels: 'Hostels',
      perNight: 'night',
      continueKicker: 'Continue exploring',
      otherIslandsTitle: 'Other islands of the archipelago',
      viewHolidaysLink: 'View public holiday calendar',
      exploreIsland: 'Explore island',
      types: { hotel: 'Hotel', bungalow: 'Bungalow', hostel: 'Hostel' },
    },
    phone: {
      receptionLabel: 'Reception desk phone',
      call: 'Call',
      copy: 'Copy',
      copied: 'Copied',
      callAria: (n, p) => `Call ${n} reception at ${p}`,
      copyAria: (n) => `Copy phone number for ${n}`,
    },
    drawer: {
      kicker: 'Phone directory · No online booking',
      title: 'Hotels, bungalows & hostels',
      closeAria: 'Close directory',
      islandLabel: 'Island:',
      allIslands: (c) => `All islands (${c} destinations)`,
      allTypes: 'All types',
      addressesCount: (c) => `${c} ${c > 1 ? 'listings' : 'listing'}`,
      empty: 'No accommodations match this filter.',
    },
    footer: {
      tagline: 'Editorial travel guide to Vanuatu’s six provinces: kastom traditions, national public holidays, free and paid sights, and direct reception phone numbers.',
      northCentre: 'North & Central',
      centreSouth: 'Central & South',
      practical: 'Practical info',
      currency: 'Currency',
      currencyVal: 'Vatu (VT) · €1 ≈ 130 VT',
      dialCode: 'Dial code',
      calendar: 'Calendar',
      holidaysLink: 'Public holidays & festivals',
      bookings: 'Bookings',
      phoneOnly: 'By phone only',
      disclaimer: 'Prices and hours are indicative only. No online bookings are taken on this site.',
    },
  },

  bi: {
    pageTitle: 'Archipel blong Vanuatu — Gaed blong ol aelan, kastom mo kalenda',
    brand: 'Archipel blong Vanuatu',
    nav: {
      home: 'Hom',
      islands: 'Ol aelan',
      calendar: 'Kalenda',
      accommodations: 'Ples blong slip',
      accommodationsDirectory: 'Lis blong ol ples blong slip',
      chooseIsland: 'Jusum wan aelan',
      allMajorIslands: (c) => `Evri bigfala aelan (${c} ples · 6 provins)`,
      viewMapAndList: 'Lukim map mo ful lis',
      active: 'Naoia',
      openMenu: 'Openem menyu',
      closeMenu: 'Klosem menyu',
      languageLabel: 'Lanwis',
    },
    months: ['Jenuweri', 'Februweri', 'Maj', 'Epril', 'Mei', 'Jun', 'Julae', 'Ogis', 'Septemba', 'Oktoba', 'Novemba', 'Disemba'],
    monthsShort: ['Jen', 'Feb', 'Maj', 'Epr', 'Mei', 'Jun', 'Jul', 'Ogi', 'Sep', 'Okt', 'Nov', 'Dis'],
    provinces: {
      torba: { name: 'Torba', region: 'Antap Not' },
      sanma: { name: 'Sanma', region: 'Not' },
      penama: { name: 'Penama', region: 'Not-Is' },
      malampa: { name: 'Malampa', region: 'Medel' },
      shefa: { name: 'Shefa', region: 'Medel-Saot' },
      tafea: { name: 'Tafea', region: 'Saot' },
    },
    facts: [
      { label: 'Ol aelan & smol aelan', value: '83', detail: 'Longfala 1,300 km not i go saot' },
      { label: 'Mani blong kantri', value: 'Vatu (VT)', detail: '€1 ≈ 130 VT (olsem nomo)' },
      { label: 'Ol ofisol lanwis', value: '3 lanwis', detail: 'Bichlamar, Franis mo Inglis' },
      { label: 'Telefon kod', value: '+678', detail: 'Taem zon GMT+11' },
    ],
    home: {
      heroKicker: 'Saot Pasifik · 83 aelan · 6 provins',
      heroTitle: 'Vanuatu: ol klia solwota, faea maonten mo laef kastom blong yumi',
      heroSubtitle: 'Kam luk 12 bigfala ples stat long Torba i go kasem Tafea: Santo, Port Vila, Pentekos, Malekula, Tanna, Ambrym, Epi, Banks mo ol narafala. Kastom, pablik holidei, ol fri ples mo ples blong pem, wetem telefon namba blong risepfen.',
      exploreCta: 'Lukim 12 aelan ia',
      viewHolidaysCta: 'Lukim ol pablik holidei',
      introKicker: 'Not i go Saot · Sikis provins',
      introTitle: 'Ful kantri Vanuatu long wan ples nomo',
      introP1: 'Vanuatu i stap olsem wan leta Y long solwota blong Koral, mo i gat moa long 100 lanwis mo plante difren fasin blong kastom. Stat long wotafol blong Gaua i go long ol blu hol blong Santo, taoa blong Nagol long Pentekos, ol Big Nambas long Malekula, faea blong Yasur long Tanna mo Mystery Island long saot, evri aelan i gat gudfala stori blong hem.',
      introP2: 'Yusum tab « Ol aelan » antap o klikim map ia blong openem gaed blong eni aelan: kastom, ples, aktiviti, fri ples mo ples blong pem long Vatu (VT), mo telefon namba blong hotel, bangalo mo hostel — i no gat buking long internet.',
      drySeasonTitle: 'Drae sisen (gudfala taem)',
      drySeasonBody: 'Stat long Mei i go Oktoba, win i mekem i kolkol smol (23°C kasem 27°C) mo solwota i klia gud tumas.',
      cultureHighlightsTitle: 'Bigfala kastom taem',
      cultureHighlightsBody: 'Nagol long Pentekos (Epril kasem Jun), Independens Dei (30 Julae), mo kastom danis long Malekula mo Ambrym oltaem.',
      gridKicker: (c) => `Lukim long provins · ${c} ples`,
      gridTitle: 'Ol bigfala aelan blong Vanuatu',
      allProvinces: (c) => `Evriwan (${c})`,
      freeLabel: (c) => `${c} fri`,
      paidLabel: (c) => `${c} blong pem`,
      addressesLabel: (c) => `${c} ples blong slip`,
      discoverCta: (s) => `Openem ${s}`,
      kastomKicker: 'Respek & welkam',
      kastomTitle: 'Travel wetem respek long kastom',
      kastomBody: 'Long Vanuatu, plante sanbij, wotafol, faea maonten mo rod i blong ol famli mo vilej kastom. Smol mani we yu pem long get i go stret long vilej blong lukaotem ples. Askem oltaem bifo yu go insaed long wan vilej o tekem foto blong man o woman.',
      kastomCaption: 'Red mat blong pandanus mo tamtam we ol man i katem long wud — bigfala saen blong kastom.',
      linkMallicolo: 'Ol traeb blong Malekula',
      linkPentecost: 'Nagol long Pentekos',
      linkTanna: 'Maonten Yasur long Tanna',
    },
    provincesSection: {
      kicker: '6 provins blong kantri · stat long 1994',
      title: 'Sikis provins we oli tekem nem long ol aelan blong olgeta',
      intro: 'Vanuatu i gat sikis provins stat long not i go kasem saot. Nem blong evri provins i kam long ol fes leta blong ol bigfala aelan we oli stap insaed — olsem Penama i standap blong Pentekos, Ambae mo Maewo.',
      capitalLabel: 'Sentre',
      compositionLabel: 'Ol aelan insaed',
      guidesLabel: 'Ol gaed we i stap',
      filterCta: 'Lukim ol aelan ia',
      items: {
        torba: {
          acronym: 'TORres + BAnks',
          capital: 'Sola (Vanua Lava)',
          islands: 'Ol aelan blong Torres (Hiu, Lo, Tegua, Toga, Linua, Metoma) mo Banks (Gaua, Vanua Lava, Mota, Mota Lava, Ureparapara, Mere Lava).',
        },
        sanma: {
          acronym: 'SANto + MAlo',
          capital: 'Luganville (Espiritu Santo)',
          islands: 'Espiritu Santo, Malo, Aore, Tutuba, Bokissa, Mavea mo Sakao.',
        },
        penama: {
          acronym: 'PENtekos + Ambae + MAewo',
          capital: 'Saratamata (Ambae)',
          islands: 'Pentekos, Ambae (Aoba) mo Maewo.',
        },
        malampa: {
          acronym: 'MALekula + AMbrym + PAama',
          capital: 'Lakatoro (Malekula)',
          islands: 'Malekula, Ambrym, Paama mo ol smol aelan olsem Maskelynes, Uripiv, Vao mo Wala.',
        },
        shefa: {
          acronym: 'SHepherd + EFAté',
          capital: 'Port Vila (Efate)',
          islands: 'Efate (Port Vila), Epi, ol aelan blong Shepherd (Tongoa, Emae, Tongariki, Buninga), Nguna, Pele, Moso mo Lelepa.',
        },
        tafea: {
          acronym: 'Tanna + Aniwa + Futuna + Erromango + Anatom',
          capital: 'Isangel (Tanna)',
          islands: 'Tanna, Erromango, Anatom (Aneityum), Aniwa, Futuna mo Mystery Island (Inyeug).',
        },
      },
    },
    map: {
      kicker: 'Map we yu save klikim · 6 provins',
      title: 'Ol aelan stat long Torba i go Tafea',
      ariaLabel: 'Map blong 12 bigfala aelan blong Vanuatu',
      defaultHint: 'Klikim eni aelan (Banks, Santo, Ambae, Maewo, Pentekos, Malekula, Ambrym, Epi, Port Vila, Erromango, Tanna o Anatom) blong openem gaed blong hem.',
      exploreAria: (n) => `Lukim ${n}`,
    },
    calendar: {
      kicker: (c) => `Kalenda blong yia · ${c} pablik holidei & kastom laef`,
      title: 'Ol pablik holidei, nasonal dei mo kastom selebresen',
      subtitle: 'Stat long sisen blong Nagol long Pentekos i go kasem Independens Dei long 30 Julae, lukim ol dei we wok i klosem mo ol bigfala laef blong yumi.',
      openDedicatedPage: 'Openem ful pej blong kalenda',
      filterAll: 'Evriwan',
      filterHoliday: 'Pablik holidei',
      filterNational: 'Nasonal dei',
      filterTradition: 'Kastom laef',
      datesShown: (c) => `${c} det i stap`,
      inMonth: (m) => `long ${m}`,
      fullYear: 'long ful yia',
      allYearBtn: 'Ful yia',
      noEvents: 'I no gat samting blong josen ia.',
      resetFilters: 'Resetem filta',
      publicHolidayStatus: 'Holidei',
      customaryStatus: 'Kastom',
      travelTipLabel: 'Gudfala advaes',
      dateLabel: (c) => `${c} det`,
      pageKicker: 'Ripablik blong Vanuatu · Kalenda',
      pageTitle: 'Ol pablik holidei mo kalenda blong kastom',
      pageSubtitle: 'Lukim evri pablik holidei, bigfala dei blong kantri mo kastom selebresen blong save planem gud trip blong yu.',
      backHome: 'Go bak long hom',
      seasonsTitle: 'Tu sisen blong Vanuatu',
      dryPeriod: 'Mei kasem Oktoba',
      dryTitle: 'Drae sisen & tred win',
      dryBodyBefore: 'I gud tumas (23°C kasem 27°C), skae i klia mo solwota i kwaet. Hem i bes taem blong visitim ',
      dryBodyMid: ' mo ',
      dryBodyAfter: ', mo blong joenem Independens long en blong Julae.',
      wetPeriod: 'Novemba kasem Epril',
      wetTitle: 'Hot & ren sisen',
      wetBodyBefore: 'I hot moa (27°C kasem 31°C) wetem smol ren long aftenun. Ol wotafol i gat plante wota, bus i grin gud, mo en blong sisen i statem ',
      wetBodyAfter: '.',
      movableNote: 'Luk save: det blong Ista, Gud Fraede mo Asensen i jenis evri yia. Sipos wan holidei i kam long wiken, ofis i save klosem long Mande. Askem risepfen blong hotel sipos yu no sua.',
    },
    island: {
      backToArchipelago: 'Go bak long map',
      mainHub: 'Bigfala taon / vilej',
      bestSeason: 'Bes taem',
      recommendedStay: 'Hammas dei',
      area: 'Big blong aelan',
      ch1: '01. Kastom',
      ch2: '02. Ol ples',
      ch3: '03. Aktiviti',
      ch4: '04. Fri & pem',
      ch5: '05. Hotel & bangalo',
      switchIslandLabel: 'Jenis aelan:',
      provincePrefix: (p) => `${p} Provins`,
      accessTitle: 'Olsem wanem blong kam',
      traditionsKicker: '01. Kastom blong yumi',
      traditionsTitle: 'Kastom mo tradisiun',
      landscapesKicker: '02. Graon & solwota',
      landscapesTitle: (n) => `Ol naes ples long ${n}`,
      activitiesKicker: '03. Long graon mo solwota',
      activitiesTitle: 'Ol aktiviti blong mekem',
      duration: 'Taem',
      level: 'Hard o isi',
      season: 'Sisen',
      placesKicker: '04. Fri ples o ples blong pem · Praes long Vatu (VT)',
      placesTitle: 'Ol fri ples mo ples blong pem',
      placesSubtitle: 'Mani blong get yu pem stret long hand long ol man blong graon o vilej.',
      filterAll: (n) => `Evriwan (${n})`,
      filterFree: (n) => `Fri (${n})`,
      filterPaid: (n) => `Blong pem (${n})`,
      freeEntry: 'Fri blong go in',
      paidEntry: 'Yu mas pem',
      notePrefix: 'Not',
      locationLabel: 'Ples',
      hoursLabel: 'Taem i open',
      accKicker: '05. No gat buking long internet · Ring stret long telefon',
      accTitle: (n) => `Hotel, bangalo mo hostel long ${n}`,
      accSubtitle: 'Websaet ia i no mekem buking. Blong askem spes o praes, ring stret long risepfen blong ples blong slip.',
      accAll: 'Evriwan',
      accHotels: 'Hotel',
      accBungalows: 'Bangalo',
      accHostels: 'Hostel',
      perNight: 'naet',
      continueKicker: 'Go luk narafala ples',
      otherIslandsTitle: 'Narafala aelan blong Vanuatu',
      viewHolidaysLink: 'Lukim kalenda blong holidei',
      exploreIsland: 'Openem aelan',
      types: { hotel: 'Hotel', bungalow: 'Bangalo', hostel: 'Hostel' },
    },
    phone: {
      receptionLabel: 'Telefon blong risepfen',
      call: 'Ring',
      copy: 'Kopi',
      copied: 'I kopi finis',
      callAria: (n, p) => `Ring long risepfen blong ${n} long ${p}`,
      copyAria: (n) => `Kopi namba blong ${n}`,
    },
    drawer: {
      kicker: 'Telefon lis · No gat buking long internet',
      title: 'Hotel, bangalo & hostel',
      closeAria: 'Klosem lis',
      islandLabel: 'Aelan:',
      allIslands: (c) => `Evri aelan (${c} ples)`,
      allTypes: 'Evri kaen',
      addressesCount: (c) => `${c} ples`,
      empty: 'No gat ples blong slip long josen ia.',
    },
    footer: {
      tagline: 'Gaed blong 6 provins blong Vanuatu: kastom, pablik holidei, fri ples mo ples blong pem, mo telefon namba blong ol ples blong slip.',
      northCentre: 'Not & Medel',
      centreSouth: 'Medel & Saot',
      practical: 'Save moa',
      currency: 'Mani',
      currencyVal: 'Vatu (VT) · €1 ≈ 130 VT',
      dialCode: 'Telefon kod',
      calendar: 'Kalenda',
      holidaysLink: 'Pablik holidei & kastom',
      bookings: 'Buking',
      phoneOnly: 'Long telefon nomo',
      disclaimer: 'Ol praes mo taem oli olsem advaes nomo. No gat buking long internet long websaet ia.',
    },
  },
};
