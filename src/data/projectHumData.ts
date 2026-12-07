import cafeInteriorImg from '../assets/images/cafe_terracotta_interior_1796645568952.jpg';
import produceHarvestImg from '../assets/images/produce_maharashtra_harvest_1796645569651.jpg';
import habibiBowlImg from '../assets/images/dish_habibi_bowl_1796645570522.jpg';
import paliCaesarImg from '../assets/images/dish_pali_caesar_salad_1796645570563.jpg';
import sababaWrapImg from '../assets/images/dish_sababa_wrap_tray_1796645571428.jpg';
import cloudMatchaImg from '../assets/images/dish_cloud_matcha_toast_1796645571399.jpg';
import type { BranchId, MenuItem } from '../utils/menuLogic';

export const PROJECT_HUM_IMAGES = {
  cafe: cafeInteriorImg,
  harvest: produceHarvestImg,
  habibi: habibiBowlImg,
  caesar: paliCaesarImg,
  sababa: sababaWrapImg,
  matcha: cloudMatchaImg,
} as const;

export interface BranchInfo {
  id: BranchId;
  name: string;
  neighborhood: string;
  address: string;
  hours: string;
  mondayHours: string;
  phone: string;
  mapUrl: string;
  seatingNote: string;
}

export const BRANCHES: BranchInfo[] = [
  {
    id: 'bandra',
    name: 'Project Hum — Bandra West',
    neighborhood: 'Pali Naka, Bandra West',
    address: 'Shop 16 & 17, Ground Floor, Gasper Enclave, St. John Street, Near Pali Naka, Bandra West, Mumbai 400050',
    hours: 'Tue – Sun: 8:00 AM – 11:00 PM',
    mondayHours: 'Mon: 11:00 AM – 11:00 PM',
    phone: '+91 22 4968 1122',
    mapUrl: 'https://maps.google.com/?q=Project+Hum+Pali+Naka+Bandra+West+Mumbai',
    seatingNote: 'Open kitchen counter, sunlit patio & pet-friendly sidewalk seating',
  },
  {
    id: 'versova',
    name: 'Project Hum — Versova',
    neighborhood: 'Aram Nagar Part 2, Versova',
    address: 'Shop 3, Part 2, Jeet Nagar, Versova Marg, Aram Nagar Part 2, Near Khussro Films, JP Road, Versova, Mumbai 400061',
    hours: 'Mon – Sun: 8:00 AM – 11:00 PM',
    mondayHours: 'Daily morning coffee & breakfast from 8:00 AM',
    phone: '+91 22 4968 3344',
    mapUrl: 'https://maps.google.com/?q=Project+Hum+Aram+Nagar+Versova+Mumbai',
    seatingNote: 'Terracotta courtyard amphitheatre, community table & grab-and-go window',
  },
];

export const MAHARASHTRA_FARM_NODES = [
  { name: 'Karjat', x: 18, y: 22 },
  { name: 'Nashik', x: 63, y: 14 },
  { name: 'Alibaug', x: 26, y: 68 },
  { name: 'Pune', x: 76, y: 60 },
  { name: 'Mahabaleshwar', x: 38, y: 86 },
];

export interface PillarItem {
  id: string;
  index: string;
  title: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export const PILLARS: PillarItem[] = [
  {
    id: 'farm-to-table',
    index: '01',
    title: 'Farm-to-Table',
    paragraphs: [
      'Every morning starts with direct harvests from smallholder farms across Karjat, Nashik, and Pune. Choosing regional Maharashtra produce preserves peak nutrition, cuts food miles, and supports regenerative growers.',
      'From heirloom carrots and hydroponic greens to Ratnagiri Alphonso mangoes in season, our pantry changes with the monsoon and winter harvest.',
    ],
    image: produceHarvestImg,
    imageAlt: 'Fresh organic Maharashtra vegetables, greens, and seasonal fruit on burlap',
  },
  {
    id: 'plant-forward',
    index: '02',
    title: 'Plant-Forward & Keto',
    paragraphs: [
      'Our kitchens craft nutrient-dense bowls, high-protein tofu & falafel trays, and low-carb keto salads without sacrificing bold Mumbai comfort.',
      'Whether you eat strictly vegan, gluten-free, or pair slow-cooked proteins with ancient millets like jowar and bajra, every dressing is whisked fresh to order.',
    ],
    image: habibiBowlImg,
    imageAlt: 'The Habibi Mediterranean Bowl with crispy falafel, hummus, and fresh herbs',
  },
  {
    id: 'zero-seed-oil',
    index: '03',
    title: 'Zero Seed Oils',
    paragraphs: [
      'We cook exclusively with cold-pressed olive oil, artisanal coconut oil, and grass-fed ghee—zero refined seed oils, zero artificial preservatives, and zero refined white sugar.',
      'Even our crisp sweet potato fries, sourdough open toasts, and date-sweetened Hum Cold Coffee are built on honest whole-food ingredients.',
    ],
    image: sababaWrapImg,
    imageAlt: 'Sababa Falafel Wrap tray with baked sweet potato fries and tahini dip',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'habibi-bowl',
    name: 'The Habibi Mediterranean Bowl',
    category: 'Bowls',
    priceInr: 525,
    description: 'Sundried tomato hummus, charred peppers, whipped labneh, garlic brown rice, and herb-crusted falafel.',
    dietaryTags: ['Zero Seed Oil', 'Local'],
    calories: 560,
    imageKey: 'habibi',
    featured: true,
  },
  {
    id: 'pali-caesar',
    name: 'Tofu Pali Caesar Salad',
    category: 'Salads',
    priceInr: 395,
    description: 'Organic kale, crisp zucchini noodles, zaatar sourdough croutons, roasted beets, and aged parmesan.',
    dietaryTags: ['Keto', 'Local', 'Zero Seed Oil'],
    calories: 410,
    imageKey: 'caesar',
    featured: true,
  },
  {
    id: 'sababa-wrap',
    name: 'Sababa Wrap Tray',
    category: 'Wraps & Toasts',
    priceInr: 475,
    description: 'House-baked falafel wrap served with sweet potato fries, pickled turnips, fattoush greens, and tahini dip.',
    dietaryTags: ['Vegan', 'Zero Seed Oil'],
    calories: 590,
    imageKey: 'sababa',
    featured: true,
  },
  {
    id: 'coconut-cloud-matcha',
    name: 'Coconut Cloud Matcha',
    category: 'Matcha & Brews',
    priceInr: 325,
    description: 'Ceremonial Uji matcha whipped into chilled cloud foam over cold-pressed coconut milk and ice.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    calories: 145,
    imageKey: 'matcha',
    featured: true,
  },
  {
    id: 'feels-like-summer',
    name: 'Feels Like Summer Bowl',
    category: 'Bowls',
    priceInr: 525,
    description: 'Fragrant sticky rice, seasonal ripe mangoes, toasted edamame, sesame-ginger glaze, and pickled chili.',
    dietaryTags: ['Vegan', 'Gluten-Free', 'Local'],
    calories: 490,
    imageKey: 'harvest',
    featured: true,
  },
  {
    id: 'bravocado-toast',
    name: 'Bravocado Sourdough Toast',
    category: 'Wraps & Toasts',
    priceInr: 425,
    description: 'Wild-fermented sourdough topped with smashed Hass avocado, house dukkah spice, radish, and micro-coriander.',
    dietaryTags: ['Vegan', 'Zero Seed Oil'],
    calories: 380,
    imageKey: 'matcha',
    featured: true,
  },
  {
    id: 'italiano-millet',
    name: 'Italiano Millet Salad',
    category: 'Salads',
    priceInr: 410,
    description: 'Crisp romaine, basil-pesto sorghum millet, fresh bocconcini, toasted pumpkin seeds, and balsamic drizzle.',
    dietaryTags: ['Gluten-Free', 'Local'],
    calories: 430,
    imageKey: 'caesar',
    featured: false,
  },
  {
    id: 'hum-cold-coffee',
    name: 'Hum Cold Coffee (Date-Sweetened)',
    category: 'Matcha & Brews',
    priceInr: 295,
    description: 'Single-estate Chikmagalur espresso blended with house oat milk and fresh Medjool date syrup.',
    dietaryTags: ['Vegan', 'Gluten-Free'],
    calories: 165,
    imageKey: 'cafe',
    featured: false,
  },
];
