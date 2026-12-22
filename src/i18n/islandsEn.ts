import type { IslandId } from '../data/islandTypes';

export interface IslandTranslation {
  name: string;
  shortName: string;
  province: string;
  tagline: string;
  leadParagraph: string;
  bestSeason: string;
  recommendedStay: string;
  access: string;
  heroAlt: string;
  heroCaption: string;
  secondaryAlt: string;
  secondaryCaption: string;
  pullQuote: { text: string; attribution: string };
  practicalNote: string;
  traditions: { title: string; subtitle: string; period?: string; description: string }[];
  landscapes: { title: string; region: string; description: string }[];
  activities: { title: string; duration: string; level: string; season: string; description: string }[];
  places: Record<
    string,
    { name: string; category: string; priceLabel: string; location: string; hours: string; description: string; note?: string }
  >;
  accommodations: Record<
    string,
    { area: string; receptionHours: string; description: string; highlights: string }
  >;
}

export const ISLANDS_EN: Record<IslandId, IslandTranslation> = {
  santo: {
    name: 'Espiritu Santo',
    shortName: 'Santo',
    province: 'Sanma Province',
    tagline: 'Pale coral beaches, luminous freshwater blue holes and legendary wreck dives.',
    leadParagraph: 'The largest island in Vanuatu, Espiritu Santo draws visitors with its extraordinarily clear waters, dense rainforest and the relaxed pace of Luganville. From turquoise karst springs to calm east-coast reefs, Santo invites travelers to slow down to village time.',
    bestSeason: 'May to October',
    recommendedStay: '4 to 7 days',
    access: 'Domestic flight from Port Vila (50 min) or direct regional flights',
    heroAlt: 'Champagne Beach on Espiritu Santo with white sand and turquoise lagoon',
    heroCaption: 'Fig. 1 — The coral crescent of Champagne Beach along the east coast of Espiritu Santo.',
    secondaryAlt: 'Freshwater blue hole framed by banyan roots on Espiritu Santo',
    secondaryCaption: 'Fig. 2 — Karst freshwater spring sheltered beneath overarching banyan canopy.',
    pullQuote: {
      text: 'On Santo, blue never looks the same twice: cobalt in hidden forest springs, opal over sandbars and deep indigo beside the Coolidge wreck.',
      attribution: 'Field notes · East coast of Sanma',
    },
    practicalNote: 'The east coast follows a pleasant sealed road north from Luganville. Carry small Vatu bills (200, 500 and 1,000 VT) for beach and blue hole customary fees.',
    traditions: [
      { title: 'Water Music (Vulu)', subtitle: 'Women’s heritage of the northern islands', period: 'Year-round by village request', description: 'Performed in northern communities and cultural festivals, this aquatic percussion turns the lagoon into a resonant instrument, producing deep drums and bright splashes evoking surf and rain.' },
      { title: 'Kava in Luganville’s nakamals', subtitle: 'Evening ritual of calm conversation', description: 'At dusk, small coloured lanterns light up outside neighborhood nakamals. Freshly squeezed kava — considered among the mildest in Vanuatu — is shared quietly with respect.' },
      { title: 'Tree-fern carving & 1942 memory', subtitle: 'Kastom craft and wartime heritage', description: 'Inland villages continue carving ancestral figures and weaving baskets, while coastal families also pass down memories of Luganville’s vast Allied WWII base.' },
    ],
    landscapes: [
      { title: 'East coast coral beaches', region: 'Champagne Beach · Port Olry · Lonnoc', description: 'Sheltered by outer reefs and leaning palms, these calm shallow bays shimmer in surreal shades of turquoise with small islets reachable at low tide.' },
      { title: 'Karst blue holes', region: 'Nanda · Riri · Matevulu', description: 'Freshwater underground springs filtered through limestone form brilliant blue pools surrounded by banyan roots and giant tropical ferns.' },
      { title: 'Mount Tabwemasana range', region: 'Wild west coast', description: 'Vanuatu’s highest peak (1,879 m) rises steeply above the sea, carved by remote valleys, waterfalls and primary rainforest.' },
    ],
    activities: [
      { title: 'Diving the SS President Coolidge', duration: 'Half or full day', level: 'All levels (guided)', season: 'Year-round', description: 'Explore a 200-metre luxury liner resting just offshore amidst hard corals, reef fish and 1942 artefacts.' },
      { title: 'Canoeing to Riri Blue Hole', duration: '2 to 3 hours', level: 'Easy', season: 'May to November', description: 'Silent paddle up a glassy river lined with mangroves and pandanus to a luminous swimming hole.' },
      { title: 'Millennium Cave expedition', duration: 'Full day', level: 'Active', season: 'Dry season recommended', description: 'Rainforest hike, headlamp walk through a towering volcanic cave, light scrambling and river floating through a lush canyon.' },
      { title: 'Snorkeling Million Dollar Point', duration: '1.5 to 2 hours', level: 'Easy to moderate', season: 'Year-round', description: 'Shore-entry snorkel over an unusual artificial reef created from submerged WWII equipment draped in corals.' },
      { title: 'Port Olry & sandbar islet day', duration: 'Full day', level: 'Easy', season: 'Year-round', description: 'Grilled fish or lobster lunch barefoot on the beach followed by a low-tide walk to a quiet offshore islet.' },
    ],
    places: {
      'santo-marche': { name: 'Luganville Market (Santo Market)', category: 'Culture & local life', priceLabel: 'Free', location: 'Central Luganville', hours: 'Mon – Sat · 6:00 am to 5:00 pm', description: 'Tropical fruit, yams, coconuts, fresh reef fish and woven baskets in a relaxed atmosphere. Saturday morning is liveliest.' },
      'santo-port-olry': { name: 'Port Olry Village Beach', category: 'Beach & lagoon', priceLabel: 'Free', location: 'East coast (55 min from town)', hours: 'Open access daytime', description: 'Long shaded white-sand beach facing two islets. Local beach huts serve cold drinks and fresh seafood if desired.' },
      'santo-lonnoc': { name: 'Lonnoc Coastal Walk & Lookout', category: 'Scenery & walk', priceLabel: 'Free', location: 'Lonnoc Bay', hours: 'Open access', description: 'Easy seaside stroll through coconut groves with sweeping views over turquoise reefs.' },
      'santo-champagne': { name: 'Champagne Beach', category: 'Iconic beach', priceLabel: '2,000 VT / vehicle (~€15)', location: 'East coast (45 min from Luganville)', hours: 'Daily · 8:00 am to 5:00 pm', description: 'One of the South Pacific’s most celebrated bays, named for tiny bubbles fizzing in the sand at low tide.', note: 'Customary fee paid to the local community; lower rate may apply on foot.' },
      'santo-nanda': { name: 'Nanda Blue Hole (Jackie’s Blue Hole)', category: 'Natural spring', priceLabel: '1,000 VT / pers. (~€7.70)', location: 'East of Luganville (25 min)', hours: 'Daily · 8:30 am to 5:00 pm', description: 'Deep sapphire freshwater pool equipped with wooden decks and a rope swing under rainforest canopy.' },
      'santo-riri': { name: 'Riri Blue Hole', category: 'Natural spring', priceLabel: '500 VT / pers. (~€3.85)', location: 'East coast road (20 min)', hours: 'Daily · 8:00 am to 5:00 pm', description: 'Peaceful and photogenic blue hole; optional traditional outrigger paddle ride available.' },
      'santo-million-dollar': { name: 'Million Dollar Point', category: 'History & snorkeling', priceLabel: '500 VT / pers. (~€3.85)', location: 'East edge of Luganville', hours: 'Daily · 8:00 am to 5:00 pm', description: 'Historic WWII dumping site transformed into a dramatic shallow reef for snorkelers.' },
      'santo-millennium': { name: 'Millennium Cave (guided tour)', category: 'Adventure & nature', priceLabel: '12,000 VT / pers. (~€92)', location: 'Funaspef village', hours: 'Morning departure only', description: 'Village-guided full-day traverse including the cave, local lunch and canyon float.', note: 'Closed-toe grip shoes strongly recommended.' },
    },
    accommodations: {
      'santo-deco-stop': { area: 'Luganville hills', receptionHours: '7:30 am – 9:00 pm', description: 'Warm hillside lodge overlooking Segond Channel with an infinity pool, friendly restaurant and family rooms.', highlights: 'Sea view · Pool · Great for divers' },
      'santo-beachfront': { area: 'East coast road', receptionHours: '7:00 am – 9:30 pm', description: 'Rooms and villas opening directly onto a tropical garden and white-sand beach with complimentary kayaks.', highlights: 'Direct beach · Restaurant · Peaceful' },
      'santo-turtle-bay': { area: 'Turtle Bay (20 min from town)', receptionHours: '8:00 am – 8:00 pm', description: 'Timber and natangura bungalows perched right on the lagoon, run by a welcoming local family.', highlights: 'Waterfront · Private deck · Local food' },
      'santo-port-olry-bungalows': { area: 'Port Olry', receptionHours: '7:30 am – 7:30 pm', description: 'Barefoot bungalows on pale sand facing the islets of Port Olry, serving daily fresh seafood.', highlights: 'White sand · Authentic · Breakfast included' },
      'santo-hibiscus-hostel': { area: 'Central Luganville', receptionHours: '8:00 am – 7:00 pm', description: 'Budget dorms and simple rooms with shared kitchen a short walk from Luganville Market.', highlights: 'Clean dorms · Shared kitchen · Central' },
      'santo-palm-lodge': { area: 'Sarakata district', receptionHours: '8:00 am – 8:00 pm', description: 'Relaxed guesthouse near the Sarakata River favoured by long-stay travellers for practical local tips.', highlights: 'Budget-friendly · Shaded garden · Common Wi-Fi' },
    },
  },

  'port-vila': {
    name: 'Port Vila (Efate)',
    shortName: 'Port Vila',
    province: 'Shefa Province',
    tagline: 'Lively harbour capital nestled between terraced waterfalls, markets and island culture.',
    leadParagraph: 'Vanuatu’s cultural, civic and culinary heart curves around a broad sheltered bay on Efate. Between its colourful waterfront market, Melanesian galleries, terraced waterfalls and easy round-island road, Port Vila offers the ideal introduction to the archipelago.',
    bestSeason: 'April to November',
    recommendedStay: '3 to 5 days',
    access: 'Bauerfield International Airport (10 min from town centre)',
    heroAlt: 'Mele Cascades waterfall near Port Vila on Efate surrounded by rainforest',
    heroCaption: 'Fig. 3 — Limestone terrace pools of Mele Cascades, twenty minutes from Port Vila.',
    secondaryAlt: 'Handwoven pandanus mats and carved wooden tamtam drum',
    secondaryCaption: 'Fig. 4 — Traditional pandanus weaving and carved slit drum displayed on Efate.',
    pullQuote: {
      text: 'At Port Vila’s market, Vanuatu’s generosity shows in the bright stacks of bananas, the laughter of the mamas and the scent of island basil.',
      attribution: 'Waterfront chronicle · Efate',
    },
    practicalNote: 'Around Port Vila, flag down minibuses with a “B” on their number plate: flat town fares are very affordable (around 150 VT).',
    traditions: [
      { title: 'National Council of Chiefs (Malvatumauri)', subtitle: 'Dialogue between kastom and modern state', description: 'Housed in a monumental traditional nakamal in central Port Vila, the council represents chiefs from all six provinces and safeguards land and customary mediation.' },
      { title: 'Laplap & market cooking', subtitle: 'Family sharing and garden harvests', description: 'Vanuatu’s national dish blends grated yam, taro or manioc with coconut cream, baked slowly in banana leaves beneath hot stones.' },
      { title: 'Contemporary art & sand drawing', subtitle: 'Bridging generations', description: 'The Vanuatu Cultural Centre and local galleries showcase UNESCO-listed sand drawing, painting, weaving and string-band craftsmanship.' },
    ],
    landscapes: [
      { title: 'Port Vila Bay & islets', region: 'Iririki · Ifira · Hideaway Island', description: 'An amphitheatre of green hills sloping into a calm harbour dotted with sailboats and reef islets reachable by short ferry.' },
      { title: 'Mele terraces & jungle rivers', region: 'Mele plain and bay', description: 'West of the capital, dense forest shelters stepped emerald pools and tree ferns bathed in morning light.' },
      { title: 'Efate ring road & Blue Lagoon', region: 'Eton · Pang Pang · Havannah Harbour', description: 'A scenic 130 km coastal loop connects glowing lagoons, fishing villages, mangroves and sheltered northwest bays.' },
    ],
    activities: [
      { title: 'Full Efate round-island tour', duration: 'Full day (6–7 hrs)', level: 'Easy', season: 'Year-round', description: 'Scenic circuit linking Blue Lagoon, Eton Beach, Takara hot springs and quiet Havannah Harbour.' },
      { title: 'Snorkeling at Hideaway Island', duration: 'Half day', level: 'Easy', season: 'Year-round', description: 'Swim over a protected coral sanctuary home to the famous underwater post office.' },
      { title: 'Mele Cascades walk & swim', duration: '2 to 3 hours', level: 'Easy to moderate', season: 'Year-round', description: 'Gradual climb beside limestone pools up to the 35-metre jungle waterfall.' },
      { title: 'Cultural Centre & National Museum', duration: '1.5 to 2 hours', level: 'Easy', season: 'Year-round', description: 'Discover towering tamtams, ancient pottery, ceremonial masks and linguistic archives.' },
      { title: 'Sunset harbour cruise', duration: '2 hours', level: 'Easy', season: 'May to October', description: 'Relaxed sail facing the golden evening light over Fatumaru Bay.' },
    ],
    places: {
      'vila-marche': { name: 'Port Vila Central Market (Mama’s Market)', category: 'Culture & food', priceLabel: 'Free', location: 'Lini Highway, waterfront', hours: 'Mon 6:00 am – Sat 2:00 pm', description: 'The beating heart of the city: flowers, root crops, tropical fruit and home-cooked plates. Best early morning.' },
      'vila-seafront': { name: 'Seafront Promenade & Fatumaru Bay', category: 'Waterfront walk', priceLabel: 'Free', location: 'Central Port Vila', hours: 'Open 24/7', description: 'Landscaped bayside path ideal at sunset and lively during national celebrations.' },
      'vila-malvatumauri': { name: 'Malvatumauri Chiefs’ Nakamal Grounds', category: 'Heritage & architecture', priceLabel: 'Free (exterior)', location: 'Near Parliament', hours: 'Open daytime', description: 'Monumental timber and natangura thatch architecture honouring the role of kastom.' },
      'vila-mele': { name: 'Mele Cascades', category: 'Natural site', priceLabel: '2,000 VT / pers. (~€15)', location: 'Mele (20 min from town)', hours: 'Daily · 8:00 am to 4:30 pm', description: 'Stepped turquoise pools inside lush forest; reef shoes make walking on limestone comfortable.' },
      'vila-blue-lagoon': { name: 'Blue Lagoon (Eton)', category: 'Natural lagoon', priceLabel: '1,000 VT / pers. (~€7.70)', location: 'East coast of Efate (40 min)', hours: 'Daily · 8:00 am to 5:00 pm', description: 'Bright milky-blue tidal pool fed by freshwater springs with rope swings hung from coastal trees.' },
      'vila-musee': { name: 'National Museum of Vanuatu', category: 'Museum & culture', priceLabel: '1,000 VT / pers. (~€7.70)', location: 'Saralana Park, town centre', hours: 'Mon – Fri · 9:00 am to 4:30 pm · Sat am', description: 'Remarkable collection of Oceanic art, archaeology and live sand-drawing demonstrations.' },
      'vila-hideaway': { name: 'Hideaway Island (ferry & marine reserve)', category: 'Islet & snorkeling', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'Mele Bay', hours: 'Daily · 8:30 am to 5:00 pm', description: 'Protected coral islet reachable by short boat transfer included with entry.' },
      'vila-ekasup': { name: 'Ekasup Cultural Village', category: 'Living heritage', priceLabel: '2,500 VT / pers. (~€19)', location: 'Erakor plateau (15 min)', hours: 'Mon – Sat · Guided tours', description: 'Guided introduction to herbal medicine, traditional hunting, laplap cooking and dances.' },
    },
    accommodations: {
      'vila-iririki': { area: 'Iririki Island (3 min ferry from town)', receptionHours: '24/7', description: 'Peaceful island resort across Port Vila harbour with tropical gardens, several pools and 24-hour ferry access.', highlights: 'Private island · Pools · Bay views' },
      'vila-chantillys': { area: 'Fatumaru Bay', receptionHours: '7:00 am – 10:00 pm', description: 'Human-scale waterfront hotel offering quiet comfort steps from the central market and cafés.', highlights: 'Waterfront · Restaurant · Near town' },
      'vila-fatumaru': { area: 'Fatumaru Bay', receptionHours: '7:30 am – 8:30 pm', description: 'Contemporary suites and bungalows with kitchenettes opening onto a small private beach.', highlights: 'Kitchenette · Private beach · Free kayaks' },
      'vila-erakor-bungalows': { area: 'Erakor Lagoon', receptionHours: '7:30 am – 9:00 pm', description: 'Breezy thatch-roof bungalows resting along calm Erakor Lagoon away from town bustle.', highlights: 'Calm lagoon · Village feel · Terrace' },
      'vila-hideaway-hostel': { area: 'Lini Highway, Port Vila', receptionHours: '7:00 am – 9:00 pm', description: 'Practical affordable base offering quiet dorms, simple studios and a palm-framed pool.', highlights: 'Pool · Affordable · Bus outside' },
      'vila-harbour-backpackers': { area: 'Upper town centre', receptionHours: '8:00 am – 8:00 pm', description: 'Sociable hilltop hostel with harbour-view deck, shared kitchen and helpful local bus advice.', highlights: 'Bay view · Friendly · Budget' },
    },
  },

  pentecote: {
    name: 'Pentecost',
    shortName: 'Pentecost',
    province: 'Penama Province',
    tagline: 'Homeland of Nagol land diving, misty ridges, waterfalls and woven red mats.',
    leadParagraph: 'A narrow mountainous island stretching sixty kilometres, Pentecost embodies deeply rooted Vanuatu. Famous worldwide for the Nagol — ancestor to modern bungee jumping — it also rewards curious visitors with misty green hills, cool waterfalls and finely woven pandanus mats.',
    bestSeason: 'April to June (Nagol) · May to October (dry)',
    recommendedStay: '2 to 4 days',
    access: 'Air Vanuatu domestic flights to Lonorore (south) or Sara (north)',
    heroAlt: 'Traditional wooden Nagol land diving tower rising above green hills on Pentecost Island',
    heroCaption: 'Fig. 5 — Nail-free timber tower bound with forest vines for the Nagol ritual in South Pentecost.',
    secondaryAlt: 'Handwoven red pandanus mats traditional to Pentecost Island',
    secondaryCaption: 'Fig. 6 — Geometric pandanus mats woven and dyed with natural roots by Pentecost women.',
    pullQuote: {
      text: 'On Pentecost, the Nagol tower is not built for spectacle: it speaks of the sacred bond between soil, the yam harvest and courage passed down by elders.',
      attribution: 'Custom chief · South Pentecost',
    },
    practicalNote: 'Carry ample Vatu cash from Port Vila or Santo, plus a headlamp and sturdy walking shoes for hillside trails.',
    traditions: [
      { title: 'Nagol (Land Diving)', subtitle: 'Ancestral ritual from April to June', period: 'Saturdays, April to June', description: 'Direct ancestor of bungee jumping, Nagol celebrates the yam harvest and marks coming of age. Men leap headfirst from 20–30 m vine-bound towers so their shoulders brush the softened earth.' },
      { title: 'Red pandanus mats (Sisi / Tsi)', subtitle: 'Women’s customary wealth', description: 'Split pandanus leaves are dyed naturally with bark and roots before being woven into red-and-ochre geometric mats used in marriages and ceremonies.' },
      { title: 'Nimangki grade system & tusked pigs', subtitle: 'Social prestige and community respect', description: 'In traditional villages such as Bunlap, social standing still revolves around yam exchanges, red mats and curved-tusk pigs.' },
    ],
    landscapes: [
      { title: 'Forested ridges & misty valleys', region: 'Central spine', description: 'A central ridge rising nearly 950 metres runs the length of the island, waking under ribbons of valley mist.' },
      { title: 'Southwest coast waterfalls', region: 'Waterfall Village & Lonorore Bay', description: 'Clear mountain rivers drop into cool rock pools framed by smooth boulders and lush ferns.' },
      { title: 'Wild east coast beaches', region: 'Bunlap · Wali · Panas', description: 'Trade-wind shores bordered by coral bluffs and quiet coves far from resort corridors.' },
    ],
    activities: [
      { title: 'Witness a Nagol ceremony', duration: 'Half day (Saturday)', level: 'Easy (steep footpath)', season: 'April to June', description: 'Respectful attendance at the songs, dances and dives at Pangi, Wali or Bunlap.' },
      { title: 'Hike to Bunlap kastom village', duration: 'Half to full day', level: 'Moderate to active', season: 'May to October', description: 'Cross hillside yam gardens on foot to reach one of Vanuatu’s best-preserved customary villages.' },
      { title: 'Pandanus weaving workshop', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'Learn leaf drying, natural dyes and traditional motif reading with local mamas.' },
      { title: 'Swim at Waterfall Village', duration: '2 to 3 hours', level: 'Easy', season: 'Year-round', description: 'Refresh beneath freshwater cascades just minutes inland.' },
    ],
    places: {
      'pentecote-lonorore-plage': { name: 'Lonorore Beach & Bay', category: 'Coastal scenery', priceLabel: 'Free', location: 'Southwest Pentecost', hours: 'Open access', description: 'Calm stretch of sand alongside the airstrip, perfect for sunset swims.' },
      'pentecote-melsisi': { name: 'Melsisi Village & Local Market', category: 'Local life', priceLabel: 'Free', location: 'Central-west coast', hours: 'Open daytime', description: 'Welcoming Francophone community known for roadside fruit stalls and hillside gardens.' },
      'pentecote-point-vue': { name: 'Pangi Ridge Trail', category: 'Walk & viewpoint', priceLabel: 'Free', location: 'Above Pangi', hours: 'Open (best mornings)', description: 'Accessible ridge walk offering sweeping views of emerald valleys and bays.' },
      'pentecote-nagol-ticket': { name: 'Nagol Ceremony (customary fee)', category: 'Major tradition', priceLabel: '10,000 – 15,000 VT (~€77–115)', location: 'Pangi, Wali or Bunlap', hours: 'Saturdays Apr–Jun (9 am–1 pm)', description: 'Official contribution paid directly to the host community and tower builders.', note: 'Confirm the active Saturday village with your bungalow the day before.' },
      'pentecote-waterfall': { name: 'Waterfall Village Cascades', category: 'Natural site', priceLabel: '500 VT / pers. (~€3.85)', location: 'Southwest (15 min from Lonorore)', hours: 'Daily · 8:00 am to 5:00 pm', description: 'Tiered freshwater falls dropping into a shaded clear pool.' },
      'pentecote-bunlap': { name: 'Guided tour of Bunlap kastom village', category: 'Living heritage', priceLabel: '2,500 VT / pers. (~€19)', location: 'Southeast coast', hours: 'By arrangement via host', description: 'Guided introduction to customary life and Nagol heritage. Always ask before photographing.' },
      'pentecote-vannerie': { name: 'Red mat weaving workshop', category: 'Local craft', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'Pangi or Melsisi', hours: 'Daytime by request', description: 'Hands-on demonstration of pandanus weaving with the local women’s association.' },
    },
    accommodations: {
      'pentecote-noda': { area: 'Pangi (southwest)', receptionHours: '7:30 am – 8:00 pm', description: 'Simple, clean bungalows facing Pangi Bay run by a welcoming family who help arrange Nagol visits.', highlights: 'Near Nagol towers · Home cooking · Sea view' },
      'pentecote-lonorore-lodge': { area: 'Lonorore (near airstrip)', receptionHours: '7:00 am – 8:00 pm', description: 'Traditional breezy huts set inside a beachfront coconut grove just minutes from incoming flights.', highlights: '5 min to airstrip · Quiet beach · Garden meals' },
      'pentecote-bay-hotel': { area: 'Wali Bay', receptionHours: '7:30 am – 8:30 pm', description: 'Small solid-built hotel with neat private rooms, sea-facing veranda and communal dining.', highlights: 'Private rooms · Sea veranda · Airport transfer' },
      'pentecote-waterfall-hostel': { area: 'Waterfall Village', receptionHours: '8:00 am – 7:00 pm', description: 'Affordable guesthouse offering shared or simple private rooms steps from the freshwater falls.', highlights: 'Budget-friendly · Near falls · Family feel' },
      'pentecote-melsisi-hostel': { area: 'Melsisi (central)', receptionHours: '8:00 am – 7:00 pm', description: 'Warm Francophone hilltop welcome ideal for hikers exploring central Pentecost.', highlights: 'Francophone hosts · Quiet · Meals on request' },
    },
  },

  banks: {
    name: 'Banks & Torres Islands',
    shortName: 'Banks & Torres',
    province: 'Torba Province',
    tagline: 'Far-north archipelago of towering waterfalls, crater lakes and serpent dances.',
    leadParagraph: 'At the northern edge of Vanuatu, the Banks and Torres islands (Gaua, Vanua Lava, Mota Lava, Rah, Hiu…) preserve one of the most unspoilt rhythms in the South Pacific, shaped by outrigger sails, Siri Waterfall and ancestral legends.',
    bestSeason: 'May to October',
    recommendedStay: '4 to 6 days',
    access: 'Air Vanuatu flights to Mota Lava, Vanua Lava or Gaua (via Santo)',
    heroAlt: 'Siri Waterfall plunging from a volcanic plateau on Gaua Island',
    heroCaption: 'Fig. — Siri Waterfall tumbling from Lake Letas caldera on Gaua Island.',
    secondaryAlt: 'Pandanus craft and carved drum of northern Vanuatu',
    secondaryCaption: 'Woven craft and ancestral rhythms preserved across Torba villages.',
    pullQuote: { text: 'In the Banks Islands, waterfalls pour straight out of the clouds and women make the sea sing with open palms.', attribution: 'Travel notebook · Gaua & Mota Lava' },
    practicalNote: 'Bring all required Vatu cash before leaving Luganville or Port Vila — ATMs are essentially absent outside limited town hubs.',
    traditions: [
      { title: 'Water Music (Etetung)', subtitle: 'Women’s aquatic percussion', description: 'Standing waist-deep in the lagoon, women strike the surface with cupped hands to weave echoing rhythms imitating waves and reef life.' },
      { title: 'Serpent dance & woven headdresses', subtitle: 'Mythic performances of Mota Lava', description: 'Villages on Mota Lava and Rah stage vivid story dances featuring tall painted plant-fibre headdresses.' },
      { title: 'Shell money (Som)', subtitle: 'Northern customary currency', description: 'Long strands of carefully polished shell discs still accompany weddings and traditional exchanges.' },
    ],
    landscapes: [
      { title: 'Lake Letas & Siri Waterfall', region: 'Gaua Island', description: 'Vanuatu’s largest freshwater lake fills an active caldera, feeding a 120-metre waterfall over rainforest cliffs.' },
      { title: 'Rah & Mota Lava lagoons', region: 'Rah islet', description: 'Car-free coral islet reachable on foot at low tide, ringed by bright reefs and gentle shallows.' },
      { title: 'Vanua Lava hot springs & coasts', region: 'Sola & Waterfall Bay', description: 'Warm sulphur streams, volcanic slopes and quiet dark-rock coves.' },
    ],
    activities: [
      { title: 'Lake Letas & Siri Waterfall hike', duration: 'Full day', level: 'Active', season: 'May to October', description: 'Guided jungle ascent to the crater lake overlook and misty waterfall base.' },
      { title: 'Low-tide walk to Rah islet', duration: 'Half day', level: 'Easy', season: 'Year-round (tide dependent)', description: 'Stroll through shallow turquoise water to Rah for snorkeling and fresh fish lunch.' },
      { title: 'Village water-music performance', duration: '1.5 hours', level: 'Easy', season: 'On local request', description: 'Respectful visit with the women’s cultural group of Gaua or Mota Lava.' },
    ],
    places: {
      'banks-rah': { name: 'Walk & beach on Rah islet', category: 'Lagoon & village', priceLabel: 'Free', location: 'Southwest Mota Lava', hours: 'Low tide', description: 'Open access along the coral shore and full loop walk around the islet in under an hour.' },
      'banks-sola': { name: 'Sola Coastal Market', category: 'Local life', priceLabel: 'Free', location: 'Vanua Lava', hours: 'Mornings (except Sunday)', description: 'Small provincial market where canoes land fresh fish, bananas, papaya and coconuts.' },
      'banks-siri': { name: 'Guided Siri Waterfall & Lake Letas tour', category: 'Adventure & volcano', priceLabel: '4,500 VT / pers. (~€35)', location: 'Gaua', hours: 'Morning departure', description: 'Customary access and essential local guide along the crater trail.' },
      'banks-watermusic': { name: 'Water music performance', category: 'Cultural tradition', priceLabel: '2,500 VT / pers. (~€19)', location: 'Gaua / Mota Lava', hours: 'Arrange via bungalow', description: 'Fee goes directly to the village women’s cultural association.' },
    },
    accommodations: {
      'banks-rah-bungalow': { area: 'Rah islet (Mota Lava)', receptionHours: '7:30 am – 7:30 pm', description: 'Traditional pandanus huts facing a calm lagoon with family meals of lobster and garden produce.', highlights: 'Car-free islet · Lagoon view · Meals available' },
      'banks-chez-alison': { area: 'Gaua (near airstrip)', receptionHours: '7:30 am – 8:00 pm', description: 'Welcoming base camp to arrange guided hikes to Siri Waterfall and Lake Letas.', highlights: 'Near airstrip · Siri guides · Local cuisine' },
      'banks-torba-lodge': { area: 'Sola (Vanua Lava)', receptionHours: '7:00 am – 8:30 pm', description: 'Comfortable provincial lodge with breezy private rooms and bay-view dining.', highlights: 'Private rooms · Sea view · Central Sola' },
      'banks-mota-hostel': { area: 'Valua (Mota Lava)', receptionHours: '8:00 am – 7:00 pm', description: 'Friendly budget base for independent travelers exploring northern villages.', highlights: 'Budget-friendly · Shaded garden · Local hosts' },
    },
  },

  ambae: {
    name: 'Ambae',
    shortName: 'Ambae',
    province: 'Penama Province',
    tagline: 'Turtle-shaped volcano, crater lakes and prized red pandanus mats.',
    leadParagraph: 'A fertile green shield rising between Santo and Pentecost, Ambae is famed for rich volcanic gardens of kava and cocoa, warm village hospitality and high-altitude crater lakes perched above 1,300 metres.',
    bestSeason: 'May to October',
    recommendedStay: '2 to 3 days',
    access: 'Air Vanuatu flights from Santo or Port Vila (Walaha or Longana airstrips)',
    heroAlt: 'Panoramic green volcanic coastline and clear waters of Ambae',
    heroCaption: 'Fig. — Lush volcanic slopes meeting the Coral Sea around Ambae.',
    secondaryAlt: 'Handwoven red mats characteristic of Ambae',
    secondaryCaption: 'Ambae’s Qana red mats rank among the finest woven textiles in Vanuatu.',
    pullQuote: { text: 'Ambae breathes abundance: taro grows generously in dark soil, and patient weavers record every lineage in pandanus fibre.', attribution: 'Penama notebook · Lolowai' },
    practicalNote: 'Always check official volcanic activity status with your host before planning any high-altitude hike.',
    traditions: [
      { title: 'Qana red mats', subtitle: 'Women’s woven wealth', description: 'Alongside Pentecost, Ambae excels in natural root-dyed purple-red mats essential to weddings and customary exchanges.' },
      { title: 'Legends of Mount Lombenben', subtitle: 'Oral memory and stewardship', description: 'Local clans share deep stories connecting ancestral protection with the sacred crater lakes.' },
      { title: 'Kava gardens & nakamal', subtitle: 'Daily evening fellowship', description: 'Celebrated nationwide, Ambae kava brings neighbours together at dusk along the coast.' },
    ],
    landscapes: [
      { title: 'Lombenben crater lakes', region: 'Central plateau (1,496 m)', description: 'Misty mountain lakes cradled in cloud forest above the sunny shoreline.' },
      { title: 'Lolowai Bay & green cliffs', region: 'Northeast Ambae', description: 'Sheltered water, dark volcanic pebble coves and abundant coconut groves.' },
    ],
    activities: [
      { title: 'Guided upland walk', duration: 'Half to full day', level: 'Moderate to active', season: 'May–Oct (subject to volcanic alerts)', description: 'Guided trek through cocoa and kava plantations toward cool forested ridges.' },
      { title: 'Qana mat weaving demo', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'Discover geometric patterns unique to each village.' },
      { title: 'Swimming & snorkeling at Lolowai', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'Relaxed reef exploration on the northeast cape.' },
    ],
    places: {
      'ambae-lolowai': { name: 'Lolowai Bay & Beach', category: 'Coastline', priceLabel: 'Free', location: 'Northeast Ambae', hours: 'Open access', description: 'Peaceful bay ideal for swimming and sunrise views toward Maewo.' },
      'ambae-saratamata': { name: 'Saratamata Waterfront & Market', category: 'Local life', priceLabel: 'Free', location: 'North coast', hours: 'Weekday mornings', description: 'Discover the provincial hub and fresh island produce.' },
      'ambae-randonnee': { name: 'Guided ridge hike', category: 'Nature & volcano', priceLabel: '3,500 VT / pers. (~€27)', location: 'Central Ambae', hours: 'Morning departure (if open)', description: 'Must be accompanied by a local guide after checking volcanic advisories.' },
      'ambae-tissage': { name: 'Customary Qana weaving workshop', category: 'Craft', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'Longana village', hours: 'By request', description: 'Hands-on session introducing natural dyes and pandanus weaving.' },
    },
    accommodations: {
      'ambae-lolowai-bungalows': { area: 'Lolowai Bay', receptionHours: '7:30 am – 8:00 pm', description: 'Wooden bungalows facing calm bay waters, loved for warm hosts and orchard fruit.', highlights: 'Bay view · Quiet · Home cooking' },
      'ambae-saratamata-hotel': { area: 'Saratamata', receptionHours: '7:00 am – 8:30 pm', description: 'Convenient lodge near the north coast with neat private rooms and dining space.', highlights: 'Central · Private rooms · Transfer' },
      'ambae-walaha-hostel': { area: 'Walaha (west)', receptionHours: '8:00 am – 7:00 pm', description: 'Simple affordable guesthouse tucked in tropical gardens close to the airstrip.', highlights: 'Budget-friendly · Near airstrip · Local hosts' },
    },
  },

  maewo: {
    name: 'Maewo',
    shortName: 'Maewo',
    province: 'Penama Province',
    tagline: 'Island of a thousand waterfalls, cool freshwater pools and generous hospitality.',
    leadParagraph: 'Lying parallel to Ambae just north of Pentecost, Maewo is the rain-kissed green gem of Penama. A forested spine feeds spectacular waterfalls dropping into coastal bays and serene freshwater pools.',
    bestSeason: 'May to October',
    recommendedStay: '2 to 4 days',
    access: 'Air Vanuatu flights to Naone (north) or boat from Ambae / Pentecost',
    heroAlt: 'Rainforest waterfalls cascading over mossy terraces reflecting Maewo’s valleys',
    heroCaption: 'Fig. — Clear cascades and mossy pools nestled inside Maewo’s lush valleys.',
    secondaryAlt: 'Crystal-clear freshwater spring beneath rainforest canopy',
    secondaryCaption: 'Fresh swimming holes fed by cool mountain streams.',
    pullQuote: { text: 'On Maewo every trail soon meets the song of a stream and a cool pool where village children laugh before sunset.', attribution: 'Travel journal · Asanvari' },
    practicalNote: 'Getting around is mainly on foot, by 4WD pickup or small boat between coastal villages. Pack water sandals and a light rain jacket.',
    traditions: [
      { title: 'Irrigated taro terraces', subtitle: 'Ancestral water engineering', description: 'Abundant springs feed terraced water-taro gardens supplying both daily tables and festive exchanges.' },
      { title: 'Lenge songs & dances', subtitle: 'Evening village gatherings', description: 'Circular dances accompanied by tamtams preserve myths tied to rivers and rain.' },
    ],
    landscapes: [
      { title: 'Asanvari Waterfall', region: 'South Maewo', description: 'Dramatic cascades spilling directly into a sheltered bay favoured by cruising yachts.' },
      { title: 'Nasawa hot springs & Big Water', region: 'West coast', description: 'Warm mineral springs and broad glassy rivers framed by giant bamboo.' },
    ],
    activities: [
      { title: 'Swim beneath Asanvari Falls', duration: '2 to 3 hours', level: 'Easy', season: 'Year-round', description: 'Walk straight from the coastal village into shaded rock pools.' },
      { title: 'Moon Cave river hike', duration: 'Half day', level: 'Moderate', season: 'May to October', description: 'Guided riverside trail leading into a sunlit limestone cavern.' },
      { title: 'Snorkeling Asanvari Bay', duration: '1.5 hours', level: 'Easy', season: 'Year-round', description: 'Calm clear water over lively fringing reefs.' },
    ],
    places: {
      'maewo-baie': { name: 'Asanvari Bay & Beach', category: 'Coastline', priceLabel: 'Free', location: 'South Maewo', hours: 'Open access', description: 'Sheltered bay framed by dramatic green mountains.' },
      'maewo-naone': { name: 'Naone Village & North Coast', category: 'Local life', priceLabel: 'Free', location: 'North Maewo', hours: 'Open access', description: 'Quiet shoreline walk meeting local fishing families.' },
      'maewo-bigwater': { name: 'Big Water & Asanvari Cascades', category: 'Natural site', priceLabel: '1,000 VT / pers. (~€7.70)', location: 'Asanvari (south)', hours: 'Daily · 8:00 am to 5:00 pm', description: 'Customary fee supporting local trail maintenance.' },
      'maewo-taro': { name: 'Guided irrigated taro terraces tour', category: 'Agricultural heritage', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'Central-north', hours: 'By local request', description: 'Learn traditional hydraulic systems and taste fresh garden crops.' },
    },
    accommodations: {
      'maewo-asanvari-bungalow': { area: 'Asanvari Bay', receptionHours: '7:30 am – 7:30 pm', description: 'Timber-and-thatch bungalows overlooking the bay within earshot of nearby falls.', highlights: 'Near falls · Family hosts · Fresh meals' },
      'maewo-naone-hotel': { area: 'Naone (north)', receptionHours: '7:30 am – 8:00 pm', description: 'Neat simple lodge with private rooms and shaded veranda near the airstrip.', highlights: 'Near airstrip · Private rooms · Quiet' },
      'maewo-moon-hostel': { area: 'Kerepei', receptionHours: '8:00 am – 7:00 pm', description: 'Budget riverside guesthouse suited to hikers and slow travelers.', highlights: 'Budget · River nearby · Village vibe' },
    },
  },

  mallicolo: {
    name: 'Malekula (Mallicolo)',
    shortName: 'Malekula',
    province: 'Malampa Province',
    tagline: 'Home of the Big Nambas and Small Nambas, sand drawing and Maskelynes lagoon.',
    leadParagraph: 'Vanuatu’s second-largest island captivates visitors with its vibrant kastom life. From highland Big Nambas and Small Nambas communities to the serene turquoise islets of the Maskelynes, Malekula offers deep cultural immersion.',
    bestSeason: 'May to October',
    recommendedStay: '3 to 5 days',
    access: 'Air Vanuatu flights to Norsup (north) or Lamap (south)',
    heroAlt: 'Wooden outrigger canoes along the turquoise Maskelynes lagoon off Malekula',
    heroCaption: 'Fig. — Hand-carved outrigger canoes resting on the calm shore of the Maskelynes, south Malekula.',
    secondaryAlt: 'Carved drum and customary weaving representative of Malampa',
    secondaryCaption: 'Sculptures and ritual motifs linked to Nalawan dances and grade societies.',
    pullQuote: { text: 'On Malekula, sand becomes a page where a single continuous finger line traces ancestors, canoes and reef fish.', attribution: 'Customary encounter · Central Malekula' },
    practicalNote: 'Ask your accommodation to arrange road or boat transfers a day ahead when linking northern Malekula (Norsup/Lakatoro) with the Maskelynes.',
    traditions: [
      { title: 'Big Nambas & Small Nambas communities', subtitle: 'Customary inland villages', description: 'Named after the traditional woven sheath worn by men during ceremonies, these communities share welcome dances, chants and stone-oven cooking.' },
      { title: 'Sand Drawing (Sandroing)', subtitle: 'UNESCO intangible heritage', description: 'Intricate geometric designs traced freehand in volcanic ash or fine sand with one unbroken stroke while telling a story or riddle.' },
      { title: 'Nalawan masks & dances', subtitle: 'Initiation and ancestral respect', description: 'Painted clay, pigment and feather masks bridge living communities and ancestral spirits during major festivals.' },
    ],
    landscapes: [
      { title: 'Maskelynes Islands', region: 'Southeast Malekula', description: 'A miniature lagoon archipelago of mangroves, healthy reefs, sea turtles and bright sandy passes.' },
      { title: 'Port Sandwich & Lamap Bay', region: 'Southeast', description: 'One of the largest sheltered natural harbours in Vanuatu, rimmed with green hills.' },
      { title: 'Cocoa groves & Dog’s Head Peninsula', region: 'North & central', description: 'Dense jungle trails crossing acclaimed organic cocoa farms toward quiet beaches.' },
    ],
    activities: [
      { title: 'Big or Small Nambas cultural visit', duration: 'Half day', level: 'Easy to moderate', season: 'Year-round', description: 'Village welcome with traditional dances, kastom stories and laplap preparation.' },
      { title: 'Snorkeling & canoeing in the Maskelynes', duration: 'Full day', level: 'Easy', season: 'May to October', description: 'Glide between Sakao, Uliveo and Avokh islets above vibrant coral gardens.' },
      { title: 'Sand-drawing workshop', duration: '1 hour', level: 'Easy', season: 'Year-round', description: 'Intimate demonstration with a master storyteller.' },
      { title: 'Norsup cocoa farm walk', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'From pod harvest to solar drying of organic Malekula cocoa.' },
    ],
    places: {
      'mallicolo-lakatoro': { name: 'Lakatoro Market', category: 'Local life', priceLabel: 'Free', location: 'Northeast coast', hours: 'Mon – Sat · 6:30 am to 4:00 pm', description: 'Lively hub offering fruit, reef fish, cocoa and village crafts.' },
      'mallicolo-port-sandwich': { name: 'Port Sandwich Shoreline (Lamap)', category: 'Bay & scenery', priceLabel: 'Free', location: 'Southeast Malekula', hours: 'Open access', description: 'Peaceful walk beside the wide natural bay overlooking outrigger canoes.' },
      'mallicolo-nambas': { name: 'Guided Small / Big Nambas village visit', category: 'Major tradition', priceLabel: '3,500 – 5,000 VT (~€27–38)', location: 'Amon / Rano / Brenwe', hours: 'By appointment', description: 'Direct community fee covering dances, stories and often shared laplap.' },
      'mallicolo-maskelynes-boat': { name: 'Boat tour to Maskelynes reefs', category: 'Lagoon & snorkeling', priceLabel: '3,000 VT / pers. (~€23)', location: 'From Lamap or Uliveo', hours: 'Half or full day', description: 'Explore pristine coral gardens with a sandbar picnic stop.' },
    },
    accommodations: {
      'mallicolo-nawori': { area: 'Lakatoro', receptionHours: '7:00 am – 9:00 pm', description: 'Family-run sea-view lodge near Lakatoro, ideal for arranging northern cultural tours.', highlights: 'Sea view · Restaurant · Near Lakatoro' },
      'mallicolo-uliveo-bungalows': { area: 'Uliveo Island (Maskelynes)', receptionHours: '7:30 am – 8:00 pm', description: 'Authentic waterfront bungalows beside an emerald lagoon in a remarkably quiet corner.', highlights: 'Turquoise lagoon · Snorkeling · Local meals' },
      'mallicolo-walarano': { area: 'Walarano (northeast)', receptionHours: '7:30 am – 7:30 pm', description: 'Breezy bungalows shaded by palms close to cultural villages of north Malekula.', highlights: 'Beachfront · Quiet · Kastom guides' },
      'mallicolo-norsup-hostel': { area: 'Norsup', receptionHours: '8:00 am – 7:30 pm', description: 'Simple rooms and budget dorm steps from Norsup airstrip and the bay.', highlights: 'Budget · Near airstrip · Shared kitchen' },
    },
  },

  ambrym: {
    name: 'Ambrym',
    shortName: 'Ambrym',
    province: 'Malampa Province',
    tagline: 'The Black Island of volcanoes, monumental tamtams and mystic Rom dances.',
    leadParagraph: 'Nicknamed the “Black Island” for its volcanic sand beaches and deep ritual heritage, Ambrym is dominated by the Marum and Benbow calderas, world-renowned tamtam carvers and the mesmerizing masked Rom dance.',
    bestSeason: 'May to October',
    recommendedStay: '3 to 4 days',
    access: 'Air Vanuatu flights to Craig Cove (west) or Ulei (southeast)',
    heroAlt: 'Volcanic black sand coast and misty mountain slopes of Ambrym Island',
    heroCaption: 'Fig. — Black volcanic shoreline beneath Ambrym’s mist-draped peaks.',
    secondaryAlt: 'Carved wooden tamtam drum and customary mats',
    secondaryCaption: 'Vertical carved tamtam drums embody the ancestral voice of Ambrym.',
    pullQuote: { text: 'Along Ambrym’s black sand, the deep beat of the tamtam answers the distant volcano and the footsteps of Rom dancers.', attribution: 'Carving workshop · Craig Cove' },
    practicalNote: 'Crater access depends on official volcanic alerts. Check locally with your host before departing and pack a headlamp and Vatu cash.',
    traditions: [
      { title: 'Masked Rom dance', subtitle: 'Sacred ceremony of west Ambrym', description: 'Hypnotic ritual performed in full dried-banana-fibre cloaks and tall masks painted in red, white and black pigments.' },
      { title: 'Monumental tamtam carving', subtitle: 'Hardwood slit drums', description: 'Standing vertically on ceremonial grounds, Ambrym’s carved ancestor drums are celebrated across Oceanic art museums.' },
      { title: 'Customary magic & sand drawing', subtitle: 'Quietly guarded knowledge', description: 'Villages preserve intricate sand-drawing lineages and deep botanical traditions.' },
    ],
    landscapes: [
      { title: 'Ash plain & Marum / Benbow calderas', region: 'Central caldera', description: 'Dramatic lunar expanse ringed by giant tree-fern forest.' },
      { title: 'Black-sand beaches & coves', region: 'Craig Cove · Ranon', description: 'Basalt shores framed by swaying pandanus and clear Pacific surf.' },
    ],
    activities: [
      { title: 'Visit tamtam carving workshops', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'Watch artisans sculpt tamanu hardwood and tree-fern trunks by hand.' },
      { title: 'Attend a Rom dance performance', duration: '2 hours', level: 'Easy', season: 'By village request', description: 'Cultural ceremony hosted by chiefs of west or north Ambrym.' },
      { title: 'Volcanic ash-plain & ridge trek', duration: 'Full day or 2-day trek', level: 'Active', season: 'May–Oct (alert dependent)', description: 'Challenging guided hike across old lava fields and volcanic ridges.' },
    ],
    places: {
      'ambrym-plage-noire': { name: 'Craig Cove Black Sand Beaches', category: 'Volcanic coast', priceLabel: 'Free', location: 'West Ambrym', hours: 'Open access', description: 'Striking walk where blue surf meets dark basalt sand and pandanus.' },
      'ambrym-ranon-village': { name: 'Coastal trail to Ranon', category: 'Walk & village', priceLabel: 'Free', location: 'Northwest', hours: 'Open daytime', description: 'Shaded coastal route threading past gardens and quiet hamlets.' },
      'ambrym-rom-ticket': { name: 'Rom dance performance', category: 'Major tradition', priceLabel: '4,500 VT / pers. (~€35)', location: 'Ranon / Craig Cove', hours: 'By appointment', description: 'Contribution shared directly with the dancers and village council.' },
      'ambrym-volcan': { name: 'Guided trek to Ambrym caldera', category: 'Volcano & adventure', priceLabel: '7,500 VT / pers. (~€58)', location: 'From Craig Cove or Ulei', hours: 'Full day', description: 'Certified guide required; subject to official volcanic safety status.' },
    },
    accommodations: {
      'ambrym-sam-bungalow': { area: 'Ranon (northwest)', receptionHours: '7:30 am – 8:00 pm', description: 'Warm timber bungalows near black-sand beaches and tamtam carving workshops.', highlights: 'Near carvers · Local cuisine · Quiet' },
      'ambrym-craig-lodge': { area: 'Craig Cove (west)', receptionHours: '7:00 am – 8:30 pm', description: 'Practical small lodge close to the airstrip with private rooms and local guides.', highlights: 'Near airstrip · Private rooms · Guides' },
      'ambrym-ulei-hostel': { area: 'Ulei (southeast)', receptionHours: '8:00 am – 7:00 pm', description: 'Affordable guesthouse welcoming hikers arriving on the southeast coast.', highlights: 'Budget · Family feel · Near sea' },
    },
  },

  epi: {
    name: 'Epi',
    shortName: 'Epi',
    province: 'Shefa Province',
    tagline: 'Calm Lamen Bay lagoon, sea turtles, dugongs and unhurried rural charm.',
    leadParagraph: 'Between Port Vila and the central islands, Epi rewards slow travelers. Lamen Bay shelters a luminous turquoise reef where green sea turtles and gentle dugongs graze peacefully over seagrass beds.',
    bestSeason: 'April to November',
    recommendedStay: '2 to 4 days',
    access: 'Air Vanuatu flight from Port Vila to Lamen Bay or Valesdir (25 min)',
    heroAlt: 'Calm turquoise curve of Lamen Bay on Epi Island',
    heroCaption: 'Fig. — Clear shallow coral lagoon of Lamen Bay on northwest Epi.',
    secondaryAlt: 'Clear tropical stream surrounded by forest',
    secondaryCaption: 'Coastal gardens, palms and quiet rivers line Epi’s peaceful shore.',
    pullQuote: { text: 'At Lamen Bay, morning belongs to silent swimmers gliding above seagrass beside sea turtles.', attribution: 'Shefa notebook · Epi' },
    practicalNote: 'Lamen Bay is the easiest base on Epi: beach, boat operators and the airstrip are all a short walk apart.',
    traditions: [
      { title: 'Village fishing & tabu reefs', subtitle: 'Customary marine protection', description: 'Coastal clans enforce temporary “tabu” fishing bans to help sea turtles, giant clams and dugongs thrive.' },
      { title: 'Copra & citrus gardens', subtitle: 'Rural hospitality', description: 'Former coconut estates now support family plots of kava, bananas, limes and coconuts.' },
    ],
    landscapes: [
      { title: 'Lamen Bay & Lamen Islet', region: 'Northwest Epi', description: 'Wide crescent of golden-white sand looking out toward a green reef islet.' },
      { title: 'Volcanic east coast & hills', region: 'Burumba · Nikaura', description: 'Scenic coastal paths past quiet beaches and warm springs.' },
    ],
    activities: [
      { title: 'Turtle & dugong reef swim', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'Quiet snorkeling over seagrass beds while keeping respectful distance from wildlife.' },
      { title: 'Black-sand beach & hot springs trip', duration: 'Half day', level: 'Easy to moderate', season: 'May to October', description: 'Stroll between coastal hamlets and natural warm pools.' },
      { title: 'Kayak to Lamen Islet', duration: '2 hours', level: 'Easy', season: 'Year-round', description: 'Calm sunset paddle across flat turquoise water.' },
    ],
    places: {
      'epi-lamen-bay': { name: 'Lamen Bay Beach & Reef', category: 'Beach & snorkeling', priceLabel: 'Free', location: 'Northwest Epi', hours: 'Open access', description: 'Gorgeous beach right beside the grassy airstrip.' },
      'epi-village-walk': { name: 'North cape coastal walk', category: 'Walk', priceLabel: 'Free', location: 'Lamen Bay', hours: 'Open daytime', description: 'Easy shaded walk offering views across to Ambrym’s volcanic peaks.' },
      'epi-dugong-tour': { name: 'Guided dugong & reef boat outing', category: 'Marine wildlife', priceLabel: '2,500 VT / pers. (~€19)', location: 'Lamen Bay', hours: 'Morning (calm sea)', description: 'Respectful outing with a village guide familiar with feeding zones.' },
      'epi-island-visit': { name: 'Lamen Islet boat crossing & lunch', category: 'Excursion', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'Across Lamen Bay', hours: 'Daytime', description: 'Short canoe or boat ride to the neighboring village islet.' },
    },
    accommodations: {
      'epi-paradise-bungalows': { area: 'Lamen Bay (beachfront)', receptionHours: '7:30 am – 8:30 pm', description: 'Beachfront bungalows facing the sunset with grilled-fish restaurant and snorkel gear.', highlights: 'Direct beach · Turtles nearby · Sunsets' },
      'epi-guest-hotel': { area: 'Central Lamen Bay', receptionHours: '7:00 am – 8:30 pm', description: 'Comfortable simple lodge with private rooms, quiet garden and airstrip transfers.', highlights: 'Private rooms · Garden · Near airstrip' },
      'epi-reef-hostel': { area: 'South Lamen Bay', receptionHours: '8:00 am – 7:00 pm', description: 'Relaxed budget stay ideal for unhurried lagoon days.', highlights: 'Budget-friendly · Beach nearby · Shared kitchen' },
    },
  },

  erromango: {
    name: 'Erromango',
    shortName: 'Erromango',
    province: 'Tafea Province',
    tagline: 'Ancient kauri forests, sea caves and empty bays steeped in history.',
    leadParagraph: 'Vanuatu’s third-largest island yet one of its quietest, Erromango is a sanctuary of untouched forest, giant kauri reserves, coastal caves and sweeping silent beaches.',
    bestSeason: 'May to October',
    recommendedStay: '2 to 3 days',
    access: 'Air Vanuatu flights from Port Vila or Tanna to Dillon’s Bay / Ipota',
    heroAlt: 'Wild coastline and forested peaks of southern Vanuatu',
    heroCaption: 'Fig. — Untouched shorelines and upland forests sheltering Tafea’s ancient kauri trees.',
    secondaryAlt: 'Turquoise bay and verdant volcanic hills',
    secondaryCaption: 'Quiet fish-rich bays around Dillon’s Bay.',
    pullQuote: { text: 'Erromango rewards slowness: wind through century-old kauris and surf rolling onto unprinted sand.', attribution: 'Southern notes · Dillon’s Bay' },
    practicalNote: 'Shops are scarce on Erromango: pack Vatu cash, basic first-aid items and solid hiking shoes.',
    traditions: [
      { title: 'Guardians of the kauri forest', subtitle: 'Community conservation', description: 'Erromango protects Vanuatu’s largest stand of giant kauri trees alongside traditional medicinal-plant knowledge.' },
      { title: 'Coastal caves & sandalwood history', subtitle: 'Archaeology of the south', description: 'Shoreline caverns hold ancestral traces and memories of nineteenth-century sandalwood trade routes.' },
    ],
    landscapes: [
      { title: 'Dillon’s Bay', region: 'West coast', description: 'Peaceful river estuary framed by dark sand and wide sunset views.' },
      { title: 'Kauri Reserve plateaus', region: 'North-central', description: 'Primary rainforest home to Pacific imperial pigeons and towering hardwoods.' },
    ],
    activities: [
      { title: 'Hike the Kauri Reserve', duration: 'Half day', level: 'Moderate', season: 'May to October', description: 'Guided walk beneath monumental ancient kauri trees.' },
      { title: 'Explore Ipota sea caves', duration: '2 to 3 hours', level: 'Easy to moderate', season: 'Year-round', description: 'Limestone caverns carved along the dramatic east cliffs.' },
    ],
    places: {
      'erro-dillons-bay': { name: 'Dillon’s Bay Beach & Estuary', category: 'Coastal scenery', priceLabel: 'Free', location: 'West Erromango', hours: 'Open access', description: 'Wide tranquil bay perfect for sunset walks.' },
      'erro-village': { name: 'Ipota Coastal Village', category: 'Local life', priceLabel: 'Free', location: 'East coast', hours: 'Open daytime', description: 'Warm hamlet surrounded by coastal gardens.' },
      'erro-kauri': { name: 'Kauri Reserve entry & guide', category: 'Protected forest', priceLabel: '2,500 VT / pers. (~€19)', location: 'Northwest', hours: 'By appointment', description: 'Supports community-led primary forest conservation.' },
      'erro-caves': { name: 'Guided tour of Cook’s Bay / Ipota caves', category: 'Heritage & nature', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'East coast', hours: 'Daytime', description: 'Historical storytelling; bring a headlamp.' },
    },
    accommodations: {
      'erro-dillons-bungalow': { area: 'Dillon’s Bay', receptionHours: '7:30 am – 7:30 pm', description: 'Simple timber bungalows overlooking the river and bay with home-grown island meals.', highlights: 'Bayside · Pure quiet · Local guides' },
      'erro-ipota-hostel': { area: 'Ipota (east)', receptionHours: '8:00 am – 7:00 pm', description: 'Friendly guesthouse suited to walkers exploring the eastern sea caves.', highlights: 'Affordable · Warm welcome · Near caves' },
    },
  },

  tanna: {
    name: 'Tanna',
    shortName: 'Tanna',
    province: 'Tafea Province',
    tagline: 'Active Mount Yasur volcano, Yakel kastom villages, giant banyans and hot springs.',
    leadParagraph: 'A highlight of southern Vanuatu, Tanna delivers one of the world’s most awe-inspiring sights: the rumbling rim of active Mount Yasur. Around it lie lunar ash plains, wild horses, steaming shores at Port Resolution and deeply rooted kastom villages.',
    bestSeason: 'May to October',
    recommendedStay: '3 to 4 days',
    access: 'Air Vanuatu flights from Port Vila to Whitegrass (40 min)',
    heroAlt: 'Mount Yasur active volcano glowing at dusk on Tanna Island',
    heroCaption: 'Fig. — Mount Yasur’s glowing crater rising above the dark green ridges of Tanna at twilight.',
    secondaryAlt: 'Traditional woven craft representing Tanna kastom heritage',
    secondaryCaption: 'Fibre craft and living kastom traditions of Tanna’s communities.',
    pullQuote: { text: 'At dusk on Yasur’s rim, the earth breathes amber light and reminds you how young and alive these islands remain.', attribution: 'Tafea notebook · Mount Yasur' },
    practicalNote: 'To avoid a long dark 4WD drive back after the volcano, many visitors split their stay between west-coast Whitegrass and a night near Mount Yasur.',
    traditions: [
      { title: 'Kastom villages of Yakel & Imaio', subtitle: 'Traditional hillside living', description: 'Families living close to ancestral custom welcome respectful guests to share dances, songs and plant knowledge.' },
      { title: 'Toka ceremony & kava', subtitle: 'Peace-making and prestige', description: 'Multi-day inter-tribal gatherings centred on dances, pig exchanges and solemn kava rituals.' },
      { title: 'Tanna volcanic coffee', subtitle: 'Highland arabica craft', description: 'Grown in rich volcanic ash soils and locally roasted, Tanna coffee is prized across the South Pacific.' },
    ],
    landscapes: [
      { title: 'Mount Yasur & Siwi ash plain', region: 'Southeast Tanna', description: 'A sweeping dark volcanic desert leading to the 361 m active crater rim.' },
      { title: 'Port Resolution & hot springs', region: 'East tip', description: 'Historic bay visited by Captain Cook in 1774, where geothermal springs bubble beside the sand.' },
      { title: 'Lowanatom giant banyan & Blue Caves', region: 'West coast', description: 'One of the South Pacific’s largest banyan trees and sunlit cobalt sea caves.' },
    ],
    activities: [
      { title: 'Mount Yasur dusk visit', duration: 'Half day (late afternoon)', level: 'Easy to moderate', season: 'Year-round', description: 'Watch glowing lava plumes erupt into twilight accompanied by official guides.' },
      { title: 'Yakel kastom village visit', duration: '2 to 3 hours', level: 'Easy', season: 'Year-round', description: 'Respectful encounter featuring customary dances, weaving and bush architecture.' },
      { title: 'Blue Caves swim', duration: '2 hours', level: 'Moderate (cave swim)', season: 'May to October', description: 'Boat approach into a luminous blue sea cavern.' },
      { title: 'Port Resolution hot springs', duration: '1.5 hours', level: 'Easy', season: 'Year-round', description: 'Soak in warm natural volcanic pools along the beach.' },
    ],
    places: {
      'tanna-lenakel': { name: 'Lenakel Market', category: 'Local life', priceLabel: 'Free', location: 'West coast', hours: 'Mon – Sat (busiest Mon & Fri)', description: 'Colourful market featuring highland produce, fruit and local Tanna coffee.' },
      'tanna-port-res-beach': { name: 'Port Resolution Beach & Hot Springs', category: 'Coastal scenery', priceLabel: 'Free (no guide)', location: 'East coast', hours: 'Open daytime', description: 'Historic bay where volcanic warmth meets ocean rock pools.' },
      'tanna-yasur-ticket': { name: 'Mount Yasur Official Entry', category: 'Iconic landmark', priceLabel: '9,750 VT / pers. (~€75)', location: 'East Tanna', hours: 'Late afternoon (or dawn)', description: 'Includes official guide and welcome ceremony (4WD transfer extra depending on hotel).', note: 'Bring a warm layer, closed shoes and a scarf against ash dust.' },
      'tanna-yakel': { name: 'Yakel Custom Village', category: 'Living tradition', priceLabel: '3,000 VT / pers. (~€23)', location: 'Southern hills', hours: 'Daytime guided visits', description: 'Direct community contribution covering dances and cultural storytelling.' },
      'tanna-blue-cave': { name: 'Blue Cave (sea grotto)', category: 'Natural site', priceLabel: '2,500 VT / pers. (~€19)', location: 'West coast (north of Lenakel)', hours: 'Low tide only', description: 'Fee and local escort for safe entry into the glowing cave.' },
      'tanna-banyan': { name: 'Lowanatom Giant Banyan', category: 'Nature', priceLabel: '1,500 VT / pers. (~€11.50)', location: 'Northwest Tanna', hours: 'Daily', description: 'Guided walk beneath one of the Pacific’s largest spreading banyans.' },
    },
    accommodations: {
      'tanna-whitegrass': { area: 'Whitegrass (west coast)', receptionHours: '7:00 am – 9:30 pm', description: 'Refined oceanfront bungalows with pool, restaurant and organised Yasur transfers.', highlights: 'Ocean view · Pool · Near airport' },
      'tanna-evergreen': { area: 'Whitegrass', receptionHours: '7:00 am – 9:00 pm', description: 'Well-established resort offering garden and sea-view bungalows plus volcano excursions.', highlights: 'Volcano tours · Restaurant · Sea view' },
      'tanna-jungle-oasis': { area: 'Near the ash plain (east)', receptionHours: '7:30 am – 8:00 pm', description: 'Authentic forest bungalows minutes from the Mount Yasur entrance gate.', highlights: 'Closest to Yasur · Quiet · Home meals' },
      'tanna-port-res-hostel': { area: 'Port Resolution (east)', receptionHours: '8:00 am – 8:00 pm', description: 'Friendly affordable stay overlooking the historic bay, loved by cruisers and backpackers.', highlights: 'Bay view · Budget · Hot springs nearby' },
    },
  },

  anatom: {
    name: 'Aneityum (Anatom)',
    shortName: 'Aneityum',
    province: 'Tafea Province',
    tagline: 'Vanuatu’s southernmost island, facing coral-ringed Mystery Island.',
    leadParagraph: 'At the southern tip of the archipelago, Aneityum blends forested peaks, calm waterfalls and pristine reefs right across from tiny Mystery Island (Inyeug), a luminous white-sand cay.',
    bestSeason: 'May to October',
    recommendedStay: '2 to 3 days',
    access: 'Air Vanuatu flights from Port Vila or Tanna to Mystery Island airstrip',
    heroAlt: 'Aerial view of Mystery Island off Aneityum in southern Vanuatu',
    heroCaption: 'Fig. — Mystery Island (Inyeug) ringed by luminous aquamarine coral reef off Aneityum.',
    secondaryAlt: 'Bright coral sand beach framed by leaning palms',
    secondaryCaption: 'Quiet beaches and shallow reefs right off shore.',
    pullQuote: { text: 'At dusk, when the last visitors leave Mystery Island, only soft surf on coral and Aneityum’s blue silhouette remain.', attribution: 'Travel notebook · Far south' },
    practicalNote: 'Except on occasional cruise days, Aneityum is extraordinarily peaceful. Bring Vatu cash and reef-safe sunscreen.',
    traditions: [
      { title: 'Anelgauhat gardens & reef fishing', subtitle: 'Southern hospitality', description: 'Local families tend taro and manioc plots while carefully guarding Mystery Island’s marine sanctuary.' },
      { title: 'Ancient irrigated terraces', subtitle: 'Prehistoric stonework', description: 'Inland valleys preserve old stone walls built by early island communities.' },
    ],
    landscapes: [
      { title: 'Mystery Island (Inyeug)', region: 'South of Aneityum', description: 'Uninhabited at night, wrapped in remarkably clear reef shallows and sea turtles.' },
      { title: 'Forested peaks & waterfalls', region: 'Central Aneityum', description: 'Steep ridges climbing to 852 m draped in Norfolk pines and fresh streams.' },
    ],
    activities: [
      { title: 'Snorkel around Mystery Island', duration: '2 to 3 hours', level: 'Easy', season: 'Year-round', description: 'Stroll and swim right around the cay over shallow coral gardens.' },
      { title: 'Hike to Aneityum waterfalls', duration: 'Half day', level: 'Moderate', season: 'May to October', description: 'Guided walk through lush Anelgauhat valley forest.' },
    ],
    places: {
      'anatom-mystery': { name: 'Mystery Island Beaches & Loop Walk', category: 'Islet & lagoon', priceLabel: 'Free (boat extra)', location: 'Opposite Anelgauhat', hours: 'Daytime', description: 'Open access to pale sand and reefs whenever no cruise ship is anchored.' },
      'anatom-village': { name: 'Anelgauhat Waterfront', category: 'Local life', priceLabel: 'Free', location: 'South Aneityum', hours: 'Open access', description: 'Peaceful village stroll facing Mystery Island.' },
      'anatom-navette': { name: 'Boat shuttle Anelgauhat – Mystery Island', category: 'Sea transfer', priceLabel: '1,000 VT return (~€7.70)', location: 'Anelgauhat jetty', hours: 'Daytime on request', description: 'Short 5-minute crossing over the calm reef channel.' },
      'anatom-waterfall': { name: 'Guided waterfall excursion', category: 'Nature & walk', priceLabel: '2,000 VT / pers. (~€15)', location: 'Inland Aneityum', hours: 'Morning', description: 'Customary access and local guide through forest.' },
    },
    accommodations: {
      'anatom-bungalows': { area: 'Anelgauhat (facing Mystery Island)', receptionHours: '7:30 am – 8:00 pm', description: 'Simple welcoming bungalows opening directly onto the turquoise bay with Mystery Island views.', highlights: 'Faces Mystery Island · Quiet · Fresh meals' },
      'anatom-reef-hotel': { area: 'Central Anelgauhat', receptionHours: '7:30 am – 8:30 pm', description: 'Comfortable small lodge with private rooms, sea deck and snorkel trips.', highlights: 'Private rooms · Snorkeling · Friendly hosts' },
      'anatom-hostel': { area: 'West Anelgauhat', receptionHours: '8:00 am – 7:00 pm', description: 'Affordable stay for travelers exploring the far south on a modest budget.', highlights: 'Budget · Beach nearby · Family feel' },
    },
  },
};
