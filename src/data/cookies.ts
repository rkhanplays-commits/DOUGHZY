export type CookieFilterGroup = 'all' | 'chocolate' | 'gooey' | 'sweet';

export interface CookieItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: string;
  filterGroups: CookieFilterGroup[];
  image: string;
  imageAlt: string;
  tastingNote: string;
  warmTip: string;
  bestsellerNote?: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_cookies_plate_1797498135914.jpg';
export const STORY_IMAGE = '/src/assets/images/story_warm_bakery_1797498135890.jpg';
export const EXPERIENCE_POUR_IMAGE = '/src/assets/images/experience_chocolate_pour_1797498135991.jpg';
export const BROWN_BUTTER_IMAGE = '/src/assets/images/cookie_brown_butter_1797498136878.jpg';
export const DOUBLE_FUDGE_IMAGE = '/src/assets/images/cookie_double_fudge_1797498136005.jpg';
export const NUTELLA_STUFFED_IMAGE = '/src/assets/images/cookie_nutella_stuffed_1797498136283.jpg';
export const RED_VELVET_IMAGE = '/assets/aistudio/The_Ultimate_Red_Velvet_Chocolate_Chip_Cookies_8fd7bf98.jpg';

export const COOKIE_COLLECTION: CookieItem[] = [
  {
    id: 'brown-butter-chocolate-chip',
    name: 'Brown Butter Chocolate Chip',
    description:
      'Golden, buttery and loaded with generous pools of melty chocolate. A classic, but make it unforgettable.',
    category: 'THE CLASSIC',
    price: '$4.50',
    filterGroups: ['all', 'chocolate', 'sweet'],
    image: BROWN_BUTTER_IMAGE,
    imageAlt: 'Golden brown butter cookie with melted chocolate pools and flaky sea salt',
    tastingNote: 'Toasted nutty butter, 70% dark chocolate puddles, flaky sea salt finish.',
    warmTip: 'Warm for 15 seconds until the chocolate pools shine.',
    bestsellerNote: 'Our #1 house favourite',
  },
  {
    id: 'double-chocolate-fudgy',
    name: 'Double Chocolate Fudgy',
    description:
      'Rich chocolate cookie with an intensely fudgy centre and chocolate chunks in every bite.',
    category: 'CHOCO LOVERS',
    price: '$4.75',
    filterGroups: ['all', 'chocolate', 'gooey'],
    image: DOUBLE_FUDGE_IMAGE,
    imageAlt: 'Dark chocolate cookie split open on parchment showing a fudgy melted centre',
    tastingNote: 'Dutch-processed cocoa crumb, molten fudge heart, crisp sugar-crackled rim.',
    warmTip: 'Best paired with cold milk or a morning cortado.',
    bestsellerNote: 'Pure brownie-like bliss',
  },
  {
    id: 'red-velvet-cookie',
    name: 'Red Velvet Cookie',
    description:
      'A soft, velvety red cookie with white chocolate chunks and a melt-in-your-mouth centre.',
    category: 'THE PRETTY ONE',
    price: '$5.00',
    filterGroups: ['all', 'sweet', 'gooey'],
    image: RED_VELVET_IMAGE,
    imageAlt: 'Stacked red velvet cookies halved on a cooling rack showing white chocolate',
    tastingNote: 'Subtle cocoa tang, sweet cream cheese notes, caramelised white chocolate.',
    warmTip: 'Enjoy slightly warm when the centre turns pillowy soft.',
  },
  {
    id: 'nutella-stuffed-cookie',
    name: 'Nutella Stuffed Cookie',
    description:
      'A thick, buttery cookie hiding a generous molten Nutella centre.',
    category: 'THE INDULGENCE',
    price: '$5.50',
    filterGroups: ['all', 'chocolate', 'gooey'],
    image: '/assets/aistudio/Nutella_stuffed_Cookies_ad0c66cc.jpg',
    imageAlt: 'Stacked dark cocoa cookies dusted with sugar and filled with molten Nutella',
    tastingNote: 'Roasted hazelnut praline core inside golden brown-sugar dough.',
    warmTip: 'Break open from the middle for the ultimate molten pull.',
    bestsellerNote: 'Oozing hazelnut heaven',
  },
  {
    id: 'tiramisu-cookie',
    name: 'Tiramisu Cookie',
    description:
      'Coffee-infused cookie with creamy mascarpone-inspired flavour and a delicate cocoa finish.',
    category: 'THE FANCY ONE',
    price: '$5.25',
    filterGroups: ['all', 'sweet'],
    image: '/assets/aistudio/Tiramisu_Cookies_88cc7d3e.jpg',
    imageAlt: 'Tiramisu cookies topped with swirled vanilla cream and dark cocoa powder',
    tastingNote: 'Fresh espresso roast, vanilla cream glaze, bitter-sweet cocoa dusting.',
    warmTip: 'Serve at room temperature to keep the cream finish silky.',
  },
  {
    id: 'brookie',
    name: 'Brookie',
    description:
      'The best of both worlds: a fudgy brownie meets a chewy chocolate chip cookie.',
    category: 'THE PERFECT COMBO',
    price: '$5.25',
    filterGroups: ['all', 'chocolate', 'gooey'],
    image: '/assets/aistudio/Thick_And_Fudgy_Brookie_Cookies_912ca65d.jpg',
    imageAlt: 'Half brownie half chocolate chip brookie cookie topped with flaky sea salt',
    tastingNote: 'Half glossy dark chocolate brownie, half golden vanilla choc-chip.',
    warmTip: 'Split down the seam so every bite gets both batters.',
  },
  {
    id: 'single-serve-cookie',
    name: 'Single Serve Cookie',
    description:
      "One giant cookie, baked just for you. Because sometimes you don't want to share.",
    category: 'ALL YOURS',
    price: '$6.00',
    filterGroups: ['all', 'sweet'],
    image: '/assets/aistudio/Single_Serve_Chocolate_Chip_Cookie__Just_1___0e7eff7f.jpg',
    imageAlt: 'Hands breaking a thick golden single serve chocolate chip cookie in half',
    tastingNote: 'Extra-thick cast-baked centre with crisp caramelised golden edges.',
    warmTip: 'Grab a spoon and eat straight while still cosy and warm.',
  },
  {
    id: 'biscoff-cookie',
    name: 'Biscoff Cookie',
    description:
      'A buttery cookie packed with caramelised Biscoff goodness and a deliciously indulgent centre.',
    category: 'THE CARAMEL DREAM',
    price: '$5.25',
    filterGroups: ['all', 'gooey', 'sweet'],
    image: '/assets/aistudio/biscoff_cookies_54f74f83.jpg',
    imageAlt: 'Golden Biscoff cookies drizzled with spiced caramel spread and topped with biscuits',
    tastingNote: 'Warm spiced speculoos butter, cinnamon caramel, crunchy biscuit crown.',
    warmTip: 'A match made for afternoon spiced tea or iced latte.',
  },
  {
    id: 'triple-chocolate-cookie',
    name: 'Triple Chocolate Cookie',
    description:
      'Milk, dark and white chocolate come together in one seriously chocolate-loaded cookie.',
    category: 'CHOCOLATE OVERLOAD',
    price: '$5.00',
    filterGroups: ['all', 'chocolate'],
    image: '/assets/aistudio/Fudgy_Double_Chocolate_Chip_Cookies_31a28437.jpg',
    imageAlt: 'Dark cocoa triple chocolate cookie with melting chocolate chunks and sea salt',
    tastingNote: 'Three distinct cocoa percentages layered in rich dark dough.',
    warmTip: 'Every chunk melts at a slightly different pace—pure magic.',
  },
  {
    id: 'cookies-and-cream',
    name: 'Cookies & Cream',
    description:
      'A soft vanilla cookie packed with crunchy chocolate sandwich cookie pieces.',
    category: 'THE CROWD FAVOURITE',
    price: '$4.75',
    filterGroups: ['all', 'sweet'],
    image: '/assets/aistudio/Cookies_and_cream_cookies_86563d05.jpg',
    imageAlt: 'Vanilla cookies topped with crushed cocoa biscuits and drizzled white chocolate',
    tastingNote: 'Madagascar vanilla bean dough, dark wafer crunch, sweet cream flecks.',
    warmTip: 'Dunked or broken, the crunch-to-soft ratio stays spot on.',
  },
  {
    id: 'salted-caramel-cookie',
    name: 'Salted Caramel Cookie',
    description:
      'A buttery golden cookie with gooey caramel and a little sprinkle of sea salt.',
    category: 'SWEET & SALTY',
    price: '$5.00',
    filterGroups: ['all', 'gooey', 'sweet'],
    image: '/assets/aistudio/Salted_caramel_cookies_7dc61165.jpg',
    imageAlt: 'Golden cookies on a plate drizzled with caramel sauce and sea salt',
    tastingNote: 'Slow-simmered amber caramel ribbons balanced with Maldon salt.',
    warmTip: 'Warm gently so the caramel turns delightfully stretchy.',
  },
  {
    id: 'strawberry-cheesecake-cookie',
    name: 'Strawberry Cheesecake Cookie',
    description:
      'A soft, sweet cookie inspired by strawberry cheesecake, with creamy and fruity notes.',
    category: 'THE CUTIE',
    price: '$5.25',
    filterGroups: ['all', 'sweet', 'gooey'],
    image: '/assets/aistudio/Strawberry_Cheesecake_Cookies_6ed30679.jpg',
    imageAlt: 'Stacked cookies layered with cream frosting and glossy red strawberry glaze',
    tastingNote: 'Sun-ripened berry preserve, tangy cream filling, buttery biscuit base.',
    warmTip: 'Chilled or slightly cool brings out the cheesecake creaminess.',
  },
];

export const BESTSELLER_IDS = [
  'brown-butter-chocolate-chip',
  'nutella-stuffed-cookie',
  'double-chocolate-fudgy',
];
