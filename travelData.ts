export type AppView = 'home' | 'flights' | 'stays';

export interface Destination {
  id: string;
  city: string;
  country: string;
  code: string;
  services: string;
  image?: string;
  posterTheme?: 'tokyo' | 'dubai' | 'sydney';
  startingPrice: number;
  staysCount: number;
  description: string;
}

export interface FlightOffer {
  id: string;
  airline: string;
  airlineCode: string;
  airlineColor: string;
  from: string;
  fromCity: string;
  to: string;
  toCity: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  durationMins: number;
  stops: number;
  stopLabel: string;
  price: number;
  rating: number;
  reviewsCount: number;
  cabinClass: 'Ekonom' | 'Biznes' | 'Birinchi';
  baggage: string;
  dateLabel: string;
}

export interface StayOffer {
  id: string;
  name: string;
  city: string;
  address: string;
  image: string;
  stars: number;
  rating: number;
  ratingLabel: string;
  reviewsCount: number;
  pricePerNight: number;
  amenitiesCount: number;
  freebies: string[];
  description: string;
}

export interface ReviewItem {
  id: string;
  title: string;
  excerpt: string;
  fullText: string;
  author: string;
  location: string;
  platform: string;
  rating: number;
  image: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_travel_vista_1798266764884.jpg';
export const FLIGHTS_CARD_IMAGE = '/src/assets/images/flights_split_card_1798266767983.jpg';
export const STAYS_CARD_IMAGE = '/src/assets/images/stays_split_card_1798266766641.jpg';
export const ISTANBUL_IMAGE = '/src/assets/images/dest_istanbul_1798266767336.jpg';
export const PARIS_IMAGE = '/src/assets/images/dest_paris_1798266766552.jpg';
export const MALDIVES_IMAGE = '/src/assets/images/dest_maldives_1798266767437.jpg';

export const DESTINATIONS: Destination[] = [
  {
    id: 'istanbul',
    city: 'Istanbul',
    country: 'Turkiya',
    code: 'IST',
    services: 'Parvozlar · Mehmonxonalar · Kurortlar',
    image: ISTANBUL_IMAGE,
    startingPrice: 280,
    staysCount: 412,
    description: 'Bosfor bo‘yidagi tarixiy masjidlar, gavjum bozorlar va zamonaviy gastronomiya.',
  },
  {
    id: 'paris',
    city: 'Parij',
    country: 'Fransiya',
    code: 'CDG',
    services: 'Parvozlar · Mehmonxonalar · Kurortlar',
    image: PARIS_IMAGE,
    startingPrice: 460,
    staysCount: 386,
    description: 'Eyfel minorasi, Sena sohili va san’at muzeylariga boy romantik poytaxt.',
  },
  {
    id: 'maldives',
    city: 'Maldiv orollari',
    country: 'Maldiv',
    code: 'MLE',
    services: 'Parvozlar · Mehmonxonalar · Kurortlar',
    image: MALDIVES_IMAGE,
    startingPrice: 690,
    staysCount: 164,
    description: 'Tiniq firuza lagunalar va suv ustidagi shinam villalar bilan sokin dam olish.',
  },
  {
    id: 'tokyo',
    city: 'Tokio',
    country: 'Yaponiya',
    code: 'HND',
    services: 'Parvozlar · Mehmonxonalar · Kurortlar',
    posterTheme: 'tokyo',
    startingPrice: 740,
    staysCount: 520,
    description: 'Qadimiy ibodatxonalar va kelajak me’morchiligi uyg‘unlashgan yorug‘ megapolis.',
  },
  {
    id: 'dubai',
    city: 'Dubay',
    country: 'BAA',
    code: 'DXB',
    services: 'Parvozlar · Mehmonxonalar · Kurortlar',
    posterTheme: 'dubai',
    startingPrice: 310,
    staysCount: 348,
    description: 'Osmono‘par binolar, oltin qumli sohillar va oilaviy ko‘ngilochar maskanlar.',
  },
  {
    id: 'sydney',
    city: 'Sidney',
    country: 'Avstraliya',
    code: 'SYD',
    services: 'Parvozlar · Mehmonxonalar · Kurortlar',
    posterTheme: 'sydney',
    startingPrice: 890,
    staysCount: 215,
    description: 'Mashhur Opera teatri, quyoshli ko‘rfazlar va okean bo‘yidagi sayr yo‘laklari.',
  },
];

export const FLIGHTS: FlightOffer[] = [
  {
    id: 'fl-1',
    airline: 'Uzbekistan Airways',
    airlineCode: 'HY',
    airlineColor: '#114b3e',
    from: 'TAS',
    fromCity: 'Toshkent',
    to: 'IST',
    toCity: 'Istanbul',
    departTime: '08:40',
    arriveTime: '11:55',
    duration: '5s 15d',
    durationMins: 315,
    stops: 0,
    stopLabel: 'To‘g‘ridan-to‘g‘ri',
    price: 285,
    rating: 4.8,
    reviewsCount: 342,
    cabinClass: 'Ekonom',
    baggage: '23 kg bagaj',
    dateLabel: '14 Yan – 21 Yan',
  },
  {
    id: 'fl-2',
    airline: 'Turkish Airlines',
    airlineCode: 'TK',
    airlineColor: '#8b2635',
    from: 'TAS',
    fromCity: 'Toshkent',
    to: 'IST',
    toCity: 'Istanbul',
    departTime: '02:35',
    arriveTime: '06:00',
    duration: '5s 25d',
    durationMins: 325,
    stops: 0,
    stopLabel: 'To‘g‘ridan-to‘g‘ri',
    price: 318,
    rating: 4.9,
    reviewsCount: 618,
    cabinClass: 'Ekonom',
    baggage: '30 kg bagaj',
    dateLabel: '14 Yan – 21 Yan',
  },
  {
    id: 'fl-3',
    airline: 'Air France',
    airlineCode: 'AF',
    airlineColor: '#1e3a5f',
    from: 'TAS',
    fromCity: 'Toshkent',
    to: 'CDG',
    toCity: 'Parij',
    departTime: '10:15',
    arriveTime: '15:05',
    duration: '7s 50d',
    durationMins: 470,
    stops: 1,
    stopLabel: '1 ta to‘xtash (IST)',
    price: 465,
    rating: 4.6,
    reviewsCount: 204,
    cabinClass: 'Ekonom',
    baggage: '23 kg bagaj',
    dateLabel: '18 Yan – 26 Yan',
  },
  {
    id: 'fl-4',
    airline: 'Flydubai',
    airlineCode: 'FZ',
    airlineColor: '#0e6b7a',
    from: 'TAS',
    fromCity: 'Toshkent',
    to: 'DXB',
    toCity: 'Dubay',
    departTime: '04:50',
    arriveTime: '07:25',
    duration: '3s 35d',
    durationMins: 215,
    stops: 0,
    stopLabel: 'To‘g‘ridan-to‘g‘ri',
    price: 310,
    rating: 4.5,
    reviewsCount: 412,
    cabinClass: 'Ekonom',
    baggage: '20 kg bagaj',
    dateLabel: '12 Yan – 19 Yan',
  },
  {
    id: 'fl-5',
    airline: 'Qatar Airways',
    airlineCode: 'QR',
    airlineColor: '#5c1d3d',
    from: 'TAS',
    fromCity: 'Toshkent',
    to: 'MLE',
    toCity: 'Maldiv orollari',
    departTime: '19:10',
    arriveTime: '07:30',
    duration: '12s 20d',
    durationMins: 740,
    stops: 1,
    stopLabel: '1 ta to‘xtash (DOH)',
    price: 695,
    rating: 4.9,
    reviewsCount: 529,
    cabinClass: 'Biznes',
    baggage: '35 kg bagaj',
    dateLabel: '22 Yan – 29 Yan',
  },
  {
    id: 'fl-6',
    airline: 'Turkish Airlines',
    airlineCode: 'TK',
    airlineColor: '#8b2635',
    from: 'TAS',
    fromCity: 'Toshkent',
    to: 'HND',
    toCity: 'Tokio',
    departTime: '22:45',
    arriveTime: '19:30',
    duration: '15s 45d',
    durationMins: 945,
    stops: 1,
    stopLabel: '1 ta to‘xtash (IST)',
    price: 742,
    rating: 4.7,
    reviewsCount: 287,
    cabinClass: 'Ekonom',
    baggage: '23 kg bagaj',
    dateLabel: '05 Fev – 14 Fev',
  },
];

export const STAYS: StayOffer[] = [
  {
    id: 'st-1',
    name: 'CVK Park Bosphorus Hotel',
    city: 'Istanbul',
    address: 'Gümüşsuyu, İnönü Cad. No:8, Beyoğlu, Istanbul',
    image: ISTANBUL_IMAGE,
    stars: 5,
    rating: 4.7,
    ratingLabel: 'Ajoyib',
    reviewsCount: 371,
    pricePerNight: 240,
    amenitiesCount: 20,
    freebies: ['Nonushta', 'Bepul Wi-Fi', 'Basseyn', 'Transfer'],
    description: 'Bosfor manzarasiga qaragan keng xonalar va markaziy joylashuv.',
  },
  {
    id: 'st-2',
    name: 'Coral Lagoon Overwater Retreat',
    city: 'Maldiv orollari',
    address: 'North Malé Atoll, Kagi Island, Maldiv',
    image: MALDIVES_IMAGE,
    stars: 5,
    rating: 4.9,
    ratingLabel: 'Betakror',
    reviewsCount: 284,
    pricePerNight: 420,
    amenitiesCount: 24,
    freebies: ['Nonushta', 'Bepul Wi-Fi', 'Basseyn', 'Spa markazi'],
    description: 'Shaxsiy terassa, moviy laguna va tinch okean atmosferasi.',
  },
  {
    id: 'st-3',
    name: 'Maison Haussmann Suites',
    city: 'Parij',
    address: 'Rue du Faubourg Saint-Honoré, 8-okrug, Parij',
    image: PARIS_IMAGE,
    stars: 4,
    rating: 4.6,
    ratingLabel: 'Juda yaxshi',
    reviewsCount: 198,
    pricePerNight: 295,
    amenitiesCount: 16,
    freebies: ['Nonushta', 'Bepul Wi-Fi', 'Bepul bekor qilish'],
    description: 'Eyfel minorasidan piyoda masofadagi nafis butik mehmonxona.',
  },
  {
    id: 'st-4',
    name: 'Azure Cliff Boutique Resort',
    city: 'Dubay',
    address: 'Jumeirah Bay Shoreline, Dubay Marina',
    image: STAYS_CARD_IMAGE,
    stars: 5,
    rating: 4.8,
    ratingLabel: 'Ajoyib',
    reviewsCount: 445,
    pricePerNight: 315,
    amenitiesCount: 22,
    freebies: ['Bepul Wi-Fi', 'Basseyn', 'Transfer', 'Avtoturargoh'],
    description: 'Quyosh botishini cheksiz hovuz bo‘yidan kuzatish uchun zamonaviy kurort.',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    title: '“Haqiqiy haq-huquq va qulaylik”',
    excerpt: 'Safar oldidan chiptalarni taqqoslash va band qilish juda tez kechdi. Narxlar ochiq ko‘rsatilgan va yashirin to‘lovlarsiz.',
    fullText: 'Safar oldidan chiptalarni taqqoslash va band qilish juda tez kechdi. Narxlar ochiq ko‘rsatilgan va yashirin to‘lovlarsiz. Istanbulga oilaviy parvozimiz va mehmonxona bir joyda rasmiylashtirildi.',
    author: 'Jasur Karimov',
    location: 'Toshkent · Istanbul safari',
    platform: 'Google',
    rating: 5,
    image: ISTANBUL_IMAGE,
  },
  {
    id: 'rev-2',
    title: '“Dam olish rejamiz mukammal chiqdi”',
    excerpt: 'Maldiv orollariga chipta va suv ustidagi villani topishda Golobe filtrlaridan foydalandik. Hammasi aniq va tushunarli.',
    fullText: 'Maldiv orollariga chipta va suv ustidagi villani topishda Golobe filtrlaridan foydalandik. Hammasi aniq va tushunarli. Transfer va nonushta shartlari ham oldindan ko‘rinib turgani juda qulay bo‘ldi.',
    author: 'Madina Rashidova',
    location: 'Samarqand · Maldiv orollari',
    platform: 'Google',
    rating: 5,
    image: MALDIVES_IMAGE,
  },
  {
    id: 'rev-3',
    title: '“Tezkor qidiruv va ishonchli xizmat”',
    excerpt: 'Parijdagi butik mehmonxonani eng maqbul narxda topdik. Saralash va sevimlilarga saqlash imkoniyati vaqtimizni ancha tejadi.',
    fullText: 'Parijdagi butik mehmonxonani eng maqbul narxda topdik. Saralash va sevimlilarga saqlash imkoniyati vaqtimizni ancha tejadi. Keyingi Yevropa sayohatimizda ham albatta shu platformadan foydalanamiz.',
    author: 'Otabek Alimov',
    location: 'Toshkent · Parij safari',
    platform: 'Google',
    rating: 5,
    image: PARIS_IMAGE,
  },
];

export const AIRPORT_OPTIONS = [
  'Toshkent (TAS)',
  'Istanbul (IST)',
  'Dubay (DXB)',
  'Parij (CDG)',
  'Maldiv orollari (MLE)',
  'Tokio (HND)',
  'Sidney (SYD)',
  'Samarqand (SKD)',
];
