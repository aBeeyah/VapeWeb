import heroVapeBanner from '../assets/images/hero_vape_banner_1798267448901.jpg';
import authVapePortrait from '../assets/images/auth_vape_portrait_1798267449204.jpg';
import bannerJustRedsBlues from '../assets/images/banner_just_reds_blues_1798267449781.jpg';
import bannerGeekBarPulse from '../assets/images/banner_geek_bar_pulse_1798267450579.jpg';
import avatarLera from '../assets/images/avatar_lera_1798267567030.jpg';

import catAlcohol from '../assets/images/cat_alcohol_1798267450652.jpg';
import catFlum from '../assets/images/cat_flum_1798267450586.jpg';
import catDevices from '../assets/images/cat_devices_1798267452776.jpg';
import catRaz from '../assets/images/cat_raz_1798267451578.jpg';
import catVozol from '../assets/images/cat_vozol_1798267452113.jpg';
import catVapeJuice from '../assets/images/cat_vape_juice_1798267453566.jpg';

import eliquidStrawberryBubblegum from '../assets/images/eliquid_strawberry_bubblegum_1798267469358.jpg';
import eliquidSourWorms from '../assets/images/eliquid_sour_worms_1798267468782.jpg';
import eliquidCaribbeanPunch from '../assets/images/eliquid_caribbean_punch_1798267470232.jpg';
import eliquidLavaFlow from '../assets/images/eliquid_lava_flow_1798267468875.jpg';
import eliquidBlueCottonCandy from '../assets/images/eliquid_blue_cotton_candy_1798267470973.jpg';
import eliquidUnicornMilk from '../assets/images/eliquid_unicorn_milk_1798267470242.jpg';

import saltPeppermint2x60 from '../assets/images/salt_peppermint_2x60_1798267471041.jpg';
import saltTwistMint0 from '../assets/images/salt_twist_mint0_1798267471569.jpg';
import saltPeppermint30 from '../assets/images/salt_peppermint_30_1798267472008.jpg';
import saltWintergreen2x60 from '../assets/images/salt_wintergreen_fixed_1798267488402.jpg';
import saltWintergreen30 from '../assets/images/salt_wintergreen_30_1798267471658.jpg';
import saltMightyMint from '../assets/images/salt_mighty_mint_1798267473248.jpg';

import dispGeekBarPulse from '../assets/images/disp_geek_bar_pulse_1798267589852.jpg';
import dispHorizontech10k from '../assets/images/disp_horizontech_10k_1798267591095.jpg';
import dispOrionBar from '../assets/images/disp_orion_bar_1798267490025.jpg';
import dispHanaq100Max from '../assets/images/disp_hanaq100_max_1798267564751.jpg';
import dispSoulyO5at from '../assets/images/disp_souly_o5at_1798267590450.jpg';
import dispHorizontech6k from '../assets/images/disp_horizontech_6k_1798267566242.jpg';

import { CategoryItem, NavItem, Product, UserProfile } from '../types';

export const MEDIA = {
  heroVapeBanner,
  authVapePortrait,
  bannerJustRedsBlues,
  bannerGeekBarPulse,
  avatarLera,
};

export const DEMO_USER: UserProfile = {
  name: 'Lera',
  role: 'Admin',
  email: 'lera@zvape.shop',
  avatar: avatarLera,
};

export const SEARCH_CATEGORIES = [
  'All categories',
  'E-Liquids',
  'Salt Nicotine',
  'Disposables',
  'Hardware',
  'Alternatives',
];

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'E-Liquids',
    hasDropdown: true,
    filterKey: 'e-liquids',
    subItems: ['Fruit Flavors', 'Candy & Sweets', 'Dessert & Cream', 'Menthol & Ice', '100mL Bottles'],
  },
  {
    label: 'Hardware',
    hasDropdown: true,
    filterKey: 'all',
    subItems: ['Starter Kits', 'Pod Systems', 'Sub-Ohm Tanks', 'Box Mods', 'Replacement Coils'],
  },
  {
    label: 'Salt Nicotine',
    hasDropdown: true,
    filterKey: 'salt-nicotine',
    subItems: ['Mint & Menthol', 'Fruit Salts', 'Tobacco Salts', '30mL Bottles', '60mL Value Packs'],
  },
  {
    label: 'Disposable Devices',
    hasDropdown: false,
    filterKey: 'disposables',
  },
  {
    label: 'Alternatives',
    hasDropdown: false,
    filterKey: 'all',
  },
  {
    label: 'CLEARANCE',
    hasDropdown: true,
    filterKey: 'all',
    subItems: ['E-Liquid Clearance', 'Disposable Deals', 'Hardware Specials', 'Last Chance Bundles'],
  },
  {
    label: 'Shop By Brand',
    hasDropdown: true,
    filterKey: 'brands',
    subItems: ['Candy King', 'Naked 100', 'Mints', 'Geek Bar', 'Vaporesso', 'SMOK'],
  },
];

export const FEATURED_CATEGORIES: CategoryItem[] = [
  { id: 'alcohol', label: 'ALCOHOL', image: catAlcohol, targetCategory: 'all' },
  { id: 'flum', label: 'FLUM', image: catFlum, targetCategory: 'disposables' },
  { id: 'devices', label: 'Devices', image: catDevices, targetCategory: 'disposables' },
  { id: 'raz', label: 'RAZ', image: catRaz, targetCategory: 'disposables' },
  { id: 'vozol', label: 'VOZOL', image: catVozol, targetCategory: 'salt-nicotine' },
  { id: 'vape-juice', label: 'VAPE JUICE', image: catVapeJuice, targetCategory: 'e-liquids' },
];

export const E_LIQUIDS: Product[] = [
  {
    id: 'el-1',
    category: 'e-liquids',
    brand: 'CANDY KING',
    title: 'Strawberry Watermelon Bubblegum by Candy King 100ml',
    price: 10.5,
    rating: 4.5,
    reviews: 47,
    stock: 286,
    image: eliquidStrawberryBubblegum,
    volume: '100ml',
    description: 'Sweet strawberry and juicy watermelon spun into a classic chewy bubblegum blend in a 100ml bottle.',
  },
  {
    id: 'el-2',
    category: 'e-liquids',
    brand: 'CANDY KING',
    title: 'Sour Worms by Candy King 100ml',
    price: 10.5,
    rating: 4,
    reviews: 41,
    stock: 32,
    image: eliquidSourWorms,
    volume: '100ml',
    description: 'Tangy, sugar-dusted fruit gummy worms bursting with sweet and sour citrus-berry notes.',
  },
  {
    id: 'el-3',
    category: 'e-liquids',
    brand: 'GLAS',
    title: 'Caribbean Punch by Glas BSX TFN 60ml',
    price: 10.5,
    rating: 5,
    reviews: 30,
    stock: 184,
    image: eliquidCaribbeanPunch,
    volume: '60ml',
    description: 'A smooth island punch layering crisp peach, pineapple, strawberry, and sweet apple notes.',
  },
  {
    id: 'el-4',
    category: 'e-liquids',
    brand: 'NAKED 100',
    title: 'Lava Flow by Naked 100 60ml',
    price: 11.0,
    rating: 4.5,
    reviews: 25,
    stock: 203,
    image: eliquidLavaFlow,
    volume: '60ml',
    description: 'Ripe strawberries blended smoothly with creamy coconut and bright pineapple slices.',
  },
  {
    id: 'el-5',
    category: 'e-liquids',
    brand: 'SADBOY',
    title: 'Happy End Blue Cotton Candy by Sadboy E-Liquid 100ml',
    price: 12.0,
    rating: 4.5,
    reviews: 18,
    stock: 146,
    image: eliquidBlueCottonCandy,
    volume: '100ml',
    description: 'Carnival-style blue raspberry spun sugar crafted for rich clouds and a sweet finish.',
  },
  {
    id: 'el-6',
    category: 'e-liquids',
    brand: 'CUTTWOOD',
    title: 'Unicorn Milk by Cuttwood EJuice 120ml',
    price: 16.4,
    rating: 4,
    reviews: 38,
    stock: 355,
    image: eliquidUnicornMilk,
    volume: '120ml',
    defaultFeaturedAction: true,
    description: 'Velvety blend of natural strawberry extract paired with four signature fresh creams.',
  },
];

export const SALT_NICOTINE: Product[] = [
  {
    id: 'sn-1',
    category: 'salt-nicotine',
    brand: 'MINTS',
    title: 'Peppermint by Mints Series 2× 60mL',
    price: 17.0,
    rating: 4,
    reviews: 15,
    stock: 155,
    image: saltPeppermint2x60,
    volume: '2× 60ml',
    description: 'Twin-pack delivering crisp, sweet peppermint candy freshness with an invigorating cool exhale.',
  },
  {
    id: 'sn-2',
    category: 'salt-nicotine',
    brand: 'TWIST E-LIQUIDS',
    title: 'Mint 0° by Twist Salt E-Liquids 60ml',
    price: 19.0,
    rating: 4,
    reviews: 12,
    stock: 121,
    image: saltTwistMint0,
    volume: '60ml',
    description: 'Sub-zero arctic mint layered over crisp sweet spearmint leaves formulated for pod devices.',
  },
  {
    id: 'sn-3',
    category: 'salt-nicotine',
    brand: 'MINTS',
    title: 'Peppermint by Mints SALTS E-Liquid 30ml',
    price: 11.0,
    rating: 4.5,
    reviews: 6,
    stock: 127,
    image: saltPeppermint30,
    volume: '30ml',
    description: 'Classic refreshing peppermint blended with smooth nicotine salts in a pocket-ready 30ml bottle.',
  },
  {
    id: 'sn-4',
    category: 'salt-nicotine',
    brand: 'MINTS',
    title: 'Wintergreen by Mints Series 2× 60mL',
    price: 17.0,
    rating: 5,
    reviews: 7,
    stock: 65,
    image: saltWintergreen2x60,
    volume: '2× 60ml',
    description: 'Cool mountain wintergreen leaves balanced with a smooth icy sweetness in a double-bottle set.',
  },
  {
    id: 'sn-5',
    category: 'salt-nicotine',
    brand: 'MINTS',
    title: 'Wintergreen by Mints SALTS E-Liquid 30ml',
    price: 11.0,
    rating: 5,
    reviews: 7,
    stock: 146,
    image: saltWintergreen30,
    volume: '30ml',
    description: 'Chilled wintergreen nic salt designed for clean flavor and crisp throat hit.',
  },
  {
    id: 'sn-6',
    category: 'salt-nicotine',
    brand: 'VOOD',
    title: 'Mighty Mint by VOOD SaltNic 30ml',
    price: 10.0,
    rating: 3.5,
    reviews: 5,
    stock: 105,
    image: saltMightyMint,
    volume: '30ml',
    description: 'Bold glacial mint crafted for an ultra-refreshing all-day pod vaping experience.',
  },
];

export const DISPOSABLES: Product[] = [
  {
    id: 'ds-1',
    category: 'disposables',
    brand: 'GEEKBAR',
    title: 'Geek Bar Pulse Disposable',
    price: 13.7,
    pricePrefix: 'From',
    rating: 4.5,
    reviews: 7,
    stock: 3890,
    image: dispGeekBarPulse,
    volume: '15,000 Puffs',
    description: 'Full-screen dual-mode disposable offering up to 15,000 puffs with rich dual mesh coil output.',
  },
  {
    id: 'ds-2',
    category: 'disposables',
    brand: 'HORIZONTECH',
    title: 'HorizonTech Binaries Cabin Disposable 10,000 puffs, 20ml, 50mg',
    price: 9.1,
    pricePrefix: 'From',
    rating: 4,
    reviews: 15,
    stock: 197,
    image: dispHorizontech10k,
    volume: '20ml / 10,000 Puffs',
    description: 'Rechargeable compact cabin design holding 20ml with adjustable airflow and binary mesh coils.',
  },
  {
    id: 'ds-3',
    category: 'disposables',
    brand: 'LOST VAPE',
    title: 'Orion Bar Disposable',
    price: 4.54,
    pricePrefix: 'From',
    rating: 4,
    reviews: 9,
    stock: 1225,
    image: dispOrionBar,
    volume: '7,500 Puffs',
    description: 'Transparent graphic chassis paired with adjustable airflow ring and rapid USB-C recharging.',
  },
  {
    id: 'ds-4',
    category: 'disposables',
    brand: 'HANAQ 100',
    title: 'HanaQ100 Max Disposable 4500 Puffs | 10mL',
    price: 2.14,
    pricePrefix: 'From',
    rating: 4,
    reviews: 22,
    stock: 1850,
    image: dispHanaq100Max,
    volume: '10mL / 4,500 Puffs',
    description: 'Soft-touch matte square silhouette delivering consistent flavor from first draw to last.',
  },
  {
    id: 'ds-5',
    category: 'disposables',
    brand: 'SOULY',
    title: 'O5AT Disposable | 4000 Puffs | 8mL',
    price: 1.6,
    pricePrefix: 'From',
    rating: 3.5,
    reviews: 27,
    stock: 495,
    image: dispSoulyO5at,
    volume: '8mL / 4,000 Puffs',
    description: 'Slim pocket-friendly colorful pen disposable pre-filled with 8mL of vibrant fruit blends.',
  },
  {
    id: 'ds-6',
    category: 'disposables',
    brand: 'HORIZONTECH',
    title: 'HorizonTech - Binaries Cabin Disposable | 6000 puffs | 15mL',
    price: 5.5,
    pricePrefix: 'From',
    rating: 4,
    reviews: 15,
    stock: 143,
    image: dispHorizontech6k,
    volume: '15mL / 6,000 Puffs',
    description: 'High-capacity sleek gradient disposable featuring long-lasting battery and smooth draw.',
  },
];

export const ALL_PRODUCTS: Product[] = [...E_LIQUIDS, ...SALT_NICOTINE, ...DISPOSABLES];

export const FOOTER_LINKS = [
  'Contact Us',
  'Shipping & Returns',
  'Refund Policy',
  'Terms of Service',
  'Privacy Policy',
  'Helpful Product Information',
  'Popular Searches',
  'Affiliate Program',
  'Points Program',
  'Terms & Conditions',
  'Blogs',
  'Videos',
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: heroVapeBanner,
    alt: 'Featured ZVape Pod Systems and Devices Lineup',
  },
  {
    id: 'slide-2',
    image: bannerGeekBarPulse,
    alt: 'Geek Bar Pulse 15,000 Puffs Disposables Collection',
  },
  {
    id: 'slide-3',
    image: bannerJustRedsBlues,
    alt: 'Just Reds & Just Blues 100mL E-Liquid Collection',
  },
  {
    id: 'slide-4',
    image: heroVapeBanner,
    alt: 'Premium Starter Kits and Hardware',
  },
  {
    id: 'slide-5',
    image: bannerGeekBarPulse,
    alt: 'Top Selling Disposable Vapes',
  },
  {
    id: 'slide-6',
    image: bannerJustRedsBlues,
    alt: 'All-Day Vape E-Liquid Deals',
  },
];
