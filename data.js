import * as THREE from 'three';

export const CATEGORIES = [
  { id: 'women', label: 'Women', scale: 1.24, proportion: 'women' },
  { id: 'men', label: 'Men', scale: 1.26, proportion: 'men' },
  { id: 'girls', label: 'Girls', scale: 0.92, proportion: 'girls' },
  { id: 'boys', label: 'Boys', scale: 0.94, proportion: 'boys' },
  { id: 'children', label: 'Children', scale: 0.74, proportion: 'children' },
];

export const OUTFITS_BY_CATEGORY = {
  women: [
    { id: 'ballgown', label: 'Ball Gown', style: 'formal', silhouette: 'ballgown' },
    { id: 'eveningGown', label: 'Evening Gown', style: 'glam', silhouette: 'mermaid' },
    { id: 'weddingDress', label: 'Wedding Dress', style: 'bridal', silhouette: 'wedding' },
    { id: 'casualDress', label: 'Casual Dress', style: 'casual', silhouette: 'aline' },
    { id: 'partyDress', label: 'Party Dress', style: 'party', silhouette: 'skater' },
    { id: 'skirtTop', label: 'Skirt & Modest Top', style: 'chic', silhouette: 'skirtTop' },
    { id: 'blazerTrousers', label: 'Blazer & Trousers', style: 'modern', silhouette: 'suitWomen' },
    { id: 'traditionalWomen', label: 'Traditional Anarkali', style: 'heritage', silhouette: 'anarkali' },
    { id: 'winterJacketW', label: 'Jacket & Winter Wear', style: 'winter', silhouette: 'winterCoat' },
  ],
  men: [
    { id: 'formalSuit', label: 'Formal Suit', style: 'formal', silhouette: 'suitMen' },
    { id: 'tuxedo', label: 'Tuxedo', style: 'black-tie', silhouette: 'tuxedo' },
    { id: 'blazerMen', label: 'Tailored Blazer', style: 'smart', silhouette: 'blazerMen' },
    { id: 'casualShirt', label: 'Casual Shirt', style: 'casual', silhouette: 'shirt' },
    { id: 'tshirtTrousers', label: 'T-Shirt & Trousers', style: 'relaxed', silhouette: 'tshirt' },
    { id: 'classicTrousers', label: 'Vest & Trousers', style: 'classic', silhouette: 'vestSet' },
    { id: 'sherwani', label: 'Traditional Sherwani', style: 'heritage', silhouette: 'sherwani' },
    { id: 'winterCoatM', label: 'Jacket & Winter Wear', style: 'winter', silhouette: 'winterCoat' },
  ],
  girls: [
    { id: 'girlsParty', label: 'Party Dress', style: 'party', silhouette: 'skater' },
    { id: 'girlsCasual', label: 'Casual Dress', style: 'casual', silhouette: 'aline' },
    { id: 'girlsFestive', label: 'Festive Lehenga Gown', style: 'heritage', silhouette: 'anarkali' },
    { id: 'girlsSchool', label: 'School Uniform Set', style: 'school', silhouette: 'schoolGirl' },
    { id: 'girlsJacket', label: 'Winter Jacket Set', style: 'winter', silhouette: 'winterCoat' },
    { id: 'girlsCoord', label: 'Coordinated Set', style: 'chic', silhouette: 'skirtTop' },
  ],
  boys: [
    { id: 'boysParty', label: 'Party Suit', style: 'formal', silhouette: 'tuxedo' },
    { id: 'boysCasual', label: 'Casual Tee Set', style: 'casual', silhouette: 'tshirt' },
    { id: 'boysFestive', label: 'Festive Kurta', style: 'heritage', silhouette: 'sherwani' },
    { id: 'boysSchool', label: 'School Blazer Set', style: 'school', silhouette: 'schoolBoy' },
    { id: 'boysJacket', label: 'Varsity Jacket', style: 'winter', silhouette: 'winterCoat' },
    { id: 'boysCoord', label: 'Coordinated Set', style: 'smart', silhouette: 'shirt' },
  ],
  children: [
    { id: 'childCute', label: 'Cute Comfort Set', style: 'cute', silhouette: 'romper' },
    { id: 'childCelebration', label: 'Celebration Outfit', style: 'formal', silhouette: 'aline' },
    { id: 'childFestive', label: 'Festive Collection', style: 'heritage', silhouette: 'sherwani' },
    { id: 'childMatching', label: 'Matching Co-ord Set', style: 'family', silhouette: 'tshirt' },
  ],
};

export const COLOUR_GROUPS = [
  {
    group: 'Neutrals',
    swatches: [
      { name: 'Pearl Ivory', hex: '#f6ebe1' },
      { name: 'Alabaster Cream', hex: '#ece0cf' },
      { name: 'Warm Sand', hex: '#d3be9f' },
      { name: 'Taupe Mist', hex: '#a69688' },
      { name: 'Espresso', hex: '#4b3b30' },
      { name: 'Obsidian Noir', hex: '#221e21' },
    ],
  },
  {
    group: 'Pastels',
    swatches: [
      { name: 'Blush Pink', hex: '#ebc1ba' },
      { name: 'Lavender Cloud', hex: '#cfc1dc' },
      { name: 'Powder Blue', hex: '#b7cedd' },
      { name: 'Sage Mint', hex: '#bdd0c4' },
      { name: 'Butter Cream', hex: '#f3e1b2' },
      { name: 'Peach Silk', hex: '#f0cbb5' },
    ],
  },
  {
    group: 'Jewel Tones',
    swatches: [
      { name: 'Emerald', hex: '#24584c' },
      { name: 'Sapphire Navy', hex: '#213a5e' },
      { name: 'Ruby Wine', hex: '#6e2639' },
      { name: 'Royal Plum', hex: '#522f4d' },
      { name: 'Teal Peacock', hex: '#1d5b66' },
      { name: 'Dusty Rose', hex: '#b86e7b' },
    ],
  },
  {
    group: 'Metallics',
    swatches: [
      { name: 'Champagne Gold', hex: '#dfc18b' },
      { name: 'Antique Brass', hex: '#b68e4d' },
      { name: 'Rose Gold', hex: '#dca796' },
      { name: 'Platinum Silver', hex: '#cfd4dc' },
      { name: 'Bronze Copper', hex: '#9c6e51' },
      { name: 'Moon Gold', hex: '#e8d7a9' },
    ],
  },
];

// Flat list for backward compatibility & randomizer
export const GOWN_SWATCHES = COLOUR_GROUPS.flatMap((g) => g.swatches);

export const ACCENT_SWATCHES = [
  { name: 'Champagne Gold', hex: '#e4c68e' },
  { name: 'Rose Gold', hex: '#dba695' },
  { name: 'Antique Brass', hex: '#b68e4d' },
  { name: 'Platinum Pearl', hex: '#dfe2e8' },
  { name: 'Obsidian Trim', hex: '#2a2426' },
  { name: 'Ruby Accent', hex: '#7f2f43' },
];

export const FABRIC_FINISHES = [
  { id: 'silk', label: 'Silk', swatch: 'linear-gradient(135deg,#f8efe4,#e6c8a0,#fbf6f0)' },
  { id: 'satin', label: 'Satin', swatch: 'linear-gradient(135deg,#fff8ef,#d8b682,#fff4e5)' },
  { id: 'velvet', label: 'Velvet', swatch: 'linear-gradient(135deg,#523143,#854c66,#3b2230)' },
  { id: 'denim', label: 'Denim', swatch: 'linear-gradient(135deg,#355070,#5d7ea3,#283e57)' },
  { id: 'cotton', label: 'Cotton', swatch: 'linear-gradient(135deg,#efe9df,#ddd3c4,#f6f2eb)' },
  { id: 'chiffon', label: 'Chiffon', swatch: 'linear-gradient(135deg,#faf0ec,#ecd3cf,#fff9f7)' },
  { id: 'organza', label: 'Organza', swatch: 'linear-gradient(135deg,#f4f2f8,#dfd9eb,#ffffff)' },
  { id: 'linen', label: 'Linen', swatch: 'linear-gradient(135deg,#dfd3c0,#c7b69d,#eae0d2)' },
  { id: 'lace', label: 'Lace', swatch: 'repeating-linear-gradient(45deg,#faf5ee 0 4px,#dfd1be 4px 6px)' },
  { id: 'wool', label: 'Wool', swatch: 'linear-gradient(135deg,#9f8c7a,#82705e,#b8a694)' },
  { id: 'sequins', label: 'Sequins', swatch: 'radial-gradient(circle,#fff4c7 20%,#c99f51 55%,#7f5d24 100%)' },
  { id: 'brocade', label: 'Brocade', swatch: 'repeating-linear-gradient(135deg,#2a544a 0 6px,#d4b26e 6px 9px)' },
];

export const PATTERNS = [
  { id: 'solid', label: 'Solid Luxe' },
  { id: 'floral', label: 'Floral' },
  { id: 'stripes', label: 'Stripes' },
  { id: 'polka', label: 'Polka Dots' },
  { id: 'checks', label: 'Checks' },
  { id: 'geometric', label: 'Geometric' },
  { id: 'abstract', label: 'Abstract' },
  { id: 'embroidery', label: 'Embroidery' },
  { id: 'diamond', label: 'Quilted' },
  { id: 'ombre', label: 'Ombre' },
];

export const ACCESSORY_GROUPS = [
  {
    group: 'Jewelry',
    items: [
      { id: 'necklace', label: 'Necklace', cost: 0 },
      { id: 'earrings', label: 'Earrings', cost: 0 },
      { id: 'bracelet', label: 'Bracelet', cost: 0 },
      { id: 'watch', label: 'Watch', cost: 0 },
      { id: 'ring', label: 'Ring', cost: 0 },
    ],
  },
  {
    group: 'Styling & Formal',
    items: [
      { id: 'tie', label: 'Tie / Bow Tie', cost: 0 },
      { id: 'pocketSquare', label: 'Pocket Square', cost: 0 },
      { id: 'belt', label: 'Belt', cost: 0 },
      { id: 'scarf', label: 'Scarf / Stole', cost: 0 },
    ],
  },
  {
    group: 'Headwear & Bags',
    items: [
      { id: 'hairAcc', label: 'Crown / Hairpiece', cost: 0 },
      { id: 'hat', label: 'Boutique Hat', cost: 60 },
      { id: 'sunglasses', label: 'Sunglasses', cost: 40 },
      { id: 'handbag', label: 'Handbag / Clutch', cost: 0 },
    ],
  },
  {
    group: 'Footwear',
    items: [
      { id: 'shoes', label: 'Couture Shoes', cost: 0 },
    ],
  },
];

export const ACCESSORIES = ACCESSORY_GROUPS.flatMap((g) => g.items);

export const STORY_CHALLENGES = [
  {
    id: 'paris-gala',
    chapter: 'Chapter I',
    title: 'Paris Midnight Gala',
    description: 'Sculpt an evening statement worthy of the Grand Palais under chandelier light.',
    briefText: 'Women · Ball/Evening Gown · Noir/Plum/Champagne · Silk, Satin or Velvet · Necklace or Earrings',
    category: 'women',
    preferredColors: ['#221e21', '#522f4d', '#dfc18b'],
    preferredFabrics: ['silk', 'satin', 'velvet', 'sequins'],
    preferredPatterns: ['solid', 'ombre', 'embroidery'],
    preferredOutfits: ['ballgown', 'eveningGown'],
    requiredAccessories: ['necklace', 'earrings', 'hairAcc'],
    mood: 'candle',
    rewardCoins: 180,
  },
  {
    id: 'bridal-atelier',
    chapter: 'Chapter II',
    title: 'Royal Bridal Atelier',
    description: 'Craft a timeless bridal gown in pearl lace, organza or satin with delicate hair jewelry.',
    briefText: 'Women · Wedding Dress · Pearl Ivory/Cream · Lace, Organza or Satin · Crown & Earrings',
    category: 'women',
    preferredColors: ['#f6ebe1', '#ece0cf', '#ebc1ba'],
    preferredFabrics: ['lace', 'organza', 'satin', 'silk'],
    preferredPatterns: ['embroidery', 'floral', 'solid'],
    preferredOutfits: ['weddingDress', 'ballgown'],
    requiredAccessories: ['hairAcc', 'earrings', 'necklace'],
    mood: 'golden',
    rewardCoins: 210,
  },
  {
    id: 'heritage-royal',
    chapter: 'Chapter III',
    title: 'Heritage Festive Court',
    description: 'Tailor a regal festive outfit blending brocade, embroidery and metallic gold accents.',
    briefText: 'Men or Boys · Sherwani/Kurta · Emerald/Ruby/Champagne · Brocade or Silk · Scarf & Shoes',
    category: 'men',
    preferredColors: ['#24584c', '#6e2639', '#dfc18b'],
    preferredFabrics: ['brocade', 'silk', 'velvet'],
    preferredPatterns: ['embroidery', 'floral', 'stripes'],
    preferredOutfits: ['sherwani', 'boysFestive', 'traditionalWomen'],
    requiredAccessories: ['scarf', 'watch', 'shoes'],
    mood: 'golden',
    rewardCoins: 200,
  },
  {
    id: 'milan-business',
    chapter: 'Chapter IV',
    title: 'Milan Power Tailoring',
    description: 'Sharp modern tailoring for an executive fashion week front-row entrance.',
    briefText: 'Women or Men · Suit/Blazer · Sapphire/Espresso/Taupe · Wool, Cotton or Linen · Watch & Belt',
    category: 'men',
    preferredColors: ['#213a5e', '#4b3b30', '#a69688', '#221e21'],
    preferredFabrics: ['wool', 'linen', 'cotton'],
    preferredPatterns: ['checks', 'stripes', 'solid'],
    preferredOutfits: ['formalSuit', 'blazerMen', 'blazerTrousers', 'tuxedo'],
    requiredAccessories: ['watch', 'belt', 'tie', 'pocketSquare'],
    mood: 'runway',
    rewardCoins: 195,
  },
  {
    id: 'youth-academy',
    chapter: 'Chapter V',
    title: 'Autumn Campus Chic',
    description: 'Design a crisp school-inspired look layered with cozy winter textures and checks.',
    briefText: 'Girls or Boys · School/Jacket Set · Sapphire/Sage/Sand · Wool, Denim or Cotton · Checks & Shoes',
    category: 'girls',
    preferredColors: ['#213a5e', '#bdd0c4', '#d3be9f', '#6e2639'],
    preferredFabrics: ['wool', 'cotton', 'denim'],
    preferredPatterns: ['checks', 'stripes', 'polka'],
    preferredOutfits: ['girlsSchool', 'boysSchool', 'girlsJacket', 'boysJacket'],
    requiredAccessories: ['shoes', 'scarf', 'handbag'],
    mood: 'golden',
    rewardCoins: 175,
  },
  {
    id: 'sparkle-finale',
    chapter: 'Chapter VI',
    title: 'Diamond Runway Finale',
    description: 'Dazzle under dramatic spotlights with sequins, bold geometry and statement accessories.',
    briefText: 'Any · Party/Evening · Jewel or Metallic · Sequins, Satin or Chiffon · Sunglasses + Handbag',
    category: 'women',
    preferredColors: ['#dfc18b', '#1d5b66', '#b86e7b', '#cfd4dc'],
    preferredFabrics: ['sequins', 'satin', 'chiffon'],
    preferredPatterns: ['geometric', 'abstract', 'ombre'],
    preferredOutfits: ['partyDress', 'eveningGown', 'girlsParty', 'tuxedo'],
    requiredAccessories: ['sunglasses', 'handbag', 'bracelet', 'ring'],
    mood: 'runway',
    rewardCoins: 260,
  },
];

export const MYSTERY_THEMES = [
  {
    id: 'mystery-starlight',
    title: 'Starlight Sequin Gala',
    rarity: 'Legendary',
    description: 'Celestial sequins paired with deep plum velvet.',
    briefText: 'Plum/Noir · Sequins or Velvet · Geometric/Ombre · Hairpiece & Handbag',
    category: 'women',
    preferredColors: ['#522f4d', '#221e21', '#dfc18b'],
    preferredFabrics: ['sequins', 'velvet'],
    preferredPatterns: ['ombre', 'geometric'],
    preferredOutfits: ['ballgown', 'eveningGown', 'partyDress'],
    requiredAccessories: ['hairAcc', 'handbag'],
    bonusCoins: 130,
    previewColor: '#522f4d',
    previewAccent: '#e4c68e',
    previewFinish: 'sequins',
    previewPattern: 'ombre',
  },
  {
    id: 'mystery-brocade',
    title: 'Imperial Brocade Salon',
    rarity: 'Epic',
    description: 'Heritage silk brocade woven with ornate floral gold threads.',
    briefText: 'Emerald/Ruby · Brocade or Silk · Embroidery/Floral · Scarf & Shoes',
    category: 'men',
    preferredColors: ['#24584c', '#6e2639', '#dfc18b'],
    preferredFabrics: ['brocade', 'silk'],
    preferredPatterns: ['embroidery', 'floral'],
    preferredOutfits: ['sherwani', 'traditionalWomen', 'boysFestive'],
    requiredAccessories: ['scarf', 'shoes'],
    bonusCoins: 110,
    previewColor: '#24584c',
    previewAccent: '#b68e4d',
    previewFinish: 'brocade',
    previewPattern: 'embroidery',
  },
  {
    id: 'mystery-denim',
    title: 'Paris Street Checks',
    rarity: 'Rare',
    description: 'Chic casual denim & cotton tailored with bold modern checks.',
    briefText: 'Powder Blue/Sand · Denim or Cotton · Checks/Stripes · Sunglasses & Belt',
    category: 'boys',
    preferredColors: ['#b7cedd', '#d3be9f', '#213a5e'],
    preferredFabrics: ['denim', 'cotton'],
    preferredPatterns: ['checks', 'stripes'],
    preferredOutfits: ['boysJacket', 'boysCasual', 'casualShirt'],
    requiredAccessories: ['sunglasses', 'belt'],
    bonusCoins: 90,
    previewColor: '#4e6f93',
    previewAccent: '#e4c68e',
    previewFinish: 'denim',
    previewPattern: 'checks',
  },
  {
    id: 'mystery-pastel',
    title: 'Organza Blossom Tea',
    rarity: 'Epic',
    description: 'Airy pastel organza and chiffon finished with delicate polka dots.',
    briefText: 'Blush/Lavender · Organza or Chiffon · Polka/Abstract · Earrings & Shoes',
    category: 'girls',
    preferredColors: ['#ebc1ba', '#cfc1dc', '#f0cbb5'],
    preferredFabrics: ['organza', 'chiffon'],
    preferredPatterns: ['polka', 'abstract'],
    preferredOutfits: ['girlsParty', 'girlsCasual', 'casualDress'],
    requiredAccessories: ['earrings', 'shoes'],
    bonusCoins: 105,
    previewColor: '#ebc1ba',
    previewAccent: '#dba695',
    previewFinish: 'organza',
    previewPattern: 'polka',
  },
];

export const BATTLE_RIVALS = [
  {
    id: 'camille',
    name: 'Camille Laurent',
    title: 'Paris Atelier Finalist',
    themeTitle: 'Midnight Champagne Duel',
    briefText: 'Evening Elegance · Dark/Gold · Silk/Velvet/Sequins · 2+ Accessories',
    baseScore: 76,
    look: {
      category: 'women',
      outfit: 'eveningGown',
      gownColor: '#221e21',
      accentColor: '#e4c68e',
      finish: 'velvet',
      pattern: 'embroidery',
      accessories: ['necklace', 'earrings', 'handbag', 'shoes'],
    },
    preferredColors: ['#221e21', '#522f4d', '#dfc18b', '#24584c'],
    preferredFabrics: ['silk', 'velvet', 'satin', 'sequins'],
    preferredPatterns: ['ombre', 'floral', 'embroidery', 'solid'],
    requiredAccessories: ['necklace', 'earrings', 'handbag', 'hairAcc'],
  },
  {
    id: 'aarav',
    name: 'Aarav Malhotra',
    title: 'Heritage Couture Master',
    themeTitle: 'Royal Gold Showcase',
    briefText: 'Heritage Luxe · Emerald/Ruby/Gold · Brocade/Silk · Scarf + Watch',
    baseScore: 81,
    look: {
      category: 'men',
      outfit: 'sherwani',
      gownColor: '#24584c',
      accentColor: '#b68e4d',
      finish: 'brocade',
      pattern: 'embroidery',
      accessories: ['scarf', 'watch', 'shoes'],
    },
    preferredColors: ['#24584c', '#f6ebe1', '#dfc18b', '#6e2639'],
    preferredFabrics: ['brocade', 'silk', 'velvet'],
    preferredPatterns: ['embroidery', 'floral', 'stripes'],
    requiredAccessories: ['scarf', 'watch', 'shoes'],
  },
  {
    id: 'elena',
    name: 'Elena Rossi',
    title: 'Milan Runway Champion',
    themeTitle: 'Spotlight Avant-Garde',
    briefText: 'Bold Runway · Sapphire/Blush/Silver · Sequins/Organza · Shades + Belt',
    baseScore: 86,
    look: {
      category: 'women',
      outfit: 'blazerTrousers',
      gownColor: '#213a5e',
      accentColor: '#cfd4dc',
      finish: 'sequins',
      pattern: 'geometric',
      accessories: ['sunglasses', 'belt', 'handbag', 'shoes'],
    },
    preferredColors: ['#213a5e', '#ebc1ba', '#522f4d', '#cfd4dc'],
    preferredFabrics: ['sequins', 'satin', 'organza'],
    preferredPatterns: ['geometric', 'abstract', 'ombre'],
    requiredAccessories: ['sunglasses', 'belt', 'handbag'],
  },
];

export const DEFAULT_FAMILY_MEMBERS = [
  {
    slot: 'adult1',
    label: 'Adult 1',
    category: 'women',
    outfit: 'ballgown',
    gownColor: '#dfc18b',
    accentColor: '#e4c68e',
    finish: 'satin',
    pattern: 'embroidery',
    accessories: ['necklace', 'earrings', 'hairAcc', 'shoes'],
    dressed: true,
  },
  {
    slot: 'adult2',
    label: 'Adult 2',
    category: 'men',
    outfit: 'tuxedo',
    gownColor: '#213a5e',
    accentColor: '#e4c68e',
    finish: 'wool',
    pattern: 'solid',
    accessories: ['tie', 'pocketSquare', 'watch', 'shoes'],
    dressed: true,
  },
  {
    slot: 'child',
    label: 'Child',
    category: 'girls',
    outfit: 'girlsParty',
    gownColor: '#ebc1ba',
    accentColor: '#e4c68e',
    finish: 'chiffon',
    pattern: 'polka',
    accessories: ['hairAcc', 'handbag', 'shoes'],
    dressed: true,
  },
];

export const FAMILY_COORDINATED_PRESETS = [
  {
    id: 'royal-champagne',
    title: 'Champagne Soirée',
    primary: '#dfc18b',
    secondary: '#f6ebe1',
    child: '#ebc1ba',
    accent: '#e4c68e',
    finish: 'satin',
    pattern: 'embroidery',
  },
  {
    id: 'emerald-festive',
    title: 'Emerald Gala',
    primary: '#24584c',
    secondary: '#221e21',
    child: '#dfc18b',
    accent: '#b68e4d',
    finish: 'brocade',
    pattern: 'floral',
  },
  {
    id: 'sapphire-winter',
    title: 'Sapphire Royale',
    primary: '#213a5e',
    secondary: '#cfd4dc',
    child: '#b7cedd',
    accent: '#dfe2e8',
    finish: 'velvet',
    pattern: 'checks',
  },
];

export const STARTER_JOURNAL_ENTRIES = [
  {
    id: 'starter-1',
    title: 'Lumière Dawn Gown',
    date: 'Starter Collection',
    collection: 'Signature Salon',
    favourite: true,
    category: 'women',
    outfit: 'weddingDress',
    color: '#f6ebe1',
    accent: '#e4c68e',
    finish: 'lace',
    pattern: 'embroidery',
    accessories: ['hairAcc', 'necklace', 'earrings', 'shoes'],
    score: 93,
    note: 'Pearl-ivory embroidered bridal lace with heirloom crown.',
  },
  {
    id: 'starter-2',
    title: 'Emerald Heritage Sherwani',
    date: 'Starter Collection',
    collection: 'Heritage Couture',
    favourite: false,
    category: 'men',
    outfit: 'sherwani',
    color: '#24584c',
    accent: '#b68e4d',
    finish: 'brocade',
    pattern: 'floral',
    accessories: ['scarf', 'watch', 'shoes'],
    score: 89,
    note: 'Tailored emerald brocade sherwani styled with silk stole.',
  },
];

export function evaluateDesign(design, brief = null) {
  let colorScore = 18;
  let fabricScore = 16;
  let silhouetteScore = 19;
  let accessoryScore = 11;

  const accCount = (design.accessories || []).length;

  if (design.pattern && design.pattern !== 'solid') fabricScore += 3;
  if (['silk', 'satin', 'velvet', 'sequins', 'brocade', 'lace', 'organza'].includes(design.finish)) {
    fabricScore += 2;
  }
  if (accCount === 1) accessoryScore = 16;
  else if (accCount === 2) accessoryScore = 20;
  else if (accCount === 3) accessoryScore = 23;
  else if (accCount >= 4) accessoryScore = 25;

  const notes = [];

  if (brief) {
    if (brief.preferredColors?.includes(design.gownColor)) {
      colorScore = 25;
      notes.push('Ideal colour harmony for the brief.');
    } else {
      colorScore = 20;
      notes.push('Creative colour twist — try the brief palette for bonus points.');
    }

    if (brief.preferredFabrics?.includes(design.finish)) {
      fabricScore += 4;
      notes.push(`${design.finish.charAt(0).toUpperCase() + design.finish.slice(1)} texture elevates the look.`);
    }
    if (brief.preferredPatterns?.includes(design.pattern)) {
      fabricScore += 4;
    }

    if (brief.category && brief.category === design.category) silhouetteScore += 3;
    if (brief.preferredOutfits?.includes(design.outfit)) {
      silhouetteScore = 25;
      notes.push('Outstanding silhouette choice for this theme.');
    }

    const req = brief.requiredAccessories || [];
    const matched = req.filter((id) => (design.accessories || []).includes(id)).length;
    if (matched >= 2) {
      accessoryScore = 25;
      notes.push('Polished styling across accessories.');
    } else if (matched === 1) {
      accessoryScore = Math.max(accessoryScore, 22);
    }
  } else {
    colorScore = 22;
    silhouetteScore = 22;
    notes.push('Balanced luxury proportions ready for the spotlight.');
  }

  colorScore = Math.min(25, Math.max(10, colorScore));
  fabricScore = Math.min(25, Math.max(10, fabricScore));
  silhouetteScore = Math.min(25, Math.max(10, silhouetteScore));
  accessoryScore = Math.min(25, Math.max(8, accessoryScore));

  const total = Math.min(100, colorScore + fabricScore + silhouetteScore + accessoryScore);
  const stars = total >= 92 ? 5 : total >= 82 ? 4 : total >= 70 ? 3 : total >= 58 ? 2 : 1;
  const coins = Math.round(50 + total * 1.15 + (brief?.bonusCoins || brief?.rewardCoins || 0) * 0.35);

  let achievement = 'Rising Designer';
  if (total >= 94) achievement = 'Grand Couturier';
  else if (total >= 86) achievement = 'Runway Icon';
  else if (total >= 76) achievement = 'Atelier Favorite';

  return {
    total,
    stars,
    coins,
    achievement,
    breakdown: {
      colour: colorScore,
      fabric: fabricScore,
      silhouette: silhouetteScore,
      accessories: accessoryScore,
    },
    feedback: notes.join(' '),
  };
}

export function evaluateFamily(members) {
  const scores = members.map((m) => evaluateDesign(m, null));
  const avg = scores.reduce((s, r) => s + r.total, 0) / Math.max(1, scores.length);
  const accentSet = new Set(members.map((m) => m.accentColor.toLowerCase()));
  const harmonyBonus = accentSet.size === 1 ? 8 : accentSet.size === 2 ? 4 : 1;
  const total = Math.min(100, Math.round(avg + harmonyBonus));
  const stars = total >= 92 ? 5 : total >= 82 ? 4 : total >= 70 ? 3 : 2;
  const coins = Math.round(90 + total * 1.4);

  return {
    total,
    stars,
    coins,
    achievement: total >= 92 ? 'Iconic Family Capsule' : total >= 82 ? 'Harmonious Trio' : 'Stylish Family',
    breakdown: {
      colour: Math.min(25, Math.round(scores.reduce((s, r) => s + r.breakdown.colour, 0) / 3 + harmonyBonus / 2)),
      fabric: Math.round(scores.reduce((s, r) => s + r.breakdown.fabric, 0) / 3),
      silhouette: Math.round(scores.reduce((s, r) => s + r.breakdown.silhouette, 0) / 3),
      accessories: Math.round(scores.reduce((s, r) => s + r.breakdown.accessories, 0) / 3),
    },
    feedback:
      accentSet.size === 1
        ? 'Perfectly coordinated accent trims tie Adult 1, Adult 2, and Child into a luxury runway family!'
        : 'All three family members shine individually! Match their accent trims for an extra coordination bonus.',
  };
}

/**
 * Procedural pattern + subtle fabric-weave texture generator.
 */
const patternCache = new Map();

export function createPatternTexture(
  patternId = 'solid',
  baseHex = '#e4b7ae',
  accentHex = '#e4c68e',
  finishId = 'silk'
) {
  const key = `${patternId}|${baseHex}|${accentHex}|${finishId}`;
  if (patternCache.has(key)) return patternCache.get(key);

  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  if (patternId === 'ombre') {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, baseHex);
    grad.addColorStop(0.55, baseHex);
    grad.addColorStop(1, accentHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else if (patternId === 'stripes') {
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 14;
    for (let x = 0; x < size; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    ctx.lineWidth = 3;
    for (let x = 24; x < size; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
  } else if (patternId === 'polka') {
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.78;
    for (let y = 24; y < size; y += 64) {
      const off = ((y - 24) / 64) % 2 === 0 ? 0 : 32;
      for (let x = 24 + off; x < size; x += 64) {
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (patternId === 'checks') {
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.34;
    for (let x = 0; x < size; x += 64) ctx.fillRect(x, 0, 22, size);
    for (let y = 0; y < size; y += 64) ctx.fillRect(0, y, size, 22);
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.72;
    ctx.lineWidth = 3;
    for (let p = 44; p < size; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, size);
      ctx.moveTo(0, p);
      ctx.lineTo(size, p);
      ctx.stroke();
    }
  } else if (patternId === 'geometric') {
    ctx.strokeStyle = accentHex;
    ctx.globalAlpha = 0.78;
    ctx.lineWidth = 4;
    const step = 64;
    for (let y = 0; y < size; y += step) {
      for (let x = 0; x < size; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + step / 2, y + 6);
        ctx.lineTo(x + step - 6, y + step / 2);
        ctx.lineTo(x + step / 2, y + step - 6);
        ctx.lineTo(x + 6, y + step / 2);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = accentHex;
        ctx.globalAlpha = 0.22;
        ctx.fill();
        ctx.globalAlpha = 0.78;
      }
    }
  } else if (patternId === 'abstract') {
    ctx.globalAlpha = 0.65;
    for (let i = 0; i < 18; i++) {
      ctx.strokeStyle = i % 2 === 0 ? accentHex : '#ffffff';
      ctx.lineWidth = 6 + (i % 4) * 3;
      ctx.beginPath();
      ctx.moveTo((i * 73) % size, 0);
      ctx.bezierCurveTo(
        (i * 139) % size,
        size * 0.35,
        (i * 211) % size,
        size * 0.65,
        (i * 97 + 120) % size,
        size
      );
      ctx.stroke();
    }
  } else if (patternId === 'embroidery') {
    ctx.strokeStyle = accentHex;
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 4;
    for (let y = 48; y < size; y += 96) {
      for (let x = 48; x < size; x += 96) {
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.stroke();
        for (let p = 0; p < 8; p++) {
          const a = (p / 8) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(x + Math.cos(a) * 14, y + Math.sin(a) * 14, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    // Ornate hem border
    ctx.lineWidth = 10;
    ctx.strokeRect(0, size - 36, size, 16);
  } else if (patternId === 'diamond') {
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 5;
    ctx.globalAlpha = 0.7;
    const step = 64;
    for (let i = -size; i < size * 2; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.moveTo(i + size, 0);
      ctx.lineTo(i, size);
      ctx.stroke();
    }
  } else if (patternId === 'floral') {
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.68;
    for (let y = 48; y < size; y += 96) {
      const off = ((y - 48) / 96) % 2 === 0 ? 0 : 48;
      for (let x = 48 + off; x < size; x += 96) {
        for (let p = 0; p < 6; p++) {
          const a = (p / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(x + Math.cos(a) * 16, y + Math.sin(a) * 16, 11, 5.5, a, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Distinct fabric-specific surface micro-texture overlay!
  ctx.globalAlpha = 1;
  if (finishId === 'denim') {
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    for (let i = -size; i < size * 2; i += 8) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size, size);
      ctx.stroke();
    }
  } else if (finishId === 'linen' || finishId === 'cotton') {
    ctx.fillStyle = 'rgba(60,40,20,0.06)';
    for (let y = 0; y < size; y += 6) ctx.fillRect(0, y, size, 1);
    for (let x = 0; x < size; x += 6) ctx.fillRect(x, 0, 1, size);
  } else if (finishId === 'wool') {
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    for (let i = 0; i < 600; i++) {
      ctx.fillRect((i * 73) % size, (i * 151) % size, 3, 2);
    }
  } else if (finishId === 'sequins') {
    for (let y = 6; y < size; y += 16) {
      for (let x = 6; x < size; x += 16) {
        ctx.fillStyle = (x + y) % 32 === 0 ? 'rgba(255,250,220,0.65)' : 'rgba(255,215,130,0.35)';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (finishId === 'lace') {
    ctx.strokeStyle = 'rgba(255,252,245,0.42)';
    ctx.lineWidth = 2;
    for (let y = 12; y < size; y += 28) {
      for (let x = 12; x < size; x += 28) {
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  } else if (finishId === 'brocade') {
    ctx.strokeStyle = 'rgba(235,205,130,0.28)';
    ctx.lineWidth = 3;
    for (let y = 0; y < size; y += 32) {
      ctx.beginPath();
      ctx.arc(size / 2, y, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    for (let y = 0; y < size; y += 6) ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(patternId === 'ombre' ? 1 : 2, patternId === 'ombre' ? 1 : 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;

  // Cap cache size gently
  if (patternCache.size > 80) {
    const firstKey = patternCache.keys().next().value;
    patternCache.delete(firstKey);
  }
  patternCache.set(key, tex);
  return tex;
}
